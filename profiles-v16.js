/* Local profile switching. No phone/email is collected, no authentication is
   simulated. Existing installation data remains the first local profile. */
const profileText16={
 title:'My profile|Il mio profilo|Мой профиль|Mi perfil|Mon profil|Mein Profil|Meu perfil|我的个人资料|ملفي الشخصي|मेरी प्रोफ़ाइल',
 name:'Your name|Il tuo nome|Твоё имя|Tu nombre|Ton prénom|Dein Name|Seu nome|你的姓名|اسمك|तुम्हारा नाम',
 unnamed:'My profile|Il mio profilo|Мой профиль|Mi perfil|Mon profil|Mein Profil|Meu perfil|我的个人资料|ملفي الشخصي|मेरी प्रोफ़ाइल',
 create:'Create profile|Crea profilo|Создать профиль|Crear perfil|Créer un profil|Profil erstellen|Criar perfil|创建个人资料|إنشاء ملف|प्रोफ़ाइल बनाएँ',
 edit:'Edit name|Modifica nome|Изменить имя|Editar nombre|Modifier le prénom|Name ändern|Editar nome|修改姓名|تعديل الاسم|नाम बदलें',
 switch:'Switch profile|Cambia profilo|Сменить профиль|Cambiar perfil|Changer de profil|Profil wechseln|Trocar perfil|切换个人资料|تبديل الملف|प्रोफ़ाइल बदलें',
 local:'On this device only. Cloud login and sync are not connected yet.|Solo su questo dispositivo. Accesso e sincronizzazione cloud non ancora attivi.|Только на этом устройстве. Вход и синхронизация через интернет пока не подключены.|Solo en este dispositivo. El acceso y la sincronización en la nube aún no están activos.|Sur cet appareil uniquement. Connexion et synchronisation cloud pas encore activées.|Nur auf diesem Gerät. Cloud-Anmeldung und Synchronisierung noch nicht verbunden.|Somente neste dispositivo. Login e sincronização na nuvem ainda não estão ativos.|仅限本设备。尚未连接云端登录和同步。|على هذا الجهاز فقط. تسجيل الدخول والمزامنة السحابية غير متاحين بعد.|केवल इस डिवाइस पर। क्लाउड लॉगिन और सिंक अभी जुड़े नहीं हैं।',
 keep:'Your current progress stays in its own profile.|I progressi attuali restano nel loro profilo.|Текущий прогресс останется в своём профиле.|Tu progreso actual se conserva en su perfil.|Tes progrès restent dans leur profil.|Dein bisheriger Fortschritt bleibt im eigenen Profil.|Seu progresso atual permanece no perfil.|当前进度保留在原个人资料中。|يبقى تقدمك الحالي في ملفه.|मौजूदा प्रगति अपने प्रोफ़ाइल में रहेगी।',
 save:'Save|Salva|Сохранить|Guardar|Enregistrer|Speichern|Salvar|保存|حفظ|सहेजें',
 active:'Current|Attivo|Текущий|Actual|Actif|Aktiv|Ativo|当前|الحالي|वर्तमान',
 error:'Could not save on this device. Your current progress has not been replaced.|Impossibile salvare su questo dispositivo. I progressi attuali non sono stati sostituiti.|Не удалось сохранить на устройстве. Текущий прогресс не заменён.|No se pudo guardar en este dispositivo. Tu progreso actual no se ha sustituido.|Impossible d’enregistrer sur cet appareil. Tes progrès actuels n’ont pas été remplacés.|Speichern fehlgeschlagen. Dein bisheriger Fortschritt wurde nicht ersetzt.|Não foi possível salvar neste dispositivo. Seu progresso atual não foi substituído.|无法保存在此设备上。当前进度未被替换。|تعذر الحفظ على الجهاز. لم يُستبدل تقدمك الحالي.|इस डिवाइस पर सहेज नहीं सके। मौजूदा प्रगति बदली नहीं गई।',
 blank:'Enter a name.|Inserisci un nome.|Введи имя.|Escribe un nombre.|Saisis un prénom.|Gib einen Namen ein.|Informe um nome.|请输入姓名。|أدخل اسمًا.|नाम दर्ज करें।'
};
const p16=k=>profileText16[k].split('|')[LANGS.findIndex(a=>a[0]===state.base)]||profileText16[k].split('|')[0];
const profileRegistryKey16='goeasy-profiles-v16';
const profileDataKey16=id=>'goeasy-profile-v16-'+id;
function readProfiles16(){try{const p=JSON.parse(localStorage.getItem(profileRegistryKey16)||'null');if(p&&Array.isArray(p.entries)&&p.entries.some(x=>x.id===p.current))return p}catch{}return {current:'original',entries:[{id:'original',name:''}]}}
let profiles16=readProfiles16(),profilePage16=0;
function currentProfile16(){return profiles16.entries.find(p=>p.id===profiles16.current)||profiles16.entries[0]}
function profileName16(p=currentProfile16()){return p.name||p16('unnamed')}
function fresh16(){return {base:state.base,target:state.target,level:'A1',configured:false,xp:0,days:{},done:{},known:{},missed:{},answers:0,correct:0,checkpoints:{},avatar:'chameleon',gear:'starter',avatarChosen:false,pulseWins:0,matchSeen:{},studySeen:{},practiceSeen:{},sounds:true,voiceChoices:{},memory:{},pathScores:{},looks:{},bonusWins:{}}}
function profileSnapshot16(){return JSON.parse(JSON.stringify(state))}
function persistRegistry16(reg){localStorage.setItem(profileRegistryKey16,JSON.stringify(reg))}
function loadProfile16(id,nextRegistry=null,nextState=null){
 if(id===profiles16.current)return;
 const old=profiles16,oldState=profileSnapshot16();
 let target=nextState;
 try{
  if(!target){const raw=localStorage.getItem(profileDataKey16(id));if(!raw)throw Error('Missing local profile');target=JSON.parse(raw)}
  if(!target||typeof target!=='object'||!UI[target.base]||!LANGS.some(a=>a[0]===target.target))throw Error('Invalid local profile');
  const registry=nextRegistry||{...profiles16,current:id};
  // Save both snapshots before changing the active key. Roll back on any error.
  localStorage.setItem(profileDataKey16(old.current),JSON.stringify(oldState));
  localStorage.setItem(profileDataKey16(id),JSON.stringify(target));
  localStorage.setItem('goeasy3',JSON.stringify(target));
  try{persistRegistry16(registry)}catch(err){localStorage.setItem('goeasy3',JSON.stringify(oldState));throw err}
  stopVoice();
  for(const key of Object.keys(state))delete state[key];
  Object.assign(state,fresh16(),target);
  profiles16=registry;active=null;questions=[];qi=0;score=0;locked=false;levelFilter=state.level;pathParentId=null;profilePage16=0;
  showProfile16();
 }catch(e){profileError16(p16('error'))}
}
function profileError16(message){const el=$('profile-error16');if(el)el.textContent=message}
function profileForm16(create){stopVoice();render('<div class="lesson-shell stack profile16"><button class="ghost" onclick="showProfile16()">← '+esc(l('back'))+'</button><h1>'+esc(p16(create?'create':'edit'))+'</h1><form class="card stack" onsubmit="submitProfile16(event,'+(create?'true':'false')+')"><label for="profile-name16">'+esc(p16('name'))+'</label><input id="profile-name16" class="answer" maxlength="40" autocomplete="given-name" dir="auto" required value="'+(create?'':esc(currentProfile16().name))+'"><p id="profile-error16" role="status" class="small"></p><button class="primary full" type="submit">'+esc(p16('save'))+'</button></form><p class="muted small">'+esc(p16(create?'keep':'local'))+'</p></div>','profile')}
function submitProfile16(event,create){event.preventDefault();const name=$('profile-name16').value.trim().replace(/\s+/g,' ');if(!name){profileError16(p16('blank'));return}if(create){const id=typeof crypto!=='undefined'&&crypto.randomUUID?crypto.randomUUID():'p'+Date.now()+'-'+Math.random().toString(36).slice(2,8);loadProfile16(id,{current:id,entries:[...profiles16.entries,{id,name}]},fresh16());return}const next={...profiles16,entries:profiles16.entries.map(p=>p.id===profiles16.current?{...p,name}:p)};try{persistRegistry16(next);profiles16=next;showProfile16()}catch{profileError16(p16('error'))}}
function profileBack16(){if(state.configured)home();else showWelcome()}
function showProfile16(p=profilePage16){stopVoice();const mine=currentProfile16(),others=profiles16.entries.filter(x=>x.id!==mine.id);const pages=Math.max(1,Math.ceil(others.length/2));profilePage16=Math.max(0,Math.min(p,pages-1));render('<div class="lesson-shell stack profile16"><div class="between"><button class="ghost" onclick="profileBack16()">← '+esc(l('back'))+'</button><span class="tag">'+esc(p16('active'))+'</span></div><h1>'+esc(p16('title'))+'</h1><div class="card row profile16-card">'+avatarArt(state.avatar,state.gear,'big')+'<div style="min-width:0;flex:1"><h2 dir="auto">'+esc(profileName16(mine))+'</h2><p class="muted">'+lang(state.target)[2]+' '+esc(displayLang(state.target))+' · '+esc(state.level)+'</p><strong>⚡ '+state.xp+' XP</strong></div><button class="ghost" onclick="profileForm16(false)">✎ '+esc(p16('edit'))+'</button></div><button class="primary full" onclick="profileForm16(true)">＋ '+esc(p16('create'))+'</button>'+(others.length?'<h2>'+esc(p16('switch'))+'</h2>'+others.slice(profilePage16*2,profilePage16*2+2).map(p=>'<button class="secondary full profile16-switch" onclick="switchByIndex16('+profiles16.entries.indexOf(p)+')">👤 <span dir="auto">'+esc(profileName16(p))+'</span> ›</button>').join('')+(pages>1?'<div class="course-pager"><button class="ghost" onclick="showProfile16('+(profilePage16-1)+')" '+(profilePage16===0?'disabled':'')+'>‹</button><span>'+(profilePage16+1)+' / '+pages+'</span><button class="ghost" onclick="showProfile16('+(profilePage16+1)+')" '+(profilePage16===pages-1?'disabled':'')+'>›</button></div>':''):'')+'<p class="muted small">'+esc(p16('local'))+'</p><p id="profile-error16" role="status" class="small"></p><button class="ghost full" onclick="showProgress()">📈 '+esc(l('progress'))+'</button><button class="ghost full" onclick="profileBack16()">'+esc(state.configured?l('continue'):l('start'))+' →</button></div>','profile')}
function switchByIndex16(index){const p=profiles16.entries[index];if(p)loadProfile16(p.id)}
const headerBefore16=header;
header=function(){headerBefore16();const tools=$('header-tools');if(!tools.querySelector)return;const xpButton=tools.querySelector('button:nth-child(2)');if(xpButton){xpButton.setAttribute('onclick','showProfile16(0)');xpButton.setAttribute('aria-label',p16('title')+' · '+state.xp+' XP');xpButton.innerHTML='👤 <span class="profile16-header-name">'+esc(currentProfile16().name||p16('title'))+'</span><span class="profile16-header-xp">⚡ '+state.xp+'</span>';xpButton.classList.add('profile16-header')}};
const welcomeBefore16=showWelcome;
showWelcome=function(){welcomeBefore16();const actions=app.querySelector?.('.welcome-actions');if(actions){const btn=document.createElement('button');btn.className='welcome-secondary';btn.textContent='👤 '+profileName16();btn.onclick=()=>showProfile16(0);actions.append(btn)}};
const settingsBefore16=showSettings;
showSettings=function(){settingsBefore16();const head=app.querySelector?.('.course-setup h1');if(head){const btn=document.createElement('button');btn.className='ghost profile16-settings';btn.textContent='👤 '+profileName16();btn.onclick=()=>showProfile16(0);head.after(btn)}};
if(page==='welcome'&&app.querySelector)showWelcome();
