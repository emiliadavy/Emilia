/* Customizable companion, with optional onboarding and local-only preferences. */
const AVATAR_COLORS={
 skin:['#f3d0b1','#dba580','#aa7355','#70462e','#a6f1a4','#b4a1f2'],
 eyes:['#493423','#4378a6','#52885b','#a17b39','#744fac'],
 hair:['#322330','#78452d','#d5a856','#101528','#9e5eec','#e15a78'],
 outfit:['#86c5a5','#9876df','#596ebc','#f5ae65','#e57a9c','#4f566b'],
 shoes:['#f4f4ff','#242739','#b4ed8c','#e49a74','#8d7fdb'],
};
const AVATAR_STYLES={haircut:['✦','〰','▰','●'],glasses:['—','👓','🕶️'],accessory:['—','🎧','🧣','🎀','⭐','🧢']};
const AVATAR_LABELS={skin:['Skin tone','Carnagione','Цвет кожи'],eyes:['Eyes','Occhi','Глаза'],hair:['Hair colour','Colore dei capelli','Цвет волос'],haircut:['Hair style','Acconciatura','Причёска'],outfit:['Outfit','Vestiti','Одежда'],shoes:['Shoes','Scarpe','Обувь'],glasses:['Glasses','Occhiali','Очки'],accessory:['Accessories','Accessori','Аксессуары']};
function avatarPrefs(id=state.avatar){return {...{skin:id==='leo'?2:id==='alien'?4:1,eyes:1,hair:id==='leo'?0:1,haircut:id==='maya'?1:0,outfit:0,shoes:0,glasses:0,accessory:0},...(state.looks||{})[id]}}
function hasCustomAvatar(id){return ['alien','fox'].includes(id)||!!state.looks?.[id]}
function customDrawing(id){const p=avatarPrefs(id),color=k=>AVATAR_COLORS[k][p[k]]||AVATAR_COLORS[k][0];return '<span class="custom-doll doll-'+id+' cut-'+p.haircut+'" style="--skin:'+color('skin')+';--eye:'+color('eyes')+';--hair:'+color('hair')+';--outfit:'+color('outfit')+';--shoe:'+color('shoes')+'"><i class="doll-ears"></i><i class="doll-hair"></i><i class="doll-face"><b></b><b></b><em></em></i><i class="doll-fringe"></i><i class="doll-body"></i><i class="doll-legs"></i><i class="doll-shoes"></i>'+(p.glasses?'<i class="doll-glasses">'+AVATAR_STYLES.glasses[p.glasses]+'</i>':'')+(p.accessory?'<i class="doll-extra">'+AVATAR_STYLES.accessory[p.accessory]+'</i>':'')+'</span>'}
function changeLook(k,v){const values=AVATAR_COLORS[k]||AVATAR_STYLES[k];v=Number(v);if(!values||!Number.isInteger(v)||v<0||v>=values.length)return;state.looks ||= {};state.looks[state.avatar]={...avatarPrefs(),[k]:v};save();showAvatar()}
function resetLook(){if(state.looks)delete state.looks[state.avatar];save();showAvatar()}
function lookEditor(){if(!['maya','leo','alien','fox'].includes(state.avatar))return '';const p=avatarPrefs(),labels=AVATAR_LABELS;return '<details class="card avatar-editor" '+(state.looks?.[state.avatar]?'open':'')+'><summary>'+tr('Customize your character','Personalizza il personaggio','Настрой внешность')+'</summary><div class="custom-grid">'+Object.entries({...AVATAR_COLORS,...AVATAR_STYLES}).map(([k,vs])=>'<div class="look-control"><strong>'+esc(local(labels[k]))+'</strong><div class="swatches">'+vs.map((v,j)=>'<button aria-label="'+esc(local(labels[k]))+' '+(j+1)+'" aria-pressed="'+(j===p[k])+'" class="swatch '+(j===p[k]?'selected':'')+'" onclick="changeLook(\''+k+'\','+j+')" '+(v.startsWith('#')?'style="background:'+v+'"':'')+'>'+(v.startsWith('#')?'':v)+'</button>').join('')+'</div></div>').join('')+'</div><button class="ghost full" onclick="resetLook()">'+tr('Default appearance','Aspetto predefinito','Внешность по умолчанию')+'</button></details>'}
