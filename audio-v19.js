/* GoEasy audio 19: device-native voice quality selection and genuinely slow study mode.
   No API key, external TTS service or account required. */
const AUDIO19_NORMAL=0.90, AUDIO19_SLOW=0.52, AUDIO19_PAUSE=380;
const AUDIO19_VOICES={
 en:/\b(samantha|daniel|serena|ava|allison|tom|karen|moira|tessa|kate|jamie|aria|jenny|guy|sonia|ryan)\b/i,
 it:/\b(alice|luca|federica|paola|elsa|isabella|diego)\b/i,
 ru:/\b(milena|yuri|katya|svetlana|dmitry|pavel)\b|милена|юрий|светлана/i,
 es:/\b(m[oó]nica|jorge|paulina|marisol|helena|elvira|alvaro)\b/i,
 fr:/\b(thomas|am[eé]lie|audrey|aur[eé]lie|chlo[eé]|nicolas|denise|henri)\b/i,
 de:/\b(anna|markus|petra|yannick|katja|conrad|seraphina)\b/i,
 pt:/\b(luciana|joana|felipe|francisca|antonio|raquel)\b/i,
 zh:/ting[ -]?ting|xiaoxiao|xiaoyi|yunxi|yunjian|mei[ -]?jia|婷婷|晓晓|曉曉/i,
 ar:/\b(maged|tarik|laila|hoda|salma|shakir|zariyah)\b/i,
 hi:/\b(lekha|sangeeta|swara|madhur|hemant|kalpana)\b/i,
 ja:/\b(kyoko|otoya|hattori|nanami|keita|ayumi|haruka|ichiro)\b|京子|音也|七海/i
};
const AUDIO19_BAD=/\b(bad news|bahh|bells|boing|bubbles|cellos|good news|jester|junior|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|albert|fred|novelty|whispering|cathy)\b/i;
const AUDIO19_BASIC=/\b(compact|espeak|festival|flite|mbrola|robotic|sapi4|sam)\b/i;
const AUDIO19_HIGH=/\b(natural|neural|wavenet|wave net|studio|chirp)\b|自然音声|自然语音|自然語音/i;
const AUDIO19_PREMIUM=/\b(premium|high quality|high-quality|siri)\b|プレミアム|高品質|高质量|премиум/i;
const AUDIO19_ENHANCED=/\b(enhanced|mejorad[ao]|migliorat[ao]|erweitert|am[eé]lior[eé]e?)\b|улучшенн|拡張|增强/i;
function audio19Locale(s){return String(s||'').replace(/_/g,'-').toLowerCase()}
function audio19VoiceText(v){return String(v.name||'')+' '+String(v.voiceURI||'')}
function audio19SameLanguage(v,code){
 const tag=audio19Locale(v.lang),base=tag.split('-')[0];
 // Mandarin only: do not confuse Cantonese with Mandarin merely because both use zh.
 if(code==='zh')return base==='cmn'||(base==='zh'&&!/^zh-(hk|mo)(-|$)/i.test(tag)&&!/cantonese|yue|粵語|粤语/i.test(audio19VoiceText(v)));
 return base===code;
}
function audio19Grade(v){
 const s=audio19VoiceText(v);
 if(AUDIO19_BASIC.test(s))return -100;
 if(AUDIO19_HIGH.test(s))return 500;
 if(AUDIO19_PREMIUM.test(s))return 440;
 if(AUDIO19_ENHANCED.test(s))return 410;
 if(/\bgoogle\b/i.test(s))return 300;
 if(/microsoft.*\bonline\b/i.test(s))return 280;
 return 0;
}
function audio19Rank(v,code){
 const tag=audio19Locale(v.lang),expected=audio19Locale(lang(code)?.[3]);
 const quality=audio19Grade(v);
 // Named voices are only a weak tie-breaker, not a quality guarantee.
 const nameBonus=AUDIO19_VOICES[code]?.test(audio19VoiceText(v))?16:0;
 const region=tag===expected?35:(code==='zh'&&/^(zh-hans|cmn-hans|cmn-cn)/.test(tag)?30:0);
 return quality+region+nameBonus+(v.default?2:0)+(v.localService?1:0);
}
matchingVoices=function(code){
 const synth=window.speechSynthesis;if(!synth||typeof synth.getVoices!=='function')return [];
 return Array.from(synth.getVoices()||[]).filter(v=>audio19SameLanguage(v,code)&&!AUDIO19_BAD.test(audio19VoiceText(v)))
 .sort((a,b)=>audio19Rank(b,code)-audio19Rank(a,code)||String(a.name).localeCompare(String(b.name)));
};
function audio19Choice(code){
 const list=matchingVoices(code),saved=state.voiceChoices?.[code];
 return list.find(v=>v.voiceURI===saved)||list[0]||null;
}
/* Split slow speech only across punctuation or complete whitespace-delimited
   words. No spelling, no artificial punctuation, no change to the original words.
   CJK text stays intact between existing phrase punctuation. */
