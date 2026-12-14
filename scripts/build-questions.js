#!/usr/bin/env node
// Regenerates questions.js (the global QUESTIONS array loaded by index.html)
// from ccaf_questions_consolidated.json, the source of truth for the bank.
// Usage: node scripts/build-questions.js
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const questions = JSON.parse(fs.readFileSync(path.join(root, 'ccaf_questions_consolidated.json'), 'utf8'));
const out = '// Generated from ccaf_questions_consolidated.json by scripts/build-questions.js. Do not edit by hand.\n' +
  'const QUESTIONS = ' + JSON.stringify(questions, null, 2) + ';\n';
fs.writeFileSync(path.join(root, 'questions.js'), out);
console.log(`Wrote questions.js with ${questions.length} questions.`);
