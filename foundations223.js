(()=>{
const [sounds,pairs]=[[["iː", "sheep"], ["ɪ", "ship"], ["e", "bed"], ["æ", "cat"], ["ɑː", "car"], ["ɒ", "hot"], ["ɔː", "four"], ["ʊ", "book"], ["uː", "blue"], ["ʌ", "cup"], ["ɜː", "bird"], ["ə", "about"], ["eɪ", "rain"], ["aɪ", "night"], ["ɔɪ", "boy"], ["əʊ", "boat"], ["aʊ", "house"], ["ɪə", "ear"], ["eə", "hair"], ["ʊə", "tour"], ["p", "pen"], ["b", "bag"], ["t", "tea"], ["d", "dog"], ["k", "key"], ["ɡ", "girl"], ["f", "fish"], ["v", "van"], ["θ", "think"], ["ð", "this"], ["s", "sun"], ["z", "zoo"], ["ʃ", "shoe"], ["ʒ", "television"], ["h", "hat"], ["tʃ", "chair"], ["dʒ", "juice"], ["m", "milk"], ["n", "nose"], ["ŋ", "sing"], ["l", "leg"], ["r", "red"], ["j", "yes"], ["w", "water"]], [["ship", "sheep"], ["pen", "ten"], ["cat", "hat"], ["bag", "back"], ["book", "cook"], ["night", "light"], ["red", "bed"], ["rice", "nice"], ["fan", "van"], ["coat", "goat"], ["boat", "coat"], ["seat", "sit"], ["tea", "key"], ["big", "pig"], ["day", "they"], ["thin", "tin"], ["three", "tree"], ["sock", "clock"], ["mouth", "mouse"], ["feet", "fit"], ["shop", "chop"], ["cap", "cup"], ["train", "rain"], ["bad", "bed"], ["sun", "fun"], ["map", "mat"], ["see", "she"], ["hill", "ill"], ["cheap", "sheep"], ["walk", "work"], ["west", "best"], ["right", "white"], ["hot", "hat"], ["nose", "rose"], ["blue", "glue"], ["chicken", "kitchen"], ["two", "zoo"], ["bear", "pear"], ["watch", "wash"], ["long", "wrong"], ["year", "ear"], ["tea", "bee"], ["boat", "boot"], ["ball", "bowl"]]]
const isEnglish=()=>state.target==='en'
const ru=(r,e,i=e)=>state.base==='ru'?r:state.base==='it'?i:e
const british='ˈzɪərəʊ wʌn tuː θriː fɔː faɪv sɪks ˈsevən eɪt naɪn ten ɪˈlevən twelv ˌθɜːˈtiːn ˌfɔːˈtiːn ˌfɪfˈtiːn ˌsɪksˈtiːn ˌsevənˈtiːn ˌeɪˈtiːn ˌnaɪnˈtiːn ˈtwenti ˈθɜːti ˈfɔːti ˈfɪfti ˈsɪksti ˈsevənti ˈeɪti ˈnaɪnti wʌn_ˈhʌndrəd'.split(' ').map(x=>x.replace('_',' '))
let context,playing=[],serial=0
const buffers=new Map()
function silence(){
 serial++
 for(const node of playing)try{node.stop()}catch{}
 playing=[]
}
const oldStop=stopVoice,oldRender=render
stopVoice=function(){silence();return oldStop()}
render=function(...args){silence();return oldRender(...args)}
async function buffer(key){
 if(!buffers.has(key)){
  const bytes=Uint8Array.from(atob(window.voice223[key]),x=>x.charCodeAt(0))
  buffers.set(key,context.decodeAudioData(bytes.buffer).then(source=>{
   const data=source.getChannelData(0)
   let a=0,b=data.length
   while(a<b&&Math.abs(data[a])<.006)a++
   while(b>a&&Math.abs(data[b-1])<.006)b--
   if(b<=a)throw Error(key)
   const result=context.createBuffer(1,b-a,source.sampleRate)
   result.copyToChannel(data.subarray(a,b),0)
   return result
  }))
 }
 return buffers.get(key)
}
async function audio(keys,fallback){
 stopVoice()
 const ticket=serial
 try{
  context??=new (window.AudioContext||window.webkitAudioContext)()
  if(context.state!=='running')await context.resume()
  const decoded=await Promise.all(keys.map(buffer))
  if(ticket!==serial)return
  let at=context.currentTime+.025
  decoded.forEach((value,i)=>{
   const node=context.createBufferSource()
   node.buffer=value;node.connect(context.destination);playing.push(node);node.start(at)
   at+=value.duration+(i===0?.36:1)
  })
 }catch(err){
  if(ticket===serial){silence();speak(fallback,'en')}
 }
}
const oldAlpha=showAlphabet,oldSay=speakAlpha,oldStep=alphaStep
const alphaLabel=()=>ru('Угадай услышанную букву','Which letter do you hear?','Quale lettera senti?')
showAlphabet=function(p=0){
 if(!isEnglish())return oldAlpha(p)
 stopVoice();oldAlpha(p)
 app.querySelectorAll('.alphabet-v9 button').forEach(button=>{
  const letter=button.firstChild.textContent.trim()
  button.textContent=letter+' '+letter.toLowerCase()
  button.style.cssText='text-transform:none!important;font-size:25px!important;letter-spacing:1px'
 })
 app.querySelector('[onclick="startAlpha()"]').textContent=alphaLabel()
}
alphaStep=function(){
 oldStep()
 if(isEnglish()){
  app.querySelector('h2').textContent=alphaLabel()
  app.querySelectorAll('[data-alpha]').forEach(el=>{el.textContent+=' '+el.textContent.toLowerCase();el.style.textTransform='none'})
 }
}
speakAlpha=function(i){
 if(!isEnglish())return oldSay(i)
 const ch=alphabetSymbols[i].toLowerCase()
 audio(['letter'+ch],ch)
}
const oldBasics=showBasics,oldRows=basicRows,oldSpeak=speakBasic,oldQuiz=startBasicQuiz,oldQuestion=showBasicQuestion
basicRows=function(){
 if(isEnglish()&&basicMode==='sounds')return sounds.map(([sound,word])=>['/'+sound+'/',word,word])
 return oldRows()
}
showBasics=function(mode=basicMode,p=0){
 if(!isEnglish())return oldBasics(mode,p)
 if(!['numbers','sounds'].includes(mode))mode='numbers'
 p=Math.max(0,Math.min(p,mode==='numbers'?4:7))
 oldBasics(mode,p)
 const scope=app.querySelector('.scope-row')
 if(!scope)return
 const subtitle=app.querySelector('.lesson-shell>.stack p')
 if(subtitle)subtitle.remove()
 if(mode==='numbers'){
  app.querySelectorAll('.basic-tile').forEach((el,j)=>{
   const ipa=el.querySelector('.ipa24')||document.createElement('span')
   ipa.className='ipa24';ipa.textContent='/'+british[p*6+j]+'/'
   if(!ipa.parentNode)el.append(ipa)
  })
  return
 }
 const tip=scope.nextElementSibling
 tip.textContent=ru('По желанию · Нажми на звук. Услышишь его дважды, затем слово.','Optional · Tap to hear the sound twice, then the word.','Facoltativo · Tocca per sentire il suono due volte, poi la parola.')
 app.querySelectorAll('.basic-tile').forEach((el,j)=>{
  const [sound,word]=sounds[p*6+j]
  el.innerHTML='<strong style="font-family:system-ui">/'+sound+'/</strong><span>'+word+'</span><i>♪</i>'
 })
 const btn=app.querySelector('[onclick="startBasicQuiz()"]')
 btn.textContent=ru('Выбери услышанное слово','Choose the word you hear','Scegli la parola che senti')
 btn.insertAdjacentHTML('afterend','<button class="secondary full" onclick="dictation223()">'+ru('Запиши слово на слух','Type the word you hear','Scrivi la parola che senti')+'</button>')
}
speakBasic=function(j){
 if(!isEnglish()||basicMode!=='sounds')return oldSpeak(j)
 const [sound,word]=sounds[j]
 audio([sound,sound,'word'+word],word)
}
let writing=false,rounds=[]
function begin(type){
 stopVoice();writing=type
 rounds=shuffle(pairs.slice()).slice(0,10).map(p=>shuffle(p.slice()))
 basicQuiz=rounds.map((_,i)=>i);basicIndex=basicScore=0
 showBasicQuestion()
}
window.dictation223=()=>begin(true)
startBasicQuiz=function(){if(isEnglish()&&basicMode==='sounds')return begin(false);return oldQuiz()}
window.hear223=function(){const word=rounds[basicIndex][0];audio(['word'+word],word)}
window.answer223=function(value){
 if(basicLocked||!value.trim())return
 basicLocked=true;silence()
 const answer=rounds[basicIndex][0],ok=value.trim().toLowerCase()===answer
 state.answers++;if(ok){state.correct++;basicScore++;xp(3)}save()
 playSound(ok?'correct':'wrong')
 app.querySelectorAll('[data-answer223]').forEach(el=>{el.disabled=true;if(el.textContent===answer)el.classList.add('good');else if(!ok)el.classList.add('bad')})
 if(writing){$('write223').disabled=true;$('send223').disabled=true}
 $('basicfeedback').textContent=(ok?'✓ '+l('correct'):'↻ '+l('wrong'))+' · '+answer
 $('basicnext').classList.remove('hidden')
}
showBasicQuestion=function(){
 if(!isEnglish()||basicMode!=='sounds')return oldQuestion()
 basicLocked=false
 const task=writing?ru('Какое слово ты слышишь?','Which word do you hear?','Quale parola senti?'):lex('What do you hear?','Cosa senti?','Что ты слышишь?')
 const choices=writing?'<form class="stack" onsubmit="event.preventDefault();answer223(document.getElementById(\'write223\').value)"><input id="write223" class="search" dir="ltr" lang="en" aria-label="'+task+'" spellcheck="false" autocorrect="off" autocomplete="off" autocapitalize="off"><button id="send223" class="secondary">'+ru('Проверить','Check','Verifica')+'</button></form>':'<div class="grid">'+shuffle(rounds[basicIndex].slice()).map(word=>'<button class="choice" data-answer223 onclick="answer223(this.textContent)">'+word+'</button>').join('')+'</div>'
 render('<div class="lesson-shell stack"><button class="ghost" onclick="showBasics(basicMode,basicPage)">← '+l('back')+'</button>'+bar(basicIndex,rounds.length)+'<h2>'+task+'</h2><button class="primary" onclick="hear223()">🔊 '+l('listen')+'</button>'+choices+'<p id="basicfeedback" aria-live="polite"></p><button id="basicnext" class="primary hidden" onclick="nextBasic()">'+l('next')+'</button></div>','basicquiz')
}
})()
