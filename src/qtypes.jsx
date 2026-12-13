// Answer logic and input components for every question format.
import React from "react";
import { seededOrder } from "./data.js";

export const LETTERS = ["A", "B", "C", "D", "E", "F"];
export const isChoice = q => q.type !== "match" && q.type !== "order";

export function isAnswered(q, a) {
  if (a === undefined || a === null) return false;
  if (q.type === "match") return Array.isArray(a) && a.every(v => v !== null && v !== undefined);
  return true;
}
export function isCorrect(q, a) {
  if (!isAnswered(q, a)) return false;
  if (q.type === "match" || q.type === "order") return a.every((v, i) => v === i);
  return a === q.answer;
}
export const optLabel = (q, i) => (q.type === "tf" ? q.options[i] : `${LETTERS[i].toLowerCase()}. ${q.options[i]}`);
export function answerText(q, a) {
  if (!isAnswered(q, a)) return "Not answered";
  if (q.type === "match") return q.pairs.map((p, i) => `${p[0]} → ${q.pairs[a[i]][1]}`).join(";  ");
  if (q.type === "order") return a.map((s, i) => `${i + 1}. ${q.steps[s]}`).join("  ");
  return optLabel(q, a);
}
export function correctText(q) {
  if (q.type === "match") return q.pairs.map(p => `${p[0]} → ${p[1]}`).join(";  ");
  if (q.type === "order") return q.steps.map((s, i) => `${i + 1}. ${s}`).join("  ");
  return optLabel(q, q.answer);
}
export const initialOrder = q => seededOrder(q.id, q.steps.length, "order");
export const emptyMatch = q => q.pairs.map(() => null);

/* ---------------- Choice (radio rows) ---------------- */
const lower = ["a", "b", "c", "d", "e", "f"];
export function ChoiceInput({ q, value, onChange, reveal }) {
  return (
    <fieldset className="answer">
      <legend className="answer-legend">Select one:</legend>
      {q.options.map((o, i) => {
        let cls = "answer-row";
        if (reveal && i === q.answer) cls += " is-correct";
        if (reveal && i === value && i !== q.answer) cls += " is-incorrect";
        return (
          <label key={i} className={cls}>
            <input type="radio" name={`q-${q.id}`} checked={value === i} disabled={reveal} onChange={() => onChange(i)} />
            <span className="answer-num">{q.type === "tf" ? "" : `${lower[i]}.`}</span>
            <span className="answer-text">{o}</span>
            {reveal && i === q.answer && <span className="answer-mark ok" aria-label="Correct">✓</span>}
            {reveal && i === value && i !== q.answer && <span className="answer-mark no" aria-label="Incorrect">✗</span>}
          </label>
        );
      })}
    </fieldset>
  );
}

/* ---------------- Matching ---------------- */
export function MatchInput({ q, value, onChange, reveal }) {
  const v = value || emptyMatch(q);
  const choices = seededOrder(q.id, q.pairs.length, "match");
  const used = new Set(v.filter(x => x !== null));
  return (
    <div className="match">
      <p className="answer-legend">Match each item with one answer. Each answer is used once.</p>
      {q.pairs.map((p, i) => {
        const ok = reveal && v[i] === i;
        return (
          <div key={i} className={`match-row ${reveal ? (ok ? "m-good" : "m-bad") : ""}`}>
            <div className="match-left">{p[0]}</div>
            <div className="match-right">
              <select className="input" value={v[i] ?? ""} disabled={reveal} aria-label={`Match for ${p[0]}`}
                onChange={e => { const n = [...v]; n[i] = e.target.value === "" ? null : +e.target.value; onChange(n); }}>
                <option value="">Select…</option>
                {choices.map(c => <option key={c} value={c}>{q.pairs[c][1]}{used.has(c) && v[i] !== c ? "  (used)" : ""}</option>)}
              </select>
              {reveal && !ok && <div className="match-correct">Correct: {p[1]}</div>}
            </div>
            {reveal && <span className={`answer-mark ${ok ? "ok" : "no"}`}>{ok ? "✓" : "✗"}</span>}
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- Ordering ---------------- */
export function OrderInput({ q, value, onChange, reveal }) {
  const cur = value || initialOrder(q);
  const move = (i, d) => { const n = [...cur]; const j = i + d; if (j < 0 || j >= n.length) return; [n[i], n[j]] = [n[j], n[i]]; onChange(n); };
  return (
    <div className="order">
      <p className="answer-legend">Use the Up and Down buttons to put the steps in order, first step at the top.</p>
      <ol className="order-list">
        {cur.map((s, i) => {
          const ok = reveal && s === i;
          return (
            <li key={s} className={`order-item ${reveal ? (ok ? "m-good" : "m-bad") : ""}`}>
              <span className="order-num">{i + 1}</span>
              <span className="order-text">{q.steps[s]}{reveal && !ok && <span className="match-correct">Belongs in position {s + 1}</span>}</span>
              {!reveal ? (
                <span className="order-btns">
                  <button type="button" className="mini" onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up">Up</button>
                  <button type="button" className="mini" onClick={() => move(i, 1)} disabled={i === cur.length - 1} aria-label="Move down">Down</button>
                </span>
              ) : <span className={`answer-mark ${ok ? "ok" : "no"}`}>{ok ? "✓" : "✗"}</span>}
            </li>
          );
        })}
      </ol>
      {!reveal && !value && <button type="button" className="linklike" onClick={() => onChange(cur)}>Keep this order as my answer</button>}
    </div>
  );
}

export function AnswerInput(props) {
  const { q } = props;
  if (q.type === "match") return <MatchInput {...props} />;
  if (q.type === "order") return <OrderInput {...props} />;
  return <ChoiceInput {...props} />;
}

/* Correct-answer display used in reviews */
export function CorrectAnswer({ q, a }) {
  if (q.type === "match") return (
    <table className="mini-table"><tbody>{q.pairs.map((p, i) => (
      <tr key={i} className={a && a[i] === i ? "good" : a ? "bad" : ""}><td>{p[0]}</td><td>{p[1]}</td>
        <td className="muted">{a && a[i] !== i ? `you chose: ${a[i] === null || a[i] === undefined ? "nothing" : q.pairs[a[i]][1]}` : ""}</td></tr>
    ))}</tbody></table>
  );
  if (q.type === "order") return (
    <ol className="mini-steps">{q.steps.map((s, i) => <li key={i} className={a ? (a[i] === i ? "good" : "bad") : ""}>{s}</li>)}</ol>
  );
  return null;
}
