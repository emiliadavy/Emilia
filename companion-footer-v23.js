function companionFace23(id=state.avatar){
 return '<span class="companion-face23 face-'+esc(id)+'" aria-hidden="true">'+avatarArt(id,state.gear,'footer-face23')+'</span>';
}
function companionButton23(){
 const name=currentProfile16()?.name?.trim() || (page==='welcome'?'':companionName22());
 return '<button class="companion-nav23'+(page==='avatar'?' active':'')+'" onclick="showCompanionPicker22()" title="'+esc(name||chooseTitle22())+'" aria-label="'+esc(chooseTitle22()+(name?': '+name:''))+'">'+companionFace23()+(name?'<span class="companion-nav-name23">'+esc(name)+'</span>':'')+'</button>';
}
header=function(){
 oldHeader22();
 $('header-tools').querySelector?.('.header-pulse')?.remove();
 app.querySelector?.('.welcome-companion22')?.remove();
 document.querySelectorAll('.companion-nav23').forEach(button=>button.remove());
 nav.classList.remove('companion-only23');
 nav.classList.toggle('hidden',!state.configured||!['home','words','progress','settings','avatar','lab'].includes(page));
 const courseButton=$('header-tools').querySelector?.('.pill:first-child');
 if(courseButton){
  const label=courseButton.textContent;
  courseButton.setAttribute('aria-label',label);
  courseButton.innerHTML='<span class="course-full23">'+esc(label)+'</span><span class="course-small23">'+lang(state.target)[2]+' '+esc(state.level)+'</span>';
 }
 const welcome=app.querySelector?.('.welcome-screen');
 if(welcome)welcome.insertAdjacentHTML('afterbegin',companionButton23());
 else $('brand').insertAdjacentHTML?.('beforebegin',companionButton23());
};
header();