function audio19Chunks(text,code){
 const value=String(text).trim();
 if(!value)return [];
 // A space or a punctuation mark, never a decimal separator or abbreviation.
 // Sentence-ending dots are retained and only break when followed by whitespace.
 const phraseParts=[];let start=0;
 for(const m of value.matchAll(/[。！？、，؛؟।]|[!?;,](?=\s|$)/gu)){const end=m.index+m[0].length;const piece=value.slice(start,end).trim();if(piece)phraseParts.push(piece);start=end}
 const tail=value.slice(start).trim();if(tail)phraseParts.push(tail);
 const result=[];
 for(const p of phraseParts){
  if(['zh','ja'].includes(code)){result.push(p);continue}
  const words=p.split(/\s+/);
  // Whole phrases of 3–5 words; keep the last pair together.
  const joiners={en:'a an the to of for in on at and or with',it:'a al alla il lo la un una di da del della in con per e o',ru:'в на к с из за для по от у и или не',es:'a al de del el la los las un una con por para y o',fr:'à au aux de du des le la les un une en avec pour et ou',de:'der die das den dem ein eine zu zum zur in im am auf mit und oder von',pt:'a ao à de do da o os as um uma em com para e ou',ar:'في من إلى على عن مع و أو',hi:'का की के को से में पर और या का लिए'};
  const ends=new Set((joiners[code]||'').split(' '));
  for(let i=0;i<words.length;){const remaining=words.length-i;let count=remaining<=5?remaining:remaining===6?3:4;
   if(remaining>5&&count>3&&ends.has(words[i+count-1].toLowerCase()))count--;
   result.push(words.slice(i,i+count).join(' '));i+=count}
 }
 return result;
}
let audio19Generation=0,audio19Timer=null,audio19Active=null;
function audio19Cancel(){
 audio19Generation++;
 if(audio19Timer!==null){clearTimeout(audio19Timer);audio19Timer=null}
 if(audio19Active){audio19Active=null;window.speechSynthesis?.cancel()}
}
const audio19OldStop=stopVoice;
stopVoice=function(){audio19Cancel();return audio19OldStop()};
const audio19OldRender=render;
render=function(html,p){audio19Cancel();return audio19OldRender(html,p)};
const audio19OldRecord=recordVoice;
recordVoice=function(){audio19Cancel();return audio19OldRecord()};
speak=function(str,code=state.target,slow=false){
 const synth=window.speechSynthesis;
 if(!synth||typeof SpeechSynthesisUtterance!=='function'){toast(l('noSpeech'));return}
 const text=String(str??'').normalize('NFC').trim(),locale=lang(code)?.[3];if(!text||!locale)return;
 audio19Cancel();synth.cancel();
 if(synth.paused&&typeof synth.resume==='function')synth.resume();
 const generation=audio19Generation;
 const list=matchingVoices(code),chosen=audio19Choice(code);
 // All fallback voices have the requested language; don't play a foreign voice.
 const candidates=[chosen,...list.filter(v=>v!==chosen)].filter(Boolean);
 if(!candidates.length)candidates.push(null);
 const parts=slow?audio19Chunks(text,code):[text];let index=0,attempt=0;
 function play(){
  if(generation!==audio19Generation||index>=parts.length)return;
  const u=new SpeechSynthesisUtterance(parts[index]);const voice=candidates[attempt];
  u.lang=voice?.lang||locale;u.rate=slow?AUDIO19_SLOW:AUDIO19_NORMAL;u.pitch=1;u.volume=1;
  if(voice)u.voice=voice;
  audio19Active=u; // Keep a strong reference on Safari/Chrome until onend.
  u.onend=()=>{
   if(generation!==audio19Generation)return;
   audio19Active=null;index++;
   if(index<parts.length)audio19Timer=setTimeout(()=>{audio19Timer=null;play()},AUDIO19_PAUSE);
  };
  u.onerror=e=>{
   if(generation!==audio19Generation)return;
   audio19Active=null;
   if(['interrupted','canceled'].includes(e.error))return;
   if(['voice-unavailable','language-unavailable','network','synthesis-unavailable','synthesis-failed'].includes(e.error)&&attempt+1<Math.min(candidates.length,3)){attempt++;play();return}
   toast(l('voiceMissing'));
  };
  try{synth.speak(u)}catch(e){if(generation===audio19Generation){audio19Active=null;toast(l('voiceMissing'))}}
 }
 play();
};
/* Clear names, explicit automatic choice and side-by-side speed preview.
   Use stable voice URI instead of list index: browser voice list loads asynchronously. */
