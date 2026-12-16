import React, { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { createRoot } from "react-dom/client";
import { CATEGORIES, CORE_TOPICS, DIFFICULTIES, TYPE_LABELS, QUESTIONS, CAT_BY_KEY, Q_BY_ID } from "./data.js";
import { Figure } from "./figures.jsx";
import { AR } from "./ar.js";
import { TRACKS } from "./tracks.js";
import { COURSES } from "./courses.js";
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
  const mm = String(m).padStart(2, "0"), ss = String(s).padStart(2, "0");
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
function fmtDate(ts) {
  return new Date(ts).toLocaleString(undefined, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}
function byCategory(ids, isCorrect) {
  const out = {};
  CATEGORIES.forEach(c => (out[c.key] = { total: 0, correct: 0 }));
  ids.forEach(id => { const q = Q_BY_ID[id]; if (!q) return; out[q.category].total++; if (isCorrect(id)) out[q.category].correct++; });
  return out;
}

/* ---------------- Small UI pieces ---------------- */
function Icon({ name, size = 18 }) {
  const p = {
    bookmark: <path d="M6 3h12v18l-6-4-6 4z" />,
    bookmarkFill: <path d="M6 3h12v18l-6-4-6 4z" fill="currentColor" />,
    check: <path d="M5 12.5l4.5 4.5L19 7.5" />,
    x: <path d="M6 6l12 12M18 6L6 18" />,
    left: <path d="M15 5l-7 7 7 7" />,
    right: <path d="M9 5l7 7-7 7" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    flag: <path d="M5 21V4h11l-2 4 2 4H5" />,
    retry: <><path d="M4 12a8 8 0 1 0 2.4-5.7" /><path d="M4 4v5h5" /></>,
    book: <><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 19V5" /></>,
    clipboard: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4h6v3H9z" /><path d="M9 12h6M9 16h4" /></>,
    chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
    list: <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />,
    home: <path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
    map: <path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14" />,
    info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></>
  }[name];
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p}</svg>;
}

function Badge({ children, tone = "neutral" }) { return <span className={`badge badge-${tone}`}>{children}</span>; }
const diffTone = d => (d === "Beginner" ? "green" : d === "Intermediate" ? "amber" : "red");

function QuestionMeta({ q }) {
  return (
    <div className="meta">
      <Badge tone="navy">{CAT_BY_KEY[q.category].name}</Badge>
      <Badge tone={diffTone(q.difficulty)}>{q.difficulty}</Badge>
      <Badge>{TYPE_LABELS[q.type]}</Badge>
    </div>
  );
}

function Explanation({ q, a, showWrongNotes = true }) {
  const correct = isCorrect(q, a);
  const sel = isChoice(q) ? a : undefined;
  return (
    <>
      <p><strong>Explanation: </strong>{q.explanation}</p>
      {q.wrong && !correct && sel !== undefined && q.wrong[sel] && <p className="why-wrong"><strong>Why your answer is not correct: </strong>{q.wrong[sel]}</p>}
      {showWrongNotes && q.wrong && Object.keys(q.wrong).filter(k => +k !== sel).length > 0 && (
        <details className="other-notes">
          <summary>Why the other options are incorrect</summary>
          <ul>{Object.entries(q.wrong).filter(([k]) => +k !== sel).map(([k, v]) => <li key={k}><strong>{q.type === "tf" ? q.options[k] : LETTERS[k]}:</strong> {v}</li>)}</ul>
        </details>
      )}
      {q.procedure && (
        <div className="procedure">
          <strong>Step-by-step procedure</strong>
          <ol>{q.procedure.map((st, i) => <li key={i}>{st}</li>)}</ol>
        </div>
      )}
      <ArabicHelp key={q.id} q={q} />
    </>
  );
}

// On-demand Arabic version of the question and explanation, to help understanding.
function ArabicHelp({ q }) {
  const [open, setOpen] = useState(false);
  const ar = AR[q.id];
  if (!ar) return null;
  return (
    <div className="ar-help">
      <button type="button" className="ar-toggle" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {open ? "Hide Arabic" : "Show in Arabic"} <span lang="ar" dir="rtl">{open ? "إخفاء العربية" : "عرض بالعربية"}</span>
      </button>
      {open && (
        <div className="ar-box" lang="ar" dir="rtl">
          <p><strong>السؤال: </strong>{ar.q}</p>
          <p><strong>الشرح: </strong>{ar.e}</p>
        </div>
      )}
    </div>
  );
}

function Bar({ value, tone }) {
  const t = tone || (value >= 70 ? "good" : value >= 50 ? "mid" : "low");
  return <div className="bar"><div className={`bar-fill bar-${t}`} style={{ width: `${value}%` }} /></div>;
}

function Modal({ title, children, actions, onClose }) {
  useEffect(() => {
    const h = e => e.key === "Escape" && onClose && onClose();
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  }, [onClose]);
  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onClick={e => e.stopPropagation()}>
        <h3>{title}</h3>
        <div className="modal-body">{children}</div>
        <div className="modal-actions">{actions}</div>
      </div>
    </div>
  );
}

function Chips({ options, value, onChange, all = "All" }) {
  // multi-select chips; empty array = all
  const toggle = k => onChange(value.includes(k) ? value.filter(v => v !== k) : [...value, k]);
  return (
    <div className="chips">
      <button type="button" className={`chip ${value.length === 0 ? "on" : ""}`} onClick={() => onChange([])}>{all}</button>
      {options.map(o => (
        <button type="button" key={o.key} className={`chip ${value.includes(o.key) ? "on" : ""}`} onClick={() => toggle(o.key)}>{o.label}</button>
      ))}
    </div>
  );
}

/* ---------------- Header / nav ---------------- */
const NAV = [
  { key: "home", label: "Home", icon: "home" },
  { key: "learn", label: "Learning Path", icon: "map" },
  { key: "practice", label: "Practice", icon: "book" },
  { key: "exam", label: "Assessment", icon: "clipboard" },
  { key: "dashboard", label: "Dashboard", icon: "chart" },
  { key: "bank", label: "Question Bank", icon: "list" }
];

