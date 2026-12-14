const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
require('../academy.js');
require('../coach.js');
const C = globalThis.TakeControlCoach, A = globalThis.TakeControlAcademy;
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8');
const fmt = c => '$' + Math.round(c / 100);
const ctx = o => Object.assign({ day: 20800, dow: 3, spentToday: 0, allowance: 7800, fmt, isPayday: false, daysToPayday: null, autoSave: 0, hasCards: false, hasSubs: false, hasPartner: false }, o);

test('question and reason ids are unique tokens and every linked lesson exists', () => {
  const ids = C.bank.map(q => q.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const q of C.bank) { assert.match(q.id, /^[a-z0-9-]{1,32}$/); assert.ok(q.text.endsWith('?')); if (q.lesson) assert.ok(A.byId[q.lesson], q.lesson); }
  for (const r of C.reasons) { assert.match(r.id, /^[a-z0-9-]{1,32}$/); assert.ok(A.byId[r.lesson], r.lesson); }
  assert.ok(!JSON.stringify(C.bank).includes('—'), 'no em-dashes in questions');
});

test('the anchor question follows what the user has logged', () => {
  assert.match(C.anchor(ctx({})).text, /under \$78 today/);
  assert.match(C.anchor(ctx({ spentToday: 2840 })).text, /You logged \$28 today/);
  assert.match(C.anchor(ctx({ allowance: 0 })).text, /only what you planned/);
});

test('the second question is timely on payday and Mondays, and rotates otherwise', () => {
  assert.equal(C.second(ctx({ isPayday: true, autoSave: 1 })).id, 'payday');
  assert.equal(C.second(ctx({ daysToPayday: 1, autoSave: 1 })).id, 'payday-eve');
  assert.equal(C.second(ctx({ dow: 1 })).id, 'week-ahead');
  assert.notEqual(C.second(ctx({ isPayday: true, autoSave: 0 })).id, 'payday', 'no savings line, no payday question');
  const week = [0, 1, 2, 3, 4, 5, 6].map(i => C.second(ctx({ day: 20800 + i, dow: 3 })).id);
  assert.equal(new Set(week).size, 7, 'seven days, seven different questions');
  const plain = C.bank.filter(q => !q.pri && !q.when).map(q => q.id);
  for (let i = 0; i < 30; i++) assert.ok(plain.includes(C.second(ctx({ day: 20800 + i })).id), 'card, subscription and partner questions need their context');
  assert.equal(C.second(ctx({ day: 20800 })).id, C.second(ctx({ day: 20800 })).id);
});

test('the balance check is due on Sundays and as a catch-up after a week', () => {
  assert.equal(C.balanceDue([], 20800, 0, 20790), true);
  assert.equal(C.balanceDue([{ day: 20800 }], 20800, 0, 20790), false, 'done today');
  assert.equal(C.balanceDue([{ day: 20795 }], 20800, 3, 20790), false);
  assert.equal(C.balanceDue([{ day: 20790 }], 20800, 3, 20780), true);
  assert.equal(C.balanceDue([], 20800, 3, 20799), false, 'not in the first week');
});

test('the app ships the coach offline and leads Today with it', () => {
  assert.ok(html.includes('<script src="coach.js?v=73"></script>'));
  assert.ok(sw.includes("'coach.js?v=73'"));
  assert.ok(html.indexOf('id="dailyCoach"') < html.indexOf('id="daily"'), 'question comes before the budget card');
  assert.ok(!/data-sub="bank">Bank match/.test(html), 'bank match is out of the menu');
  assert.equal((html.match(/id="dailyCoach"/g) || []).length, 1);
});