const AUDIO19_COPY={
 en:['Automatic · recommended','Current voice','Install an enhanced voice in your device settings if speech sounds robotic.','No voice available for this language. Install its voice in device settings.','Normal · 0.90×','Slow · 0.52×','Enhanced / natural voice preferred'],
 it:['Automatico · consigliato','Voce attuale','Se la voce sembra robotica, scarica una voce migliorata nelle impostazioni del dispositivo.','Nessuna voce disponibile per questa lingua. Installala nelle impostazioni del dispositivo.','Normale · 0,90×','Lento · 0,52×','Preferenza per voci migliorate o naturali'],
 ru:['Автоматически · рекомендовано','Текущий голос','Если голос звучит роботизированно, загрузи улучшенный голос в настройках устройства.','Для этого языка пока нет доступного голоса. Установи его в настройках устройства.','Обычный · 0,90×','Медленный · 0,52×','Приоритет улучшенных и естественных голосов'],
 es:['Automático · recomendado','Voz actual','Si la voz suena robótica, descarga una voz mejorada en los ajustes del dispositivo.','No hay voz disponible para este idioma. Instálala en los ajustes.','Normal · 0,90×','Lento · 0,52×','Se prefieren voces mejoradas o naturales'],
 fr:['Automatique · recommandé','Voix actuelle','Si la voix semble robotique, télécharge une voix améliorée dans les réglages de l’appareil.','Aucune voix disponible pour cette langue. Installe-la dans les réglages.','Normal · 0,90×','Lent · 0,52×','Priorité aux voix améliorées ou naturelles'],
 de:['Automatisch · empfohlen','Aktuelle Stimme','Wenn die Stimme künstlich klingt, lade eine hochwertige Stimme in den Geräteeinstellungen herunter.','Keine Stimme für diese Sprache verfügbar. Installiere sie in den Geräteeinstellungen.','Normal · 0,90×','Langsam · 0,52×','Hochwertige und natürliche Stimmen bevorzugt'],
 pt:['Automático · recomendado','Voz atual','Se a voz soar robótica, descarregue uma voz melhorada nas configurações do dispositivo.','Nenhuma voz disponível para este idioma. Instale-a nas configurações.','Normal · 0,90×','Lento · 0,52×','Preferência por vozes naturais ou melhoradas'],
 zh:['自动 · 推荐','当前语音','如果声音听起来机械，请在设备设置中下载高质量语音。','此语言没有可用语音。请在设备设置中安装。','正常 · 0.90×','慢速 · 0.52×','优先选择高质量或自然语音'],
 ar:['تلقائي · موصى به','الصوت الحالي','إذا بدا الصوت آلياً، نزّل صوتاً محسّناً من إعدادات الجهاز.','لا يتوفر صوت لهذه اللغة. ثبّته من إعدادات الجهاز.','عادي · 0.90×','بطيء · 0.52×','تفضيل الأصوات المحسّنة والطبيعية'],
 hi:['स्वचालित · अनुशंसित','वर्तमान आवाज़','यदि आवाज़ रोबोट जैसी लगे, तो डिवाइस सेटिंग में उन्नत आवाज़ डाउनलोड करें।','इस भाषा के लिए आवाज़ उपलब्ध नहीं है। डिवाइस सेटिंग में इंस्टॉल करें।','सामान्य · 0.90×','धीमा · 0.52×','उन्नत और प्राकृतिक आवाज़ों को प्राथमिकता'],
 ja:['自動 · おすすめ','現在の音声','機械的な音声の場合は、端末の設定で高品質の音声をダウンロードしてください。','この言語の音声がありません。端末の設定でインストールしてください。','通常 · 0.90×','低速 · 0.52×','高品質で自然な音声を優先']
};
const audio19Text=i=>(AUDIO19_COPY[state.base]||AUDIO19_COPY.en)[i];
function audio19Options(code){
 const voices=matchingVoices(code),saved=state.voiceChoices?.[code],current=voices.find(v=>v.voiceURI===saved);
 return '<option value="" '+(!current?'selected':'')+'>'+esc(audio19Text(0))+'</option>'+voices.map(v=>'<option value="'+esc(v.voiceURI)+'" '+(current===v?'selected':'')+'>'+esc(v.name+' · '+v.lang)+'</option>').join('');
}
function audio19Status(){
 const v=audio19Choice(state.target);
 return v?esc(audio19Text(1)+': '+v.name)+'<br>'+esc(audio19Grade(v)>=400?audio19Text(6):audio19Text(2)):esc(audio19Text(3));
}
setLearningVoice=function(uri){
 state.voiceChoices=state.voiceChoices||{};
 const voice=matchingVoices(state.target).find(v=>v.voiceURI===uri);
 if(voice)state.voiceChoices[state.target]=voice.voiceURI;else delete state.voiceChoices[state.target];
 save();showAudioSettings();
};
function audio19Sample(slow=false){
 const c=availableCourse().find(c=>c.id==='greetings')||availableCourse()[0];
 if(c){const text=[0,1,4].map(j=>c.items[j]?t(c.items[j]):'').filter(Boolean).join(' ');speak(text,state.target,slow)}
}
showAudioSettings=function(){
 stopVoice();
 render('<div class="lesson-shell stack"><button class="ghost" onclick="showSettings()">← '+esc(l('back'))+'</button>'+headline(lex('Voice & sound','Voce e suoni','Голос и звуки'),esc(displayLang(state.target)))+
 '<div class="card stack"><h2>'+esc(lex('Pronunciation voice','Voce di pronuncia','Голос озвучки'))+'</h2><select class="lang-select" id="voice-select" aria-label="'+esc(lex('Pronunciation voice','Voce di pronuncia','Голос озвучки'))+'" onchange="setLearningVoice(this.value)">'+audio19Options(state.target)+'</select><p class="muted small" id="audio19-status" aria-live="polite">'+audio19Status()+'</p><div class="row"><button class="secondary" onclick="audio19Sample(false)">🔊 '+esc(audio19Text(4))+'</button><button class="ghost" onclick="audio19Sample(true)">🐢 '+esc(audio19Text(5))+'</button></div></div>'+
 '<div class="card between"><div><strong>'+esc(lex('Sound effects','Effetti sonori','Звуковые эффекты'))+'</strong><p class="muted small">'+esc(lex('Buttons, answers and celebrations','Pulsanti, risposte e risultati','Кнопки, ответы и победы'))+'</p></div><button class="secondary" onclick="toggleSounds()">'+esc(state.sounds?'✓ '+lex('On','Attivi','Включены'):lex('Off','Disattivi','Выключены'))+'</button></div><button class="ghost" onclick="playSound(\'perfect\')">♫ '+esc(lex('Play victory sound','Ascolta il suono della vittoria','Прослушать звук победы'))+'</button></div>','audio');
};
function audio19Refresh(){if(page!=='audio')return;const el=document.getElementById('voice-select'),status=document.getElementById('audio19-status');if(el)el.innerHTML=audio19Options(state.target);if(status)status.innerHTML=audio19Status()}
if(window.speechSynthesis?.addEventListener){window.speechSynthesis.addEventListener('voiceschanged',audio19Refresh)}
// Ask the browser to start enumerating its available voices immediately.
window.speechSynthesis?.getVoices?.();
/* V11 hid voice controls when fewer than two voices were exposed.
   Keep the preview and installation hint accessible even with zero/one voice. */
const audio19OldSettings=showSettings;
showSettings=function(){
 audio19OldSettings();
 const actions=app.querySelector?.('.setup-actions');
 if(actions&&!actions.querySelector('[onclick="showAudioSettings()"]')){
  const btn=document.createElement('button');btn.className='ghost';btn.type='button';
  btn.textContent='♫ '+lex('Voice','Voce','Голос');
  btn.setAttribute('onclick','showAudioSettings()');actions.append(btn);
 }
};