function Header({ route, go, locked }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <button className="brand" onClick={() => !locked && go("home")} aria-label="Home">
          <div className="logo-slot" title="Place the organization's official logo here">LOGO</div>
          <div className="brand-text">
            <span className="brand-title">Technical Assessment</span>
            <span className="brand-sub">Assistant Technical Support Specialist</span>
          </div>
        </button>
        <nav className="nav">
          {NAV.map(n => (
            <button key={n.key} title={n.label} aria-label={n.label} disabled={locked} className={`nav-link ${route === n.key ? "active" : ""}`} onClick={() => go(n.key)}>
              <Icon name={n.icon} size={16} /><span>{n.label}</span>
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}

/* ---------------- Welcome ---------------- */
function Welcome({ go, progress }) {
  const done = Object.keys(progress.attempts).length;
  return (
    <div className="page">
      <section className="hero">
        <div className="hero-logo">
          <div className="logo-slot logo-lg">Official Logo</div>
        </div>
        <p className="eyebrow">Public Authority for Public Services</p>
        <h1>Welcome to the Technical Assessment</h1>
        <p className="lead">
          You are invited to complete the technical assessment as part of the recruitment and selection process for the
          position of <strong>Assistant Technical Support Specialist</strong> at the Public Authority for Public Services.
        </p>
        <div className="hero-actions">
          <button className="btn btn-primary btn-lg" onClick={() => go("practice")}><Icon name="book" />Start Practice</button>
          <button className="btn btn-gold btn-lg" onClick={() => go("exam")}><Icon name="clipboard" />Start Assessment</button>
        </div>
        {done > 0 && <p className="hero-note">You have practised {done} of {QUESTIONS.length} questions. <button className="link" onClick={() => go("dashboard")}>View your progress</button></p>}
      </section>

      <section className="card learn-promo">
        <div>
          <p className="card-label">New</p>
          <h2>Learning Path: seven steps to an IT support role</h2>
          <p className="muted">IT fundamentals, Microsoft 365 and Google Workspace, networking, ticketing systems, communication, remote-support tools, and a portfolio with ready templates.</p>
        </div>
        <button className="btn btn-primary" onClick={() => go("learn")}><Icon name="map" />Open the Learning Path</button>
      </section>

      <div className="grid-3">
        <div className="card">
          <p className="card-label">Position</p>
          <h3>Assistant Technical Support Specialist</h3>
          <p className="muted">Public Authority for Public Services, Sultanate of Oman</p>
        </div>
        <div className="card">
          <p className="card-label">Question bank</p>
          <h3>{QUESTIONS.length} questions</h3>
          <p className="muted">{CATEGORIES.length} technical areas, three difficulty levels, seven formats including diagrams, matching and ordering.</p>
        </div>
        <div className="card">
          <p className="card-label">Two ways to prepare</p>
          <h3>Practice and Assessment</h3>
          <p className="muted">Learn with instant feedback, then test yourself under timed conditions.</p>
        </div>
      </div>

      <div className="grid-2">
        <section className="card">
          <h2>About the assessment</h2>
          <p>
            This assessment measures the practical knowledge expected of an entry-level technical support professional:
            understanding computer hardware and Windows, diagnosing network problems, protecting the organization against
            cyber threats, supporting Microsoft Office users, and communicating clearly with colleagues who need help.
          </p>
          <ul className="topic-list">
            {CATEGORIES.map(c => <li key={c.key}><span className="code">{c.code}</span>{c.name}</li>)}
          </ul>
        </section>
        <section className="card">
          <h2>General instructions</h2>
          <ol className="instructions">
            <li><strong>Practice Mode</strong> shows one question at a time. After you answer, you immediately see whether you were right, the correct answer and an explanation.</li>
            <li>Bookmark questions you want to revisit, and retry the ones you answered incorrectly.</li>
            <li><strong>Assessment Mode</strong> selects random questions and runs a countdown timer. Correct answers are not shown during the assessment.</li>
            <li>You can move between questions, flag them, and review your answers before submitting. The assessment submits automatically when time runs out.</li>
            <li>Each question has exactly one correct answer.</li>
            <li>Your progress is saved in this browser only. Clearing browser data will reset it.</li>
          </ol>
        </section>
      </div>

      <section className="card">
        <h2>Recommended preparation</h2>
        <p>Focus first on the core skills of an entry-level support role:</p>
        <ul className="instructions">
          <li><strong>Technical support basics:</strong> hardware and software problems, printers, internet and email issues.</li>
          <li><strong>Networking basics:</strong> IP addressing, DNS, DHCP, switches and routers, and commands such as ipconfig, ping and nslookup.</li>
          <li><strong>Accounts and permissions:</strong> Active Directory, user accounts, lockouts, security groups and folder permissions.</li>
          <li><strong>Step-by-step problem handling:</strong> ask the right questions, identify the cause before applying a fix, then verify and document.</li>
        </ul>
        <button className="btn btn-outline" onClick={() => go("practice")}>Practise the core topics</button>
      </section>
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
      <div className="page-head">
        <h1>Practice Mode</h1>
        <p className="lead-sm">Learn at your own pace. You get instant feedback and a detailed explanation after every answer.</p>
      </div>
      <div className="card setup">
        <div className="field">
          <label>Questions to include</label>
          <div className="seg">
            {[["all", "All questions"], ["unanswered", "Not yet attempted"], ["incorrect", `Answered incorrectly (${incorrectCount})`], ["bookmarked", `Bookmarked (${progress.bookmarks.length})`]].map(([k, l]) => (
              <button key={k} className={`seg-btn ${source === k ? "on" : ""}`} onClick={() => setSource(k)}>{l}</button>
            ))}
          </div>
        </div>
        <div className="field">
          <label>Topics</label>
          <Chips options={CATEGORIES.map(c => ({ key: c.key, label: c.name }))} value={cats} onChange={setCats} all="All topics" />
          <div className="core-row">
            <button type="button" className="btn btn-outline btn-sm" onClick={() => setCats(CORE_TOPICS)}>Select core review topics</button>
            <span className="muted small">Hardware and software, helpdesk and printers, networking (IP, DNS, DHCP, switches, routers), Windows accounts and permissions, and troubleshooting scenarios.</span>
          </div>
        </div>
        <div className="field">
          <label>Question format</label>
          <Chips options={Object.entries(TYPE_LABELS).map(([k, l]) => ({ key: k, label: l }))} value={types} onChange={setTypes} all="All formats" />
        </div>
        <div className="field">
          <label>Difficulty</label>
          <Chips options={DIFFICULTIES.map(d => ({ key: d, label: d }))} value={diffs} onChange={setDiffs} all="All levels" />
        </div>
        <div className="field">
          <label>Order</label>
          <div className="seg">
            <button className={`seg-btn ${order === "level" ? "on" : ""}`} onClick={() => setOrder("level")}>Beginner → Advanced</button>
            <button className={`seg-btn ${order === "shuffle" ? "on" : ""}`} onClick={() => setOrder("shuffle")}>Random</button>
            <button className={`seg-btn ${order === "seq" ? "on" : ""}`} onClick={() => setOrder("seq")}>By topic</button>
          </div>
        </div>
        <div className="setup-foot">
          <span className="muted"><strong className="num">{pool.length}</strong> questions match your selection</span>
          <button className="btn btn-primary" disabled={!pool.length} onClick={() => onStart(arrange().map(q => q.id))}>
            Begin practice <Icon name="right" />
          </button>
        </div>
      </div>
    </div>
  );
}

function PracticeSession({ ids, progress, recordAnswer, toggleBookmark, onFinish }) {
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({}); // id -> submitted answer (this session)
  const [drafts, setDrafts] = useState({});   // id -> in-progress answer for matching/ordering
  const [startedAt] = useState(Date.now());
  const q = Q_BY_ID[ids[idx]];
  const sel = answers[q.id];
  const answered = sel !== undefined;
  const correct = answered && isCorrect(q, sel);
  const bookmarked = progress.bookmarks.includes(q.id);
  const answeredCount = Object.keys(answers).length;
  const correctCount = Object.entries(answers).filter(([id, a]) => isCorrect(Q_BY_ID[id], a)).length;
  const choice = isChoice(q);

  const submit = a => {
    if (answered) return;
    setAnswers(x => ({ ...x, [q.id]: a }));
    recordAnswer(q.id, isCorrect(q, a));
  };
  const retry = () => {
    setAnswers(a => { const n = { ...a }; delete n[q.id]; return n; });
    setDrafts(d => { const n = { ...d }; delete n[q.id]; return n; });
  };
  const finish = () => onFinish({ answers, ids, startedAt });
  const draft = drafts[q.id];
  const canCheck = q.type === "order" ? true : isAnswered(q, draft);

  useEffect(() => {
    const h = e => {
      if (["INPUT", "SELECT"].includes(e.target.tagName)) return;
      if (choice && !answered && ["1", "2", "3", "4"].includes(e.key)) { const i = +e.key - 1; if (i < q.options.length) submit(i); }
      if (e.key === "ArrowRight" && idx < ids.length - 1) setIdx(idx + 1);
      if (e.key === "ArrowLeft" && idx > 0) setIdx(idx - 1);
    };
    window.addEventListener("keydown", h); return () => window.removeEventListener("keydown", h);
  });

  return (
    <div className="page narrow">
      <div className="session-bar">
        <div>
          <span className="muted">Practice</span>
          <strong> Question {idx + 1} of {ids.length}</strong>
        </div>
        <div className="session-stats">
          <span className="stat-pill good"><Icon name="check" size={14} />{correctCount}</span>
          <span className="stat-pill bad"><Icon name="x" size={14} />{answeredCount - correctCount}</span>
          <button className="btn btn-ghost btn-sm" onClick={finish}>End session</button>
        </div>
      </div>
      <div className="progress"><div className="progress-fill" style={{ width: `${pct(idx + 1, ids.length)}%` }} /></div>

      <article className="card question-card">
        <div className="q-top">
          <QuestionMeta q={q} />
          <button className={`icon-btn ${bookmarked ? "on" : ""}`} onClick={() => toggleBookmark(q.id)} aria-pressed={bookmarked} title={bookmarked ? "Remove bookmark" : "Bookmark for later review"}>
            <Icon name={bookmarked ? "bookmarkFill" : "bookmark"} /> <span>{bookmarked ? "Bookmarked" : "Bookmark"}</span>
          </button>
        </div>
        {q.figure && <Figure name={q.figure} />}
        <h2 className={`q-text ${q.question.length > 300 ? "q-long" : ""}`}>{q.question}</h2>
        <AnswerInput q={q} mode="practice" reveal={answered}
          value={answered ? sel : (choice ? undefined : draft)}
          onChange={v => (choice ? submit(v) : setDrafts(d => ({ ...d, [q.id]: v })))} />
        {!choice && !answered && (
          <div className="check-row">
            <button className="btn btn-primary" disabled={!canCheck} onClick={() => submit(q.type === "order" ? (draft || initialOrder(q)) : draft)}>Check answer</button>
            {!canCheck && <span className="muted small">Complete every row to check your answer.</span>}
          </div>
        )}

        {answered && (
          <div className={`feedback ${correct ? "fb-good" : "fb-bad"}`}>
            <div className="fb-head">
              <Icon name={correct ? "check" : "x"} />
              <strong>{correct ? "Correct" : "Incorrect"}</strong>
              {!correct && choice && <span>The correct answer is <strong>{optLabel(q, q.answer)}</strong></span>}
            </div>
            {!correct && !choice && <div className="fb-correct"><strong>Correct answer</strong><CorrectAnswer q={q} a={sel} /></div>}
            <Explanation q={q} a={sel} />
            {!correct && <button className="btn btn-ghost btn-sm" onClick={retry}><Icon name="retry" size={16} />Try this question again</button>}
          </div>
        )}
        {!answered && choice && <p className="hint">Select an answer to see feedback. Tip: keys 1 to 4 choose an option, arrow keys move between questions.</p>}
      </article>

      <div className="nav-row">
        <button className="btn btn-outline" disabled={idx === 0} onClick={() => setIdx(idx - 1)}><Icon name="left" />Previous</button>
        {idx < ids.length - 1
          ? <button className="btn btn-primary" onClick={() => setIdx(idx + 1)}>Next<Icon name="right" /></button>
          : <button className="btn btn-gold" onClick={finish}>Finish practice</button>}
      </div>
    </div>
  );
}

function PracticeSummary({ result, onRetryIncorrect, onNew, go }) {
  const { answers, ids } = result;
  const answeredIds = Object.keys(answers);
  const correct = answeredIds.filter(id => isCorrect(Q_BY_ID[id], answers[id]));
  const wrong = answeredIds.filter(id => !isCorrect(Q_BY_ID[id], answers[id]));
  const p = pct(correct.length, answeredIds.length);
  return (
    <div className="page narrow">
      <div className="card result-hero">
        <p className="card-label">Practice session complete</p>
        <div className="big-score">{p}%</div>
        <p className="lead-sm">{correct.length} correct out of {answeredIds.length} answered{answeredIds.length < ids.length ? ` (${ids.length - answeredIds.length} skipped)` : ""}.</p>
        <div className="hero-actions">
          {wrong.length > 0 && <button className="btn btn-primary" onClick={() => onRetryIncorrect(wrong)}><Icon name="retry" />Retry {wrong.length} incorrect</button>}
          <button className="btn btn-outline" onClick={onNew}>New practice session</button>
          <button className="btn btn-ghost" onClick={() => go("dashboard")}>Go to dashboard</button>
        </div>
      </div>
      {wrong.length > 0 && (
        <div className="card">
          <h2>Questions to review</h2>
          <div className="review-list">
            {wrong.map(id => { const q = Q_BY_ID[id]; return <ReviewItem key={id} q={q} a={answers[id]} />; })}
          </div>
        </div>
      )}
    </div>
  );
}

function ReviewItem({ q, a, num }) {
  const ok = isCorrect(q, a);
  return (
    <div className={`review-item ${ok ? "ri-good" : "ri-bad"}`}>
      <div className="row-between"><QuestionMeta q={q} /><span className={`stat-pill ${ok ? "good" : "bad"}`}><Icon name={ok ? "check" : "x"} size={14} />{ok ? "Correct" : isAnswered(q, a) ? "Incorrect" : "Unanswered"}</span></div>
      {q.figure && <Figure name={q.figure} />}
      <p className="rq">{num && <span className="muted">Q{num}. </span>}{q.question}</p>
      {isChoice(q) ? (
        <>
          {!ok && isAnswered(q, a) && <p className="ra bad">Your answer: {optLabel(q, a)}</p>}
          <p className="ra good">Correct answer: {optLabel(q, q.answer)}</p>
        </>
      ) : <CorrectAnswer q={q} a={isAnswered(q, a) ? a : null} />}
      <div className="explain"><Explanation q={q} a={a} /></div>
    </div>
  );
}

function Practice({ progress, recordAnswer, toggleBookmark, addSession, go, setLocked, initialIds, clearInitial }) {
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
  return <PracticeSetup progress={progress} onStart={list => { setIds(list); setKey(k => k + 1); }} />;
}


function ExamSetup({ onStart, resumable, onResume, onDiscard }) {
  const [count, setCount] = useState(20);
  const [custom, setCustom] = useState("");
  const [minutes, setMinutes] = useState(null);
  const [cats, setCats] = useState([]);
  const [diffs, setDiffs] = useState([]);
  const [review, setReview] = useState(true);

  const pool = QUESTIONS.filter(q => (!cats.length || cats.includes(q.category)) && (!diffs.length || diffs.includes(q.difficulty)));
  const n = Math.min(custom ? Math.max(1, parseInt(custom, 10) || 0) : count, pool.length);
  const mins = minutes ?? Math.max(5, Math.ceil(pool.length ? n * 1.5 : 0));

  const start = () => {
    // balanced random selection: round-robin across categories so topics are fairly represented
    const groups = {};
    shuffle(pool).forEach(q => (groups[q.category] = groups[q.category] || []).push(q));
    const keys = shuffle(Object.keys(groups));
    const picked = [];
    while (picked.length < n) { for (const k of keys) { if (picked.length >= n) break; if (groups[k].length) picked.push(groups[k].pop()); } }
    onStart({ ids: shuffle(picked).map(q => q.id), answers: {}, flagged: [], startedAt: Date.now(), endsAt: Date.now() + mins * 60000, durationMin: mins, review, idx: 0 });
  };

  return (
    <div className="page">
      <div className="page-head">
        <h1>Assessment Mode</h1>
        <p className="lead-sm">A timed test with randomly selected questions. Answers and explanations are shown only after submission.</p>
      </div>
      {resumable && (
        <div className="card notice">
          <div><strong>You have an assessment in progress.</strong><p className="muted">{Object.keys(resumable.answers).length} of {resumable.ids.length} answered, {fmtTime((resumable.endsAt - Date.now()) / 1000)} remaining.</p></div>
          <div className="row-gap"><button className="btn btn-primary" onClick={onResume}>Resume</button><button className="btn btn-ghost" onClick={onDiscard}>Discard</button></div>
        </div>
      )}
      <div className="grid-2 setup-grid">
        <div className="card setup">
          <div className="field">
            <label>Number of questions</label>
            <div className="seg">
              {[10, 20, 30, 50].map(c => <button key={c} className={`seg-btn ${!custom && count === c ? "on" : ""}`} onClick={() => { setCount(c); setCustom(""); setMinutes(null); }}>{c}</button>)}
              <input className="input input-sm" type="number" min="1" max={pool.length} placeholder="Custom" value={custom} onChange={e => { setCustom(e.target.value); setMinutes(null); }} aria-label="Custom number of questions" />
            </div>
          </div>
          <div className="field">
            <label>Time limit (minutes)</label>
            <div className="row-gap">
              <input className="input input-sm" type="number" min="1" max="240" value={mins} onChange={e => setMinutes(Math.max(1, parseInt(e.target.value, 10) || 1))} />
              <span className="muted small">Default is about 1.5 minutes per question.</span>
            </div>
          </div>
          <div className="field">
            <label>Topics</label>
            <Chips options={CATEGORIES.map(c => ({ key: c.key, label: c.short }))} value={cats} onChange={setCats} all="All topics" />
          </div>
          <div className="field">
            <label>Difficulty</label>
            <Chips options={DIFFICULTIES.map(d => ({ key: d, label: d }))} value={diffs} onChange={setDiffs} all="Mixed" />
          </div>
          <label className="check">
            <input type="checkbox" checked={review} onChange={e => setReview(e.target.checked)} />
            <span>Enable answer review with explanations after submission</span>
          </label>
          <div className="setup-foot">
            <span className="muted"><strong className="num">{n}</strong> questions, <strong className="num">{mins}</strong> minutes</span>
            <button className="btn btn-gold" disabled={!n} onClick={start}>Start assessment <Icon name="right" /></button>
          </div>
        </div>
        <div className="card">
          <h2>Before you begin</h2>
          <ul className="instructions">
            <li>Questions are drawn at random and balanced across the selected topics.</li>
            <li>The timer starts as soon as you begin. When it reaches zero, your answers are submitted automatically.</li>
            <li>Use the question map to jump between questions. Flag any question you want to revisit.</li>
            <li>Before submitting, a review screen lists unanswered and flagged questions.</li>
            <li>Correct answers are not revealed during the assessment.</li>
            <li>If you close the page, you can resume the assessment while time remains.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function ExamSession({ exam, setExam, onSubmit }) {
  const [now, setNow] = useState(Date.now());
  const [showReview, setShowReview] = useState(false);
  const [confirm, setConfirm] = useState(false);
  const submitted = useRef(false);
  const remaining = Math.max(0, (exam.endsAt - now) / 1000);
  const idx = exam.idx;
  const q = Q_BY_ID[exam.ids[idx]];
  const answeredN = exam.ids.filter(id => isAnswered(Q_BY_ID[id], exam.answers[id])).length;

  const submit = useCallback(auto => { if (submitted.current) return; submitted.current = true; onSubmit(auto); }, [onSubmit]);

  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 500); return () => clearInterval(t); }, []);
  useEffect(() => { if (remaining <= 0) submit(true); }, [remaining, submit]);

  const setIdx = i => setExam({ ...exam, idx: i });
  const choose = v => setExam({ ...exam, answers: { ...exam.answers, [q.id]: v } });
  const toggleFlag = () => setExam({ ...exam, flagged: exam.flagged.includes(q.id) ? exam.flagged.filter(f => f !== q.id) : [...exam.flagged, q.id] });
  const unanswered = exam.ids.filter(id => !isAnswered(Q_BY_ID[id], exam.answers[id]));
  const lowTime = remaining <= 60;

  return (
    <div className="page exam-layout">
      <div className="exam-main">
        <div className="session-bar sticky">
          <div><span className="muted">Assessment</span><strong> Question {idx + 1} of {exam.ids.length}</strong></div>
          <div className={`timer ${lowTime ? "timer-low" : ""}`} role="timer" aria-live="off"><Icon name="clock" size={16} />{fmtTime(remaining)}</div>
        </div>
        <div className="progress"><div className="progress-fill" style={{ width: `${pct(answeredN, exam.ids.length)}%` }} /></div>
        <p className="small muted progress-label">{answeredN} of {exam.ids.length} answered</p>

        {!showReview ? (
          <>
            <article className="card question-card">
              <div className="q-top">
                <QuestionMeta q={q} />
                <button className={`icon-btn ${exam.flagged.includes(q.id) ? "on-flag" : ""}`} onClick={toggleFlag}><Icon name="flag" /><span>{exam.flagged.includes(q.id) ? "Flagged" : "Flag for review"}</span></button>
              </div>
              {q.figure && <Figure name={q.figure} />}
              <h2 className={`q-text ${q.question.length > 300 ? "q-long" : ""}`}>{q.question}</h2>
              <AnswerInput q={q} mode="exam" reveal={false} value={exam.answers[q.id]} onChange={choose} />
            </article>
            <div className="nav-row">
              <button className="btn btn-outline" disabled={idx === 0} onClick={() => setIdx(idx - 1)}><Icon name="left" />Previous</button>
              {idx < exam.ids.length - 1
                ? <button className="btn btn-primary" onClick={() => setIdx(idx + 1)}>Next<Icon name="right" /></button>
                : <button className="btn btn-gold" onClick={() => setShowReview(true)}>Review answers</button>}
            </div>
          </>
        ) : (
          <div className="card">
            <h2>Review before submission</h2>
            <p className="muted">Select a question to return to it. Answers remain hidden until you submit.</p>
            <div className="review-summary">
              <div><span className="num">{answeredN}</span><span>Answered</span></div>
              <div><span className="num">{unanswered.length}</span><span>Unanswered</span></div>
              <div><span className="num">{exam.flagged.length}</span><span>Flagged</span></div>
            </div>
            <div className="review-table">
              {exam.ids.map((id, i) => { const qq = Q_BY_ID[id]; const a = exam.answers[id]; return (
                <button key={id} className="review-row" onClick={() => { setShowReview(false); setIdx(i); }}>
                  <span className="rr-num">{i + 1}</span>
                  <span className="rr-q">{qq.question}</span>
                  <span className="rr-a">{!isAnswered(qq, a) ? <Badge tone="red">Unanswered</Badge> : <Badge tone="navy">{isChoice(qq) ? (qq.type === "tf" ? qq.options[a] : LETTERS[a]) : "Answered"}</Badge>}{exam.flagged.includes(id) && <Badge tone="amber">Flagged</Badge>}</span>
                </button>
              ); })}
            </div>
            <div className="nav-row">
              <button className="btn btn-outline" onClick={() => setShowReview(false)}><Icon name="left" />Back to questions</button>
              <button className="btn btn-gold" onClick={() => setConfirm(true)}>Submit assessment</button>
            </div>
          </div>
        )}
      </div>

      <aside className="exam-side card">
        <h3>Question map</h3>
        <div className="qmap">
          {exam.ids.map((id, i) => (
            <button key={id} onClick={() => { setShowReview(false); setIdx(i); }}
              className={`qmap-btn ${isAnswered(Q_BY_ID[id], exam.answers[id]) ? "answered" : ""} ${i === idx && !showReview ? "current" : ""} ${exam.flagged.includes(id) ? "flagged" : ""}`}
              aria-label={`Question ${i + 1}`}>{i + 1}</button>
          ))}
        </div>
        <div className="legend">
          <span><i className="lg lg-answered" />Answered</span>
          <span><i className="lg lg-flag" />Flagged</span>
          <span><i className="lg" />Not answered</span>
        </div>
        <button className="btn btn-outline btn-block" onClick={() => setShowReview(true)}>Review all answers</button>
        <button className="btn btn-gold btn-block" onClick={() => setConfirm(true)}>Submit assessment</button>
      </aside>

      {confirm && (
        <Modal title="Submit your assessment?" onClose={() => setConfirm(false)}
          actions={<><button className="btn btn-ghost" onClick={() => setConfirm(false)}>Keep working</button><button className="btn btn-gold" onClick={() => submit(false)}>Submit now</button></>}>
          {unanswered.length ? <p>You have <strong>{unanswered.length} unanswered</strong> question{unanswered.length > 1 ? "s" : ""}. Unanswered questions are marked incorrect.</p> : <p>All questions are answered.</p>}
          <p className="muted">You cannot change your answers after submission.</p>
        </Modal>
      )}
    </div>
  );
}

function ExamResult({ result, go, onNew }) {
  const { ids, answers, review, timeUsed, auto } = result;
  const ok = id => isCorrect(Q_BY_ID[id], answers[id]);
  const unans = ids.filter(id => !isAnswered(Q_BY_ID[id], answers[id])).length;
  const correctIds = ids.filter(ok);
  const p = pct(correctIds.length, ids.length);
  const cats = byCategory(ids, ok);
  const [filter, setFilter] = useState("all");
  const level = p >= 85 ? ["Excellent", "Outstanding performance. You show strong command of the material."] :
    p >= 70 ? ["Good", "Solid performance. Review the topics below 70% to strengthen your result."] :
    p >= 50 ? ["Developing", "You have a foundation. Use Practice Mode on your weaker topics."] :
    ["Needs improvement", "Focus on Practice Mode and read the explanations carefully before retaking."];
  const shown = ids.filter(id => filter === "all" || (filter === "wrong" ? !ok(id) : ok(id)));

  return (
    <div className="page narrow">
      <div className="card result-hero">
        <p className="card-label">{auto ? "Time expired: assessment submitted automatically" : "Assessment submitted"}</p>
        <div className="score-ring" style={{ "--p": p }}><div><span className="big-score">{p}%</span><span className="muted small">{correctIds.length} / {ids.length} correct</span></div></div>
        <h2 className="level">{level[0]}</h2>
        <p className="lead-sm">{level[1]}</p>
        <div className="result-stats">
          <div><span className="num">{correctIds.length}</span><span>Correct</span></div>
          <div><span className="num">{ids.length - correctIds.length - unans}</span><span>Incorrect</span></div>
          <div><span className="num">{unans}</span><span>Unanswered</span></div>
          <div><span className="num">{fmtTime(timeUsed)}</span><span>Time used</span></div>
        </div>
        <div className="hero-actions">
          <button className="btn btn-gold" onClick={onNew}>New assessment</button>
          <button className="btn btn-outline" onClick={() => go("dashboard")}>View dashboard</button>
        </div>
      </div>

      <div className="card">
        <h2>Performance by category</h2>
        <div className="cat-table">
          {CATEGORIES.filter(c => cats[c.key].total).map(c => { const v = cats[c.key]; const cp = pct(v.correct, v.total); return (
            <div key={c.key} className="cat-row">
              <span className="cat-name"><span className="code">{c.code}</span>{c.name}</span>
              <Bar value={cp} />
              <span className="cat-val">{v.correct}/{v.total} <strong>{cp}%</strong></span>
            </div>
          ); })}
        </div>
      </div>

      {review ? (
        <div className="card">
          <div className="row-between">
            <h2>Answer review</h2>
            <div className="seg">
              {[["all", "All"], ["wrong", "Incorrect"], ["right", "Correct"]].map(([k, l]) => <button key={k} className={`seg-btn ${filter === k ? "on" : ""}`} onClick={() => setFilter(k)}>{l}</button>)}
            </div>
          </div>
          <div className="review-list">
            {shown.map(id => <ReviewItem key={id} q={Q_BY_ID[id]} a={answers[id]} num={ids.indexOf(id) + 1} />)}
            {!shown.length && <p className="muted">No questions in this view.</p>}
          </div>
        </div>
      ) : (
        <div className="card notice"><Icon name="info" /><p>Answer review was disabled for this assessment. Enable it in the setup screen to see explanations after submitting.</p></div>
      )}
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
    const cats = byCategory(e.ids, ok);
    addSession({ type: "Assessment", date: Date.now(), total: e.ids.length, correct, duration: Math.round(timeUsed), byCat: cats });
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
  const accuracy = pct(correct.length, attempted.length);

  const cards = [
    ["Total questions", QUESTIONS.length, "in the question bank"],
    ["Questions completed", attempted.length, `${pct(attempted.length, QUESTIONS.length)}% of the bank`],
    ["Correct answers", correct.length, "latest attempt per question"],
    ["Incorrect answers", incorrect.length, "ready to retry"],
    ["Overall accuracy", `${accuracy}%`, attempted.length ? "across completed questions" : "no answers yet"],
    ["Bookmarked", bookmarks.length, "saved for review"]
  ];

  return (
    <div className="page">
      <div className="page-head row-between">
        <div><h1>Dashboard</h1><p className="lead-sm">Your progress is stored in this browser.</p></div>
        <div className="row-gap">
          {incorrect.length > 0 && <button className="btn btn-primary" onClick={() => startPractice(shuffle(incorrect))}><Icon name="retry" />Retry incorrect</button>}
          <button className="btn btn-ghost" onClick={() => setConfirm(true)}>Reset progress</button>
        </div>
      </div>

      <div className="stat-grid">
        {cards.map(([l, v, s]) => <div key={l} className="card stat"><span className="card-label">{l}</span><span className="stat-val">{v}</span><span className="muted small">{s}</span></div>)}
      </div>

      <div className="grid-2">
        <section className="card">
          <h2>Performance by topic</h2>
          <div className="cat-table">
            {CATEGORIES.map(c => { const v = cats[c.key]; const totalInCat = QUESTIONS.filter(q => q.category === c.key).length; const cp = pct(v.correct, v.total); return (
              <div key={c.key} className="cat-row">
                <span className="cat-name"><span className="code">{c.code}</span>{c.short}</span>
                {v.total ? <Bar value={cp} /> : <div className="bar" />}
                <span className="cat-val">{v.total ? <><strong>{cp}%</strong> <span className="muted">· {v.total}/{totalInCat}</span></> : <span className="muted">Not started</span>}</span>
              </div>
            ); })}
          </div>
        </section>
        <section className="card">
          <div className="row-between"><h2>Recent sessions</h2></div>
          {progress.sessions.length ? (
            <div className="table-wrap">
              <table className="table">
                <thead><tr><th>Date</th><th>Mode</th><th>Score</th><th>Time</th></tr></thead>
                <tbody>
                  {progress.sessions.slice(0, 10).map((s, i) => (
                    <tr key={i}><td>{fmtDate(s.date)}</td><td><Badge tone={s.type === "Assessment" ? "gold" : "navy"}>{s.type}</Badge></td><td><strong>{pct(s.correct, s.total)}%</strong> <span className="muted">({s.correct}/{s.total})</span></td><td>{fmtTime(s.duration)}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : <div className="empty"><p className="muted">No sessions yet.</p><button className="btn btn-primary btn-sm" onClick={() => go("practice")}>Start practising</button></div>}
        </section>
      </div>

      <section className="card">
        <div className="row-between">
          <h2>Bookmarked questions</h2>
          {bookmarks.length > 0 && <button className="btn btn-outline btn-sm" onClick={() => startPractice(bookmarks)}>Practise bookmarks</button>}
        </div>
        {bookmarks.length ? (
          <ul className="bm-list">
            {bookmarks.map(id => { const q = Q_BY_ID[id]; return (
              <li key={id}>
                <div><p className="rq">{q.question}</p><QuestionMeta q={q} /></div>
                <button className="icon-btn on" onClick={() => toggleBookmark(id)} title="Remove bookmark"><Icon name="bookmarkFill" /></button>
              </li>
            ); })}
          </ul>
        ) : <p className="muted">Bookmark questions during practice to review them here.</p>}
      </section>

      {confirm && (
        <Modal title="Reset all progress?" onClose={() => setConfirm(false)}
          actions={<><button className="btn btn-ghost" onClick={() => setConfirm(false)}>Cancel</button><button className="btn btn-danger" onClick={() => { resetProgress(); setConfirm(false); }}>Reset</button></>}>
          <p>This clears your answers, bookmarks and session history in this browser. It cannot be undone.</p>
        </Modal>
      )}
    </div>
  );
}

/* ---------------- Question bank ---------------- */
function Bank({ progress, toggleBookmark, startPractice }) {
  const [cats, setCats] = useState([]);
  const [diffs, setDiffs] = useState([]);
  const [types, setTypes] = useState([]);
  const [query, setQuery] = useState("");
  const [showAns, setShowAns] = useState(false);
  const [open, setOpen] = useState({});

  const list = QUESTIONS.filter(q =>
    (!cats.length || cats.includes(q.category)) && (!diffs.length || diffs.includes(q.difficulty)) && (!types.length || types.includes(q.type)) &&
    (!query || (q.question + " " + (q.options || []).join(" ") + " " + (q.pairs || []).flat().join(" ") + " " + (q.steps || []).join(" ") + " " + q.explanation).toLowerCase().includes(query.toLowerCase())));

  return (
    <div className="page">
      <div className="page-head">
        <h1>Question Bank</h1>
        <p className="lead-sm">Browse all {QUESTIONS.length} questions by topic, difficulty and format.</p>
      </div>

      <div className="bank-overview">
        {CATEGORIES.map(c => { const qs = QUESTIONS.filter(q => q.category === c.key); return (
          <button key={c.key} className={`card bank-cat ${cats.length === 1 && cats[0] === c.key ? "on" : ""}`} onClick={() => setCats(cats.length === 1 && cats[0] === c.key ? [] : [c.key])}>
            <span className="code">{c.code}</span>
            <strong>{c.name}</strong>
            <span className="muted small">{c.desc}</span>
            <span className="bank-count">{qs.length} questions · {DIFFICULTIES.map(d => qs.filter(q => q.difficulty === d).length).join(" / ")}</span>
          </button>
        ); })}
      </div>

      <div className="card setup">
        <input className="input" placeholder="Search questions, options or explanations" value={query} onChange={e => setQuery(e.target.value)} />
        <div className="field"><label>Topics</label><Chips options={CATEGORIES.map(c => ({ key: c.key, label: c.short }))} value={cats} onChange={setCats} all="All topics" /></div>
        <div className="filters-inline">
          <div className="field"><label>Difficulty</label><Chips options={DIFFICULTIES.map(d => ({ key: d, label: d }))} value={diffs} onChange={setDiffs} all="All" /></div>
          <div className="field"><label>Format</label><Chips options={Object.entries(TYPE_LABELS).map(([k, l]) => ({ key: k, label: l }))} value={types} onChange={setTypes} all="All" /></div>
        </div>
        <div className="setup-foot">
          <label className="check"><input type="checkbox" checked={showAns} onChange={e => setShowAns(e.target.checked)} /><span>Show answers and explanations</span></label>
          <div className="row-gap"><span className="muted"><strong className="num">{list.length}</strong> shown</span>
            <button className="btn btn-primary btn-sm" disabled={!list.length} onClick={() => startPractice(list.map(q => q.id))}>Practise these</button></div>
        </div>
      </div>

      <div className="bank-list">
        {list.map(q => { const st = progress.attempts[q.id]; const bm = progress.bookmarks.includes(q.id); const isOpen = showAns || open[q.id]; return (
          <div key={q.id} className="card bank-item">
            <div className="row-between">
              <QuestionMeta q={q} />
              <div className="row-gap">
                {st && <Badge tone={st.lastCorrect ? "green" : "red"}>{st.lastCorrect ? "Answered correctly" : "Answered incorrectly"}</Badge>}
                <button className={`icon-btn ${bm ? "on" : ""}`} onClick={() => toggleBookmark(q.id)} title="Bookmark"><Icon name={bm ? "bookmarkFill" : "bookmark"} /></button>
              </div>
            </div>
            {q.figure && <Figure name={q.figure} />}
            <p className="rq">{q.question}</p>
            {isChoice(q) && <ol className="bank-opts" type="A">
              {q.options.map((o, i) => <li key={i} className={isOpen && i === q.answer ? "good" : ""}>{o}{isOpen && i === q.answer && " ✓"}</li>)}
            </ol>}
            {!isChoice(q) && !isOpen && <p className="muted small">{q.type === "match" ? `Match ${q.pairs.length} items.` : `Arrange ${q.steps.length} steps in order.`}</p>}
            {!isChoice(q) && isOpen && <CorrectAnswer q={q} a={null} />}
            {isOpen ? <div className="explain"><Explanation q={q} a={undefined} showWrongNotes={false} /></div> :
              <button className="link" onClick={() => setOpen({ ...open, [q.id]: true })}>Show answer</button>}
          </div>
        ); })}
        {!list.length && <div className="card empty"><p className="muted">No questions match these filters.</p></div>}
      </div>

      <div className="card notice">
        <Icon name="info" />
        <p className="small">To add questions, append entries to the question files in the source (src/questions1.js to questions6.js). Fields: id, category, type, difficulty, question, options and answer (or matching pairs / ordered steps), explanation, and optionally notes on wrong options, a diagram and a step-by-step procedure. New questions appear automatically in every mode and on the dashboard.</p>
      </div>
    </div>
  );
}

/* ---------------- Learning Path ---------------- */
const LEARN_KEY = "tsa-learning-v1";

function trackItems(t) {
  return [
    ...t.lessons.map((_, i) => `${t.key}:l${i}`),
    ...t.exercises.map((_, i) => `${t.key}:e${i}`),
    ...(t.portfolio || []).map(p => `${t.key}:p:${p.key}`)
  ];
}

function DoneToggle({ done, onToggle, label = "Mark as done" }) {
  return (
    <button type="button" className={`done-toggle ${done ? "is-done" : ""}`} aria-pressed={done} onClick={onToggle}>
      <Icon name="check" size={15} />{done ? "Done" : label}
    </button>
  );
}

function TemplateBox({ item }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(item.template); ok = true; } catch {
      // Fallback for browsers that block the async clipboard API (for example on file:// pages)
      const ta = document.createElement("textarea");
      ta.value = item.template; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { ok = document.execCommand("copy"); } catch {}
      ta.remove();
    }
    if (ok) { setCopied(true); setTimeout(() => setCopied(false), 1800); }
  };
  const download = () => {
    const url = URL.createObjectURL(new Blob([item.template], { type: "text/markdown;charset=utf-8" }));
    const a = document.createElement("a");
    a.href = url; a.download = item.file; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <details className="template">
      <summary>Template: {item.file}</summary>
      <div className="template-actions">
        <button type="button" className="btn btn-outline btn-sm" onClick={copy}>{copied ? "Copied" : "Copy template"}</button>
        <button type="button" className="btn btn-outline btn-sm" onClick={download}>Download .md</button>
      </div>
      <pre>{item.template}</pre>
    </details>
  );
}

function TrackDetail({ track, done, toggle, progress, startPractice, back }) {
  const qs = track.practice.filter(id => Q_BY_ID[id]);
  const tried = qs.filter(id => progress.attempts[id]);
  const right = tried.filter(id => progress.attempts[id].lastCorrect);
  const items = trackItems(track);
  const doneCount = items.filter(k => done[k]).length;
  return (
    <div className="page narrow">
      <button className="link back-link" onClick={back}><Icon name="left" size={16} />All tracks</button>
      <div className="page-head">
        <p className="eyebrow">Track {track.num} of {TRACKS.length}</p>
        <h1>{track.title}</h1>
        <p className="lead-sm">{track.summary}</p>
        <div className="track-progress"><Bar value={pct(doneCount, items.length)} tone="good" /><span className="muted small">{doneCount} of {items.length} steps done</span></div>
      </div>

      <section className="card">
        <h2>{track.portfolio ? "Guidance" : "Lessons"}</h2>
        <div className="lessons">
          {track.lessons.map((l, i) => {
            const k = `${track.key}:l${i}`;
            return (
              <div key={k} className={`lesson ${done[k] ? "is-done" : ""}`}>
                <div className="lesson-head"><h3>{l.title}</h3><DoneToggle done={!!done[k]} onToggle={() => toggle(k)} label="Mark as read" /></div>
                <ul>{l.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
              </div>
            );
          })}
        </div>
      </section>

      {qs.length > 0 && (
        <section className="card practice-track">
          <div>
            <h2>Practise this track</h2>
            <p className="muted">{qs.length} questions from the bank on this track's topics, with instant feedback, explanations and Arabic help.{tried.length > 0 && ` You have answered ${tried.length}, ${right.length} correctly on your latest attempt.`}</p>
          </div>
          <div className="practice-track-actions">
            <button className="btn btn-primary" onClick={() => startPractice(qs)}><Icon name="book" />Start practice</button>
            {tried.length > right.length && <button className="btn btn-outline" onClick={() => startPractice(tried.filter(id => !progress.attempts[id].lastCorrect))}><Icon name="retry" />Retry incorrect ({tried.length - right.length})</button>}
          </div>
        </section>
      )}

      {track.exercises.length > 0 && (
        <section className="card">
          <h2>Hands-on exercises</h2>
          <p className="muted">Do these on your own computer or a test account. Nothing here changes settings unless the step says so.</p>
          <div className="lessons">
            {track.exercises.map((ex, i) => {
              const k = `${track.key}:e${i}`;
              return (
                <div key={k} className={`lesson ${done[k] ? "is-done" : ""}`}>
                  <div className="lesson-head"><h3>{i + 1}. {ex.title}</h3><DoneToggle done={!!done[k]} onToggle={() => toggle(k)} /></div>
                  <ol>{ex.steps.map((s, j) => <li key={j}>{s}</li>)}</ol>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {track.portfolio && (
        <section className="card">
          <h2>Portfolio pieces</h2>
          <p className="muted">Each piece has a ready template. Copy it or download it as a Markdown file, fill it in with invented example data, then export it to PDF or publish it.</p>
          <div className="lessons">
            {track.portfolio.map((p, i) => {
              const k = `${track.key}:p:${p.key}`;
              return (
                <div key={k} className={`lesson ${done[k] ? "is-done" : ""}`}>
                  <div className="lesson-head"><h3>{i + 1}. {p.title}</h3><DoneToggle done={!!done[k]} onToggle={() => toggle(k)} /></div>
                  <p className="muted">{p.why}</p>
                  <ol>{p.steps.map((s, j) => <li key={j}>{s}</li>)}</ol>
                  {p.figure && <><p className="small muted">Sample layout to start from:</p><Figure name={p.figure} /></>}
                  <TemplateBox item={p} />
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

function CourseView({ course, unitIndex, setUnit, done, toggle, progress, startPractice, back }) {
  const [showAr, setShowAr] = useState(false);
  useEffect(() => setShowAr(false), [unitIndex]);
  const u = course.units[unitIndex];
  const k = `course:${course.key}:${u.key}`;
  const qs = u.check.filter(id => Q_BY_ID[id]);
  const tried = qs.filter(id => progress.attempts[id]);
  const right = tried.filter(id => progress.attempts[id].lastCorrect);
  const doneCount = course.units.filter(x => done[`course:${course.key}:${x.key}`]).length;
  const go = i => { setUnit(i); window.scrollTo(0, 0); };
  return (
    <div className="page">
      <button className="link back-link" onClick={back}><Icon name="left" size={16} />Learning Path</button>
      <div className="page-head">
        <p className="eyebrow">Fundamentals course</p>
        <h1>{course.title}</h1>
        <div className="track-progress"><Bar value={pct(doneCount, course.units.length)} tone="good" /><span className="muted small">{doneCount} of {course.units.length} units complete</span></div>
      </div>
      <div className="course-layout">
        <nav className="unit-list" aria-label="Units">
          {course.units.map((x, i) => (
            <button key={x.key} className={`unit-link ${i === unitIndex ? "active" : ""} ${done[`course:${course.key}:${x.key}`] ? "is-done" : ""}`} aria-current={i === unitIndex ? "step" : undefined} onClick={() => go(i)}>
              <span className="unit-n">{done[`course:${course.key}:${x.key}`] ? <Icon name="check" size={13} /> : i + 1}</span>{x.title}
            </button>
          ))}
        </nav>
        <article className="card unit">
          <p className="card-label">Unit {unitIndex + 1} of {course.units.length}</p>
          <h2 className="unit-title">{u.title}</h2>
          <p className="unit-goal"><strong>Goal:</strong> {u.goal}</p>
          {u.sections.map((s, i) => (
            <section key={i} className="unit-section">
              <h3>{s.h}</h3>
              {(s.p || []).map((t, j) => <p key={j}>{t}</p>)}
              {s.list && <ul>{s.list.map((t, j) => <li key={j}>{t}</li>)}</ul>}
            </section>
          ))}
          {u.figure && <Figure name={u.figure} />}
          <section className="unit-section">
            <h3>Key terms</h3>
            <dl className="terms">{u.terms.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          </section>
          <div className="unit-tip"><strong>In practice: </strong>{u.tip}</div>
          <div className="ar-help">
            <button type="button" className="ar-toggle" aria-expanded={showAr} onClick={() => setShowAr(o => !o)}>
              {showAr ? "Hide Arabic summary" : "Arabic summary"} <span lang="ar" dir="rtl">{showAr ? "إخفاء الملخص" : "ملخص بالعربية"}</span>
            </button>
            {showAr && <div className="ar-box" lang="ar" dir="rtl"><p>{u.ar}</p></div>}
          </div>
          {qs.length > 0 && (
            <div className="quick-check">
              <div>
                <strong>Quick check</strong>
                <p className="muted small">{qs.length} questions on this unit.{tried.length > 0 && ` Answered ${tried.length}, ${right.length} correct on your latest attempt.`}</p>
              </div>
              <button className="btn btn-outline btn-sm" onClick={() => startPractice(qs)}><Icon name="book" size={16} />Test yourself</button>
            </div>
          )}
          <div className="unit-nav">
            <button className="btn btn-outline" disabled={unitIndex === 0} onClick={() => go(unitIndex - 1)}><Icon name="left" size={16} />Previous</button>
            <DoneToggle done={!!done[k]} onToggle={() => toggle(k)} label="Mark unit complete" />
            {unitIndex < course.units.length - 1
              ? <button className="btn btn-primary" onClick={() => { if (!done[k]) toggle(k); go(unitIndex + 1); }}>Next unit<Icon name="right" size={16} /></button>
              : <button className="btn btn-primary" onClick={() => { if (!done[k]) toggle(k); back(); }}>Finish course</button>}
          </div>
        </article>
      </div>
    </div>
  );
}

function Learn({ progress, startPractice }) {
  const [done, setDone] = useState(() => loadJSON(LEARN_KEY, {}).done || {});
  const [open, setOpen] = useState(null);
  const [course, setCourse] = useState(null);
  const [unit, setUnit] = useState(0);
  useEffect(() => saveJSON(LEARN_KEY, { done }), [done]);
  const toggle = k => setDone(d => { const n = { ...d }; if (n[k]) delete n[k]; else n[k] = true; return n; });
  const openTrack = k => { setOpen(k); window.scrollTo(0, 0); };

  const openCourse = (k, i = 0) => { setCourse(k); setUnit(i); window.scrollTo(0, 0); };
  const c = COURSES.find(x => x.key === course);
  if (c) return <CourseView course={c} unitIndex={unit} setUnit={setUnit} done={done} toggle={toggle} progress={progress} startPractice={startPractice} back={() => openCourse(null)} />;
  const track = TRACKS.find(t => t.key === open);
  if (track) return <TrackDetail track={track} done={done} toggle={toggle} progress={progress} startPractice={startPractice} back={() => openTrack(null)} />;

  return (
    <div className="page">
      <div className="page-head">
        <h1>Learning Path</h1>
        <p className="lead-sm">Start with the two fundamentals courses, then follow seven steps toward an IT support role. Each track has short lessons, practice questions and hands-on exercises. The last track helps you build a small portfolio with ready templates.</p>
      </div>
      <section>
        <h2 className="section-title">Start here: fundamentals courses</h2>
        <p className="muted section-sub">Step-by-step units with explanations, diagrams, key terms, an Arabic summary and a quick check after each unit.</p>
        <div className="course-grid">
          {COURSES.map(co => {
            const n = co.units.filter(x => done[`course:${co.key}:${x.key}`]).length;
            const next = co.units.findIndex(x => !done[`course:${co.key}:${x.key}`]);
            return (
              <div key={co.key} className="course-card">
                <p className="card-label">Course · {co.units.length} units</p>
                <h3>{co.title}</h3>
                <p className="muted">{co.summary}</p>
                <ol className="course-units">{co.units.map((x, i) => <li key={x.key} className={done[`course:${co.key}:${x.key}`] ? "is-done" : ""}><button className="link" onClick={() => openCourse(co.key, i)}>{x.title}</button></li>)}</ol>
                <div className="track-bar"><Bar value={pct(n, co.units.length)} tone="good" /><span className="small muted">{n}/{co.units.length}</span></div>
                <button className="btn btn-primary" onClick={() => openCourse(co.key, next < 0 ? 0 : next)}>{n === 0 ? "Start course" : n === co.units.length ? "Review course" : "Continue"}<Icon name="right" size={16} /></button>
              </div>
            );
          })}
        </div>
      </section>
      <h2 className="section-title">Career roadmap tracks</h2>
      <div className="track-grid">
        {TRACKS.map(t => {
          const items = trackItems(t);
          const n = items.filter(k => done[k]).length;
          const qs = t.practice.filter(id => Q_BY_ID[id]).length;
          return (
            <button key={t.key} className="track-card" onClick={() => openTrack(t.key)}>
              <span className="track-num">{t.num}</span>
              <span className="track-body">
                <span className="track-title">{t.title}</span>
                <span className="track-sum">{t.summary}</span>
                <span className="track-meta">
                  {t.lessons.length} {t.portfolio ? "guide" : "lessons"}
                  {qs > 0 && ` · ${qs} questions`}
                  {t.exercises.length > 0 && ` · ${t.exercises.length} exercises`}
                  {t.portfolio && ` · ${t.portfolio.length} templates`}
                </span>
                <span className="track-bar"><Bar value={pct(n, items.length)} tone="good" /><span className="small muted">{n}/{items.length}</span></span>
              </span>
            </button>
          );
        })}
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
  if (route === "practice") page = <Practice progress={progress} recordAnswer={recordAnswer} toggleBookmark={toggleBookmark} addSession={addSession} go={go} setLocked={() => {}} initialIds={practiceIds} clearInitial={() => setPracticeIds(null)} />;
  else if (route === "exam") page = <Exam recordAnswer={recordAnswer} addSession={addSession} go={go} setLocked={setLocked} />;
  else if (route === "dashboard") page = <Dashboard progress={progress} go={go} startPractice={startPractice} resetProgress={resetProgress} toggleBookmark={toggleBookmark} />;
  else if (route === "learn") page = <Learn progress={progress} startPractice={startPractice} />;
  else if (route === "bank") page = <Bank progress={progress} toggleBookmark={toggleBookmark} startPractice={startPractice} />;
  else page = <Welcome go={go} progress={progress} />;

  return (
    <>
      <Header route={route} go={go} locked={locked} />
      <main>{page}</main>
      <footer className="footer">
        <span>Technical Assessment · Assistant Technical Support Specialist · Version {APP_VERSION}<br/><span className="muted">Independent practice platform. Not an official publication of the Public Authority for Public Services.</span></span>
        <span className="muted">{locked ? "Navigation is disabled during the assessment." : `${QUESTIONS.length} questions · Progress saved locally`}</span>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
