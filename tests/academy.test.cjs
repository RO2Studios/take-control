const test=require('node:test');
const assert=require('node:assert/strict');
require('../academy.js');
const {paths,lessons,byId,recommend,completed}=global.TakeControlAcademy;

test('five Academy paths each contain five distinct lessons and a practice exercise',()=>{
 assert.equal(paths.length,5);
 const ids=paths.flatMap(p=>p.ids);
 assert.equal(new Set(ids).size,25);
 assert.equal(lessons.length,25);
 for(const p of paths){
  assert.equal(p.ids.length,5);
  assert.ok(p.practice[3].length>=2);
  for(const id of p.ids){
   const l=byId[id];
   assert.ok(l.body.length>=3);
   assert.equal(l.q.options.length,3);
   assert.ok(l.q.options[l.q.answer] && l.q.why);
   assert.ok(['today','plan','review'].includes(l.action.view));
  }
 }
});
test('recommendations prioritize gaps and skip completed lessons',()=>{
 for(const [signal,id] of Object.entries({short:'paycheck',dining:'needs',card:'creditcost',subscription:'subs',funded:'compound'})){
  assert.equal(recommend({},{[signal]:true}).lesson.id,id);
  assert.notEqual(recommend({[id]:1},{[signal]:true}).lesson.id,id);
 }
 assert.equal(recommend({},{short:true,card:true}).lesson.id,'paycheck');
 const all=Object.fromEntries(lessons.map(l=>[l.id,1]));
 assert.equal(recommend(all,{short:true}),null);
 for(const p of paths)assert.equal(completed(p,all),5);
});
test('the original lesson credit still maps to fifteen lessons',()=>{
 const old='zero pay ef needs subs time paycheck debt give balance grow assets credit101 creditcost creditscore'.split(' ');
 assert.deepEqual(lessons.slice(0,15).map(l=>l.id),old);
 assert.equal(paths.reduce((n,p)=>n+completed(p,Object.fromEntries(old.map(id=>[id,1]))),0),15);
});
