# Take Control of your finances

A free budgeting app that lives on your phone. Budget first, then manage every day.

Open the app: https://ro2studios.github.io/take-control/

On iPhone: Share, then Add to Home Screen. On Android: menu, then Install app.

Your numbers stay on your phone. Nothing is sent to a server.

## Daily money experience

Today shows the remaining daily budget, projected cash coverage, and the next
scheduled outgoing payment. Use **Log a purchase** for spending or income, or
**Check a purchase** for a what-if estimate that does not save a transaction.
The checker evaluates the lowest balance across the next 30 days, the account
cushion, and category commitments (including planned purchases).

Goals, forecasts, bank reconciliation, reviews, lessons, and backup controls
remain available. Existing `moneyAhead.v2` browser data is preserved. Bank-match
recency is shown only after a balance has actually been confirmed in this version.

If a purchase exceeds the plan, the checker offers a smaller amount when one fits.
It holds the forecast spending pace constant. The daily allowance applies to
today only. A pre-existing shortfall prevents a positive recommendation.

## Financial progress

The seven financial steps on Today complement the four Money Journey ranks.
Check in after logging the day’s spending or explicitly confirm a zero day.
Changing the total invalidates the confirmation. Unconfirmed days cannot earn
streak or challenge credit, including dates before check-ins were introduced.
Challenge comparisons require confirmed days in both periods. They describe
differences in recorded spending, not transfers to savings.

The consistency step requires checking in during at least four distinct weeks
in each of three consecutive calendar months. The last step uses the emergency
fund target and the selected personal goals marked complete. Previously reached
steps remain unlocked. Progress is shared by the local household budget.

More contains Goals, Forecast, Bank match, Month, Learn and profile settings.
Backup reminders open the existing backup controls with password options.

## Checks

With Node.js 22 or later, run:

```sh
node --test tests/*.test.cjs
```

For a local preview, serve this directory with a static HTTP server. No build
step or dependencies are required. The service worker caches `ui.css` with the
app shell for offline use. Bump its cache version when changing cached assets.

## Take Control Academy

Open More → Take Control Academy, or use the suggested lesson in Today’s
financial progress card. The 25 lessons in `academy.js` are grouped into
five paths. Each path awards its badge after five correct knowledge checks.
Practice choices use illustrative amounts and never enter the ledger.

Lesson IDs are persistent keys in `moneyAhead.v2.learned`. The original
15 IDs still count toward their original milestone. Recommendations use
local forecast, category, card, subscription and savings data, then fall
back to unfinished paths. Linked references require an internet connection.
The lessons and practice scenarios are available in the offline shell.

Run `npm test` for unit tests. After installing the locked dependencies
and Playwright Chromium, run `npm run test:browser` for browser checks.

## My Achievements

Open My Achievements from Today, Review or More. Select any medal to see
its requirements. Earned medals appear in color with a checkmark. Upcoming
medals appear in silver. The gallery counts seven sequential financial
steps separately from Academy learning badges.

Medals are recorded with the budget in the existing milestones map. Older
challenge wins keep their general award. Individual challenge medals need a
recorded result for that challenge. The offline app caches the three 3×3
medal sheets alongside the Academy sheet.

## Daily coach

Today leads with a daily check-in instead of a ledger. The first question
confirms the day: with purchases logged it confirms the total, otherwise it
asks whether everyday spending stayed under the daily allowance. A second
question follows from the bank in `coach.js`: timely on payday, the day before
payday and Mondays, and a rotation on other days. Question and reason IDs are
permanent keys in `moneyAhead.v2.answers`.

A No is recorded as a check-in marked `over`. It pauses the streak instead of
resetting it, asks what pushed the day over, and offers the Academy lesson
that fits. One missed day also pauses a streak. Two missed days reset it.

On Sundays the check-in opens with the weekly balance check: checking,
savings and card debt. Checking updates the forecast balance and savings
updates the emergency fund. Entries are kept in `moneyAhead.v2.balances`.
Balance check is also in More.

Logging purchases is optional. The daily budget card appears on Today only
when purchases were logged in the last 14 days. Bank match is no longer in
the menu. The level strip is the one progress score on Today. The seven
financial steps and every medal remain in My Achievements.
