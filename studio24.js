/* GoEasy • Story studio. Uses the current profile, translations and audio engine. */
const Studio24=(()=>{
const labels={
 en:['Stories','Transcript','Listen first','Which did you hear?','Grammar','True','False','Back to the story','Review mistakes'],
 ru:['Истории','Текст и произношение','Сначала послушай','Что прозвучало?','Грамматика','Верно','Неверно','К истории','Разбор ошибок'],
 it:['Storie','Trascrizione','Ascolta prima','Che cosa hai sentito?','Grammatica','Vero','Falso','Alla storia','Ripassa gli errori'],
 es:['Historias','Transcripción','Escucha primero','¿Qué has oído?','Gramática','Verdadero','Falso','Volver al texto','Revisar errores'],
 fr:['Histoires','Transcription','Écoute d’abord','Qu’as-tu entendu ?','Grammaire','Vrai','Faux','Retour au texte','Revoir les erreurs'],
 de:['Geschichten','Transkript','Erst zuhören','Was hast du gehört?','Grammatik','Richtig','Falsch','Zum Text','Fehler üben'],
 pt:['Histórias','Transcrição','Ouça primeiro','O que você ouviu?','Gramática','Verdadeiro','Falso','Voltar ao texto','Rever erros'],
 zh:['故事','原文','先听','你听到了什么？','语法','正确','错误','返回原文','复习错题'],
 ja:['物語','スクリプト','まず聞く','何が聞こえましたか？','文法','正しい','誤り','本文へ','復習'],
 hi:['कहानियाँ','पाठ','पहले सुनें','आपने क्या सुना?','व्याकरण','सही','गलत','पाठ पर वापस','गलतियाँ दोहराएँ'],
 ar:['قصص','النص','استمع أولاً','ماذا سمعت؟','القواعد','صحيح','خطأ','إلى النص','مراجعة الأخطاء']};
const L=n=>(labels[state.base]||labels.en)[n],say=(en,ru,it)=>state.base==='ru'?ru:state.base==='it'?it:en;
const sound=(s,c=state.target)=>typeof sounds24==='undefined'?'':sounds24[c]?.[s]||sounds24[c]?.[s.toLowerCase()]||'';
function ipa(s,c=state.target){
 const p=sound(s,c)||(c==='en'?s.match(/[a-z]+(?:['’][a-z]+)*/gi)?.map(w=>sound(w,c)).filter(Boolean).join(' '):'');
 return p?'<span class="ipa24" dir="ltr">'+(['zh','ja'].includes(c)?esc(p):'/'+esc(p)+'/')+'</span>':''
}
const btn=(a,t,cl='secondary')=>'<button class="'+cl+'" onclick="Studio24.'+a+'">'+t+'</button>';
const oldBasics=showBasics;
showBasics=function(...args){oldBasics(...args);if(basicMode==='numbers')app.querySelectorAll('.basic-tile span').forEach(el=>el.insertAdjacentHTML('afterend',ipa(el.textContent)))};
const oldStudy=showStudy,oldFlip=showLabFlip,oldDict=drawWords;
showStudy=function(){oldStudy();app.querySelector('.phrase')?.insertAdjacentHTML('afterend',ipa(t(studyDeck[studyIndex])))};
showLabFlip=function(){oldFlip();if(!labFlipped)app.querySelector('.flip-card strong')?.insertAdjacentHTML('afterend',ipa(t(labDeck[labIndex])))};
drawWords=function(...args){oldDict(...args);app.querySelectorAll('#wordList strong').forEach(el=>el.insertAdjacentHTML('afterend',ipa(el.textContent)))};
const previousChoice=audio19Choice;
audio19Choice=function(code){const v=previousChoice(code);return code==='en'&&!state.voiceChoices?.en?matchingVoices('en').find(x=>audio19Locale(x.lang)==='en-gb')||v:v};
let course,episode=-1,book,passage,words,questions,position,mode,review,locked,returnPage,stamp;
const english=()=>state.target==='en';
const specials={hotel:[0,1,2,3],travel:[4,5,6,7],breakfast:[0,3],animals:[1],food:[3,7],publictransport:[4,5],weather:[6],restaurant:[7],time:[4],'v14-train-station':[4,5],vacation:[6,7],transport:[5],weatherplans:[6],petscare:[1],furniture:[2],numbers:[3,7],travelproblems:[4]};
const idFor=(id,n)=>[state.base,state.target,n<0?id:'case'+n].join(':');
function entry(c){
 const one=n=>{let s=state.studio24?.[idFor(c.id,n)];return btn('open('+n+')',(s?.finished?'✓ ':n<0?'🎧 ':'🐾 ')+(n<0?(english()?L(0):l('listen'))+' · '+l('practice'):cases24[n][0])+' →',n<0?'secondary':'ghost')};
 return '<div class="entrance24">'+one(-1)+'</div>'
}
const pathOld=showPath;
showPath=function(id,p=0){pathOld(id,p);const c=findTopic(id);if(!c)return;course=c;returnPage=p;app.querySelector('.path-rows')?.insertAdjacentHTML('beforebegin',entry(c))};
const detailOld=showLessonDetail;
showLessonDetail=function(){detailOld();let c=findTopic(active?.parentId||active?.id);if(c){course=c;returnPage=pathPage;app.querySelector('.lesson-shell')?.insertAdjacentHTML('beforeend',entry(c))}};
const rules=[
 ['is|are','is ↔ are','Единственное число и множественное. You всегда с are.','Singular vs plural. Use are with you.'],
 ['was|were','was ↔ were','В прошлом I, he, she, it + was. You, we, they + were.','Past of be. I, he, she, it + was. You, we, they + were.'],
 ['has|have','has ↔ have','В настоящем he, she, it + has. I, you, we, they + have. После модального глагола — have.','Use has with he, she, it in the present. Use have after a modal.'],
 ['could|would|should|will|can|must','modal + verb','После модального глагола используем начальную форму без to.','A modal takes the bare infinitive.'],
 ['a|an','a ↔ an','Выбор зависит от первого звука следующего слова. Перед гласным звуком — an.','Use an before a vowel sound, a before a consonant sound.'],
 ['to|in|by|on|at|with|for|from|of|into|through|about|after|before|without','Prepositions','Запомни сочетание целиком. Восстанови предлог именно из записи.','Learn the phrase as a unit. Restore the exact preposition from the audio.'],
 ['and|but|so|because|while|yet|although|when|until|if','Linking words','Связки показывают причину, контраст, время или условие. Вспомни связь в тексте.','Linkers express contrast, cause, time or condition. Recall the wording in the story.'],
 ['the','the','Определённый артикль указывает на конкретный предмет или ситуацию.','The points to a specific referent.']
];
function grammar(s){
 let list=[];
 for(const [keys,tag,ru,en] of rules){
  const m=new RegExp('\\b('+keys+')\\b','i').exec(s);if(!m)continue;
  let a=m[0],start=m.index,end=start+a.length,opts=keys.split('|').filter(x=>x!==a.toLowerCase()).slice(0,2);
  if(tag==='modal + verb'){const z=/^ ([a-z]+)/i.exec(s.slice(end));if(!z||/^(not|also|still|only|no|never|always|usually|now|barely|even|i|you|we|they|he|she|it)$/i.test(z[1]))continue;start=end+1;a=z[1];end=start+a.length;opts=['to '+a,a==='be'?'is':a==='have'?'has':a+(/(ch|sh|ss|x|o)$/.test(a)?'es':'s')]}
  if(!opts.length)opts=['a','an'];
  if(a[0]===a[0].toUpperCase())opts=opts.map(x=>x[0].toUpperCase()+x.slice(1));
  list.push([L(4)+' · '+tag,s.slice(0,start)+' ___ '+s.slice(end),[a,...opts],(state.base==='ru'?ru:en)+' · '+s]);
 }
 const extra=[
 ['I’ve','I’m','Present perfect','I have + past participle','I have + третья форма глагола.'],
 ['I am','I is','be','I + am','После I в настоящем времени ставим am.'],
 ['hurts','hurt','Present simple','My throat = it. Add -s.','My throat заменяем на it и добавляем -s.'],
 ['says','say','Present simple','Jo = she. Add -s.','Jo заменяем на she и добавляем -s.'],
 ['find','finding','can’t','Use the base form after can’t.','После can’t ставим глагол без to.'],
 ['leaves','leave','Present simple','My train = it. Add -s.','My train заменяем на it и добавляем -s.'],
 ['him','he','Object pronouns','Ask + object pronoun.','После ask нужно объектное местоимение.'],
 ['larger','largest','Comparatives','Compare two images with -er.','Два изображения сравниваем с помощью -er.'],
 ['held','holded','Past simple','Hold → held.','Hold — неправильный глагол, в прошлом held.'],
 ['speaks','speak','Present simple','A single teacher takes -s.','Один учитель — третье лицо, окончание -s.'],
 ['lighter','more light','Comparatives','Short adjectives take -er.','К короткому прилагательному добавляем -er.'],
 ['had concealed','had conceal','Past perfect','Had + past participle.','После had нужна третья форма глагола.'],
 ['Inviting','Invite','-ing','An -ing phrase can be a subject.','Фраза с -ing выступает подлежащим.']
 ];
 for(const [a,b,label,en,ru] of extra)if(s.includes(a))list.push([L(4)+' · '+label,s.replace(a,'___'),[a,b],(state.base==='ru'?ru:en)+' · '+s]);
 return list.slice(0,2)
}
function prepare(n){
 episode=n;const c=course,k=cases24[n],index=COURSE.findIndex(r=>r.id===c.id),rows=c.items.map(i=>[t(i),native(i),i.icon]);
 words=Array.from(new Map(rows.map(r=>[r[0],r])).values()).slice(0,7);
 let quiz=[],focus,src,correct,other;
 if(k){
  passage=k[1];words=k[2].split(';').map(w=>{let [a,b]=w.split('=');return [a,state.base==='ru'?b:caseMeaning[a], '🐾']});
  quiz.push([L(3),k[3],k[4].split('/'),passage]);
  const tf=(i,b)=>[L(0),k[i],[L(b?5:6),L(b?6:5)],passage];
  quiz.push(...(n%2?[tf(6,false),tf(5,true)]:[tf(5,true),tf(6,false)]),[L(4),k[7],k[8].split('/'),state.base==='ru'?k[9]:k[7].replace('___',k[8].split('/')[0])],[L(0),k[10],k[11].split('/'),state.base==='ru'?k[12]:passage])
 }else if(english()){
  let [raw,gloss]=stories24[c.id];let [mark,a,b]=raw.match(/\[([^/]+)\/([^\]]+)\]/);
  passage=raw.replace(mark,a);src=raw.replace(mark,'_____');correct=a;other=b;
  if(state.base==='ru'&&!words.some(w=>w[0].toLowerCase()===a.toLowerCase()))words.unshift([a,gloss,c.icon]);
  quiz.push([L(3),src,[a,b],passage]);
  let yes=index%2===0;
  quiz.push([L(0),yes?passage:raw.replace(mark,b),[L(yes?5:6),L(yes?6:5)],passage])
 }else{
  passage=miniText[c.id]?.[state.target]||words.slice(0,4).map(w=>w[0]).join(' … ');
  if(!miniText[c.id]?.[state.target])quiz.push([L(3),'1 → 2 → ?', [words[2][0],words[0][0],words[1][0]],passage])
 }
 if(english())quiz.push(...grammar(passage));
 words.forEach(([a,b],i)=>{
  let wrong=[...new Set(words.slice(i+1).concat(words.slice(0,i)).map(w=>w[1]).filter(x=>x!==b))].slice(0,2);
  if(wrong.length)quiz.push([i%2?l('hear'):l('translate'),i%2?'':a,[b,...wrong],a+' — '+b,a]);
 });
 if(english()){
  const lines=split();
  if(lines.length>1)quiz.push([L(3),'① → ?', [lines[0],...lines.slice(1,3)],passage]);
 }
 if(english()&&!k&&typeof sequel219!=='undefined'&&sequel219[c.id]){
  const more=sequel219[c.id];
  const last=more.split(/[.!?]\s+/).at(-1).replace(/[.!?]+$/,'');
  const distract=[1,2].map(n=>sequel219[COURSE[(index+n)%COURSE.length].id].split(/[.!?]\s+/).at(-1).replace(/[.!?]+$/,''));
  quiz.push([L(3),say('Which line ends the story?','Чем заканчивается история?','Come finisce la storia?'),[last,...distract],last]);
  passage+=' '+more;
 }
 questions=quiz;stamp=idFor(c.id,n);state.studio24??={};book=state.studio24[stamp]??={index:0,miss:[],paid:[],total:quiz.length};if(book.total!==quiz.length){book.finished=false;book.index=Math.min(book.index,quiz.length-1)} book.total=quiz.length;
}
const caseMeaning={'salmon':'a pink fish','empty':'with nothing in it','paw print':'a mark left by an animal’s foot','bill':'a list of what you must pay','upstairs':'on a higher floor','noon':'twelve in the daytime','collar':'a band around a pet’s neck','ran away':'left quickly','quiet':'not noisy','above':'higher than','beside':'next to','between':'in the space separating two things','free':'costing nothing','without':'not having','includes':'has as part of the price','lap':'the top of your legs when sitting','station':'where trains stop','delayed':'later than planned','on time':'at the planned time','platform':'where you wait beside a train','aisle':'path between seats','seat':'a place to sit','opposite':'facing you','tunnel':'a passage through a hill or under the ground','forecast':'a prediction of the weather','bright spells':'short sunny periods','showers':'short periods of rain','kite':'a toy flown in the wind','on their own':'with nothing else','take away':'eat somewhere else','fiver':'a five-pound note','change':'money given back'};
function split(){return passage.replace(/([.!?。！？])\s+/gu,'$1\n').split(/\n| … /u).filter(Boolean)}
function scene(n){
 const cat='<path fill="#f3a448" d="M66 109Q56 93 66 64L61 29L89 47Q108 40 127 47L151 27L148 65Q161 91 144 108Z"/><path d="M92 46l5 13m9-14v13m14-13-4 14" stroke="#b75b37" stroke-width="5"/><g fill="#28203c"><ellipse cx="85" cy="73" rx="5" ry="7"/><ellipse cx="128" cy="73" rx="5" ry="7"/><path d="M100 81h12l-6 7Z"/></g><path d="M81 86l-31-5m30 11-27 4m80-10 30-7m-30 13 27 3M106 87q-6 10-13 3m13-3q6 10 13 3" fill="none" stroke="#542f3a" stroke-width="2"/>';
 const props=['<ellipse cx="216" cy="118" rx="50" ry="10" fill="#8ecced"/><path d="M187 110q31-13 59 0" fill="none" stroke="#e4faff" stroke-width="4"/><g fill="#5b3840"><circle cx="266" cy="85" r="7"/><circle cx="256" cy="77" r="3"/><circle cx="265" cy="73" r="3"/><circle cx="274" cy="77" r="3"/></g>','<rect x="181" y="66" width="82" height="55" rx="6" fill="#ffefc9"/><path d="M182 69l39 29 40-29" fill="none" stroke="#bc7541" stroke-width="3"/><circle cx="221" cy="98" r="8" fill="#ec685f"/>','<path d="M169 87h103l-12 36h-80Z" fill="#b1673e"/><path d="M175 98h90m-85 12h82" stroke="#fcc37d" stroke-width="5"/><text x="202" y="72" fill="#fff" font-size="26">z Z</text>','<circle cx="250" cy="93" r="16" stroke="#fff9e9" stroke-width="8" fill="none"/><path d="M187 77h61q0 48-30 48t-31-48" fill="#fff9e9"/><ellipse cx="217" cy="78" rx="28" ry="6" fill="#84472f"/><path d="M207 63q12-8 0-19m20 20q11-10 0-20" stroke="#fff" stroke-width="3" fill="none"/>'];
 const train='<path d="M0 121h320" stroke="#e8c498" stroke-width="7"/><path d="M-5 41H183Q228 42 261 92Q274 112 248 112H-5" fill="#fff4e2"/><path d="M-5 95h265" stroke="#dc5759" stroke-width="9"/><g fill="#21375a">'+[10,63,116,169].map(x=>'<rect x="'+x+'" y="53" width="43" height="29" rx="7"/><circle cx="'+(x+10)+'" cy="112" r="9"/>').join('')+'</g><circle cx="275" cy="36" r="25" fill="#fff6de" stroke="#212e45" stroke-width="5"/><path d="M264 24l11 12h16" fill="none" stroke="#282443" stroke-width="3"/>';
 const shore='<path d="M0 94q34-14 68 0t68 0 68 0 68 0 68 0v55H0" fill="#4cacc2"/><path d="M0 79h159m-150 0v45m53-45v37m60-37v46" stroke="#483754" stroke-width="9"/><path d="M35 42q15-9 24 6 10-14 26-8m90 20q13-8 22 5 8-11 20-6" fill="none" stroke="#fff" stroke-width="4"/>'+(n===6?'<path d="M149 14l29 18-21 39-25-36Z" fill="#ff7153"/><path d="M157 70q-20 1-15 17t-30 9" stroke="white" fill="none"/>':'<path d="M211 87h56l-9 44h-38Z" fill="#db4951"/><path d="M218 91l-4-29m16 30 1-34m10 33 4-28m7 28 8-36" stroke="#ffd277" stroke-width="9"/>');
 return '<div class="scene24"><svg viewBox="0 0 320 144" height="100%" aria-hidden="true">'+(n<4?cat+'<path d="M0 104h320v40H0" fill="#915056"/>'+props[n]:n<6?train:shore)+'</svg></div>'
}
function art(){
 if(episode>=0)return scene(episode);
 const pair=course.icon+' '+(words.find(w=>w[2]&&w[2]!==course.icon)?.[2]||'📖');
 return '<div class="scene24" aria-hidden="true"><i>✦</i><b>'+pair+'</b><i>✧</i></div>'
}
function frame(html){
 render('<div class="lesson-shell stack s24"><div class="between">'+btn('leave()','← '+l('back'),'ghost')+'<span class="tag">'+(episode<0?esc(local(course.title)):cases24[episode][0])+'</span></div>'+html+'</div>','studio24')
}
function player(){return '<div class="controls24">'+btn('play(-1)','▶ '+l('listen'))+btn('play(-2)','🐢','ghost')+btn('stop()',state.base==='ru'?'■ Стоп':'■ '+l('stop'),'ghost')+'</div>'}
let currentWord=0,readingPage=0,parts=[],flash=[],sequence=0;
function tabs(){
 return '<div class="tabs219">'+btn('intro(false)','📖 '+(state.base==='ru'?'Текст':L(0)),'ghost')+btn('deck()',l('words'),'ghost')+btn('start()',l('practice'),'secondary')+'</div>'
}
function storyTokens(str){
 return english()?str.split(/([a-z]+(?:[’'][a-z]+)*)/ig).map(w=>sound(w)?'<button class="token24" onclick="Studio24.token(this)">'+esc(w)+'</button>':esc(w)).join(''):esc(str)
}
function turn(delta=0){
 const box=app.querySelector('#page219');if(!box)return;
 readingPage=Math.max(0,Math.min(parts.length-1,readingPage+delta));
 book.read=readingPage;save();
 box.innerHTML=storyTokens(parts[readingPage]||passage);
 app.querySelector('#paging219').innerHTML=btn('turn(-1)','‹','ghost')+'<span>'+ (readingPage+1)+' / '+parts.length+'</span>'+btn('turn(1)','›','ghost');
 const buttons=app.querySelectorAll('#paging219 button');buttons[0].disabled=!readingPage;buttons[1].disabled=readingPage>=parts.length-1;
 app.querySelector('#hint24').textContent='';
}
function paginate(){
 const box=app.querySelector('#page219');if(!box)return;
 const tokens=passage.match(/\S+\s*/gu)||[passage];
 parts=[];let i=0;
 while(i<tokens.length){
  let lo=i+1,hi=tokens.length;
  while(lo<hi){
   const end=Math.ceil((hi+lo)/2);box.innerHTML=storyTokens(tokens.slice(i,end).join('').trim());
   if(box.scrollHeight<=box.clientHeight+1)lo=end;else hi=end-1
  }
  if(lo<tokens.length)for(let k=lo;k>i+(lo-i)*.62;k--){if(/[.!?][”’"]?\s*$/.test(tokens[k-1])){lo=k;break}}
  parts.push(tokens.slice(i,lo).join('').trim());i=lo
 }
 turn()
}
function intro(listen=false){
 mode=listen;readingPage=book.read||0;
 const tgl=btn('intro('+!listen+')',listen?'📖 '+L(1):(state.base==='ru'?'Скрыть текст':L(2)),'ghost');
 const tools='<div class="listen219">'+btn('play(-1)','▶ '+l('listen'))+btn('play(-2)','🐢','ghost')+btn('stop()','■','ghost')+tgl+'</div>';
 frame('<div class="reader219">'+tabs()+tools+(listen?art():'<article id="page219" class="story25" dir="auto"></article><div id="hint24" aria-live="polite"></div><div id="paging219"></div>')+(book.miss.length?btn('retry()',L(8),'ghost'):'')+'</div>');
 if(!listen){parts=[passage];const saved=readingPage;turn();readingPage=saved;paginate()}
}
window.addEventListener('resize',()=>requestAnimationFrame(paginate));
function deck(){
 flash=words.map((_,i)=>i);
 if(book.reviewWords?.length)flash.sort((a,b)=>Number(book.reviewWords.includes(b))-Number(book.reviewWords.includes(a)));
 sequence=0;card()
}
function card(){
 currentWord=flash[sequence];
 const [a,b,icon]=words[currentWord],src=course.items.find(i=>t(i)===a);
 const illustration=src?cardIllustration(src):icon;
 const base=episode>=0&&state.base!=='ru'?'en':state.base;
 const artWord='<button class="art interactive-art wordImage219" onclick="Studio24.word(0)">'+(illustration||course.icon||'📚')+'</button>';
 frame('<div class="deck219">'+tabs()+bar(sequence,flash.length)+'<div class="card learn-card stack">'+artWord+'<div class="phrase" dir="auto">'+esc(a)+'</div>'+ipa(a)+'<div class="translation" dir="auto">'+esc(b)+'</div><div class="listen219">'+btn('word(0)','🔊 '+l('listen'))+btn('word(1)','🐢 '+l('listenSlow'),'ghost')+btn('word(2)','🔊 '+lang(base)[2],'ghost')+'</div></div><div class="wordActions219">'+(sequence?btn('previous()','‹','ghost'):'')+btn('remember(false)',l('again'),'ghost')+btn('remember(true)',l('remember')+' →','primary')+'</div></div>')
}
function word(n){
 const [a,b]=words[currentWord];speak(n===2?b:a,n===2?(episode>=0&&state.base!=='ru'?'en':state.base):state.target,n===1)
}
function remember(ok){
 const i=course.items.find(i=>t(i)===words[currentWord][0]);
 if(i){mark(i);state.studySeen[key(i)]=true;scheduleMemory(i,ok);if(!ok)miss(i)}
 book.reviewWords=(book.reviewWords||[]).filter(n=>n!==currentWord);
 book.learned=(book.learned||[]).filter(n=>n!==currentWord);
 (ok?book.learned:book.reviewWords).push(currentWord);save();
 if(++sequence<flash.length){card();return}
 frame('<div class="card stack result-center">'+art()+'<h2>✓ '+l('words')+'</h2>'+bar(book.learned.length,words.length)+(book.reviewWords.length?btn('againWords()',l('again')):'')+btn('start()',l('practice')+' →','primary')+btn('intro(false)',L(7),'ghost')+'</div>')
}
function start(){if(book.finished){book.finished=false;book.index=0;book.miss=[]}review=false;position=book.index;save();ask()}
function retry(){review=true;position=book.miss[0];ask()}
function ask(){
 locked=false;const [title,q,opts,why,audio]=questions[position];
 frame('<div class="card stack"><div class="between"><strong>'+title+'</strong><span>'+(review?'↻ '+book.miss.length:'')+'</span></div>'+bar(position,questions.length)+(audio?btn('listenQ()','🔊 '+l('listen')):player())+'<div class="prompt24" dir="auto">'+esc(q)+(q&&audio?ipa(q):'')+'</div><div id="options24">'+shuffle(opts.map((_,i)=>i)).map(i=>btn('answer('+i+',this)',esc(opts[i]),'ghost')).join('')+'</div><div id="reply24" aria-live="polite"></div>'+btn('intro('+mode+')','← '+L(7),'ghost')+'</div>')
}
function answer(i,el){
 if(locked)return;locked=true;const [title,q,opts,why,audio]=questions[position];
 const ok=i===0;
 app.querySelectorAll('#options24 button').forEach(b=>{b.disabled=true;if(b.textContent===opts[0])b.classList.add('good24');else if(b===el)b.classList.add('bad24')});
 if(ok){book.miss=book.miss.filter(x=>x!==position);if(!book.paid.includes(position)){book.paid.push(position);xp(2)}}
 else if(!book.miss.includes(position))book.miss.push(position);
 if(!review){book.index=position+1;book.finished=book.index===questions.length}
 save();
 frame('<div class="card stack"><div id="reply24"></div></div>');let r=app.querySelector('#reply24');r.innerHTML='<strong>'+(ok?'✓ '+l('correct'):'↻ '+esc(opts[0]))+'</strong>'+ipa(audio||opts[0])+'<p dir="auto">'+esc(why)+'</p>'+btn('next()',l('next')+' →','primary')
}
function next(){
 if(!locked)return;locked=false;
 if(review&&book.miss.length){book.miss.push(...book.miss.splice(0,book.miss[0]===position?1:0));retry();return}
 if(!book.finished){position=book.index;ask();return}
 frame('<div class="card stack result-center">'+art()+'<h2>'+Math.round(100*(questions.length-book.miss.length)/questions.length)+'%'+'</h2><p>'+esc(local(course.title))+' · '+book.paid.length*2+' XP</p>'+(book.miss.length?btn('retry()',L(8)+' · '+book.miss.length,'primary'):'')+btn('intro(false)',L(7))+btn('leave()',l('finish'),'ghost')+'</div>')
}
let fromShelf=false,section=0;
const priorHome=home,priorProgress=showProgress;

function portal(){return '<div class="entrance24">'+btn('shelf(0)','🎧 '+(english()?L(0):l('listen'))+' →')+'</div>'}
if(app.querySelector(".dashboard-v9 .course-list"))app.querySelector(".course-list").insertAdjacentHTML("beforebegin",portal());
home=function(){priorHome();app.querySelector('.dashboard-v9 .course-list')?.insertAdjacentHTML('beforebegin',portal())};
showProgress=function(){priorProgress();app.querySelector('.grid')?.insertAdjacentHTML('beforebegin',portal())};
function shelf(p=0){
 section=p;fromShelf=true;
 const lib=availableCourse(),rows=lib.map((c,i)=>[i,-1,local(c.title)]).filter(([i])=>lib[i].level===levelFilter);
 if(english()&&levelFilter==='A2')rows.unshift(...cases24.map((k,n)=>[lib.findIndex(c=>c.id===(n<4?'hotel':'travel')),n,'🐾 '+k[0]]));
 const size=Math.min(8,Math.max(3,Math.floor((app.clientHeight-202)/75))),pages=Math.ceil(rows.length/size);p=section=Math.min(p,pages-1);
 render('<div class="lesson-shell stack s24"><div class="between">'+btn('exitShelf()','← '+l('back'),'ghost')+'<b>🎧 '+(english()?L(0):l('listen'))+'</b></div><div class="controls24 levels218">'+LEVELS.map(([z],i)=>btn('level('+i+')',z,z===levelFilter?'secondary':'ghost')).join('')+'</div>'+rows.slice(p*size,p*size+size).map(([i,n,label])=>{
 let r=state.studio24?.[idFor(lib[i].id,n)];
 return btn('pick('+i+','+n+')',(r?.finished?'✓ ':n<0?lib[i].icon+' ':'')+esc(label)+(r?.miss.length?' ↻ '+r.miss.length:''),'ghost')
 }).join('')+'<div class="between">'+(p?btn('shelf('+(p-1)+')','‹','ghost'):'<span></span>')+'<strong>'+(p+1)+' / '+pages+'</strong>'+(p+1<pages?btn('shelf('+(p+1)+')','›','ghost'):'<span></span>')+'</div></div>','studio24')
}

const dictionary=new Map();
function hintTranslation(s){
 const id=state.base+':'+state.target;if(!dictionary.has(id))dictionary.set(id,new Map(allItems().map(i=>[t(i).toLowerCase(),native(i)])));
 return words.find(w=>w[0].toLowerCase()===s.toLowerCase())?.[1]||dictionary.get(id).get(s.toLowerCase())||''
}
return {deck,word,remember,turn,previous(){sequence=Math.max(0,sequence-1);card()},againWords(){flash=[...book.reviewWords];sequence=0;card()},shelf,exitShelf(){fromShelf=false;home()},level(i){levelFilter=LEVELS[i][0];shelf()},pick(i,n){course=availableCourse()[i];prepare(n);intro()},prepare,open(n){fromShelf=false;prepare(n);intro()},intro,start,retry,answer,next,leave(){if(fromShelf)return shelf(section);showPath(course.id,returnPage)},play(i){speak(i<0?passage:words[i][0],state.target,i===-2)},stop(){stopVoice()},line(i){speak(split()[i])},token(el){speak(el.textContent);const hint=app.querySelector('#hint24');hint.innerHTML='<b>'+esc(el.textContent)+'</b>'+ipa(el.textContent)+esc(hintTranslation(el.textContent));hint.style.display='block';clearTimeout(hint._timer);hint._timer=setTimeout(()=>hint.style.display='none',3500)},listenQ(){speak(questions[position][4])},inspect(){return {questions,words,passage,book}}}
})();
