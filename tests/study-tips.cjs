const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const storage=new Map(), codes=['en','it','ru','es','fr','de','pt','zh','ar','hi','ja'];
const ctx={state:{configured:true,base:'it'},page:'home',localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v)},shuffle:a=>[...a].reverse(),esc:x=>x,document:{getElementById:()=>{throw Error('A placement test must never open the tips dialog');}}};
ctx.window=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync('study-tips259.js','utf8'),ctx);
const T=ctx.StudyTips259;
let combinations=0;
for(const base of codes){
 for(const target of codes)if(base!==target)for(const level of ['A1','A2','B1','B2','C1']){
  Object.assign(ctx.state,{base,target,level});ctx.page='home';
  assert.equal(T.available(),true);assert.ok(T.menuItem().includes(T.labels(base)[0]));
  for(const page of ['placement','question','study','reading','speaking','settings','welcome']){
   ctx.page=page;assert.equal(T.available(),false);assert.equal(T.menuItem(),'');T.open();
  }
  combinations++;
 }
 const tips=Array.from({length:T.count(base)},()=>T.nextTip(base));
 assert.equal(tips.length,12);assert.equal(new Set(tips).size,12);assert.ok(tips.every(x=>typeof x==='string'&&x.length>10));
 assert.notEqual(T.nextTip(base),tips.at(-1),'No immediate repeat at cycle boundaries');
}
assert.equal(combinations,550);
ctx.state.configured=false;ctx.page='home';assert.equal(T.menuItem(),'');T.open();
const placement=fs.readFileSync('gate236.js','utf8');
assert.ok(!/tip250|tips250|StudyTips259\.menuItem/.test(placement));
const intro=placement.slice(placement.indexOf(' function intro(){'),placement.indexOf(' function exit(){'));
assert.ok(intro.includes('beginTest()')&&!/tip|advice/i.test(intro));
console.log('PASS: 550 course combinations, 132 localized study tips, unique rotations, no tips during placement or lesson tasks.');
