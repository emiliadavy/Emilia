function companionFace23(id=state.avatar){
 return '<span class="companion-face23 face-'+esc(id)+'" aria-hidden="true">'+avatarArt(id,state.gear,'footer-face23')+'</span>';
}
function companionButton23(){
 const profile=currentProfile16()?.name?.trim();
 const name=profile || (page==='welcome'?'':companionName22());
 const face='<button type="button" class="face218" onclick="showCompanionPicker22()" aria-label="'+esc(chooseTitle22())+'">'+companionFace23()+'</button>';
 const label=name?'<button type="button" class="companion-nav-name23" dir="auto" onclick="showProfile16(0)" title="'+esc(p16('title'))+'">'+esc(name)+'</button>':'';
 return '<div class="companion-nav23">'+face+label+'</div>';
}
header=function(){
 oldHeader22();
 const points=$('header-tools').querySelector?.('button:nth-child(2)');
 if(points)points.innerHTML='<span class="profile16-header-xp">⚡ '+state.xp+'</span>';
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

