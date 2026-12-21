/* Go Easy 20.3: one compact facial portrait in the bottom navigation.
   The original full-body artwork is retained everywhere else. */
function companionFace23(id=state.avatar){
 return '<span class="companion-face23 face-'+esc(id)+'" aria-hidden="true">'+avatarArt(id,state.gear,'footer-face23')+'</span>';
}
function companionFooterButton23(){
 const name=companionName22();
 return '<button class="companion-nav23'+(page==='avatar'?' active':'')+'" onclick="showCompanionPicker22()" aria-label="'+esc(chooseTitle22()+': '+name)+'">'+companionFace23()+'<span class="companion-nav-name23">'+esc(name)+'</span></button>';
}
header=function(){
 // The original header has no selected-character photograph.
 oldHeader22();
 $('header-tools').querySelector?.('.header-pulse')?.remove();
 app.querySelector?.('.welcome-companion22')?.remove();
 const compact=!state.configured||!['home','words','progress','settings','avatar','lab'].includes(page);
 nav.classList.remove('hidden');nav.classList.toggle('companion-only23',compact);
 if(compact){
  nav.innerHTML='<div class="inner">'+companionFooterButton23()+'</div>';
 }else{
  const inner=nav.querySelector?.('.inner');
  if(inner)inner.insertAdjacentHTML('beforeend',companionFooterButton23());
 }
};
header();
