/** Pronunciation data and direction-independence regression. Node VM loads production
 * course scripts and lazy assets; DOM interactions are tested separately in Chromium.
 * Run from repo root: node tests/pronunciation-audit.cjs */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const P=require('../pronunciation256.js');
const html=fs.readFileSync('index.html','utf8');
function el(){const node={style:{},dataset:{},children:[],classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},removeEventListener(){},setAttribute(){},getAttribute(){return null},querySelector(){return null},querySelectorAll(){return []},append(){},appendChild(){},replaceChildren(){},insertAdjacentHTML(){},remove(){},focus(){},scrollIntoView(){},closest(){return null},getBoundingClientRect(){return {width:360,height:740}}};node.firstChild={};node.lastChild={};return node}
const elements=new Map();const document={getElementById(id){if(!elements.has(id))elements.set(id,el());return elements.get(id)},querySelector(){return null},querySelectorAll(){return []},createElement:el,documentElement:el(),body:el(),head:el(),addEventListener(){},fonts:{ready:Promise.resolve()}};
const g={console,document,navigator:{languages:['it-IT'],language:'it-IT'},location:{protocol:'file:'},localStorage:{getItem(){return null},setItem(){},removeItem(){}},addEventListener(){},removeEventListener(){},requestAnimationFrame(){},cancelAnimationFrame(){},setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){},MutationObserver:class{observe(){}disconnect(){}},matchMedia(){return {matches:false,addEventListener(){}}},URL,innerWidth:360,innerHeight:740,scrollTo(){},getComputedStyle(){return {}},speechSynthesis:{getVoices(){return []},addEventListener(){},cancel(){}}};g.window=g;g.self=g;g.ResizeObserver=g.MutationObserver;
vm.createContext(g);
for(const m of html.matchAll(/<script src="\.\/([^"?]+)(?:\?[^" ]*)?"[^>]*><\/script>/g))vm.runInContext(fs.readFileSync(m[1],'utf8'),g,{filename:m[1]});
const assets=fs.readdirSync('.').filter(f=>/^pron25-.*\.js$/.test(f)).sort();assert.equal(assets.length,23);
const raw={window:{}};vm.createContext(raw);
for(const f of assets){const script=fs.readFileSync(f,'utf8');vm.runInContext(script,raw,{filename:f});vm.runInContext(script,g,{filename:f})}
const expected=[['fr','Bonne nuit !','bɔn nɥi'],['fr','Bonjour !','bɔ̃ʒuʁ'],['fr','Je suis étudiant.','ʒə sɥi zetydjɑ̃'],['de','Guten Morgen!','ˈɡuːtən ˈmɔʁɡən'],['de','Hallo!','haˈloː'],['de','Entschuldigung.','ɛntˈʃʊldɪɡʊŋ'],['de','neun','nɔʏ̯n'],['en','quality','ˈkwɒləti'],['it','Buongiorno!','bwɔnˈdʒorno'],['es','¡Buenos días!','ˈbwenos ˈdias'],['pt','Bom dia!','bõ ˈdʒiɐ'],['ru','Привет!','prʲɪˈvʲet'],['hi','नमस्ते!','namaste'],['ar','أربعة','arbaʿa'],['ja','おはようございます！','ohayō gozaimasu'],['zh','你好！','nǐ hǎo']];
for(const [code,text,value] of expected){const actual=P.lookup(code,text,'BROKEN');assert.equal(actual.value,value,`${code}: ${text}`);assert.equal(actual.approx,false)}
assert.equal(P.lookup('fr','other','ʒə- vˈɛ bjˈɛ̃').value,'ʒə vɛ bjɛ̃');
assert.equal(P.lookup('de','other','ɡˈuːtən').value,'ˈɡuːtən');
assert.equal(P.lookup('de','other','nˈɔøn').value,'ˈnɔʏn');
assert.equal(P.lookup('pt','other','ˈbɔlʊ').locale,'pt-PT');
assert.equal(P.lookup('pt','Bom dia!','broken').locale,'pt-BR');
assert.equal(P.lookup('ar','other','wʔnt'),null);
assert.equal(P.lookup('ar','other','ts̪bħ ʕˈalaː χˈajr'),null);
assert.equal(P.lookup('ja','other','漢字'),null);
assert.equal(P.lookup('hi','other','',{roman:'namaste'}).kind,'Romanization');
assert.equal(P.lookup('hi','other','nəmˈʌsteː').kind,'IPA');
const r={};for(const [code,rows] of Object.entries(raw.window.sounds24)){const stats={entries:0,corrected:0,normalised:0,rejected:0};for(const [text,value] of Object.entries(rows)){stats.entries++;const result=P.lookup(code,text,value);if(!result)stats.rejected++;else if(!result.approx)stats.corrected++;else if(result.value!==value)stats.normalised++;if(result?.kind==='IPA')assert.ok(P.validIpa(result.value),`${code}: ${text} ${result.value}`);if(code==='fr'&&result)assert.ok(!/[ˈˌ-]/.test(result.value),text)}r[code]=stats}
assert.equal(Object.keys(r).length,11);console.log('Legacy assets:',JSON.stringify(r));
const matrix=vm.runInContext(`(()=>{
 const codes=LANGS.map(x=>x[0]),byTarget={},seen=new Map();const stats={pairs:0,levels:0,cards:0,missing:0,approx:0,corrected:0,baseMismatch:0};
 for(const target of codes){const per={cards:0,missing:0,approx:0,corrected:0,unique:new Set(),missingUnique:new Set()};for(const base of codes){if(base===target)continue;Object.assign(state,{base,target,speaker225:'m',hideIPA225:false});stats.pairs++;const topics=availableCourse();for(const level of ['A1','A2','B1','B2','C1']){stats.levels++;for(const c of topics.filter(c=>c.level===level))for(const i of c.items){const s=t(i),h=Studio24.pronunciation(s,target),key=target+':'+s;
  // Compare displayed IPA value, excluding the naturally localised tooltip/label.
  const display=h.match(/>([^<]*)<\\/span>$/)?.[1]?.replace(/ · (?:Romanization|Traslitterazione|Романизация|Romanización|Romanisation|Umschrift|Romanização|罗马字转写|ローマ字表記|रोमन लिप्यंतरण|النقل بالحروف اللاتينية|拼音|ローマ字)$/u,'')?.replace(/ · (?:Pinyin|Rōmaji)$/u,'')||'';
  if(seen.has(key)&&seen.get(key)!==display)stats.baseMismatch++;seen.set(key,display);per.cards++;stats.cards++;per.unique.add(s);if(!h){per.missing++;stats.missing++;per.missingUnique.add(s)}else if(h.includes('≈')){per.approx++;stats.approx++}else{per.corrected++;stats.corrected++}
 }}}byTarget[target]={...per,unique:per.unique.size,missingUnique:per.missingUnique.size}}return {stats,byTarget}
})()`,g);
assert.equal(matrix.stats.pairs,110);assert.equal(matrix.stats.levels,550);assert.equal(matrix.stats.baseMismatch,0);assert.equal(matrix.byTarget.fr.missing,0);assert.equal(matrix.byTarget.de.missing,0);assert.ok(matrix.stats.cards>240000);
for(const [code,stats] of Object.entries(matrix.byTarget))assert.equal(stats.missing,0,code+' still has missing readings');
assert.equal(matrix.stats.missing,0);
const newRows=require('../pronunciation258.js');let supplementalCount=0;
for(const [code,rows] of Object.entries(newRows))for(const line of rows.split('\n')){const [text,value]=line.split('|');const entry=P.lookup(code,text);assert.ok(entry,code+': '+text);assert.equal(entry.value,value);assert.equal(entry.approx,true);supplementalCount++}
assert.equal(supplementalCount,408);console.log('Supplemental authored reading aids:',supplementalCount);
assert.equal(P.lookup('pt','A irmã do meu pai tem uma filha.').locale,'pt-PT');
assert.equal(P.lookup('en','The dog hurt its paw.').approx,true);
assert.equal(vm.runInContext(`state.hideIPA225=true;Studio24.pronunciation('Hallo!','de')`,g),'');
console.log('Course matrix:',JSON.stringify(matrix));
