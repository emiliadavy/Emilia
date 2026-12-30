(()=>{
 const controls=document.createElement('div')
 controls.id='flip219'
 controls.innerHTML='<button class="ghost">‹</button><span></span><button class="ghost">›</button>'
 document.body.append(controls)
 let stops=[],page=0,task
 function show(){
  page=Math.max(0,Math.min(page,stops.length-1))
  app.scrollTop=stops[page]||0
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
  const limit=app.scrollHeight-app.clientHeight
  const height=app.clientHeight-56
  const positions=[...app.querySelectorAll('button,input,select,.card,p,h2,h3,.row')].map(el=>{
   const r=el.getBoundingClientRect()
   return r.height?Math.floor(r.top-rect.top+app.scrollTop)-4:0
  }).sort((a,b)=>a-b)
  stops=[0]
  let start=0
  while(start<limit){
   const end=start+height
   start=Math.min(limit,positions.filter(x=>x>start+height*.62&&x<=end).pop()||end-30)
   stops.push(start)
  }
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
