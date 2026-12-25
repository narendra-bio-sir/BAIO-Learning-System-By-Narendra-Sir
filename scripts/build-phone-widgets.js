#!/usr/bin/env node
/* Data of the Android app "BAIO Widgets" (android/): exam, class and holiday dates and the Bio facts, taken from
   widgets/widgets.js, baio-chapters.js and zone/content.js. Phones download widgets/phone.json once a day, so a date
   that changes here reaches them without a new app. Run after changing a date: node scripts/build-phone-widgets.js
   With --check it only says whether the file is up to date (used by CI). */
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const w = { addEventListener() {} }, doc = { currentScript: null, addEventListener() {} };
const run = f => new Function('window', 'document', 'setInterval', 'localStorage', 'location', fs.readFileSync(path.join(R, f), 'utf8').replace(/^ZONE\./gm, 'window.ZONE.'))(w, doc, () => 0, { getItem: () => null }, { search: '' });
['baio-chapters.js', 'zone/content.js', 'widgets/widgets.js'].forEach(run);
const D = w.BAIOWidgets.DATA, title = {};
w.BAIO_CHAPTERS.forEach(c => { title['pu' + c.puc.slice(-1) + '-ch' + c.num.replace(/\D/g, '')] = c.title; });
const chap = id => { const m = /^pu(\d)-ch(\d+)$/.exec(id || ''); return m && title[id] ? (m[1] === '1' ? 'I PUC' : 'II PUC') + ' · Ch ' + m[2] + ' · ' + title[id] : 'NCERT Biology'; };
const plain = t => t.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
const out = JSON.stringify({ exams: D.exams, goals: D.goals, holidays: D.holidays,
  classes: D.classes.map(c => [c[0], 'Ch ' + c[1] + ' ' + title['pu1-ch' + c[1]], c[2] ? 'Part ' + c[2] + ' of 2' : 'Full chapter']),
  facts: w.ZONE.FACTS.map(f => [plain(f.t), chap(f.c)]) }, null, 1) + '\n';
const files = ['widgets/phone.json', 'android/app/src/main/assets/phone.json'];
if (process.argv.includes('--check')) {
  const old = files.filter(f => !fs.existsSync(path.join(R, f)) || fs.readFileSync(path.join(R, f), 'utf8') !== out);
  if (old.length) { console.error('Out of date: ' + old.join(', ') + '. Run: node scripts/build-phone-widgets.js'); process.exit(1); }
  console.log('Phone widget data is up to date.');
} else { files.forEach(f => fs.writeFileSync(path.join(R, f), out)); console.log('Wrote ' + files.join(' and ')); }
