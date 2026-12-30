(()=>{
 const controls=document.createElement('div')
 controls.id='flip219'
 controls.innerHTML='<button class="ghost">‹</button><span></span><button class="ghost">›</button>'
 document.body.append(controls)
 let stops=[],page=0,task
 function show(){
  page=Math.max(0,Math.min(page,stops.length-1))
  const start=stops[page]||0
  const next=stops[page+1]
  app.style.setProperty('--trim227',Math.max(52,next?app.clientHeight-next+start:52)+'px')
  app.scrollTop=start
  controls.firstChild.disabled=!page
  controls.lastChild.disabled=page===stops.length-1
  controls.children[1].textContent=(page+1)+' / '+stops.length
 }
 controls.firstChild.onclick=()=>{page--;show()}
 controls.lastChild.onclick=()=>{page++;show()}
 function measure(){
  app.classList.remove('paged219')
  controls.hidden=true
  app.removeAttribute('data-fit226')
  const welcome239=app.querySelector('.welcome-screen')
  if(welcome239){
   page=0;stops=[];app.scrollTop=0;app.style.removeProperty('--trim227')
   const core=welcome239.querySelector('.welcome-core'),art=core.querySelector('.welcome-orbit')
   welcome239.removeAttribute('data-tight239')
   welcome239.style.setProperty('--art239','120px')
   for(let stage=0;stage<4;stage++){
    const parts=[...core.children].filter(x=>getComputedStyle(x).display!=='none')
    const free=core.clientHeight-parts.reduce((n,x)=>n+(x===art?0:x.offsetHeight),0)-Math.max(0,parts.length-1)*6
    if(stage===3&&free>=0)break
    if(free>=138){
     welcome239.style.setProperty('--art239',Math.min(free-18,Math.floor(core.clientWidth*.78),300)+'px')
     break
    }
    welcome239.dataset.tight239=String(stage+1)
   }
   return
  }
  if(app.clientHeight>=220){
   for(const stage of ['1','2']){
    if(app.scrollHeight<=app.clientHeight+1)break
    app.dataset.fit226=stage
   }
  }
  if(app.scrollHeight<=app.clientHeight+1||app.clientHeight<220){page=0;app.scrollTop=0;return}
  const rect=app.getBoundingClientRect()
  controls.style.top=rect.bottom-51+'px'
  controls.style.left=rect.left+'px'
  controls.style.width=rect.width+'px'
  app.classList.add('paged219')
  controls.hidden=false
  // Measure whole cards and control groups. Nested labels and audio
  // buttons must never create a page break inside a dictionary entry.
  const height=app.clientHeight-56
  app.style.setProperty('--tail227',app.clientHeight+'px')
  const rows=[]
  function collect(el){
   const r=el.getBoundingClientRect()
   if(!r.height||getComputedStyle(el).position==='fixed')return
   if((r.height<=height-6&&!el.matches('#wordList,.course-list,.path-rows,.stage-grid'))||!el.children.length){
    const y=r.top-rect.top+app.scrollTop
    rows.push([Math.floor(y)-2,Math.ceil(y+r.height)+2])
   }else for(const child of el.children)collect(child)
  }
  for(const child of app.children)collect(child)
  rows.sort((a,b)=>a[0]-b[0])
  stops=[0]
  let start=0, bottom=0
  for(const [top,end] of rows){
   if(end>start+height && top>start+3 && top>=bottom-4){
    start=top
    stops.push(start)
   }
   bottom=Math.max(bottom,end)
   while(end>start+height){
    start+=height-22
    stops.push(start)
   }
  }
  if(stops.length===1){controls.hidden=true;app.classList.remove('paged219')}
  show()
 }
 function schedule(){cancelAnimationFrame(task);task=requestAnimationFrame(measure)}
 new MutationObserver(records=>{
  if(records.some(r=>r.target===app||r.target.id==='wordList'&&r.target.children.length<=21))page=0
  schedule()
 }).observe(app,{childList:true,subtree:true})
 new ResizeObserver(schedule).observe(app)
 app.addEventListener('toggle',schedule,true)
 window.addEventListener('resize',schedule)
 app.addEventListener('load',schedule,true)
 document.fonts.ready.then(schedule)
})()
;(()=>{
const actions={
 en:'Previous|Next|Pause or resume|Stop|Search',ru:'Назад|Далее|Пауза или продолжить|Остановить|Поиск',it:'Indietro|Avanti|Pausa o riprendi|Ferma|Cerca',es:'Anterior|Siguiente|Pausar o continuar|Detener|Buscar',fr:'Précédent|Suivant|Pause ou reprise|Arrêter|Rechercher',de:'Zurück|Weiter|Pause oder fortsetzen|Stopp|Suchen',pt:'Anterior|Próximo|Pausar ou continuar|Parar|Pesquisar',hi:'पिछला|अगला|रोकें या जारी रखें|बंद करें|खोजें',ar:'السابق|التالي|إيقاف مؤقت أو متابعة|إيقاف|بحث',zh:'上一页|下一页|暂停或继续|停止|搜索',ja:'前へ|次へ|一時停止または再開|停止|検索'}
function label(root){
 const [prev,next,pause,stop,search]=(actions[state.base]||actions.en).split('|')
 const labels={'‹':prev,'›':next,'←':prev,'→':next,'⏸':pause,'■':stop,'🔍':search,'🐢':l('listenSlow'),'🔊':l('listen')}
 for(const el of root.querySelectorAll('button')){
  const name=labels[el.textContent.trim()]
  if(name&&(!el.hasAttribute('aria-label')||el.matches('.pause221,[data-auto235]'))){
   el.setAttribute('aria-label',name);el.dataset.auto235=''
  }
 }
 for(const el of root.querySelectorAll('.levels218 button'))el.setAttribute('aria-pressed',String(el.textContent.trim()===levelFilter))
 for(const el of root.querySelectorAll('#page219,.example221,.deck219 .phrase,.token24'))el.lang=lang(state.target)[3]
 for(const el of root.querySelectorAll('#paging219 span,#flip219 span'))el.setAttribute('aria-live','polite')
}
let tick
const refresh=()=>{cancelAnimationFrame(tick);tick=requestAnimationFrame(()=>label(document))}
new MutationObserver(refresh).observe(document.body,{childList:true,subtree:true})
refresh()
})()
