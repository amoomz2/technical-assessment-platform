# Technical Assessment & Learning Platform

A practice and assessment platform for candidates preparing for the **Assistant Technical Support Specialist** role. Built with React, runs entirely in the browser, and stores progress in Local Storage.

> Independent practice platform. Not an official publication of the Public Authority for Public Services.

## Features
- **113 original questions** across 8 topics: Computer Fundamentals, IT Technical Support, Networking, Operating Systems, Cybersecurity, Microsoft Office, Troubleshooting Scenarios, Customer Service.
- Multiple choice, true/false, scenario-based and troubleshooting formats; Beginner, Intermediate and Advanced levels; an explanation for every answer.
- **Practice Mode:** instant feedback, explanations, retry incorrect questions, bookmarks, Previous/Next.
- **Assessment Mode:** random balanced selection, configurable length and timer, question map, flags, review before submit, auto-submit on timeout, score and per-topic breakdown, optional answer review.
- **Dashboard:** completion, accuracy, performance by topic, bookmarks, recent sessions.
- **Question Bank:** search and filter all questions.

## Run it
Open `index.html` in a browser. It is fully self-contained.

## Edit or add questions
Questions live in `src/questions1.js` and `src/questions2.js`, one array per topic. Each entry has:
`id`, `category`, `type` (`mcq` | `tf` | `scenario` | `troubleshooting`), `difficulty`, `question`, `options`, `answer` (index of the correct option), `explanation`, and optional `wrong` notes keyed by option index. Topics are defined in `src/data.js`.

Then rebuild:
```
npm install
npm run build
```
This regenerates `index.html`.
