import { fundamentals, support, networking, os } from "./questions1.js";
import { security, office, scenarios, service } from "./questions2.js";
import { longScenarios, visual, matching, ordering, commands } from "./questions3.js";
import { freezeRecovery } from "./questions4.js";
import { accountsAD, diagnosis } from "./questions5.js";
import { cloudWork } from "./questions6.js";

// Categories. To add a category: add an entry here and a matching array of questions.
export const CATEGORIES = [
  { key: "fundamentals", code: "A", name: "Computer Fundamentals", short: "Fundamentals", desc: "Hardware, software, CPU, RAM, ROM, storage and basic troubleshooting." },
  { key: "support", code: "B", name: "IT Technical Support", short: "Tech Support", desc: "Helpdesk operations, troubleshooting method, peripherals, remote support and tickets." },
  { key: "networking", code: "C", name: "Networking Fundamentals", short: "Networking", desc: "IP addressing, DNS, DHCP, LAN/WAN, routers, switches, Wi-Fi and network commands." },
  { key: "os", code: "D", name: "Operating Systems", short: "Windows / OS", desc: "Windows settings, accounts and permissions, Task Manager, updates and common errors." },
  { key: "security", code: "E", name: "Cybersecurity", short: "Cybersecurity", desc: "Passwords, phishing, malware, firewalls, data protection and safe browsing." },
  { key: "office", code: "F", name: "Microsoft Office & Productivity", short: "Office", desc: "Word, Excel, Outlook, Teams and document management." },
  { key: "scenarios", code: "G", name: "IT Troubleshooting Scenarios", short: "Scenarios", desc: "Realistic workplace incidents and how to resolve them step by step." },
  { key: "service", code: "H", name: "Customer Service & Communication", short: "Customer Service", desc: "Handling requests, communicating clearly, prioritising and professional conduct." },
  { key: "infrastructure", code: "I", name: "Network Cabling & Infrastructure", short: "Cabling & Hardware", desc: "Topologies, cable types, connectors, wiring standards, racks, testers and device indicators." }
];

// Topics for the "core review" preset: support basics, networking basics, accounts and step-by-step diagnosis.
export const CORE_TOPICS = ["fundamentals", "support", "networking", "os", "scenarios"];

export const DIFFICULTIES = ["Beginner", "Intermediate", "Advanced"];

export const TYPE_LABELS = {
  mcq: "Multiple Choice",
  tf: "True / False",
  scenario: "Scenario-Based",
  troubleshooting: "Troubleshooting",
  visual: "Diagram / Visual",
  match: "Matching",
  order: "Ordering"
};

// Options are written in any order in the source files. At load time, the options of
// 4-option questions are re-ordered with a fixed per-question seed, so the correct answer
// is spread evenly across A-D and stays in the same position on every visit.
function seeded(id) {
  let h = 2166136261;
  for (const ch of id) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 10000) / 10000; };
}
// Deterministic permutation of 0..n-1 for a question (used for option, matching and ordering layouts).
export function seededOrder(id, n, salt = "") {
  const rnd = seeded(id + salt);
  const order = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  if (n > 1 && order.every((v, i) => v === i)) order.push(order.shift());
  return order;
}
function arrange(q) {
  if (q.type === "tf" || q.type === "match" || q.type === "order" || q.fixedOrder) return q;
  const rnd = seeded(q.id);
  const order = q.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  const wrong = q.wrong ? Object.fromEntries(Object.entries(q.wrong).map(([k, v]) => [order.indexOf(+k), v])) : undefined;
  return { ...q, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer), wrong };
}

export const QUESTIONS = [
  ...fundamentals, ...support, ...networking, ...os,
  ...security, ...office, ...scenarios, ...service,
  ...longScenarios, ...visual, ...matching, ...ordering, ...commands,
  ...freezeRecovery, ...accountsAD, ...diagnosis, ...cloudWork
].map(arrange);

export const CAT_BY_KEY = Object.fromEntries(CATEGORIES.map(c => [c.key, c]));
export const Q_BY_ID = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
