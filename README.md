# CCA Foundations Practice Quiz

An unofficial practice quiz for the **Claude Certified Architect – Foundations (CCAR-F)** exam. Runs entirely in the browser — no install, no server.

**Live:** https://maro-v1.github.io/CCA-quiz/

The question bank is written against the public **CCAR-F Exam Guide v1.1 (November 2026)**. v1.1 changed only registration and support logistics; the exam content (domains, weights, task statements, scenarios) is unchanged since v1.0 (July 2026). See [`review/REVIEW-2026-12.md`](review/REVIEW-2026-12.md) for the December 2026 audit of the bank against the guide.

## How to run

Visit the live app at https://maro-v1.github.io/CCA-quiz/, or clone the repo and open `index.html` locally for offline use.

## Features

- 60 questions per quiz, **weighted to the exam blueprint**: Agentic Architecture & Orchestration 27%, Tool Design & MCP Integration 18%, Claude Code Configuration & Workflows 20%, Prompt Engineering & Structured Output 20%, Context Management & Reliability 15%
- Every question is mapped to an exam-guide task statement, and most are framed in one of the six exam scenarios (shown above the question)
- **Multiple-response items** ("Select TWO"), as on the real exam since guide v1.0
- Answer options are **shuffled every quiz**, so answer position carries no signal
- **Immediate Feedback** mode — see the correct answer and explanation after each question
- **Review at End** mode — answer all questions, then submit for a full results breakdown
- **Per-domain score breakdown** on the results screen, like the real score report
- Progress is saved to `localStorage` and survives page refresh
- Load additional questions beyond the initial 60 without repeats

## Project structure

| File | Purpose |
|------|---------|
| `index.html` | App UI, styles, and all application logic |
| `ccaf_questions_consolidated.json` | **Source of truth** for the question bank |
| `questions.js` | Generated from the JSON (global `QUESTIONS` array loaded by `index.html`, so the app works from `file://`) — do not edit by hand |
| `scripts/build-questions.js` | Regenerates `questions.js` from the JSON |
| `scripts/validate.js` | Validates the bank; runs in CI before every deploy |
| `review/` | December 2026 audit report and per-question findings |

## Question format

```json
{
  "id": 42,
  "domain": 1,
  "taskStatement": "1.4",
  "scenario": 1,
  "type": "single",
  "question": "Production data shows that ...",
  "options": ["...", "...", "...", "..."],
  "correctAnswers": ["A"],
  "explanation": "{A} is correct because ... {B} and {C} rely on ..."
}
```

| Field | Rules |
|---|---|
| `id` | Unique positive integer. Never reuse the id of a removed question. |
| `domain` / `taskStatement` | Exam guide domain (1–5) and task statement (e.g. `"1.4"`); the domain must match the task statement's first digit. |
| `scenario` | Exam scenario 1–6, or `null`. 1 Customer Support Resolution Agent · 2 Code Generation with Claude Code · 3 Multi-Agent Research System · 4 Developer Productivity with Claude · 5 Claude Code for Continuous Integration · 6 Structured Data Extraction |
| `type` | `"single"`: 4 options, 1 answer. `"multi"`: 5 options, 2 answers, and the stem ends with `(Select TWO.)`. |
| `options` | Plain text, no letter prefixes, no "all/none of the above" (options are shuffled). `` `backticks` `` render as code. |
| `correctAnswers` | Letters by original option position. |
| `explanation` | Refer to options **only** with `{A}`…`{E}` tokens; the app rewrites them to the letters the user actually sees. |

## Editing questions

```sh
# edit ccaf_questions_consolidated.json, then:
node scripts/build-questions.js
node scripts/validate.js
```

If you change the shape of saved quiz state or remove questions, bump `STORAGE_KEY` in `index.html` (saved sessions that reference missing questions are discarded automatically).

## Disclaimer

This is an unofficial study tool. Questions are not taken from the real exam and may not reflect it. Use for study purposes only.
