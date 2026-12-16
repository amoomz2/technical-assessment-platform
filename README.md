# Technical Assessment & Learning Platform

A practice and assessment platform for candidates preparing for the **Assistant Technical Support Specialist** role. Built with React, runs entirely in the browser, and stores progress in Local Storage.

> Independent practice platform. Not an official publication of the Public Authority for Public Services.

## Features
- **222 original questions** across 9 topics: Computer Fundamentals, IT Technical Support, Networking, Operating Systems, Cybersecurity, Microsoft Office, Troubleshooting Scenarios, Customer Service, and Network Cabling & Infrastructure.
- Seven formats: multiple choice, true/false, long workplace scenarios, troubleshooting, diagram/visual questions, matching and ordering. Beginner, Intermediate and Advanced levels.
- **26 technical diagrams** (SVG): LAN layouts, topologies, cable cross-sections, connectors, T568A/B wiring, cable tester, switch and modem LEDs, rack patching, structured cabling, fiber polarity, PoE, and command-prompt output.
- Detailed explanations, notes on why wrong options are wrong, and step-by-step troubleshooting procedures.
- **Arabic help:** a "Show in Arabic / عرض بالعربية" button under each explanation shows the question and a simplified explanation in Arabic.
- **Fundamentals courses:** Networking Fundamentals (8 units) and Technical Support Fundamentals (9 units), each unit with explanations, diagrams, key terms, an Arabic summary and a quick check.
- **Learning Path:** seven tracks (IT fundamentals, Microsoft 365 / Google Workspace, networking, ticketing systems, communication, remote-support tools, portfolio) with lessons, related practice questions, hands-on exercises and downloadable portfolio templates.
- **Practice Mode:** instant feedback, explanations, retry incorrect questions, bookmarks, Previous/Next.
- **Assessment Mode:** random balanced selection, configurable length and timer, question map, flags, review before submit, auto-submit on timeout, score and per-topic breakdown, optional answer review.
- **Dashboard:** completion, accuracy, performance by topic, bookmarks, recent sessions.
- **Question Bank:** search and filter all questions.

## Versioning
This project follows [Semantic Versioning](https://semver.org/): MAJOR for breaking changes, MINOR for backward-compatible features, PATCH for bug fixes. See [CHANGELOG.md](CHANGELOG.md) for the release history and the versioning policy. The current version is shown in the page footer.

## Run it
Open `index.html` in a browser. It is fully self-contained.

## Edit or add questions
Questions live in `src/questions1.js` to `src/questions6.js`. Each entry has:
`id`, `category`, `type` (`mcq` | `tf` | `scenario` | `troubleshooting` | `visual` | `match` | `order`), `difficulty`, `question`, `explanation`, and:
- choice types: `options` and `answer` (index of the correct option), optional `wrong` notes keyed by option index
- `match`: `pairs` as `[[item, correct match], ...]`
- `order`: `steps` in the correct order (the app shuffles them)
- optional `figure` (a diagram key from `src/figures.jsx`) and `procedure` (step-by-step list)

Learning tracks are defined in `src/tracks.js` and fundamentals courses in `src/courses.js`. Topics are defined in `src/data.js`; diagrams in `src/figures.jsx`. When you add a question, add its Arabic text (`{ q, e }`, keyed by id) to one of `src/ar1.js` to `src/ar4.js`; questions without Arabic text simply show no Arabic button.

Then rebuild:
```
npm install
npm run build
```
This regenerates `index.html`.
