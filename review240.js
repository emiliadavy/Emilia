// Merge only identical bilingual prompts. Preserve punctuation, accents and case.
const Review240=(()=>{
 const clean=s=>s.normalize('NFC').trim().replace(/\s+/gu,' ')
 const signature=i=>JSON.stringify([clean(t(i)),clean(native(i))])
 let session=new Map()
 function groups(kind){
  const now=Date.now(),out=new Map()
  for(const item of archive225()){
   const k=key(item),memory=state.memory?.[k],miss=Number(state.missed[k])||0
   if(kind==='review'?!miss:!(memory?.due<=now))continue
   const id=signature(item)
   if(!out.has(id))out.set(id,{item,keys:new Set(),miss:0,due:Infinity})
   const row=out.get(id)
   row.keys.add(k);row.miss=Math.max(miss,row.miss);row.due=Math.min(row.due,memory?.due??Infinity)
  }
  return [...out.values()].sort((a,b)=>b.miss-a.miss||a.due-b.due)
 }
 function list(kind,limit){
  const rows=groups(kind)
  if(limit)session=new Map(rows.slice(0,limit).map(r=>[key(r.item),r.keys]))
  return rows.slice(0,limit).map(r=>r.item)
 }
 function finish(items,failed){
  for(const {item} of items)if(!failed.has(item.id)){
   for(const k of session.get(key(item))||[key(item)])delete state.missed[k]
  }
  session.clear();save()
 }
 function sync(item,ok){
  const k=key(item),record=state.memory[k]
  if(!ok||!record)return
  for(const other of session.get(k)||[]){
   if(other===k||!state.memory[other])continue
   const step=Math.min((state.memory[other].step??-1)+1,MEMORY_INTERVALS.length-1)
   state.memory[other]={step,due:Date.now()+MEMORY_INTERVALS[step]*86400000}
  }
  save()
 }
 function rounds(items,bank){
  const first=[],second=[]
  for(const item of items){
   const pool=shuffle(bank.filter(q=>q.item===item))
   const a=pool.find(q=>q.kind==='listen'||q.kind==='translate')||pool[0]
   if(!a)continue
   first.push(a)
   const b=pool.find(q=>['type','order','dictation'].includes(q.kind)&&q.kind!==a.kind)||pool.find(q=>q.kind!==a.kind)
   if(b)second.push(b)
  }
  return first.concat(second)
 }
 return {list,finish,sync,rounds}
})()
