/** Focused answer-grading regression, using production functions, not copies. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const s=fs.readFileSync('app-v10.js','utf8');
function section(start,end){const a=s.indexOf(start),b=s.indexOf(end,a+start.length);assert.ok(a>=0&&b>a);return s.slice(a,b)}
const state={base:'en',target:'hi',level:'B1'};
const env={state,active:null,recognitionFirst:()=>false,variants230:new WeakMap(),femaleHi225:{'मैं थका हुआ हूँ।':'मैं थकी हुई हूँ।'},feminine225:{it:{'Sono stanco.':'Sono stanca.'}},pairs242:[],key225:x=>x.toLowerCase().replace(/[.!?]+$/,'').trim(),address238:(k,c)=>k==='what is your name'&&c==='it'?['Come si chiama?','Come ti chiami?']:[],t:(i,c=state.target)=>i.text[c],availableCourse:()=>[]};
vm.createContext(env);
vm.runInContext(section('function shuffle(','function wordsOf(')+section('function norm(','const definitions=')+section('function canonical225(','function feedback225(')+section('function secureOptions225(','function ui225('),env);
const {answer225,secureOptions225,choices}=env;
const check=(kind,text,answer,good,bad,base='en',target='hi')=>{
 Object.assign(state,{base,target});const item={text};const q={kind,item,answer,opts:[answer,...good,...bad]};
 good.forEach(x=>assert.equal(answer225(q,x,1),true,`${kind}: ${x}`));
 bad.forEach(x=>assert.equal(answer225(q,x,1),false,`${kind}: ${x}`));
 secureOptions225(q);good.filter(x=>x!==answer).forEach(x=>assert.ok(!q.opts.includes(x)));bad.forEach(x=>assert.ok(q.opts.includes(x)));assert.ok(q.opts.includes(answer));
};
check('reverse',{en:'Good evening!',hi:'शुभ संध्या!'},'शुभ संध्या!',['शुभ संध्या, महोदया!'],['शुभ प्रभात!']);
check('reverse',{en:'Nice to meet you.',hi:'आपसे मिलकर खुशी हुई।'},'आपसे मिलकर खुशी हुई।',['आपसे मिलकर अच्छा लगा।','तुमसे मिलकर खुशी हुई।'],['आपको देखकर अच्छा लगा!']);
check('translate',{en:'What is your name?',it:'Come si chiama?'},'Come si chiama?',['Come ti chiami?'],['Come stai?'],'it','en');
check('listen',{en:'I am fine.',hi:'मैं ठीक हूँ।'},'I am fine.',['I’m fine.'],['I am not fine.'],'en','hi');
check('reverse',{en:'centre',it:'centro'},'centre',['center'],['centres'],'it','en');
check('reverse',{en:'Good afternoon!',hi:'शुभ दोपहर!'},'शुभ दोपहर!',['नमस्ते!'],['शुभ प्रभात!']);
check('reverse',{en:'Good evening!',es:'¡Buenas tardes!'},'¡Buenas tardes!',['¡Buenas noches!'],['¡Buenos días!'],'en','es');
check('reverse',{en:'morning',es:'la mañana'},'la mañana',['mañana'],['la tarde'],'en','es');
check('reverse',{en:'morning',de:'der Morgen'},'der Morgen',['Morgen'],['Abend'],'en','de');
check('reverse',{en:'short',hi:'कम लंबाई वाला'},'कम लंबाई वाला',['छोटा'],['लंबा']);
check('reverse',{en:'Where are my keys?',ja:'私の鍵はどこですか？'},'私の鍵はどこですか？',['鍵はどこですか？'],['猫が寝ています。'],'en','ja');

Object.assign(state,{base:'it',target:'en'});
const i={text:{en:'a tree',it:'un albero'}};
assert.equal(answer225({kind:'type',item:i,answer:'a tree'},'tree',-1),true);
assert.equal(answer225({kind:'type',item:i,answer:'a tree'},'three',-1),false);
assert.equal(answer225({kind:'dictation',item:i,answer:'a tree'},'tree',-1),false);
assert.equal(answer225({kind:'cloze',item:i,answer:'tree'},'a tree',0),false);
const a={text:{en:'a flat',it:'appartamento'}},b={text:{en:'an apartment',it:'appartamento'}},c={text:{en:'a house',it:'casa'}};
assert.ok(!choices([a,b,c],a,'en').includes('an apartment'));
console.log('PASS: valid translated choices, Hindi synonyms, register, canonical spelling, negative cases and ambiguous prompts');
