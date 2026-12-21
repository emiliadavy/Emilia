/* GoEasy 20.2: named companions and instant, non-destructive selection on every screen. */
const COMPANION_NAMES22={
 maya:['Emilia','Emilia','Эмилия'],
 sofia:['Natalia','Natalia','Наталия'],
 rio:['Inna','Inna','Инна'],
 leo:['Leo','Leo','Лео'],
 kai:['Rolan','Rolan','Ролан'],
 alex:['Paul','Paul','Paul'],
 ugo:['Ugo','Ugo','Ugo']
};
PULSE_AVATARS.push(['ugo',COMPANION_NAMES22.ugo,'']);
for(const a of PULSE_AVATARS)if(COMPANION_NAMES22[a[0]])a[1]=COMPANION_NAMES22[a[0]];
YORKIE_NAMES21.splice(0,3,'Lapka','Lapka','Лапка');
EXTRA_COPY.Lapka={es:'Lapka',fr:'Lapka',de:'Lapka',pt:'Lapka',zh:'拉普卡',ar:'لابكا',hi:'लापका',ja:'ラプカ'};
for(const arr of [AV20_HUMANS,HUMAN_AVATARS])if(!arr.includes('ugo'))arr.push('ugo');
installSheet20('ugo22','./ugo-v22.webp',2,4);
const oldAvatarCell22=avatarCell20;
avatarCell20=function(id,p,celebrate=false){
 if(id!=='ugo')return oldAvatarCell22(id,p,celebrate);
 if(p.accessory)return ['ugo22',p.accessory===1?0:1,3,false];
 if(p.length>0&&p.style===0)return p.length===3?['ugo22',1,1,false]:['ugo22',p.length===1?0:1,2,false];
 return ['ugo22',p.style===2?1:0,p.style===1?1:0,false];
};
const oldAvailable22=av20Available;
av20Available=function(id,k){return id==='ugo'?true:oldAvailable22(id,k)};
const oldOptions22=options20;
options20=function(id,k){const v=oldOptions22(id,k);return id==='ugo'&&k==='accessory'?v.slice(0,3):v};
const oldPalette22=humanPalette;
humanPalette=function(id,k){
 if(id!=='ugo'||k!=='outfit')return oldPalette22(id,k);
 return ['#9f4b54',...oldPalette22('leo','outfit').slice(1)];
};
function normalizeCompanion22(){if(state.avatar==='fox'){state.avatar='rio';save()}}
normalizeCompanion22();
const oldLoad22=loadProfile16;loadProfile16=function(...args){const result=oldLoad22(...args);normalizeCompanion22();if(page==='profile')header();return result};
const oldShowAvatar22=showAvatar;showAvatar=function(){normalizeCompanion22();return oldShowAvatar22()};
const previousArt22=avatarArt;
avatarArt=function(id=state.avatar,gear=state.gear,extra=''){
 if(id==='fox')id='rio';
 const html=previousArt22(id,gear,extra);
 if(id!==state.avatar||extra.includes('select-preview'))return html;
 return html.replace('<span class=','<span data-companion22="1" data-extra22="'+esc(extra)+'" class=');
};
function companionName22(){return local((PULSE_AVATARS.find(a=>a[0]===state.avatar)||PULSE_AVATARS[2])[1])}
function chooseTitle22(){return ui20('Choose companion','Scegli un personaggio','Выбрать персонажа','Elige personaje','Choisir un personnage','Begleiter wählen','Escolher personagem','选择伙伴','اختر شخصية','साथी चुनें','キャラクターを選ぶ')}
function wardrobeTitle22(){return ui20('Wardrobe','Guardaroba','Гардероб','Vestuario','Garde-robe','Garderobe','Guarda-roupa','衣橱','خزانة الملابس','अलमारी','着せ替え')}
const oldHeader22=header;
header=function(){
 oldHeader22();
 const tools=$('header-tools'),button=tools.querySelector?.('.header-pulse');
 const markup=avatarArt(state.avatar,state.gear,'header-preview22')+'<span class="companion-label22">'+esc(companionName22())+'</span>';
 if(button){button.className='header-companion22';button.setAttribute('onclick','showCompanionPicker22()');button.setAttribute('aria-label',chooseTitle22()+': '+companionName22());button.innerHTML=markup}
 const welcome=app.querySelector?.('.welcome-screen');
 if(welcome&&!welcome.querySelector('.welcome-companion22'))welcome.insertAdjacentHTML('afterbegin','<button class="header-companion22 welcome-companion22" onclick="showCompanionPicker22()" aria-label="'+esc(chooseTitle22())+'">'+markup+'</button>');
};
function closeCompanionPicker22(){
 const d=$('companion-picker22');if(!d)return;
 if(typeof d.close==='function'&&d.open)d.close();
 d.remove?.();
}
function chooseCompanion22(id){
 if(!PULSE_AVATARS.some(a=>a[0]===id))return;
 state.avatar=id;state.avatarChosen=true;save();
 closeCompanionPicker22();
 if(page==='avatar'){showAvatar();return}
 // Do not rerender the active lesson. Replace only the companion illustrations.
 document.querySelectorAll('[data-companion22]').forEach(el=>{
  const extra=el.dataset.extra22||'';
  el.outerHTML=avatarArt(state.avatar,state.gear,extra);
 });
 const welcome=app.querySelector?.('.welcome-companion22');
 if(welcome){welcome.innerHTML=avatarArt(state.avatar,state.gear,'header-preview22')+'<span class="companion-label22">'+esc(companionName22())+'</span>'}
 header();
}
function showCompanionPicker22(){
 if($('companion-picker22'))return;
 const d=document.createElement('dialog');d.id='companion-picker22';d.className='companion-picker22';d.setAttribute('aria-labelledby','companion-picker-title22');
 const normal=['home','words','progress','settings','avatar','lab','welcome','profile','audio','topic'].includes(page);
 d.innerHTML='<div class="between"><h2 id="companion-picker-title22">'+esc(chooseTitle22())+'</h2><button class="ghost close-picker22" aria-label="'+esc(l('back'))+'" onclick="closeCompanionPicker22()">×</button></div><div class="companion-grid22">'+PULSE_AVATARS.map(a=>'<button class="companion-choice22 '+(state.avatar===a[0]?'selected':'')+'" aria-pressed="'+(state.avatar===a[0])+'" onclick="chooseCompanion22(\''+a[0]+'\')">'+avatarArt(a[0],'starter','select-preview')+'<strong>'+esc(local(a[1]))+'</strong></button>').join('')+'</div>'+(normal?'<button class="secondary full" onclick="closeCompanionPicker22();showAvatar()">'+esc(wardrobeTitle22())+'</button>':'<button class="ghost full" onclick="closeCompanionPicker22();pulseTip()">'+esc(ui20('Study tip','Consiglio','Подсказка'))+'</button>');
 document.body.appendChild(d);d.addEventListener('close',()=>d.remove());d.addEventListener('click',e=>{if(e.target===d)closeCompanionPicker22()});
 if(typeof d.showModal==='function')d.showModal();else d.setAttribute('open','');
}
header();
