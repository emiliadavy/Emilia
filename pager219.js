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
  if(!app.querySelector('.welcome-screen') && app.clientHeight>=220){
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
