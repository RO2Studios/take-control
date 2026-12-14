/* Daily coach. Question and reason IDs are permanent keys in moneyAhead.v2.answers. */
(function(root) {
'use strict';
// Every question is phrased so that Yes is the answer the plan is hoping for.
const bank = [
  { id: 'payday', pri: 1, text: 'It is payday. Did you move your savings before anything else?', lesson: 'pay',
    when: c => c.isPayday && c.autoSave > 0 },
  { id: 'payday-eve', pri: 1, text: 'Payday is tomorrow. Is your savings transfer ready?', lesson: 'pay',
    when: c => c.daysToPayday === 1 && c.autoSave > 0 },
  { id: 'week-ahead', pri: 1, text: 'Did you look at this week’s bills?', lesson: 'paycheck',
    when: c => c.dow === 1 },
  { id: 'home-meal', text: 'Did you eat a meal made at home today?', lesson: 'needs' },
  { id: 'no-unplanned', text: 'Did you skip every unplanned purchase today?', lesson: 'zero' },
  { id: 'balance-look', text: 'Did you look at your bank balance today?', lesson: 'balance' },
  { id: 'card-off', text: 'Did you keep today’s spending off your credit cards?', lesson: 'creditcost',
    when: c => c.hasCards },
  { id: 'no-impulse', text: 'Did you avoid buying anything over $50 on impulse today?', lesson: 'needs' },
  { id: 'subs-check', text: 'Have you checked your subscriptions this month?', lesson: 'subs',
    when: c => c.hasSubs },
  { id: 'no-delivery', text: 'Did you skip food delivery today?', lesson: 'needs' },
  { id: 'goal-step', text: 'Did you do one thing for your goal today?', lesson: 'ef' },
  { id: 'partner-talk', text: 'Have you talked about money with your partner this week?', lesson: 'couples',
    when: c => c.hasPartner },
  { id: 'learn-one', text: 'Did you learn one new thing about money today?', lesson: null }
];
const byId = Object.fromEntries(bank.map(q => [q.id, q]));
// Shown after a No on the anchor question. Each points at the lesson that fits it.
const reasons = [
  { id: 'eat', label: 'Eating out', lesson: 'needs' },
  { id: 'groceries', label: 'Groceries', lesson: 'zero' },
  { id: 'unplanned', label: 'Something unplanned', lesson: 'unexpected' },
  { id: 'bill', label: 'A bill I forgot', lesson: 'paycheck' }
];
const reasonById = Object.fromEntries(reasons.map(r => [r.id, r]));
// The second question of the day: a timely one when the calendar calls for it, otherwise a rotation.
function second(ctx) {
  const timely = bank.find(q => q.pri && q.when(ctx));
  if (timely) return timely;
  const pool = bank.filter(q => !q.pri && (!q.when || q.when(ctx)));
  return pool[((ctx.day % pool.length) + pool.length) % pool.length];
}
// The anchor question. With purchases logged it confirms the total; without, it asks about the allowance.
function anchor(ctx) {
  if (ctx.spentToday > 0) return { kind: 'logged', text: 'You logged ' + ctx.fmt(ctx.spentToday) + ' today. Is that everything?' };
  if (ctx.allowance > 0) return { kind: 'allowance', text: 'Did you keep everyday spending under ' + ctx.fmt(ctx.allowance) + ' today?' };
  return { kind: 'plan', text: 'Did you spend only what you planned today?' };
}
// Weekly balance check: Sundays, or as a catch-up when the last one is more than a week old.
function balanceDue(balances, today, dow, startDay) {
  const last = balances && balances.length ? balances[balances.length - 1].day : null;
  if (last === today) return false;
  if (dow === 0) return true;
  if (last != null) return today - last >= 8;
  return startDay != null && today - startDay >= 7;
}
root.TakeControlCoach = { bank, byId, reasons, reasonById, second, anchor, balanceDue };
})(globalThis);
