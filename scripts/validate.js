#!/usr/bin/env node
// Validates the question bank against the schema the app expects.
// Usage: node scripts/validate.js     (exits 1 on any error)
//
// Question schema:
//   id             unique positive integer (stable; never reuse a removed id)
//   domain         1-5, exam guide content domain
//   taskStatement  "D.N", an exam guide task statement in that domain (e.g. "1.3")
//   scenario       1-6 exam scenario, or null
//   type           "single" (4 options, 1 answer) | "multi" (5 options, 2 answers, stem says "(Select TWO.)")
//   question       stem text; `backticks` render as code
//   options        option texts, no letter prefixes (shuffled at display time)
//   correctAnswers array of option letters, e.g. ["B"] or ["A","D"]
//   explanation    refers to options only as {A}..{E} tokens, remapped to displayed letters
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const json = JSON.parse(fs.readFileSync(path.join(root, 'ccaf_questions_consolidated.json'), 'utf8'));
const errors = [];
const err = (id, msg) => errors.push(`id ${id}: ${msg}`);

const TASKS = { 1: 7, 2: 5, 3: 6, 4: 6, 5: 6 };
const KEYS = ['id', 'domain', 'taskStatement', 'scenario', 'type', 'question', 'options', 'correctAnswers', 'explanation'];
const ids = new Set();

for (const q of json) {
  const id = q.id;
  for (const k of Object.keys(q)) if (!KEYS.includes(k)) err(id, `unexpected field "${k}"`);
  for (const k of KEYS) if (!(k in q)) err(id, `missing field "${k}"`);
  if (!Number.isInteger(id) || id < 1) err(id, 'id must be a positive integer');
  if (ids.has(id)) err(id, 'duplicate id');
  ids.add(id);

  if (!(q.domain >= 1 && q.domain <= 5)) err(id, `bad domain ${q.domain}`);
  const m = /^([1-5])\.([1-7])$/.exec(q.taskStatement || '');
  if (!m || Number(m[1]) !== q.domain || Number(m[2]) > TASKS[m[1]]) err(id, `bad taskStatement ${q.taskStatement} for domain ${q.domain}`);
  if (!(q.scenario === null || (Number.isInteger(q.scenario) && q.scenario >= 1 && q.scenario <= 6))) err(id, `bad scenario ${q.scenario}`);

  const opts = q.options || [];
  const ans = q.correctAnswers || [];
  if (q.type === 'single') {
    if (opts.length !== 4) err(id, `single needs 4 options, has ${opts.length}`);
    if (ans.length !== 1) err(id, `single needs 1 answer, has ${ans.length}`);
  } else if (q.type === 'multi') {
    if (opts.length !== 5) err(id, `multi needs 5 options, has ${opts.length}`);
    if (ans.length !== 2) err(id, `multi needs 2 answers, has ${ans.length}`);
    if (!/\(Select TWO\.\)\s*$/.test(q.question)) err(id, 'multi stem must end with "(Select TWO.)"');
  } else err(id, `bad type ${q.type}`);

  const letters = opts.map((_, i) => String.fromCharCode(65 + i));
  if (new Set(ans).size !== ans.length) err(id, 'duplicate correct answers');
  for (const a of ans) if (!letters.includes(a)) err(id, `answer ${a} out of range`);
  if (opts.some(o => typeof o !== 'string' || !o.trim())) err(id, 'empty option');
  if (new Set(opts.map(o => o.trim().toLowerCase())).size !== opts.length) err(id, 'duplicate options');
  if (opts.some(o => /^[A-E][).:]\s/.test(o))) err(id, 'option has a letter prefix');
  if (opts.some(o => /\b(all|none) of the above\b/i.test(o))) err(id, '"all/none of the above" breaks under shuffling');

  if (!q.question || q.question.trim().length < 20) err(id, 'question too short');
  if (!q.explanation || q.explanation.trim().length < 40) err(id, 'explanation missing or too short');
  for (const [, l] of (q.explanation || '').matchAll(/\{([A-Z])\}/g)) if (!letters.includes(l)) err(id, `explanation token {${l}} out of range`);
  // Raw letter references would point at the wrong option once options are shuffled.
  const raw = (q.explanation || '').match(/\b[Oo]ptions? [A-E]\b|\([A-E]\)|\b[Aa]nswer [A-E]\b|\b[Cc]hoice [A-E]\b/g);
  if (raw) err(id, `explanation has raw letter reference(s): ${raw.join(', ')}`);
}

// questions.js must be the generated copy of the JSON.
const src = fs.readFileSync(path.join(root, 'questions.js'), 'utf8');
const js = new Function(src + '; return QUESTIONS;')();
if (JSON.stringify(js) !== JSON.stringify(json)) errors.push('questions.js is out of date: run node scripts/build-questions.js');

// Report
const count = (f) => json.reduce((m, q) => ((m[f(q)] = (m[f(q)] || 0) + 1), m), {});
console.log(`${json.length} questions`);
console.log('by domain:', count(q => 'D' + q.domain));
console.log('by type:', count(q => q.type));
console.log('by scenario:', count(q => q.scenario ?? 'none'));
const ts = count(q => q.taskStatement);
console.log('by task statement:', Object.keys(ts).sort((a, b) => parseFloat(a) - parseFloat(b) || a.localeCompare(b, undefined, { numeric: true })).map(k => `${k}:${ts[k]}`).join(' '));

if (errors.length) {
  console.error(`\n${errors.length} error(s):`);
  for (const e of errors) console.error('  ' + e);
  process.exit(1);
}
console.log('\nOK');
