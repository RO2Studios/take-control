'use strict';
const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),http=require('node:http');
const {chromium}=require('playwright');
let server,browser,url;
before(async()=>{
 const root=path.join(__dirname,'..');
 server=http.createServer((req,res)=>{
  const name=new URL(req.url,'http://localhost').pathname;
  const file=path.join(root,name==='/'?'index.html':name);
  const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png'};
  fs.readFile(file,(err,data)=>{res.writeHead(err?404:200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream'});res.end(err?'Not found':data);});
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 url=`http://127.0.0.1:${server.address().port}/`;
 browser=await chromium.launch({headless:true,...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH?{executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH}:{channel:'chromium'})});
});
after(async()=>{if(browser)await browser.close();if(server)await new Promise(resolve=>server.close(resolve));});
const stored=page=>page.evaluate(()=>JSON.parse(localStorage.getItem('moneyAhead.v2')));
const dayOf=(y,m,d)=>Math.floor(Date.UTC(y,m,d)/864e5);
for(const scheme of ['light','dark'])test(`daily coach: honest No, follow-up, lesson and weekly balances (${scheme})`,async()=>{
 const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block',colorScheme:scheme}),page=await context.newPage();
 page.setDefaultTimeout(4000);
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.clock.setFixedTime(new Date(2026,11,11,12));
 await page.goto(url);
 await page.locator('[data-act="startExample"]').click();
 const fri=dayOf(2026,11,11);
 // a user who does not log purchases: the question carries the allowance
 await page.evaluate(t=>{const s=JSON.parse(localStorage.getItem('moneyAhead.v2'));s.tx=s.tx.filter(x=>x.day<t-30);s.sample=false;localStorage.setItem('moneyAhead.v2',JSON.stringify(s));},fri);
 await page.reload();
 const coach=page.locator('#dailyCoach');
 assert.match(await coach.innerText(),/Did you keep everyday spending under \$\d+ today\?/);
 assert.equal(await page.locator('#daily').isVisible(),false,'the budget card steps back for someone who does not log');
 assert.ok(await page.locator('#todayStrip .ml-strip').isVisible(),'one progress strip leads Today');
 assert.equal(await page.locator('#pathRoot').innerText().then(t=>/Step \d of 7/.test(t)),false,'the second score is off Today');
 await coach.locator('[data-q="1"][data-a="n"]').click();
 assert.match(await coach.innerText(),/Thanks for the honest answer/);
 await coach.locator('[data-act="coachWhy"][data-id="unplanned"]').click();
 assert.match(await coach.locator('.coach-lesson').first().innerText(),/Start lesson/);
 await coach.locator('.coach-yn [data-a="n"]').click();
 assert.match(await coach.innerText(),/done for today/);
 let s=await stored(page);
 assert.deepEqual(s.checkins[fri],{spent:0,allowance:s.checkins[fri].allowance,over:true});
 assert.equal(s.answers[fri].why,'unplanned'); assert.equal(s.answers[fri].a2,'n');
 // Saturday: a Yes starts the streak and the medal in view is the 7-day one
 await page.clock.setFixedTime(new Date(2026,11,12,12)); await page.reload();
 await coach.locator('[data-q="1"][data-a="y"]').click();
 assert.match(await coach.innerText(),/1 day in a row/);
 assert.ok(await coach.locator('.coach-medal svg image').first().getAttribute('href').then(h=>/path-medals/.test(h)),'existing medal artwork is used');
 // Sunday: the balance check leads, then hands back to the question
 await page.clock.setFixedTime(new Date(2026,11,13,12)); await page.reload();
 assert.match(await coach.innerText(),/Weekly balance check/i);
 await coach.locator('form button[type=submit]').click();
 assert.match(await coach.locator('form .err').innerText(),/at least one/);
 await page.fill('#bal-checking','1262.40'); await page.fill('#bal-savings','275'); await page.fill('#bal-debt','2340');
 await coach.locator('form button[type=submit]').click();
 s=await stored(page);
 assert.deepEqual(s.balances,[{day:dayOf(2026,11,13),checking:126240,savings:27500,debt:234000}]);
 assert.equal(s.anchor.balance,126240); assert.equal(s.goals.ef.base,27500);
 assert.match(await page.locator('#coachGoal').innerText(),/\$275 of/);
 assert.match(await coach.innerText(),/Today’s question/i);
 // the menu offers the balance check and no longer offers bank match
 await page.locator('#tabs [data-act="more"]').click();
 assert.equal(await page.locator('#moreMenu [data-sub="bank"]').count(),0);
 await page.locator('#moreMenu [data-act="balanceOpen"]').click();
 assert.match(await coach.innerText(),/Where do you stand\?/);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 assert.deepEqual(errors,[]);
 await context.close();
});
