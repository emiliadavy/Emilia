function companionFace23(id=state.avatar){
 return '<span class="companion-face23 face-'+esc(id)+'" aria-hidden="true">'+avatarArt(id,state.gear,'footer-face23')+'</span>';
}
function companionButton23(){
 const profile=currentProfile16()?.name?.trim();
 return '<div class="companion-nav23"><button type="button" class="face218" onclick="profile220()" aria-label="'+esc(p16('title'))+'">'+companionFace23()+'</button>'+(profile?'<button type="button" class="companion-nav-name23" dir="auto" onclick="profile220()">'+esc(profile)+'</button>':'')+'</div>';
}
function score220(){
 return '🔥 '+streakCount()+' · '+tr('Days in a row','Giorni consecutivi','Дней занятий подряд')+'<br>⚡ '+state.xp+' · '+tr('Experience points','Punti esperienza','Очки опыта за задания')
}
function profile220(stats=false){
 const d=document.createElement('dialog')
 d.className='profile220'
 const item=(action,label,cls='ghost')=>'<button class="'+cls+'" onclick="this.closest(\'dialog\').close();'+action+'">'+esc(label)+'</button>'
 const rename=currentProfile16().name?.trim()?p16('edit'):tr('Add name','Aggiungi nome','Указать имя')
 d.innerHTML='<h2>'+esc(stats?l('progress'):p16('title'))+'</h2><div class="score220">'+score220()+'</div>'+
 (stats?'':item('profileForm16(false)','✎  '+rename)+item('showCompanionPicker22()',tr('Change character','Cambia personaggio','Изменить персонажа'))+item("setAvatarTab('appearance')",tr('Outfit and appearance','Abiti e aspetto','Одежда и внешность')))+
 item('showProgress()',l('progress')+' ›')+
 (stats?'':(window.StudyTips259?.menuItem()||''))+
 (stats?'':item('home()',l('course'))+item('showSettings()',l('settings'))+item('showProfile16(0)',tr('Manage profiles','Gestisci profili','Управление профилями')))+item('',l('continue')+' →','primary')
 document.body.append(d)
 d.onclose=()=>d.remove()
 d.showModal()
}
header=function(){
 oldHeader22()
 document.querySelectorAll('.top220,.companion-nav23,.scores220,.welcome-companion22').forEach(el=>el.remove())
 nav.classList.remove('companion-only23')
 nav.classList.toggle('hidden',!state.configured||!['home','words','progress','settings','avatar','lab'].includes(page))
 const welcome=app.querySelector('.welcome-screen')
 const metric=(icon,val,title)=>'<button onclick="profile220(true)" aria-label="'+esc(title)+' '+val+'">'+icon+' '+(val>=10000?Math.floor(val/1000)+'k':val)+'</button>'
 const scores='<div class="scores220" dir="ltr">'+metric('🔥',streakCount(),tr('Days in a row','Giorni consecutivi','Дней подряд'))+metric('⚡',state.xp,tr('Experience points','Punti esperienza','Очки опыта'))+'<button onclick="showSettings()" aria-label="'+esc(displayLang(state.target))+' '+esc(state.level)+'">'+lang(state.target)[2]+' '+esc(state.level)+'</button></div>'
 $('header-tools').innerHTML=welcome?'':scores
 if(welcome){
  welcome.insertAdjacentHTML('afterbegin',companionButton23()+(state.configured?scores:''))
  if(state.configured){
   welcome.querySelector('.welcome-actions').prepend(welcome.querySelector('.welcome-language'))
   const row=document.createElement('div')
   row.className='top220'
   row.append(welcome.querySelector('.companion-nav23'),welcome.querySelector('.scores220'))
   welcome.prepend(row)
  }
 }else $('brand').insertAdjacentHTML('beforebegin',companionButton23())
}
header()
