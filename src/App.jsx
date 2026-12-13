import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { createRoot } from "react-dom/client";
import { CATEGORIES, CORE_TOPICS, DIFFICULTIES, TYPE_LABELS, QUESTIONS, CAT_BY_KEY, Q_BY_ID } from "./data.js";
import { Figure } from "./figures.jsx";
import { LETTERS, isChoice, isAnswered, isCorrect, optLabel, AnswerInput, CorrectAnswer, initialOrder } from "./qtypes.jsx";

/* ---------------- Storage ---------------- */
export const APP_VERSION = typeof __APP_VERSION__ !== "undefined" ? __APP_VERSION__ : "dev";
const STORE_KEY = "tsa-progress-v1";
const EXAM_KEY = "tsa-active-exam-v1";
const emptyProgress = () => ({ attempts: {}, bookmarks: [], sessions: [] });

function loadJSON(key, fallback) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch { return fallback; }
}
function saveJSON(key, val) {
  try { if (val === null) localStorage.removeItem(key); else localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

/* ---------------- Helpers ---------------- */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
const pct = (n, d) => (d ? Math.round((n / d) * 100) : 0);
function fmtTime(sec) {
  sec = Math.max(0, Math.round(sec));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
  return `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}
function fmtDuration(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s = sec % 60;
  return m ? `${m} min ${s} secs` : `${s} secs`;
}
function fmtDate(ts) {
  return new Date(ts).toLocaleString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" });
}
function fmtShort(ts) {
  return new Date(ts).toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}
function byCategory(ids, ok) {
  const out = {};
  CATEGORIES.forEach(c => (out[c.key] = { total: 0, correct: 0 }));
  ids.forEach(id => { const q = Q_BY_ID[id]; if (!q) return; out[q.category].total++; if (ok(id)) out[q.category].correct++; });
  return out;
}

/* ---------------- Small UI pieces ---------------- */
function Modal({ title, children, actions, onClose }) {
  useEffect(() => {
    const h = e => e.key === "Escape" && onClose && onClose();
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={e => e.stopPropagation()}>
        <div className="modal-head">{title}</div>
        <div className="modal-body">{children}</div>
        <div className="modal-actions">{actions}</div>
      </div>
    </div>
  );
}

// Multi-select as a list of checkboxes. Nothing selected = all.
function CheckList({ options, value, onChange, name }) {
  const toggle = k => onChange(value.includes(k) ? value.filter(v => v !== k) : [...value, k]);
  return (
    <div className="checklist" role="group" aria-label={name}>
      {options.map(o => (
        <label key={o.key} className="check"><input type="checkbox" checked={value.includes(o.key)} onChange={() => toggle(o.key)} />{o.label}</label>
      ))}
      <span className="form-help">{value.length ? <button type="button" className="linklike" onClick={() => onChange([])}>Clear selection</button> : "None selected: all are included."}</span>
    </div>
  );
}

function RadioList({ options, value, onChange, name }) {
  return (
    <div className="radiolist" role="radiogroup" aria-label={name}>
      {options.map(([k, l]) => (
        <label key={k} className="check"><input type="radio" name={name} checked={value === k} onChange={() => onChange(k)} />{l}</label>
      ))}
    </div>
  );
}

function FormRow({ label, children }) {
  return <div className="form-row"><div className="form-label">{label}</div><div className="form-field">{children}</div></div>;
}

function Bar({ value }) {
  return <span className="bar" aria-hidden="true"><span className="bar-fill" style={{ width: `${value}%` }} /></span>;
}

function Explanation({ q, a, showWrongNotes = true }) {
  const correct = isCorrect(q, a);
  const sel = isChoice(q) ? a : undefined;
  return (
    <>
      <div className="fb-section"><div className="fb-label">Explanation</div><p>{q.explanation}</p></div>
      {q.wrong && !correct && sel !== undefined && q.wrong[sel] && (
        <div className="fb-section"><div className="fb-label">Why your answer is not correct</div><p>{q.wrong[sel]}</p></div>
      )}
      {showWrongNotes && q.wrong && Object.keys(q.wrong).filter(k => +k !== sel).length > 0 && (
        <div className="fb-section"><div className="fb-label">About the other options</div>
          <ul>{Object.entries(q.wrong).filter(([k]) => +k !== sel).map(([k, v]) => <li key={k}><strong>{q.type === "tf" ? q.options[k] : `${LETTERS[k].toLowerCase()}.`}</strong> {v}</li>)}</ul>
        </div>
      )}
      {q.procedure && (
        <div className="fb-section"><div className="fb-label">Step-by-step procedure</div>
          <ol>{q.procedure.map((st, i) => <li key={i}>{st}</li>)}</ol>
        </div>
      )}
    </>
  );
}

// Moodle-style question block: info box on the left, content on the right.
function QuestionBlock({ num, q, status, flagged, onFlag, flagText = "Flag question", children, feedback, grade }) {
  return (
    <div className="que">
      <div className="que-info">
        <h3 className="que-no">Question <span>{num}</span></h3>
        <div className="que-state">{status}</div>
        <div className="que-grade">{grade || "Marked out of 1.00"}</div>
        {onFlag && (
          <button type="button" className={`que-flag ${flagged ? "on" : ""}`} onClick={onFlag} aria-pressed={flagged}>
            <span aria-hidden="true">{flagged ? "⚑" : "⚐"}</span> {flagged ? flagText.replace("Flag", "Remove flag").replace("Bookmark", "Remove bookmark") : flagText}
          </button>
        )}
        <div className="que-meta">
          <div>{CAT_BY_KEY[q.category].name}</div>
          <div>{q.difficulty} · {TYPE_LABELS[q.type]}</div>
        </div>
      </div>
      <div className="que-content">
        <div className="formulation">
          {q.figure && <Figure name={q.figure} />}
          <div className={`qtext ${q.question.length > 300 ? "long" : ""}`}>{q.question}</div>
          {children}
        </div>
        {feedback}
      </div>
    </div>
  );
}

function Feedback({ q, a }) {
  const correct = isCorrect(q, a);
  return (
    <div className="outcome">
      <div className="fb-section">
        <div className="fb-label">Your answer is {correct ? "correct" : isAnswered(q, a) ? "incorrect" : "not answered"}.</div>
      </div>
      <div className="fb-section">
        <div className="fb-label">Correct answer</div>
        {isChoice(q) ? <p>{optLabel(q, q.answer)}</p> : <CorrectAnswer q={q} a={isAnswered(q, a) ? a : null} />}
      </div>
      <Explanation q={q} a={a} />
    </div>
  );
}

/* ---------------- Header / nav ---------------- */
const NAV = [
  { key: "home", label: "Home" },
  { key: "practice", label: "Practice" },
  { key: "exam", label: "Assessment" },
  { key: "dashboard", label: "Dashboard" },
  { key: "bank", label: "Question bank" }
];

function Header({ route, go, locked }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button className="brand" onClick={() => !locked && go("home")} aria-label="Home">
          <span className="logo-slot" title="Place the organization's official logo here">Logo</span>
          <span className="brand-text">
            <span className="brand-title">Technical Assessment Portal</span>
            <span className="brand-sub">Assistant Technical Support Specialist</span>
          </span>
        </button>
      </div>
      <nav className="nav" aria-label="Main">
        <div className="nav-inner">
          {NAV.map(n => (
            <button key={n.key} disabled={locked} className={`nav-link ${route === n.key ? "active" : ""}`} aria-current={route === n.key ? "page" : undefined} onClick={() => go(n.key)}>{n.label}</button>
          ))}
        </div>
      </nav>
    </header>
  );
}

function PageHead({ crumbs, title, children }) {
  return (
    <div className="page-head">
      <div className="breadcrumb">{crumbs.join("  /  ")}</div>
      <h1>{title}</h1>
      {children}
    </div>
  );
}

/* ---------------- Welcome ---------------- */
function Welcome({ go, progress }) {
  const done = Object.keys(progress.attempts).length;
  return (
    <div className="page">
      <PageHead crumbs={["Home"]} title="Welcome to the Technical Assessment" />
      <div className="box">
        <div className="logo-slot logo-lg">Official logo</div>
        <p className="intro">
          You are invited to complete the technical assessment as part of the recruitment and selection process for the
          position of <strong>Assistant Technical Support Specialist</strong> at the Public Authority for Public Services.
        </p>
        <div className="btn-row">
          <button className="btn btn-primary" onClick={() => go("practice")}>Start practice</button>
          <button className="btn btn-secondary" onClick={() => go("exam")}>Start assessment</button>
        </div>
        {done > 0 && <p className="muted small">You have attempted {done} of {QUESTIONS.length} questions. <button className="linklike" onClick={() => go("dashboard")}>View your progress</button></p>}
      </div>

      <h2>Assessment information</h2>
      <table className="generaltable info-table">
        <tbody>
          <tr><th scope="row">Job title</th><td>Assistant Technical Support Specialist</td></tr>
          <tr><th scope="row">Organization</th><td>Public Authority for Public Services, Sultanate of Oman</td></tr>
          <tr><th scope="row">Question bank</th><td>{QUESTIONS.length} questions in {CATEGORIES.length} topics, at Beginner, Intermediate and Advanced level</td></tr>
          <tr><th scope="row">Question formats</th><td>Multiple choice, true/false, workplace scenarios, troubleshooting, diagram questions, matching and ordering</td></tr>
          <tr><th scope="row">Modes</th><td>Practice (immediate feedback) and Assessment (timed, results after submission)</td></tr>
        </tbody>
      </table>

      <h2>About the assessment</h2>
      <p>
        This assessment measures the practical knowledge expected of an entry-level technical support professional:
        understanding computer hardware and Windows, diagnosing network and cabling problems, protecting the organization
        against cyber threats, supporting Microsoft Office users, and communicating clearly with colleagues who need help.
      </p>
      <table className="generaltable">
        <thead><tr><th>Topic</th><th>Description</th><th className="num">Questions</th></tr></thead>
        <tbody>
          {CATEGORIES.map(c => <tr key={c.key}><td>{c.code}. {c.name}</td><td className="muted">{c.desc}</td><td className="num">{QUESTIONS.filter(q => q.category === c.key).length}</td></tr>)}
        </tbody>
      </table>

      <h2>Recommended preparation</h2>
      <p>Focus first on the core skills of an entry-level support role:</p>
      <ul className="instructions">
        <li><strong>Technical support basics:</strong> hardware and software problems, printers, internet and email issues.</li>
        <li><strong>Networking basics:</strong> IP addressing, DNS, DHCP, switches and routers, and commands such as ipconfig, ping and nslookup.</li>
        <li><strong>Accounts and permissions:</strong> Active Directory, user accounts, lockouts, security groups and folder permissions.</li>
        <li><strong>Step-by-step problem handling:</strong> ask the right questions, identify the cause before applying a fix, then verify and document.</li>
      </ul>
      <div className="btn-row"><button className="btn btn-secondary" onClick={() => go("practice")}>Practise the core topics</button></div>

      <h2>General instructions</h2>
      <ol className="instructions">
        <li><strong>Practice mode</strong> shows one question at a time. After you check your answer, the correct answer and an explanation are shown below the question.</li>
        <li>You can bookmark questions to revisit later, and retry questions you answered incorrectly.</li>
        <li><strong>Assessment mode</strong> selects random questions and has a time limit. Correct answers are not shown during the assessment.</li>
        <li>Use the quiz navigation panel to move between questions. You can flag questions and review your answers before you submit.</li>
        <li>The assessment is submitted automatically when the time limit is reached.</li>
        <li>Each question has one correct answer. Matching and ordering questions are marked correct only when every item is correct.</li>
        <li>Your progress is saved in this browser only. Clearing browser data will reset it.</li>
      </ol>
      <div className="btn-row">
        <button className="btn btn-primary" onClick={() => go("practice")}>Start practice</button>
        <button className="btn btn-secondary" onClick={() => go("exam")}>Start assessment</button>
      </div>
    </div>
  );
}

/* ---------------- Practice ---------------- */
function PracticeSetup({ progress, onStart }) {
  const [cats, setCats] = useState([]);
  const [diffs, setDiffs] = useState([]);
  const [types, setTypes] = useState([]);
  const [source, setSource] = useState("all");
  const [order, setOrder] = useState("level");

  const pool = useMemo(() => {
    let p = QUESTIONS.filter(q => (!cats.length || cats.includes(q.category)) && (!diffs.length || diffs.includes(q.difficulty)) && (!types.length || types.includes(q.type)));
    if (source === "unanswered") p = p.filter(q => !progress.attempts[q.id]);
    if (source === "incorrect") p = p.filter(q => progress.attempts[q.id] && !progress.attempts[q.id].lastCorrect);
    if (source === "bookmarked") p = p.filter(q => progress.bookmarks.includes(q.id));
    return p;
  }, [cats, diffs, types, source, progress]);

  const incorrectCount = QUESTIONS.filter(q => progress.attempts[q.id] && !progress.attempts[q.id].lastCorrect).length;
  const arrange = () => {
    if (order === "shuffle") return shuffle(pool);
    if (order === "level") return DIFFICULTIES.flatMap(d => shuffle(pool.filter(q => q.difficulty === d)));
    return pool;
  };

  return (
    <div className="page">
      <PageHead crumbs={["Home", "Practice"]} title="Practice mode">
        <p className="muted">Answer one question at a time. After you check your answer, the correct answer and an explanation are shown.</p>
      </PageHead>
      <div className="form-box">
        <FormRow label="Questions to include">
          <RadioList name="source" value={source} onChange={setSource} options={[["all", "All questions"], ["unanswered", "Not yet attempted"], ["incorrect", `Answered incorrectly (${incorrectCount})`], ["bookmarked", `Bookmarked (${progress.bookmarks.length})`]]} />
        </FormRow>
        <FormRow label="Topics">
          <button type="button" className="btn btn-secondary btn-sm core-btn" onClick={() => setCats(CORE_TOPICS)}>Select core review topics</button>
          <span className="form-help">Core review: hardware and software, helpdesk and printers, networking (IP, DNS, DHCP, switches, routers), Windows accounts and permissions, and step-by-step troubleshooting scenarios.</span>
          <CheckList name="Topics" options={CATEGORIES.map(c => ({ key: c.key, label: `${c.code}. ${c.name}` }))} value={cats} onChange={setCats} />
        </FormRow>
        <FormRow label="Question format"><CheckList name="Formats" options={Object.entries(TYPE_LABELS).map(([k, l]) => ({ key: k, label: l }))} value={types} onChange={setTypes} /></FormRow>
        <FormRow label="Difficulty"><CheckList name="Difficulty" options={DIFFICULTIES.map(d => ({ key: d, label: d }))} value={diffs} onChange={setDiffs} /></FormRow>
        <FormRow label="Order">
          <RadioList name="order" value={order} onChange={setOrder} options={[["level", "Beginner to Advanced"], ["shuffle", "Random"], ["seq", "By topic"]]} />
        </FormRow>
        <FormRow label="">
          <p className="form-help">{pool.length} questions match your selection.</p>
          <button className="btn btn-primary" disabled={!pool.length} onClick={() => onStart(arrange().map(q => q.id))}>Start practice</button>
        </FormRow>
      </div>
    </div>
  );
}

function PracticeSession({ ids, progress, recordAnswer, toggleBookmark, onFinish }) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // id -> checked answer (this session)
  const [drafts, setDrafts] = useState({});   // id -> answer not yet checked
  const [startedAt] = useState(Date.now());
  const q = Q_BY_ID[ids[idx]];
  const sel = answers[q.id];
  const answered = sel !== undefined;
  const bookmarked = progress.bookmarks.includes(q.id);
  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.entries(answers).filter(([id, a]) => isCorrect(Q_BY_ID[id], a)).length;
  const draft = drafts[q.id];
  const canCheck = q.type === "order" ? true : isAnswered(q, draft);

  const check = () => {
    if (answered || !canCheck) return;
    const a = q.type === "order" ? (draft || initialOrder(q)) : draft;
    setAnswers(x => ({ ...x, [q.id]: a }));
    recordAnswer(q.id, isCorrect(q, a));
  };
  const retry = () => {
    setAnswers(a => { const n = { ...a }; delete n[q.id]; return n; });
    setDrafts(d => { const n = { ...d }; delete n[q.id]; return n; });
  };
  const goTo = i => { setIdx(i); window.scrollTo(0, 0); };
  const finish = () => onFinish({ answers, ids, startedAt });

  useEffect(() => {
    const h = e => {
      if (["INPUT", "SELECT", "BUTTON"].includes(e.target.tagName) && e.key !== "Enter") return;
      if (isChoice(q) && !answered && ["1", "2", "3", "4"].includes(e.key)) { const i = +e.key - 1; if (i < q.options.length) setDrafts(d => ({ ...d, [q.id]: i })); }
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });

  const status = !answered ? (isAnswered(q, draft) ? "Answer not yet checked" : "Not yet answered") : isCorrect(q, sel) ? "Correct" : "Incorrect";

  return (
    <div className="page">
      <PageHead crumbs={["Home", "Practice", "Practice session"]} title="Practice session">
        <p className="muted">Question {idx + 1} of {ids.length} · Checked: {answeredCount} · Correct: {correctCount}</p>
      </PageHead>
      <QuestionBlock num={idx + 1} q={q} status={status} flagged={bookmarked} onFlag={() => toggleBookmark(q.id)} flagText="Bookmark question"
        grade={answered ? `Mark ${isCorrect(q, sel) ? "1.00" : "0.00"} out of 1.00` : undefined}
        feedback={answered && <Feedback q={q} a={sel} />}>
        <AnswerInput q={q} reveal={answered} value={answered ? sel : draft} onChange={v => setDrafts(d => ({ ...d, [q.id]: v }))} />
        <div className="que-actions">
          {!answered && <button className="btn btn-secondary" disabled={!canCheck} onClick={check}>Check</button>}
          {!answered && !canCheck && <span className="form-help">Select an answer, then choose Check.</span>}
          {answered && !isCorrect(q, sel) && <button className="btn btn-secondary" onClick={retry}>Try again</button>}
        </div>
      </QuestionBlock>

      <div className="bottom-nav">
        <button className="btn btn-secondary" disabled={idx === 0} onClick={() => goTo(idx - 1)}>Previous</button>
        <div className="bottom-right">
          <button className="btn btn-secondary" onClick={finish}>End session</button>
          {idx < ids.length - 1
            ? <button className="btn btn-primary" onClick={() => goTo(idx + 1)}>Next</button>
            : <button className="btn btn-primary" onClick={finish}>Finish practice</button>}
        </div>
      </div>
    </div>
  );
}

function PracticeSummary({ result, onRetryIncorrect, onNew, go }) {
  const { answers, ids, startedAt } = result;
  const answeredIds = Object.keys(answers);
  const correct = answeredIds.filter(id => isCorrect(Q_BY_ID[id], answers[id]));
  const wrong = answeredIds.filter(id => !isCorrect(Q_BY_ID[id], answers[id]));
  return (
    <div className="page">
      <PageHead crumbs={["Home", "Practice", "Summary"]} title="Practice session summary" />
      <table className="generaltable info-table">
        <tbody>
          <tr><th scope="row">Questions in session</th><td>{ids.length}</td></tr>
          <tr><th scope="row">Questions checked</th><td>{answeredIds.length}</td></tr>
          <tr><th scope="row">Correct</th><td>{correct.length}</td></tr>
          <tr><th scope="row">Incorrect</th><td>{wrong.length}</td></tr>
          <tr><th scope="row">Score</th><td><strong>{pct(correct.length, answeredIds.length)}%</strong> of checked questions</td></tr>
          <tr><th scope="row">Time taken</th><td>{fmtDuration((Date.now() - startedAt) / 1000)}</td></tr>
        </tbody>
      </table>
      <div className="btn-row">
        {wrong.length > 0 && <button className="btn btn-primary" onClick={() => onRetryIncorrect(wrong)}>Retry {wrong.length} incorrect</button>}
        <button className="btn btn-secondary" onClick={onNew}>New practice session</button>
        <button className="btn btn-secondary" onClick={() => go("dashboard")}>Dashboard</button>
      </div>
      {wrong.length > 0 && <>
        <h2>Questions to review</h2>
        {wrong.map((id, i) => { const q = Q_BY_ID[id]; return (
          <QuestionBlock key={id} num={i + 1} q={q} status="Incorrect" grade="Mark 0.00 out of 1.00" feedback={<Feedback q={q} a={answers[id]} />}>
            <AnswerInput q={q} reveal value={answers[id]} onChange={() => {}} />
          </QuestionBlock>
        ); })}
      </>}
    </div>
  );
}

function Practice({ progress, recordAnswer, toggleBookmark, addSession, go, initialIds, clearInitial }) {
  const [ids, setIds] = useState(null);
  const [result, setResult] = useState(null);
  const [key, setKey] = useState(0);

  useEffect(() => { if (initialIds && initialIds.length) { setIds(initialIds); setResult(null); setKey(k => k + 1); clearInitial(); } }, [initialIds]);

  const finish = r => {
    const answered = Object.keys(r.answers);
    if (answered.length) {
      const correct = answered.filter(id => isCorrect(Q_BY_ID[id], r.answers[id])).length;
      addSession({ type: "Practice", date: Date.now(), total: answered.length, correct, duration: Math.round((Date.now() - r.startedAt) / 1000) });
    }
    setResult(r); setIds(null); window.scrollTo(0, 0);
  };

  if (ids) return <PracticeSession key={key} ids={ids} progress={progress} recordAnswer={recordAnswer} toggleBookmark={toggleBookmark} onFinish={finish} />;
  if (result) return <PracticeSummary result={result} go={go} onNew={() => setResult(null)} onRetryIncorrect={w => { setResult(null); setIds(w); setKey(k => k + 1); }} />;
  return <PracticeSetup progress={progress} onStart={list => { setIds(list); setKey(k => k + 1); window.scrollTo(0, 0); }} />;
}

/* ---------------- Assessment ---------------- */
function ExamSetup({ onStart, resumable, onResume, onDiscard }) {
  const [count, setCount] = useState("20");
  const [custom, setCustom] = useState("");
  const [minutes, setMinutes] = useState(null);
  const [cats, setCats] = useState([]);
  const [diffs, setDiffs] = useState([]);
  const [review, setReview] = useState(true);

  const pool = QUESTIONS.filter(q => (!cats.length || cats.includes(q.category)) && (!diffs.length || diffs.includes(q.difficulty)));
  const n = Math.min(count === "custom" ? Math.max(1, parseInt(custom, 10) || 0) : +count, pool.length);
  const mins = minutes ?? Math.max(5, Math.ceil(n * 1.5));

  const start = () => {
    // balanced random selection: round-robin across topics
    const groups = {};
    shuffle(pool).forEach(q => (groups[q.category] = groups[q.category] || []).push(q));
    const keys = shuffle(Object.keys(groups));
    const picked = [];
    while (picked.length < n) { for (const k of keys) { if (picked.length >= n) break; if (groups[k].length) picked.push(groups[k].pop()); } }
    onStart({ ids: shuffle(picked).map(q => q.id), answers: {}, flagged: [], startedAt: Date.now(), endsAt: Date.now() + mins * 60000, durationMin: mins, review, idx: 0 });
  };

  return (
    <div className="page">
      <PageHead crumbs={["Home", "Assessment"]} title="Technical assessment" />
      {resumable && (
        <div className="notice">
          <p><strong>You have an attempt in progress.</strong> {resumable.ids.filter(id => isAnswered(Q_BY_ID[id], resumable.answers[id])).length} of {resumable.ids.length} questions answered. Time left: {fmtTime((resumable.endsAt - Date.now()) / 1000)}.</p>
          <div className="btn-row"><button className="btn btn-primary" onClick={onResume}>Continue your attempt</button><button className="btn btn-secondary" onClick={onDiscard}>Discard attempt</button></div>
        </div>
      )}
      <div className="box">
        <p>Questions are selected at random and balanced across the chosen topics. Correct answers are not shown during the attempt.</p>
        <ul className="plain-list">
          <li>The time limit starts as soon as you begin. Your attempt is submitted automatically when time runs out.</li>
          <li>Use the quiz navigation panel to move between questions and flag questions to review.</li>
          <li>Before submitting, the summary page lists answered and unanswered questions.</li>
          <li>If you close the page, you can continue the attempt while time remains.</li>
        </ul>
      </div>
      <h2>Attempt settings</h2>
      <div className="form-box">
        <FormRow label="Number of questions">
          <div className="inline-fields">
            <select className="input" value={count} onChange={e => { setCount(e.target.value); setMinutes(null); }}>
              {["10", "20", "30", "50"].map(c => <option key={c} value={c}>{c}</option>)}
              <option value="custom">Custom</option>
            </select>
            {count === "custom" && <input className="input input-sm" type="number" min="1" max={pool.length} placeholder="Number" value={custom} onChange={e => { setCustom(e.target.value); setMinutes(null); }} aria-label="Custom number of questions" />}
          </div>
        </FormRow>
        <FormRow label="Time limit (minutes)">
          <input className="input input-sm" type="number" min="1" max="240" value={mins} onChange={e => setMinutes(Math.max(1, parseInt(e.target.value, 10) || 1))} aria-label="Time limit in minutes" />
          <span className="form-help">Default: about 1.5 minutes per question.</span>
        </FormRow>
        <FormRow label="Topics"><CheckList name="Topics" options={CATEGORIES.map(c => ({ key: c.key, label: `${c.code}. ${c.name}` }))} value={cats} onChange={setCats} /></FormRow>
        <FormRow label="Difficulty"><CheckList name="Difficulty" options={DIFFICULTIES.map(d => ({ key: d, label: d }))} value={diffs} onChange={setDiffs} /></FormRow>
        <FormRow label="Review options">
          <label className="check"><input type="checkbox" checked={review} onChange={e => setReview(e.target.checked)} />Show correct answers and explanations after submission</label>
        </FormRow>
        <FormRow label="">
          <p className="form-help">{n} questions · time limit {mins} minutes</p>
          <button className="btn btn-primary" disabled={!n} onClick={start}>Attempt assessment now</button>
        </FormRow>
      </div>
    </div>
  );
}

function QuizNav({ exam, idx, onPick, remaining, showSummary, onFinish }) {
  return (
    <aside className="block quiz-nav" aria-label="Quiz navigation">
      <div className="block-title">Quiz navigation</div>
      <div className="timer-text" role="timer">Time left <strong className={remaining <= 60 ? "low" : ""}>{fmtTime(remaining)}</strong></div>
      <div className="qn-grid">
        {exam.ids.map((id, i) => {
          const ans = isAnswered(Q_BY_ID[id], exam.answers[id]);
          return (
            <button key={id} onClick={() => onPick(i)} title={`Question ${i + 1}: ${ans ? "answered" : "not yet answered"}${exam.flagged.includes(id) ? ", flagged" : ""}`}
              className={`qn-btn ${ans ? "answered" : ""} ${i === idx && !showSummary ? "current" : ""} ${exam.flagged.includes(id) ? "flagged" : ""}`}>
              <span>{i + 1}</span>
            </button>
          );
        })}
      </div>
      <div className="qn-legend"><span><i className="lg lg-ans" />Answered</span><span><i className="lg" />Not answered</span><span><i className="lg lg-flag" />Flagged</span></div>
      <button className="linklike" onClick={onFinish}>Finish attempt ...</button>
    </aside>
  );
}

function ExamSession({ exam, setExam, onSubmit }) {
  const [now, setNow] = useState(Date.now());
  const [summary, setSummary] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const submitted = useRef(false);
  const remaining = Math.max(0, (exam.endsAt - now) / 1000);
  const idx = exam.idx;
  const q = Q_BY_ID[exam.ids[idx]];

  const submit = useCallback(auto => { if (submitted.current) return; submitted.current = true; onSubmit(auto); }, [onSubmit]);
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(t); }, []);
  useEffect(() => { if (remaining <= 0) submit(true); }, [remaining, submit]);

  const setIdx = i => { setExam({ ...exam, idx: i }); setSummary(false); window.scrollTo(0, 0); };
  const choose = v => setExam({ ...exam, answers: { ...exam.answers, [q.id]: v } });
  const toggleFlag = () => setExam({ ...exam, flagged: exam.flagged.includes(q.id) ? exam.flagged.filter(f => f !== q.id) : [...exam.flagged, q.id] });
  const unanswered = exam.ids.filter(id => !isAnswered(Q_BY_ID[id], exam.answers[id]));
  const openSummary = () => { setSummary(true); window.scrollTo(0, 0); };

  return (
    <div className="page exam-layout">
      <div className="exam-main">
        <div className="breadcrumb">Home  /  Assessment  /  {summary ? "Summary of attempt" : `Question ${idx + 1}`}</div>
        <div className="exam-topline">
          <span>Technical assessment · {exam.ids.length} questions</span>
          <span className="timer-text">Time left <strong className={remaining <= 60 ? "low" : ""}>{fmtTime(remaining)}</strong></span>
        </div>

        {!summary ? (
          <>
            <QuestionBlock num={idx + 1} q={q} status={isAnswered(q, exam.answers[q.id]) ? "Answer saved" : "Not yet answered"}
              flagged={exam.flagged.includes(q.id)} onFlag={toggleFlag}>
              <AnswerInput q={q} reveal={false} value={exam.answers[q.id]} onChange={choose} />
              {isChoice(q) && isAnswered(q, exam.answers[q.id]) && (
                <button type="button" className="linklike small" onClick={() => { const a = { ...exam.answers }; delete a[q.id]; setExam({ ...exam, answers: a }); }}>Clear my choice</button>
              )}
            </QuestionBlock>
            <div className="bottom-nav">
              <button className="btn btn-secondary" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>Previous page</button>
              <div className="bottom-right">
                {idx < exam.ids.length - 1 && <button className="btn btn-primary" onClick={() => setIdx(idx + 1)}>Next page</button>}
                <button className={`btn ${idx < exam.ids.length - 1 ? "btn-secondary" : "btn-primary"}`} onClick={openSummary}>Finish attempt ...</button>
              </div>
            </div>
          </>
        ) : (
          <>
            <h2 className="mt0">Summary of attempt</h2>
            <table className="generaltable">
              <thead><tr><th>Question</th><th>Status</th><th>Flag</th></tr></thead>
              <tbody>
                {exam.ids.map((id, i) => (
                  <tr key={id}>
                    <td><button className="linklike" onClick={() => setIdx(i)}>{i + 1}</button></td>
                    <td>{isAnswered(Q_BY_ID[id], exam.answers[id]) ? "Answer saved" : <strong>Not yet answered</strong>}</td>
                    <td>{exam.flagged.includes(id) ? "⚑ Flagged" : ""}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="summary-actions">
              <button className="btn btn-secondary" onClick={() => setIdx(exam.idx)}>Return to attempt</button>
              <p className="muted">Time left {fmtTime(remaining)}. This attempt must be submitted by the end of the time limit.</p>
              <button className="btn btn-primary" onClick={() => setConfirm(true)}>Submit all and finish</button>
            </div>
          </>
        )}
      </div>

      <QuizNav exam={exam} idx={idx} onPick={setIdx} remaining={remaining} showSummary={summary} onFinish={openSummary} />

      {confirm && (
        <Modal title="Submit all your answers and finish?" onClose={() => setConfirm(false)}
          actions={<><button className="btn btn-secondary" onClick={() => setConfirm(false)}>Cancel</button><button className="btn btn-primary" onClick={() => submit(false)}>Submit all and finish</button></>}>
          {unanswered.length ? <p>You have <strong>{unanswered.length} question{unanswered.length > 1 ? "s" : ""}</strong> not yet answered. These will be marked incorrect.</p> : <p>All questions have been answered.</p>}
          <p>Once you submit, you will no longer be able to change your answers for this attempt.</p>
        </Modal>
      )}
    </div>
  );
}

function ExamResult({ result, go, onNew }) {
  const { ids, answers, review, timeUsed, auto, startedAt } = result;
  const ok = id => isCorrect(Q_BY_ID[id], answers[id]);
  const unans = ids.filter(id => !isAnswered(Q_BY_ID[id], answers[id])).length;
  const correctIds = ids.filter(ok);
  const p = pct(correctIds.length, ids.length);
  const cats = byCategory(ids, ok);
  const [filter, setFilter] = useState("all");
  const level = p >= 85 ? "Excellent" : p >= 70 ? "Good" : p >= 50 ? "Developing" : "Needs improvement";
  const shown = ids.filter(id => filter === "all" || (filter === "wrong" ? !ok(id) : ok(id)));

  return (
    <div className="page">
      <PageHead crumbs={["Home", "Assessment", "Review"]} title="Attempt review" />
      {auto && <div className="notice"><p>The time limit was reached and your attempt was submitted automatically.</p></div>}
      <table className="generaltable info-table">
        <tbody>
          <tr><th scope="row">Started on</th><td>{fmtDate(startedAt)}</td></tr>
          <tr><th scope="row">State</th><td>Finished</td></tr>
          <tr><th scope="row">Completed on</th><td>{fmtDate(startedAt + timeUsed * 1000)}</td></tr>
          <tr><th scope="row">Time taken</th><td>{fmtDuration(timeUsed)}</td></tr>
          <tr><th scope="row">Marks</th><td>{correctIds.length.toFixed(2)} / {ids.length.toFixed(2)}</td></tr>
          <tr><th scope="row">Grade</th><td><strong>{p.toFixed(2)}</strong> out of 100.00</td></tr>
          <tr><th scope="row">Breakdown</th><td>{correctIds.length} correct · {ids.length - correctIds.length - unans} incorrect · {unans} not answered</td></tr>
          <tr><th scope="row">Feedback</th><td>{level}. {p >= 70 ? "Review any topics below 70% to strengthen your result." : "Use Practice mode on your weaker topics and read the explanations carefully."}</td></tr>
        </tbody>
      </table>
      <div className="btn-row">
        <button className="btn btn-primary" onClick={onNew}>New attempt</button>
        <button className="btn btn-secondary" onClick={() => go("dashboard")}>Dashboard</button>
      </div>

      <h2>Performance by topic</h2>
      <table className="generaltable">
        <thead><tr><th>Topic</th><th className="num">Questions</th><th className="num">Correct</th><th className="num">Score</th><th className="bar-col"></th></tr></thead>
        <tbody>
          {CATEGORIES.filter(c => cats[c.key].total).map(c => { const v = cats[c.key]; const cp = pct(v.correct, v.total); return (
            <tr key={c.key}><td>{c.code}. {c.name}</td><td className="num">{v.total}</td><td className="num">{v.correct}</td><td className="num">{cp}%</td><td className="bar-col"><Bar value={cp} /></td></tr>
          ); })}
        </tbody>
      </table>

      {review ? (
        <>
          <div className="row-between">
            <h2>Answers and explanations</h2>
            <label className="inline-select">Show
              <select className="input" value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="all">All questions</option><option value="wrong">Incorrect and unanswered</option><option value="right">Correct only</option>
              </select>
            </label>
          </div>
          {shown.map(id => { const q = Q_BY_ID[id]; const a = answers[id]; const c = ok(id); return (
            <QuestionBlock key={id} num={ids.indexOf(id) + 1} q={q} status={c ? "Correct" : isAnswered(q, a) ? "Incorrect" : "Not answered"}
              grade={`Mark ${c ? "1.00" : "0.00"} out of 1.00`} feedback={<Feedback q={q} a={a} />}>
              <AnswerInput q={q} reveal value={isAnswered(q, a) ? a : undefined} onChange={() => {}} />
            </QuestionBlock>
          ); })}
          {!shown.length && <p className="muted">No questions in this view.</p>}
        </>
      ) : <div className="notice"><p>Review of answers was not enabled for this attempt.</p></div>}
    </div>
  );
}

function Exam({ recordAnswer, addSession, go, setLocked }) {
  const [exam, setExamState] = useState(null);
  const [resumable, setResumable] = useState(() => loadJSON(EXAM_KEY, null));
  const [result, setResult] = useState(null);

  const setExam = e => { setExamState(e); saveJSON(EXAM_KEY, e); };
  useEffect(() => { setLocked(!!exam); }, [exam]);
  useEffect(() => () => setLocked(false), []);

  const submit = useCallback(auto => {
    const e = exam || resumable;
    const timeUsed = Math.min((Date.now() - e.startedAt) / 1000, e.durationMin * 60);
    const ok = id => isCorrect(Q_BY_ID[id], e.answers[id]);
    e.ids.forEach(id => recordAnswer(id, ok(id)));
    const correct = e.ids.filter(ok).length;
    addSession({ type: "Assessment", date: Date.now(), total: e.ids.length, correct, duration: Math.round(timeUsed), byCat: byCategory(e.ids, ok) });
    saveJSON(EXAM_KEY, null);
    setResumable(null);
    setExamState(null);
    setResult({ ...e, timeUsed, auto });
    window.scrollTo(0, 0);
  }, [exam, resumable, recordAnswer, addSession]);

  if (exam) return <ExamSession exam={exam} setExam={setExam} onSubmit={submit} />;
  if (result) return <ExamResult result={result} go={go} onNew={() => setResult(null)} />;
  return <ExamSetup
    resumable={resumable}
    onResume={() => { if (resumable.endsAt <= Date.now()) submit(true); else { setExam(resumable); setResumable(null); } }}
    onDiscard={() => { saveJSON(EXAM_KEY, null); setResumable(null); }}
    onStart={e => { setExam(e); setResumable(null); window.scrollTo(0, 0); }} />;
}

/* ---------------- Dashboard ---------------- */
function Dashboard({ progress, go, startPractice, resetProgress, toggleBookmark }) {
  const [confirm, setConfirm] = useState(false);
  const attempted = Object.keys(progress.attempts).filter(id => Q_BY_ID[id]);
  const correct = attempted.filter(id => progress.attempts[id].lastCorrect);
  const incorrect = attempted.filter(id => !progress.attempts[id].lastCorrect);
  const cats = byCategory(attempted, id => progress.attempts[id].lastCorrect);
  const bookmarks = progress.bookmarks.filter(id => Q_BY_ID[id]);

  return (
    <div className="page">
      <PageHead crumbs={["Home", "Dashboard"]} title="Dashboard">
        <p className="muted">Progress is stored in this browser. Figures use your most recent answer to each question.</p>
      </PageHead>

      <h2>Overview</h2>
      <table className="generaltable info-table">
        <tbody>
          <tr><th scope="row">Total questions available</th><td>{QUESTIONS.length}</td></tr>
          <tr><th scope="row">Questions completed</th><td>{attempted.length} ({pct(attempted.length, QUESTIONS.length)}% of the bank)</td></tr>
          <tr><th scope="row">Correct answers</th><td>{correct.length}</td></tr>
          <tr><th scope="row">Incorrect answers</th><td>{incorrect.length}{incorrect.length > 0 && <> · <button className="linklike" onClick={() => startPractice(shuffle(incorrect))}>Practise these again</button></>}</td></tr>
          <tr><th scope="row">Overall accuracy</th><td>{attempted.length ? `${pct(correct.length, attempted.length)}%` : "No answers yet"}</td></tr>
          <tr><th scope="row">Bookmarked questions</th><td>{bookmarks.length}</td></tr>
        </tbody>
      </table>

      <h2>Performance by topic</h2>
      <table className="generaltable">
        <thead><tr><th>Topic</th><th className="num">Completed</th><th className="num">Correct</th><th className="num">Accuracy</th><th className="bar-col"></th></tr></thead>
        <tbody>
          {CATEGORIES.map(c => { const v = cats[c.key]; const total = QUESTIONS.filter(q => q.category === c.key).length; const cp = pct(v.correct, v.total); return (
            <tr key={c.key}><td>{c.code}. {c.name}</td><td className="num">{v.total} / {total}</td><td className="num">{v.correct}</td><td className="num">{v.total ? `${cp}%` : "–"}</td><td className="bar-col">{v.total ? <Bar value={cp} /> : null}</td></tr>
          ); })}
        </tbody>
      </table>

      <h2>Recent sessions</h2>
      {progress.sessions.length ? (
        <table className="generaltable">
          <thead><tr><th>Date</th><th>Mode</th><th className="num">Questions</th><th className="num">Correct</th><th className="num">Score</th><th className="num">Time taken</th></tr></thead>
          <tbody>
            {progress.sessions.slice(0, 10).map((s, i) => (
              <tr key={i}><td>{fmtShort(s.date)}</td><td>{s.type}</td><td className="num">{s.total}</td><td className="num">{s.correct}</td><td className="num">{pct(s.correct, s.total)}%</td><td className="num">{fmtDuration(s.duration)}</td></tr>
            ))}
          </tbody>
        </table>
      ) : <p className="muted">No sessions yet. <button className="linklike" onClick={() => go("practice")}>Start practising</button></p>}

      <div className="row-between"><h2>Bookmarked questions</h2>{bookmarks.length > 0 && <button className="btn btn-secondary btn-sm" onClick={() => startPractice(bookmarks)}>Practise bookmarked questions</button>}</div>
      {bookmarks.length ? (
        <table className="generaltable">
          <thead><tr><th>Question</th><th>Topic</th><th>Level</th><th></th></tr></thead>
          <tbody>
            {bookmarks.map(id => { const q = Q_BY_ID[id]; return (
              <tr key={id}><td>{q.question.length > 140 ? q.question.slice(0, 140) + "…" : q.question}</td><td>{CAT_BY_KEY[q.category].short}</td><td>{q.difficulty}</td><td><button className="linklike" onClick={() => toggleBookmark(id)}>Remove</button></td></tr>
            ); })}
          </tbody>
        </table>
      ) : <p className="muted">Use "Bookmark question" during practice to save questions here.</p>}

      <hr />
      <button className="btn btn-secondary" onClick={() => setConfirm(true)}>Reset all progress</button>

      {confirm && (
        <Modal title="Reset all progress?" onClose={() => setConfirm(false)}
          actions={<><button className="btn btn-secondary" onClick={() => setConfirm(false)}>Cancel</button><button className="btn btn-primary" onClick={() => { resetProgress(); setConfirm(false); }}>Reset</button></>}>
          <p>This clears your answers, bookmarks and session history in this browser. It cannot be undone.</p>
        </Modal>
      )}
    </div>
  );
}

/* ---------------- Question bank ---------------- */
function Bank({ progress, toggleBookmark, startPractice }) {
  const [cat, setCat] = useState("");
  const [diff, setDiff] = useState("");
  const [type, setType] = useState("");
  const [query, setQuery] = useState("");
  const [showAns, setShowAns] = useState(false);
  const [open, setOpen] = useState({});

  const list = QUESTIONS.filter(q =>
    (!cat || q.category === cat) && (!diff || q.difficulty === diff) && (!type || q.type === type) &&
    (!query || (q.question + " " + (q.options || []).join(" ") + " " + (q.pairs || []).flat().join(" ") + " " + (q.steps || []).join(" ") + " " + q.explanation).toLowerCase().includes(query.toLowerCase())));

  return (
    <div className="page">
      <PageHead crumbs={["Home", "Question bank"]} title="Question bank">
        <p className="muted">Browse all {QUESTIONS.length} questions by topic, difficulty and format.</p>
      </PageHead>

      <div className="form-box filters">
        <label>Search<input className="input" placeholder="Words in the question, options or explanation" value={query} onChange={e => setQuery(e.target.value)} /></label>
        <label>Topic<select className="input" value={cat} onChange={e => setCat(e.target.value)}><option value="">All topics</option>{CATEGORIES.map(c => <option key={c.key} value={c.key}>{c.code}. {c.name}</option>)}</select></label>
        <label>Difficulty<select className="input" value={diff} onChange={e => setDiff(e.target.value)}><option value="">All levels</option>{DIFFICULTIES.map(d => <option key={d}>{d}</option>)}</select></label>
        <label>Format<select className="input" value={type} onChange={e => setType(e.target.value)}><option value="">All formats</option>{Object.entries(TYPE_LABELS).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
        <div className="filters-foot">
          <label className="check"><input type="checkbox" checked={showAns} onChange={e => setShowAns(e.target.checked)} />Show answers and explanations</label>
          <span className="muted">{list.length} questions</span>
          <button className="btn btn-primary btn-sm" disabled={!list.length} onClick={() => startPractice(list.map(q => q.id))}>Practise these questions</button>
        </div>
      </div>

      {list.map((q, n) => { const st = progress.attempts[q.id]; const bm = progress.bookmarks.includes(q.id); const isOpen = showAns || open[q.id]; return (
        <QuestionBlock key={q.id} num={n + 1} q={q} status={st ? (st.lastCorrect ? "Last attempt: correct" : "Last attempt: incorrect") : "Not attempted"}
          flagged={bm} onFlag={() => toggleBookmark(q.id)} flagText="Bookmark question"
          feedback={isOpen ? (
            <div className="outcome">
              <div className="fb-section"><div className="fb-label">Correct answer</div>{isChoice(q) ? <p>{optLabel(q, q.answer)}</p> : <CorrectAnswer q={q} a={null} />}</div>
              <Explanation q={q} a={undefined} showWrongNotes={false} />
            </div>
          ) : <button className="linklike que-show" onClick={() => setOpen({ ...open, [q.id]: true })}>Show answer and explanation</button>}>
          {isChoice(q)
            ? <ol className="bank-opts">{q.options.map((o, i) => <li key={i}><span className="answer-num">{q.type === "tf" ? "" : `${LETTERS[i].toLowerCase()}.`}</span> {o}</li>)}</ol>
            : q.type === "match"
              ? <table className="mini-table"><tbody>{q.pairs.map((p, i) => <tr key={i}><td>{p[0]}</td><td className="muted">?</td></tr>)}</tbody></table>
              : <ul className="bank-opts">{initialOrder(q).map(s => <li key={s}>{q.steps[s]}</li>)}</ul>}
        </QuestionBlock>
      ); })}
      {!list.length && <p className="muted">No questions match these filters.</p>}

      <div className="notice">
        <p className="small">To add questions, add entries to the question files in the source (src/questions1.js to questions5.js). Each entry has an id, topic, format, difficulty, question, the options and correct answer (or matching pairs / ordered steps), an explanation, and optionally a diagram and a step-by-step procedure. New questions appear automatically in every mode.</p>
      </div>
    </div>
  );
}

/* ---------------- App ---------------- */
function App() {
  const [route, setRoute] = useState("home");
  const [progress, setProgress] = useState(() => ({ ...emptyProgress(), ...loadJSON(STORE_KEY, {}) }));
  const [locked, setLocked] = useState(false);
  const [practiceIds, setPracticeIds] = useState(null);

  useEffect(() => saveJSON(STORE_KEY, progress), [progress]);

  const go = r => { setRoute(r); window.scrollTo(0, 0); };
  const recordAnswer = useCallback((id, correct) => setProgress(p => {
    const prev = p.attempts[id] || { tries: 0, correct: 0 };
    return { ...p, attempts: { ...p.attempts, [id]: { tries: prev.tries + 1, correct: prev.correct + (correct ? 1 : 0), lastCorrect: correct, last: Date.now() } } };
  }), []);
  const toggleBookmark = useCallback(id => setProgress(p => ({ ...p, bookmarks: p.bookmarks.includes(id) ? p.bookmarks.filter(b => b !== id) : [id, ...p.bookmarks] })), []);
  const addSession = useCallback(s => setProgress(p => ({ ...p, sessions: [s, ...p.sessions].slice(0, 50) })), []);
  const resetProgress = () => setProgress(emptyProgress());
  const startPractice = ids => { setPracticeIds(ids); go("practice"); };

  let page;
  if (route === "practice") page = <Practice progress={progress} recordAnswer={recordAnswer} toggleBookmark={toggleBookmark} addSession={addSession} go={go} initialIds={practiceIds} clearInitial={() => setPracticeIds(null)} />;
  else if (route === "exam") page = <Exam recordAnswer={recordAnswer} addSession={addSession} go={go} setLocked={setLocked} />;
  else if (route === "dashboard") page = <Dashboard progress={progress} go={go} startPractice={startPractice} resetProgress={resetProgress} toggleBookmark={toggleBookmark} />;
  else if (route === "bank") page = <Bank progress={progress} toggleBookmark={toggleBookmark} startPractice={startPractice} />;
  else page = <Welcome go={go} progress={progress} />;

  return (
    <>
      <Header route={route} go={go} locked={locked} />
      <main id="main">{page}</main>
      <footer className="footer">
        <div className="footer-inner">
          <div>Technical Assessment Portal · Assistant Technical Support Specialist · Version {APP_VERSION}</div>
          <div>Independent practice platform. Not an official publication of the Public Authority for Public Services.</div>
          <div>{locked ? "Navigation is disabled while an attempt is in progress." : `${QUESTIONS.length} questions · Progress is saved in this browser`}</div>
        </div>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
