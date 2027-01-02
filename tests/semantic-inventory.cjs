/** Diagnostic inventory of actual course cards and potentially ambiguous prompts.
 * Run from repository root:
 *   node tests/semantic-inventory.cjs
 *   node tests/semantic-inventory.cjs --output /tmp/semantic-inventory.json
 *   node tests/semantic-inventory.cjs --speaker=f --output /tmp/female-inventory.json
 * A collision is a candidate for linguistic review, not necessarily an error.
 * Exact row counts and script/format checks do not certify natural translations.
 */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8');
function el(){const node={style:{},dataset:{},children:[],classList:{add(){},remove(){},toggle(){},contains(){return false}},addEventListener(){},removeEventListener(){},setAttribute(){},getAttribute(){return null},querySelector(){return null},querySelectorAll(){return []},append(){},appendChild(){},replaceChildren(){},insertAdjacentHTML(){},remove(){},focus(){},scrollIntoView(){},closest(){return null},getBoundingClientRect(){return {width:360,height:740}}};node.firstChild={};node.lastChild={};return node}
const elements=new Map();const document={getElementById(id){if(!elements.has(id))elements.set(id,el());return elements.get(id)},querySelector(){return null},querySelectorAll(){return []},createElement:el,documentElement:el(),body:el(),head:el(),addEventListener(){},fonts:{ready:Promise.resolve()}};
const g={console,document,navigator:{languages:['it-IT'],language:'it-IT'},location:{protocol:'file:'},localStorage:{getItem(){return null},setItem(){},removeItem(){}},addEventListener(){},removeEventListener(){},requestAnimationFrame(){},cancelAnimationFrame(){},setTimeout(){},clearTimeout(){},setInterval(){},clearInterval(){},MutationObserver:class{observe(){}disconnect(){}},matchMedia(){return {matches:false,addEventListener(){}}},URL,innerWidth:360,innerHeight:740,scrollTo(){},getComputedStyle(){return {}},speechSynthesis:{getVoices(){return []},addEventListener(){},cancel(){}}};g.window=g;g.self=g;g.ResizeObserver=g.MutationObserver;
vm.createContext(g);
for(const m of html.matchAll(/<script src="\.\/([^"?]+)(?:\?[^" ]*)?"[^>]*><\/script>/g))vm.runInContext(fs.readFileSync(m[1],'utf8'),g,{filename:m[1]});

const speaker=process.argv.includes('--speaker=f')?'f':'m';
const inventory=vm.runInContext(`(()=>{
 const codes=LANGS.map(row=>row[0]),unique=new Map(),collisions=new Map();
 const stats={pairs:0,levels:0,cards:0,topics:0,byTarget:{}};
 for(const target of codes)for(const base of codes){
  if(base===target)continue;
  Object.assign(state,{base,target,speaker225:${JSON.stringify(speaker)}});
  stats.pairs++;
  const totals=stats.byTarget[target]||=( {cards:0,levels:{}} );
  const topics=availableCourse();
  for(const level of ['A1','A2','B1','B2','C1']){
   stats.levels++;
   for(const topic of topics.filter(c=>c.level===level)){
    stats.topics++;
    for(const i of topic.items){
     stats.cards++;totals.cards++;totals.levels[level]=(totals.levels[level]||0)+1;
     const key=JSON.stringify(Object.entries(i.text).sort(([a],[b])=>a.localeCompare(b)));
     if(!unique.has(key))unique.set(key,{text:i.text,uses:0,topics:new Set(),ids:new Set(),levels:new Set()});
     const rec=unique.get(key);rec.uses++;rec.topics.add(topic.id);rec.ids.add(i.id);rec.levels.add(level);
    }
    for(const code of [base,target]){
     const groups=new Map();
     for(const i of topic.items){
      const k=canonical225(i.text[code],code,true);
      if(!groups.has(k))groups.set(k,[]);
      groups.get(k).push(i);
     }
     for(const [prompt,items] of groups)if(items.length>1){
      const concepts=items.map(i=>i.text.en).sort();
      const key=JSON.stringify([code,topic.id,prompt,concepts]);
      if(!collisions.has(key))collisions.set(key,{code,topic:topic.id,level,prompt,concepts,occurrences:0});
      collisions.get(key).occurrences++;
     }
    }
   }
  }
 }
 const rows=[...unique.values()].map(({ids,topics,levels,...rest})=>({...rest,ids:[...ids],topics:[...topics],levels:[...levels]}));
 const complete=rows.filter(r=>codes.every(c=>r.text[c])).length;
 return {stats,codes,unique:rows,potentialCollisions:[...collisions.values()],summary:{rows:rows.length,all11:complete,partial:rows.length-complete,collisions:collisions.size}};
})()`,g);
assert.equal(inventory.stats.pairs,110);
assert.equal(inventory.stats.levels,550);
console.log(JSON.stringify({speaker,stats:inventory.stats,...inventory.summary}));
const option=process.argv.indexOf('--output');
if(option!==-1){
 assert.ok(process.argv[option+1],'--output must be followed by a filename');
 fs.writeFileSync(process.argv[option+1],JSON.stringify(inventory,null,2));
}
