'use strict';
const UI={
ru:{learn:'Учиться',words:'Словарь',progress:'Прогресс',settings:'Настройки',welcome:'Твой путь к свободной речи',subtitle:'Выбери язык, уровень и тему. Сначала изучай, затем практикуйся.',base:'Я говорю на',target:'Я хочу изучать',level:'Мой уровень',choose:'Выбрать курс',start:'Начать обучение',change:'Изменить курс',topics:'Темы курса',all:'Все уровни',continue:'Продолжить',back:'Назад',exit:'Выйти из урока',study:'Изучение',studyDesc:'Карточки с переводом, иллюстрациями и произношением',practice:'Практика',practiceDesc:'Перевод, аудирование, пропуски и порядок слов',match:'Соотнеси пары',matchDesc:'Сопоставь слова с их значениями',reading:'Чтение и понимание',readingDesc:'Мини-текст, аудио и вопросы',speaking:'Говорение',speakingDesc:'Слушай, повторяй, записывай себя',review:'Повторение',reviewDesc:'Повтори слова, которые вызвали трудности',listen:'Слушать',listenSlow:'Медленно',next:'Далее',prev:'Предыдущая',check:'Проверить',correct:'Правильно!',wrong:'Пока не совсем',rightAnswer:'Правильный ответ',type:'Введи перевод',translate:'Выбери перевод',translateTo:'Переведи на изучаемый язык',cloze:'Вставь пропущенную часть',order:'Собери предложение',hear:'Послушай и выбери значение',matchPrompt:'Выбери слово слева и его перевод справа',pick:'Выбери один ответ',reveal:'Показать перевод',hide:'Скрыть перевод',record:'Записать голос',stop:'Остановить',playback:'Прослушай свою запись и сравни с образцом',recordInfo:'Запись остаётся на устройстве, автоматической оценки пока нет.',micError:'Не удалось получить доступ к микрофону. Разреши доступ в браузере или попробуй другой браузер.',noSpeech:'Озвучивание не поддерживается этим браузером.',voiceMissing:'Голос для этого языка может потребовать установки в системе.',complete:'Отличная работа!',done:'Завершено',finish:'Завершить',lesson:'Урок',items:'карточек',activities:'видов практики',xp:'XP',today:'Сегодня',days:'Активные дни',completed:'Изученные темы',accuracy:'Точность ответов',empty:'Здесь пока нет слов. Начни любой урок!',saved:'Освоенные слова',search:'Найти слово или перевод',alphabet:'Алфавит',alphabetDesc:'Буквы или знаки, звучание и практика',alphabetHint:'Нажимай буквы, слушай их и запоминай. В китайском — базовые иероглифы.',alphabetPractice:'Угадай услышанный знак',course:'Курс',text:'Прочитай мини-текст',textHelp:'Перевод можно открыть после чтения.',question:'Какое предложение есть в тексте?',questionMeaning:'Выбери верное значение выделенной фразы',retry:'Попробовать ещё раз',skip:'Пропустить',mode:'Режим',daily:'Твоя цель на сегодня',remember:'Запомнил(а)',again:'Повторить позже',noReview:'Пока нет слов на повторение.',levelHint:'Пять уровней, от основ до продвинутых выражений.',limited:'Учебный курс в разработке: это первые тематические модули каждого уровня, а не полный CEFR-курс.',install:'На iPhone: Safari → Поделиться → На экран «Домой».',settingsIntro:'Язык интерфейса соответствует родному языку.',speakPrompt:'Послушай фразу и повтори её вслух',example:'Пример',lessonContent:'Материал урока',clear:'Очистить',selected:'Выбрано',premium:'Бесплатная учебная версия',native:'Родной язык',chooseLevel:'Выбери уровень',units:'тем',learnMore:'Продолжить курс',audio:'Аудирование',typing:'Письмо',definition:'Смысл фразы',score:'Верных ответов',recorded:'Запись готова',self:'Я повторил(а)',grammar:'Языковая заметка',onboarding:'Настрой свой курс',menu:'Главная',practiceFirst:'Сначала изучи карточки. Затем выбери практику.',word:'Слово',wrongPair:'Это не пара. Попробуй снова.'},
it:{learn:'Impara',words:'Vocabolario',progress:'Progressi',settings:'Impostazioni',welcome:'Il tuo percorso verso la fluidità',subtitle:'Scegli una lingua, un livello e un argomento. Prima impara, poi esercitati.',base:'Parlo',target:'Voglio imparare',level:'Il mio livello',choose:'Scegli il corso',start:'Inizia a imparare',change:'Cambia corso',topics:'Argomenti del corso',all:'Tutti i livelli',continue:'Continua',back:'Indietro',exit:'Esci dalla lezione',study:'Impara',studyDesc:'Schede illustrate con traduzione e pronuncia',practice:'Esercitati',practiceDesc:'Traduzione, ascolto, parole mancanti e ordine delle parole',match:'Abbina le coppie',matchDesc:'Abbina le parole alle loro traduzioni',reading:'Lettura e comprensione',readingDesc:'Mini-testo, audio e domande',speaking:'Parla',speakingDesc:'Ascolta, ripeti e registra la tua voce',review:'Ripasso',reviewDesc:'Ripassa le parole più difficili',listen:'Ascolta',listenSlow:'Lento',next:'Avanti',prev:'Indietro',check:'Controlla',correct:'Esatto!',wrong:'Non ancora',rightAnswer:'Risposta corretta',type:'Scrivi la traduzione',translate:'Scegli la traduzione',translateTo:'Traduci nella lingua che studi',cloze:'Completa la parte mancante',order:'Riordina la frase',hear:'Ascolta e scegli il significato',matchPrompt:'Scegli una parola a sinistra e la traduzione a destra',pick:'Scegli una risposta',reveal:'Mostra traduzione',hide:'Nascondi traduzione',record:'Registra la voce',stop:'Ferma',playback:'Riascolta la tua voce e confrontala con il modello',recordInfo:'La registrazione resta sul dispositivo; nessuna valutazione automatica.',micError:'Microfono non disponibile. Consenti l’accesso o usa un altro browser.',noSpeech:'Sintesi vocale non disponibile.',voiceMissing:'Potrebbe essere necessario installare la voce nella lingua scelta.',complete:'Ottimo lavoro!',done:'Completato',finish:'Termina',lesson:'Lezione',items:'schede',activities:'tipi di esercizio',xp:'XP',today:'Oggi',days:'Giorni attivi',completed:'Argomenti studiati',accuracy:'Precisione',empty:'Nessuna parola ancora. Inizia una lezione!',saved:'Parole studiate',search:'Cerca una parola o traduzione',alphabet:'Alfabeto',alphabetDesc:'Lettere o caratteri, suoni e pratica',alphabetHint:'Tocca le lettere per ascoltarle. Per il cinese, caratteri di base.',alphabetPractice:'Riconosci il simbolo ascoltato',course:'Corso',text:'Leggi il mini-testo',textHelp:'Puoi mostrare la traduzione dopo la lettura.',question:'Quale frase compare nel testo?',questionMeaning:'Scegli il significato della frase evidenziata',retry:'Riprova',skip:'Salta',mode:'Modalità',daily:'Il tuo obiettivo di oggi',remember:'Memorizzato',again:'Ripassa più tardi',noReview:'Nessuna parola da ripassare.',levelHint:'Cinque livelli, dalle basi alle espressioni avanzate.',limited:'Corso in sviluppo: primi moduli tematici per livello, non un corso CEFR completo.',install:'Su iPhone: Safari → Condividi → Aggiungi alla schermata Home.',settingsIntro:'La lingua dell’interfaccia segue la lingua di partenza.',speakPrompt:'Ascolta la frase e ripetila ad alta voce',example:'Esempio',lessonContent:'Materiale della lezione',clear:'Cancella',selected:'Selezionato',premium:'Versione didattica gratuita',native:'Lingua di partenza',chooseLevel:'Scegli il livello',units:'argomenti',learnMore:'Continua il corso',audio:'Ascolto',typing:'Scrittura',definition:'Significato',score:'Risposte corrette',recorded:'Registrazione pronta',self:'Ho ripetuto',grammar:'Nota linguistica',onboarding:'Imposta il tuo corso',menu:'Home',practiceFirst:'Prima studia le schede, poi scegli la pratica.',word:'Parola',wrongPair:'Non è una coppia. Riprova.'},
en:{learn:'Learn',words:'Vocabulary',progress:'Progress',settings:'Settings',welcome:'Your path to confident conversations',subtitle:'Choose your language, level and topic. Learn first, then practise.',base:'I speak',target:'I want to learn',level:'My level',choose:'Choose your course',start:'Start learning',change:'Change course',topics:'Course topics',all:'All levels',continue:'Continue',back:'Back',exit:'Exit lesson',study:'Learn',studyDesc:'Illustrated cards with translation and pronunciation',practice:'Practice',practiceDesc:'Translation, listening, missing words and word order',match:'Match pairs',matchDesc:'Match words to their meanings',reading:'Reading & comprehension',readingDesc:'Mini-text, audio and questions',speaking:'Speaking',speakingDesc:'Listen, repeat and record your voice',review:'Review',reviewDesc:'Revisit difficult words',listen:'Listen',listenSlow:'Slow',next:'Next',prev:'Previous',check:'Check',correct:'Correct!',wrong:'Not quite',rightAnswer:'Correct answer',type:'Type the translation',translate:'Choose the translation',translateTo:'Translate into your target language',cloze:'Fill in the missing part',order:'Put the sentence in order',hear:'Listen and choose the meaning',matchPrompt:'Choose a word on the left and its translation on the right',pick:'Choose an answer',reveal:'Show translation',hide:'Hide translation',record:'Record voice',stop:'Stop',playback:'Play back your recording and compare with the model',recordInfo:'Recording stays on this device. No automated assessment yet.',micError:'Microphone unavailable. Allow microphone access or try another browser.',noSpeech:'Speech is not supported in this browser.',voiceMissing:'Your device may need a voice for this language.',complete:'Great work!',done:'Completed',finish:'Finish',lesson:'Lesson',items:'cards',activities:'practice types',xp:'XP',today:'Today',days:'Active days',completed:'Topics studied',accuracy:'Accuracy',empty:'No words yet. Start a lesson!',saved:'Words studied',search:'Search a word or translation',alphabet:'Alphabet',alphabetDesc:'Letters or characters, sounds and practice',alphabetHint:'Tap the letters to hear them. For Chinese, learn basic characters.',alphabetPractice:'Choose the symbol you hear',course:'Course',text:'Read the mini-text',textHelp:'Reveal the translation after reading.',question:'Which sentence appears in the text?',questionMeaning:'Choose the meaning of the highlighted phrase',retry:'Try again',skip:'Skip',mode:'Mode',daily:'Your daily goal',remember:'Got it',again:'Review later',noReview:'No words to review yet.',levelHint:'Five levels, from basics to advanced expressions.',limited:'Course in development: initial thematic modules at each level, not a complete CEFR programme.',install:'On iPhone: Safari → Share → Add to Home Screen.',settingsIntro:'Interface language follows your starting language.',speakPrompt:'Listen to the phrase and repeat it aloud',example:'Example',lessonContent:'Lesson material',clear:'Clear',selected:'Selected',premium:'Free learning version',native:'Starting language',chooseLevel:'Choose a level',units:'topics',learnMore:'Continue course',audio:'Listening',typing:'Writing',definition:'Meaning',score:'Correct answers',recorded:'Recording ready',self:'I repeated it',grammar:'Language note',onboarding:'Set up your course',menu:'Home',practiceFirst:'Study the cards first, then choose your practice.',word:'Word',wrongPair:'Not a match. Try again.'}
};
Object.assign(UI,EXTRA_UI);
const $=id=>document.getElementById(id);
const app=$('app'), nav=$('nav');
function readState(){try{return JSON.parse(localStorage.getItem('goeasy3')||'{}')}catch{return {}}}
const initial225=(navigator.languages||[navigator.language]).map(s=>s.split('-')[0]).find(s=>LANGS.some(l=>l[0]===s)||s==='ja')||'en'
const state={base:initial225,target:'en',level:'A1',configured:false,xp:0,days:{},done:{},known:{},missed:{},answers:0,correct:0,...readState()};
if(state.manualBase229===undefined)state.manualBase229=!!state.configured;
if(!state.manualBase229&&(!state.configured||initial225!==state.target))state.base=initial225;
if(!UI[state.base])state.base='ru';if(state.target===state.base || !LANGS.some(l=>l[0]===state.target))state.target=state.base==='en'?'it':'en';
let page='home',active=null,studyIndex=0,questions=[],qi=0,score=0,locked=false,matching=null,recording=null,voiceURL=null,mediaStream=null,speakingIndex=0,previousPage='home',levelFilter=state.level,readReveal=false,readAnswered=false,practiceMode='practice';
const l=key=>UI[state.base][key]||UI.en[key]||key;
const local=arr=>{const idx=['en','it','ru'].indexOf(state.base);if(idx>=0)return arr[idx]||arr[0];const topic=COURSE.find(c=>c.title===arr);if(topic)return topic.names?.[state.base]||EXTRA_TOPICS[topic.id]?.[state.base]||(state.base==='fr'?FRENCH_TOPIC_TITLES[topic.id]:null)||arr[0];return EXTRA_COPY[arr[0]]?.[state.base]||arr[0]};
const lang=id=>LANGS.find(x=>x[0]===id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const t=(i,code=state.target)=>i.text[code]||'';
const native=i=>t(i,state.base);
const key=i=>state.target+':'+i.id;
const topicKey=id=>state.target+':'+state.level+':'+id;
const date=()=>new Date().toLocaleDateString('en-CA');
function save(){try{localStorage.setItem('goeasy3',JSON.stringify(state))}catch{}}
function xp(n){state.xp+=n;state.days[date()]=(state.days[date()]||0)+n;save()}
function mark(i){state.known[key(i)]=true;save()}
function miss(i){state.missed[key(i)]=(state.missed[key(i)]||0)+1;save()}
function clearMiss(i){delete state.missed[key(i)];save()}
function done(mode){if(active&&active.id!=='__lab'){const k=state.target+':'+active.id;state.done[k]={...(state.done[k]||{}),[mode]:true};save();if(active.parentId)syncTopicProgress()}}
function iconButton(text,fn,style='ghost'){return '<button class="'+style+'" onclick="'+fn+'">'+text+'</button>'}
function header(){document.documentElement.lang=state.base;document.documentElement.dir=state.base==='ar'?'rtl':'ltr';$('header-tools').innerHTML='<button class="pill" onclick="showSettings()">'+lang(state.target)[2]+' '+esc(displayLang(state.target))+' · '+state.level+'</button><button class="pill" onclick="showProgress()">⚡ '+state.xp+' XP</button><button class="header-pulse" onclick="'+(['study','question','reading','speaking','alphabet','alpha','match'].includes(page)?'pulseTip()':'showAvatar()')+'" aria-label="Pulse">'+pulseArt('mini')+'<span>Pulse</span></button>';nav.innerHTML='<div class="inner">'+[['home','🏡','learn','home()'],['words','📚','words','showWords()'],['progress','📈','progress','showProgress()'],['settings','⚙️','settings','showSettings()']].map(([p,e,k,fn])=>'<button class="'+(page===p||p==='words'&&page==='lab'?'active':'')+'" onclick="'+fn+'"><span>'+e+'</span>'+l(k)+'</button>').join('')+'</div>';nav.classList.toggle('hidden',!['home','words','progress','settings','avatar','lab'].includes(page)||!state.configured)}
const strings225={"near":["Almost · check spelling","Quasi · controlla l’ortografia","Почти! Проверь написание","Casi · revisa la ortografía","Presque · vérifie l’orthographe","Fast · prüfe die Schreibweise","Quase · confira a grafia","差一点，请检查拼写","اقتربت، راجع الإملاء","लगभग सही · वर्तनी जाँचें","惜しい！つづりを確認"],"wrong":["Not quite","Non proprio","Пока неверно","No exactamente","Pas tout à fait","Nicht ganz","Ainda não","还不对","ليست صحيحة","सही नहीं","惜しい"],"retry":["Try again","Riprova","Попробовать ещё раз","Reintentar","Réessayer","Nochmal","Tentar novamente","再试一次","حاول مجددًا","फिर कोशिश करें","もう一度"],"why":["Compare answers","Confronta le risposte","Разбор ответа","Compara respuestas","Comparer les réponses","Antworten vergleichen","Comparar respostas","对照答案","قارن الإجابات","उत्तर की तुलना करें","答えを比べる"],"also":["Also correct","Anche così","Ещё один вариант","Otra opción","Autre réponse","Auch richtig","Outra opção","另一种说法","إجابة أخرى","दूसरा सही उत्तर","別の正解"],"search":["Find a topic","Cerca argomento","Найти тему","Buscar tema","Chercher un thème","Thema suchen","Buscar tema","查找主题","ابحث عن موضوع","विषय खोजें","トピック検索"],"errors":["My mistakes","I miei errori","Мои ошибки","Mis errores","Mes erreurs","Meine Fehler","Meus erros","我的错题","أخطائي","मेरी गलतियाँ","間違い"],"profile":["Learning preferences","Preferenze di studio","Настройки обучения","Preferencias","Préférences","Lerneinstellungen","Preferências","学习设置","تفضيلات التعلم","सीखने की सेटिंग","学習設定"],"pron":["Show pronunciation","Mostra pronuncia","Показывать произношение","Mostrar pronunciación","Afficher la prononciation","Aussprache anzeigen","Mostrar pronúncia","显示读音","إظهار النطق","उच्चारण दिखाएँ","発音を表示"],"voice":["Voice","Voce","Голос","Voz","Voix","Stimme","Voz","语音","الصوت","आवाज़","音声"],"tip":["Study tip","Consiglio","Совет","Consejo","Conseil","Lerntipp","Dica","学习提示","نصيحة","सुझाव","学習のヒント"],"advice":["Listen, repeat and recall the meaning.","Ascolta, ripeti e ricorda il significato.","Послушай, повтори и вспомни перевод.","Escucha, repite y recuerda el significado.","Écoute, répète et retrouve le sens.","Hör zu, wiederhole und erinnere dich an die Bedeutung.","Ouça, repita e lembre o significado.","听一听，跟着读，再回忆意思。","استمع وكرر وتذكر المعنى.","सुनें, दोहराएँ और अर्थ याद करें।","聞いて、繰り返して、意味を思い出そう。"],"forms":["My speech","Come parlo","Как я говорю о себе","Cómo hablo","Mes accords","Meine Sprachform","Minha fala","自称","صيغة المتكلم","मेरे बोलने का रूप","自分の表現"],"male":["Masculine","Maschile","Мужской род","Masculino","Masculin","Maskulin","Masculino","阳性","مذكر","पुल्लिंग","男性形"],"female":["Feminine","Femminile","Женский род","Femenino","Féminin","Feminin","Feminino","阴性","مؤنث","स्त्रीलिंग","女性形"],"both":["Show both","Entrambe","Показать обе формы","Ambas","Les deux","Beide","Ambas","两者","كلاهما","दोनों","両方"],"speech":["Check speech","Verifica la frase","Проверить речь","Comprobar voz","Vérifier la phrase","Sprache prüfen","Verificar fala","检查口语","تحقق من النطق","बोलकर जाँचें","音声チェック"],"consent":["Speech recognition may send audio to your browser’s speech service. Continue?","Il browser può inviare la voce al servizio di riconoscimento. Continuare?","Для распознавания браузер может передать звук своему речевому сервису. Продолжить?","El navegador puede enviar audio a su servicio de voz. ¿Continuar?","Le navigateur peut envoyer le son à son service vocal. Continuer ?","Der Browser kann Audio an seinen Sprachdienst senden. Fortfahren?","O navegador pode enviar áudio ao serviço de voz. Continuar?","浏览器可能会将录音发送到语音服务。继续吗？","قد يرسل المتصفح الصوت إلى خدمة التعرف. هل تريد المتابعة؟","ब्राउज़र ऑडियो को वाक् सेवा को भेज सकता है। जारी रखें?","ブラウザが音声を認識サービスに送信する場合があります。続けますか？"],"install":["Add to Home screen","Aggiungi alla schermata Home","На экран «Домой»","Añadir a pantalla de inicio","Sur l’écran d’accueil","Zum Startbildschirm","Adicionar à tela inicial","添加到主屏幕","إضافة إلى الشاشة الرئيسية","होम स्क्रीन पर जोड़ें","ホーム画面に追加"],"character":["Character","Personaggio","Персонаж","Personaje","Personnage","Figur","Personagem","角色","الشخصية","पात्र","キャラクター"],"chameleon":["Chameleon","Camaleonte","Хамелеон","Camaleón","Caméléon","Chamäleon","Camaleão","变色龙","حرباء","गिरगिट","カメレオン"],"default":["Default appearance","Aspetto iniziale","Исходный вид","Aspecto inicial","Apparence par défaut","Standardaussehen","Aparência inicial","默认外观","المظهر الأساسي","मूल रूप","初期の外見"],"register":["Polite / informal","Formale / informale","Вежливо / неформально","Formal / informal","Soutenu / familier","Höflich / vertraut","Formal / informal","正式和非正式","رسمي وعادي","औपचारिक और अनौपचारिक","丁寧・カジュアル"],"daily":["Everyday speech","Lingua quotidiana","В разговоре","Lenguaje cotidiano","Langue courante","Alltagssprache","Fala cotidiana","日常用语","اللغة اليومية","रोज़मर्रा की भाषा","日常表現"]};
const assets225={"en":["pron25-en-0.js?v=242","pron25-en-1.js","pron25-en-2.js"],"ru":["pron25-ru-3.js","pron25-ru-4.js","pron25-ru-5.js"],"it":["pron25-it-6.js","pron25-it-7.js"],"de":["pron25-de-8.js","pron25-de-9.js"],"es":["pron25-es-10.js","pron25-es-11.js"],"fr":["pron25-fr-12.js","pron25-fr-13.js"],"pt":["pron25-pt-14.js","pron25-pt-15.js"],"hi":["pron25-hi-16.js","pron25-hi-17.js"],"ar":["pron25-ar-18.js","pron25-ar-19.js"],"zh":["pron25-zh-20.js"],"ja":["pron25-ja-21.js","pron25-ja-22.js"],"letter":["voice223-0.js","voice223-1.js","voice223-2.js","voice223-3.js","voice223-4.js","voice223-5.js","voice223-6.js"]};
const loaded225=new Map()
function loadAssets225(code){
 if(!assets225[code])return Promise.resolve()
 if(loaded225.has(code))return loaded225.get(code)
 const p=Promise.all(assets225[code].map(path=>new Promise((resolve,reject)=>{
  const el=document.createElement('script')
  el.onload=resolve;el.onerror=()=>{el.remove();reject(Error(path))}
  el.src='./'+path;document.head.append(el)
 }))).then(()=>{
  if(code==='fr')applyFrench242()
  Pronunciation256.invalidate(window.sounds24?.[code]);
  if(code===state.target&&!state.hideIPA225)Studio24.refresh225()
 }).catch(()=>loaded225.delete(code))
 loaded225.set(code,p);return p
}
const translit225=(s,c)=> {
 if(c==='hi'&&window.shortDeckHints255?.hi?.[s])return window.shortDeckHints255.hi[s]
 if(c==='hi'){
  const consonants={क:'k',ख:'kh',ग:'g',घ:'gh',ङ:'ṅ',च:'ch',छ:'chh',ज:'j',झ:'jh',ञ:'ñ',ट:'ṭ',ठ:'ṭh',ड:'ḍ',ढ:'ḍh',ण:'ṇ',त:'t',थ:'th',द:'d',ध:'dh',न:'n',प:'p',फ:'ph',ब:'b',भ:'bh',म:'m',य:'y',र:'r',ल:'l',व:'v',श:'sh',ष:'ṣ',स:'s',ह:'h'}
  const vowels={'ा':'ā','ि':'i','ी':'ī','ु':'u','ू':'ū','ृ':'ri','े':'e','ै':'ai','ो':'o','ौ':'au','्':''}
  const simple={'अ':'a','आ':'ā','इ':'i','ई':'ī','उ':'u','ऊ':'ū','ऋ':'ri','ए':'e','ऐ':'ai','ओ':'o','औ':'au','ं':'ṃ','ँ':'̃','ः':'ḥ','।':'.'}
  const words={'मैं':'maĩ','हूँ':'hū̃','हूं':'hū̃','हैं':'haĩ','नहीं':'nahī̃','नमस्ते':'namaste','आपका':'āpkā','आपकी':'āpkī','आपसे':'āpse','मिलकर':'milkar','बोलता':'boltā','बोलती':'boltī','अच्छा':'achchhā','धन्यवाद':'dhanyavād','स्वागत':'svāgat','खर्च':'kharch','ख़र्च':'kharch','क्या':'kyā','स्क्रीन':'skrīn','इंग्लिश':'inglish','अंग्रेज़ी':'angrezī'}
  return s.replace(/[\u0900-\u0963]+/gu,w=>{
   if(words[w])return words[w]
   let out=''
   for(let i=0;i<w.length;i++){
    let ch=w[i],v=consonants[ch]
    if(!v){out+=simple[ch]??w[i];continue}
    if(w[i+1]==='़'){i++;v=({'क':'q','फ':'f','ज':'z','ख':'kh','ग':'gh','ड':'ṛ','ढ':'ṛh'})[ch]||v}
    out+=v+(Object.hasOwn(vowels,w[i+1])?vowels[w[++i]]:i+1<w.length||w.length===1?'a':'')
   }
   return out
  }).replaceAll('।','.')
 }
 if(c==='ar')return s.replace(/[ʃʒχɣħʕʔθðːˈˌ]/gu,k=>({'ʃ':'sh','ʒ':'j','χ':'kh','ɣ':'gh','ħ':'ḥ','ʕ':'ʿ','ʔ':'ʾ','θ':'th','ð':'dh','ː':'ː','ˈ':'','ˌ':''})[k])
 return ''
}
function secureOptions225(q){
 if(!q?.opts||q.fillBlank||['order','type','dictation'].includes(q.kind))return
 const code=optionLanguage225(q)
 const allowed=optionValues225(q,code)
 q.opts=[...new Set(q.opts)].filter(a=>a===q.answer||!allowed.some(x=>x&&conflict225(a,x,code)))
 if(!q.opts.includes(q.answer))q.opts.push(q.answer)
 if(q.opts.length===1&&q.item&&['translate','listen','reverse','definition'].includes(q.kind)){
  if(recognitionFirst()){
   const promptCode=code===state.base?state.target:state.base
   const pool=availableCourse().find(c=>c.level===(active?.level||state.level)&&c.items.length>=8)
   for(const i of pool?.items||[]){
    const option=t(i,code)
    if(!allowed.some(x=>conflict225(option,x,code))&&!q.opts.includes(option)&&!conflict225(t(i,promptCode),t(q.item,promptCode),promptCode))q.opts.push(option)
    if(q.opts.length===4)break
   }
   if(q.opts.length>1){q.opts=shuffle(q.opts);return}
  }
  q.kind=q.kind==='listen'?'dictation':'type';q.answer=t(q.item);delete q.opts
 }
}

function ui225(k){return strings225[k][LANGS.findIndex(x=>x[0]===state.base)]||strings225[k][0]}
function archive225(){
 const existing=availableCourse().flatMap(c=>c.items),ids=new Set(existing.map(key)),old=[]
 const prefix=state.target+':'
 for(const k of new Set([...Object.keys(state.missed),...Object.keys(state.memory||{}),...Object.keys(state.known)])){
  if(!k.startsWith(prefix)||ids.has(k))continue
  const id=k.slice(prefix.length),bank=id.match(/-v15-(.+)-(\d+)$/),recap=id.split('-recap15-')[1]
  const card=bank?BANK15[bank[1]]?.[bank[2]]:sources15.get((recap||id).replace(/-\d+$/,''))?.items.find(i=>i.id===(recap||id))
  if(card&&t(card)&&native(card))old.push(card225({...card,id}))
 }
 return existing.concat(old)
}
function errorList225(){
 stopVoice()
 const cards=Review240.list('review')
 render('<section class="stack"><button class="ghost" onclick="home()">← '+l('back')+'</button><h2>'+ui225('errors')+'</h2>'+(cards.length?'<button class="primary" onclick="startReview()">'+l('review')+' →</button>'+cards.map((i,n)=>'<button class="card" onclick="listenError225('+n+')"><strong lang="'+state.target+'" dir="auto">🔊 '+esc(t(i))+'</strong><p dir="auto">'+esc(native(i))+'</p></button>').join(''):'<p>'+l('noReview')+'</p>')+'</section>','review')
 window.listenError225=n=>speak(t(cards[n]))
}
function search225(){
 const dialog=document.createElement('dialog')
 dialog.className='profile220';dialog.dir=document.documentElement.dir
 dialog.innerHTML='<button class="ghost" onclick="this.closest(\'dialog\').close()">← '+l('back')+'</button><input type="search" class="search" placeholder="'+ui225('search')+'"><div class="stack"></div><div class="between"><button class="ghost">‹</button><span></span><button class="ghost">›</button></div>'
 const input=dialog.querySelector('input'),list=dialog.querySelector('.stack'),nav=dialog.querySelector('.between')
 const categories=document.createElement('select')
 categories.className='search'
 categories.setAttribute('aria-label',l('course'))
 const opt=(name,val)=>categories.add(new Option(name,val))
 opt(l('course')+' '+levelFilter,'')
 for(const g of CLUSTERS15){
  const topics=g.ids.map(id=>findTopic(id)).filter(c=>c&&c.level===levelFilter&&c.id!=='numbers')
  if(topics.length)opt(topics.slice(0,2).map(c=>local(c.title)).join(' · '),topics.map(c=>c.id).join(','))
 }
 input.before(categories)
 categories.onchange=()=>{input.value='';p=0;draw()}
 let p=0
 function draw(){
  const q=norm(input.value),topics=availableCourse().filter(c=>c.id!=='numbers'&&(q?[local(c.title),c.title[0],...c.items.flatMap(i=>[native(i),t(i)])].some(x=>norm(x).includes(q)):c.level===levelFilter&&(!categories.value||categories.value.split(',').includes(c.id))))
  const size=6,pages=Math.ceil(topics.length/size)
  list.replaceChildren()
  topics.slice(p*size,p*size+size).forEach(c=>{
   const b=document.createElement('button');b.className='ghost';b.textContent=c.icon+' '+local(c.title)+(q?' · '+c.level:'')
   b.onclick=()=>{dialog.close();levelFilter=c.level;showPath(c.id)}
   list.append(b)
  })
  nav.firstChild.disabled=!p;nav.lastChild.disabled=p+1>=pages
  nav.children[1].textContent=pages>1?(p+1)+' / '+pages:pages?'':'—'
  nav.firstChild.onclick=()=>{p--;draw()};nav.lastChild.onclick=()=>{p++;draw()}
 }
 input.oninput=()=>{categories.value='';p=0;draw()};dialog.onclose=()=>dialog.remove()
 document.body.append(dialog);draw();dialog.showModal()
}
function prefs225(){
 const sel=['m','f','both'].map((v,i)=>'<option value="'+v+'" '+((state.speaker225||'both')===v?'selected':'')+'>'+ui225(['male','female','both'][i])+'</option>').join('')
 const d=document.createElement('dialog');d.className='profile220'
 d.innerHTML='<h2>'+ui225('profile')+'</h2><label>'+ui225('forms')+'<select class="search">'+sel+'</select></label><label><input type="checkbox" '+(state.hideIPA225?'':'checked')+'> '+ui225('pron')+'</label><p>Android · Chrome ⋮ → '+ui225('install')+'</p><p>iPhone · Safari ↑ → '+ui225('install')+'</p><button class="primary">'+l('continue')+'</button>'
 d.querySelector('button').onclick=()=>{state.speaker225=d.querySelector('select').value;state.hideIPA225=!d.querySelector('input').checked;v14Indexes.clear();save();d.close();showSettings()}
 d.onclose=()=>d.remove();document.body.append(d);d.showModal()
}
const daily252={"en": ["I’m good.", "Pretty good, thanks!", "No problem!", "Good to meet you!", "Morning!", "See you tomorrow!"], "it": ["Tutto bene!", "Tutto bene, grazie!", "Figurati!", "Piacere!", "Giorno!", "A domani!"], "ru": ["Всё хорошо!", "Всё отлично, спасибо!", "Да не за что!", "Очень приятно!", "С добрым утром!", "До завтра!"], "de": ["Alles gut!", "Ganz gut, danke!", "Gerne!", "Freut mich!", "Morgen!", "Bis morgen!"], "fr": ["Ça va !", "Ça va bien, merci !", "Pas de souci !", "Ça me fait plaisir de te rencontrer !", "Salut !", "À demain !"], "es": ["¡Todo bien!", "¡Muy bien, gracias!", "¡No hay de qué!", "¡Mucho gusto!", "¡Buenas!", "¡Hasta mañana!"], "pt": ["Tudo bem!", "Tudo ótimo, valeu!", "Imagina!", "Prazer!", "Bom dia!", "Até amanhã!"], "zh": ["我挺好的。", "挺好的，谢谢！", "别客气！", "幸会！", "早！", "明天见！"], "ja": ["元気だよ。", "元気だよ、ありがとう！", "いいえ、気にしないで。", "はじめまして！", "おはよう！", "また明日！"], "hi": ["सब ठीक है।", "बढ़िया, शुक्रिया!", "कोई बात नहीं!", "मिलकर अच्छा लगा!", "सुप्रभात!", "कल मिलते हैं!"], "ar": ["تمام!", "بخير، شكرًا!", "العفو!", "تشرّفنا!", "صباح الخير!", "إلى الغد!"]}
function helper225(item){
 const k=key225(item.text.en),target=state.target
 const politeness={hi:'आप कैसे हैं? / तुम कैसे हो?',it:'Come sta? / Come stai?',es:'¿Cómo está usted? / ¿Cómo estás?',de:'Wie geht es Ihnen? / Wie geht es dir?',fr:'Comment allez-vous ? / Comment vas-tu ?',ru:'Как у вас дела? / Как у тебя дела?',ja:'お元気ですか？ / 元気？',zh:'您好吗？ / 你好吗？',pt:'Como o senhor está? / Como você está?',ar:'كيف حال حضرتك؟ / كيف حالك؟',en:'How are you? / How’s it going?'}
 const lines=[]
 const pair=address238(k,target)
 if(pair)lines.push([ui225('register'),pair.join(' / ')])
 else if(k==='how are you')lines.push([ui225('register'),politeness[target]])
 const everyday=daily252[target][['i am fine',"i'm fine, thank you","you're welcome","nice to meet you","good morning","see you tomorrow"].indexOf(k==="i am fine, thank you"?"i'm fine, thank you":k)]
 if(everyday&&everyday!==t(item))lines.push([ui225('daily'),everyday])
 if(target==='hi'&&/^(you.re welcome|welcome to)/.test(k))lines.push([ui225('tip'),'धन्यवाद → कोई बात नहीं। 🏠 → आपका स्वागत है।'])
 if(!state.speaker225||state.speaker225==='both')for(const c of [target,state.base]){
  const other=c==='hi'?femaleHi225[item.text[c]]:feminine225[c]?.[item.text[c]]
  if(other)lines.push([ui225('female'),other])
 }
 return lines.map(([title,msg])=>'<details class="note"><summary>'+esc(title)+'</summary><p dir="auto">'+esc(msg)+'</p></details>').join('')
}
let recognition225
function abort240(){
 const prev=recognition225;recognition225=null
 try{prev?.abort()}catch{}
}
function speechFeedback235(el,item,heard,ok){
 const labels={
 en:['Heard','Add to review','Saved for review'],ru:['Распознано','На повторение','Добавлено на повторение'],it:['Riconosciuto','Da ripassare','Salvato per il ripasso'],fr:['Reconnu','À réviser','Ajouté aux révisions'],es:['Reconocido','Añadir al repaso','Guardado para repasar'],de:['Erkannt','Zur Wiederholung','Zum Wiederholen gespeichert'],pt:['Reconhecido','Adicionar à revisão','Salvo para revisão'],hi:['पहचाने गए शब्द','दोहराने के लिए जोड़ें','दोहराने के लिए जोड़ा गया'],ar:['النص المسموع','أضف للمراجعة','تمت الإضافة للمراجعة'],zh:['识别结果','加入复习','已加入复习'],ja:['認識結果','復習に追加','復習に追加しました']
 }[state.base]
 const line=document.createElement('span'),button=document.createElement('button')
 line.lang=lang(state.target)[3];line.dir='auto';line.textContent=heard
 el.replaceChildren((ok?'✓ ':'↻ ')+labels[0]+' · ',line)
 if(!ok){
  const example=document.createElement('button')
  example.className='ghost full';example.lang=line.lang;example.dir='auto'
  example.textContent='🐢 '+t(item)
  example.onclick=()=>speakCurrent(true)
  el.append(example)
 }
 button.className='ghost full';button.textContent=labels[1]
 button.onclick=()=>{
  const k=key(item)
  state.memory??={}
  state.memory[k]={step:state.memory[k]?.step??-1,due:Date.now()}
  save();button.disabled=true;button.textContent='✓ '+labels[2]
 }
 el.append(button)
}

function recognise225(){
 const Engine=window.SpeechRecognition||window.webkitSpeechRecognition
 if(!Engine||!confirm(ui225('consent')))return
 if(recording?.state==='recording'||$('record')?.disabled)return
 abort240()
 const i=active.items[speakingIndex],el=$('voice-status')
 let rec
 try{rec=recognition225=new Engine()}catch{el.textContent=ui225('retry');return}
 window.speechSynthesis?.cancel();$('audio')?.pause();rec.lang=lang(state.target)[3];rec.maxAlternatives=3
 rec.onresult=e=>{
  const results=Array.from(e.results?.[0]||[],r=>r.transcript?.trim()).filter(Boolean)
  if(!results.length){if(recognition225===rec&&el.isConnected)el.textContent=ui225('retry');return}
  const match=results.find(v=>answer225({kind:'type',item:i,answer:t(i)},v,-1)||answer225({kind:'dictation',item:i,answer:t(i)},v,-1))
  if(recognition225===rec&&el.isConnected)speechFeedback235(el,i,match||results[0],!!match)
 }
 rec.onerror=()=>{if(recognition225===rec&&el.isConnected)el.textContent=ui225('retry')}
 rec.onend=()=>{if(recognition225===rec){recognition225=null;if(el.isConnected&&el.textContent==='🎙 …')el.textContent=ui225('retry')}}
 try{el.textContent='🎙 …';rec.start()}catch{abort240();el.textContent=ui225('retry')}
}
function enhance225(){
 const pairButton=app.querySelector('[onclick="startMatch()"]')
 if(pairButton&&active&&shortPairs228(active.items).length<3){
  pairButton.setAttribute('onclick','listen228()')
  pairButton.innerHTML='<span>🎧</span><strong>'+esc(l('hear'))+'</strong><span>›</span>'
 }
 loadAssets225(state.target);loadAssets225(state.base);if(state.target==="en"&&["basics","alphabet","alpha","basicquiz"].includes(page))loadAssets225("letter");
 abort240()
 const add=(parent,html)=>parent?.insertAdjacentHTML('beforeend',html)
 if(page==='home'){
  add(app.querySelector('.dash-heading'),'<button class="ghost" onclick="search225()">🔍 '+ui225('search')+'</button>')
  const replay=app.querySelector('[onclick="startReview()"]')
  if(replay){replay.onclick=errorList225;replay.textContent='↻ '+ui225('errors')}
 }
 if(page==='settings')app.querySelector('.course-setup')?.insertAdjacentHTML('afterbegin','<button class="ghost full" onclick="prefs225()">⚙ '+ui225('profile')+'</button>')
 if(page==='study')add(app.querySelector('.learn-card'),helper225(studyDeck[studyIndex]))
 if(page==='speaking'&&!active.discussion&&(window.SpeechRecognition||window.webkitSpeechRecognition))$('voice-status')?.insertAdjacentHTML('beforebegin','<button class="secondary" onclick="recognise225()">🎙 '+ui225('speech')+'</button>')
 app.querySelectorAll('.phrase,.readtext,.token24,.example221,#page219,#wordList strong,#typed,.basic-tile,.alphabet-v9').forEach(el=>el.lang=lang(state.target)[3])
 app.querySelectorAll('.translation').forEach(el=>el.lang=lang(state.base)[3])
 if(page==='question'){
  const q=questions[qi]
  app.querySelectorAll('[data-choice]').forEach(el=>el.lang=lang(['translate','listen'].includes(q.kind)?state.base:state.target)[3])
  if(['reverse','type','order'].includes(q.kind))app.querySelector('.phrase')?.setAttribute('lang',state.base)
 }
 const fixed={'Voice':'voice','Character':'character','Chameleon':'chameleon','Default appearance':'default','Tap for a study tip':'tip'}
 app.querySelectorAll('button,strong,span,small,h2,label,option').forEach(el=>{
  if(el.childElementCount||el.closest('.learn-card,.phrase,.choice,#wordList,.story25,.basic-tile'))return
  const label=el.textContent.trim()
  if(Object.hasOwn(fixed,label))el.textContent=ui225(fixed[label])
  if(state.base==='hi'&&label==='यॉर्कशायर')el.textContent='यॉर्की'
 })
}

function render(html,p){page=p;app.innerHTML=html;header();if(window.ready225)enhance225();window.Course236?.decorate();app.scrollTop=0;window.scrollTo({top:0,behavior:'instant'})}
function headline(title,subtitle=''){return '<div class="stack" style="gap:8px"><h1>'+title+'</h1>'+(subtitle?'<p class="muted">'+subtitle+'</p>':'')+'</div>'}
function goTop(){app.scrollTop=0;window.scrollTo({top:0,behavior:'instant'})}
function languageChoice(kind){const source=kind==='base',selected=source?state.base:state.target;return '<select class="lang-select course-select" aria-label="'+l(kind)+'" onchange="'+(source?'setBase':'setTarget')+'(this.value)">'+LANGS.filter(a=>source||a[0]!==state.base).map(a=>'<option value="'+a[0]+'" '+(a[0]===selected?'selected':'')+'>'+a[2]+' '+esc(displayLang(a[0]))+'</option>').join('')+'</select>'}
function showSettings(){stopVoice();render('<div class="stack course-setup">'+headline(l(state.configured?'settings':'onboarding'),l('settingsIntro'))+'<div class="card stack"><h2>'+l('base')+'</h2>'+languageChoice('base')+'<h2>'+l('target')+'</h2>'+languageChoice('target')+'</div><div class="card stack"><h2>'+l('level')+'</h2>'+levelButtons('setLevel')+'</div><button class="primary full" onclick="begin()">'+l('start')+'</button><button class="ghost full" onclick="showAudioSettings()">♫ '+lex('Voice & sound','Voce e suoni','Голос и звуки')+'</button><button class="ghost full" onclick="showAvatar()">'+tr('Choose your avatar','Scegli il tuo avatar','Выбрать персонажа')+'</button></div>','settings')}
function setBase(c){state.manualBase229=true;state.base=c;if(state.target===c)state.target=c==='en'?'it':'en';save();showSettings()}
function setTarget(c){if(c!==state.base){state.target=c;save();showSettings()}}
function setLevel(c){state.level=c;levelFilter=c;save();showSettings()}
function begin(){state.configured=true;levelFilter=state.level;save();home()}
function levelButtons(fn){return '<div class="levels">'+LEVELS.map(z=>'<button class="level '+((fn==='filterLevel'?levelFilter:state.level)===z[0]?'selected':'')+'" onclick="'+fn+'(\''+z[0]+'\')"><strong>'+z[0]+'</strong></button>').join('')+'</div>'}
function filterLevel(c){levelFilter=c;if(c!=='all'){state.level=c;save()}home()}
function tile(c){const flags=state.done[state.target+':'+c.id]||{};return '<button class="topic" onclick="openTopic(\''+c.id+'\')"><div class="tile-art">'+c.icon+'</div><div><h3>'+esc(local(c.title))+'</h3><small>'+c.level+' · '+c.items.length+' '+l('items')+' · 5 '+l('activities')+'</small>'+(flags.study?'<div class="topic-done small">✓ '+l('study')+'</div>':'')+'</div></button>'}
function home(){stopVoice();if(!state.configured){showSettings();return}const filtered=COURSE.filter(c=>levelFilter==='all'||c.level===levelFilter);render('<section class="hero"><div class="stack"><p class="eyebrow">'+lang(state.target)[2]+' '+esc(displayLang(state.target))+' · '+state.level+'</p><h1>'+l('welcome')+'</h1><p class="muted">'+l('subtitle')+'</p><div class="row"><button class="primary" onclick="openTopic(\''+(filtered[0]||COURSE[0]).id+'\')">'+l('continue')+'</button><button class="pill" onclick="showSettings()">'+l('change')+'</button></div></div><div class="heroart">💬</div></section><div class="card stack" style="margin-top:14px"><div class="between"><strong>'+l('daily')+'</strong><span>⚡ '+Math.min(state.days[date()]||0,100)+' / 100 XP</span></div>'+bar(Math.min(state.days[date()]||0,100),100)+'</div><div class="section-title"><h2>'+l('topics')+'</h2><button class="ghost" onclick="filterLevel(\'all\')">'+l('all')+' ('+COURSE.length+')</button></div>'+levelButtons('filterLevel')+'<div class="grid" style="margin-top:14px">'+((levelFilter==='A1'||levelFilter==='all')?'<button class="topic" onclick="showAlphabet()"><div class="tile-art">🔤</div><div><h3>'+l('alphabet')+'</h3><small>'+l('alphabetDesc')+'</small></div></button>':'')+filtered.map(tile).join('')+'</div><div class="section-title"><h2>'+l('review')+'</h2></div><button class="topic" onclick="startReview()"><div class="tile-art">🔁</div><div><h3>'+l('reviewDesc')+'</h3><small>'+Object.keys(state.missed).filter(k=>k.startsWith(state.target+':')).length+' '+l('items')+'</small></div></button><p class="note" style="margin-top:20px">'+l('limited')+'</p>','home')}
function bar(a,b){return '<div class="progress" role="progressbar" aria-valuenow="'+a+'" aria-valuemax="'+b+'"><div style="width:'+Math.min(100,a/b*100)+'%"></div></div>'}
function openTopic(id){stopVoice();active=COURSE.find(c=>c.id===id);if(!active)return;const stats=state.done[state.target+':'+active.id]||{};const stages=[['study','🧠','study','studyDesc','startStudy()'],['practice','✍️','practice','practiceDesc','startPractice()'],['match','🧩','match','matchDesc','startMatch()'],['reading','📖','reading','readingDesc','startReading()'],['speaking','🎙️','speaking','speakingDesc','startSpeaking()']];render('<div class="lesson-shell stack"><div class="between"><button class="ghost" onclick="home()">← '+l('back')+'</button><span class="tag">'+active.level+'</span></div><div class="card stack"><div class="art">'+active.icon+'</div>'+headline(esc(local(active.title)),esc(local(active.description)))+'<p class="muted">'+active.items.length+' '+l('items')+' · 5 '+l('activities')+'</p></div><p class="notice">'+l('practiceFirst')+'</p>'+stages.map(([id,e,k,d,fn])=>'<button class="stage-card" onclick="'+fn+'"><span>'+e+'</span><div style="flex:1"><strong>'+l(k)+'</strong></div>'+(stats[id]?'✓':'›')+'</button>').join('')+(active.grammar[0]&&state.target==='en'&&['en','ru','it'].includes(state.base)?'<div class="card stack"><h3>'+l('grammar')+'</h3><p>'+esc(local(active.grammar))+'</p></div>':'')+'</div>','topic')}
function backTopic(){stopVoice();if(active)openTopic(active.id);else home()}
function shell(title,index,total,content){return '<div class="lesson-shell stack"><div class="between"><button class="ghost" onclick="backTopic()">← '+l('back')+'</button><strong>'+title+'</strong></div>'+bar(index-1,total)+pulseCoach()+content+'</div>'}
function speak(str,code=state.target,slow=false){if(!('speechSynthesis' in window)){toast(l('noSpeech'));return}speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(str);u.lang=lang(code)[3];u.rate=slow?.72:.90;const voices=speechSynthesis.getVoices();const v=voices.find(x=>x.lang.toLowerCase()===u.lang.toLowerCase())||voices.find(x=>x.lang.toLowerCase().startsWith(code));if(v)u.voice=v;u.onerror=()=>toast(l('voiceMissing'));speechSynthesis.speak(u)}
function toast(str){const el=document.createElement('div');el.className='notice';el.style.cssText='position:fixed;bottom:95px;left:12px;right:12px;max-width:600px;margin:auto;z-index:9;box-shadow:0 5px 20px #0002';el.textContent=str;document.body.appendChild(el);setTimeout(()=>el.remove(),4000)}
function currentItem(){return page==='study'?studyDeck[studyIndex]:page==='speaking'?active.items[speakingIndex]:questions[qi]?.item}
function speakCurrent(slow=false,base=false){
 if(page==='speaking'){
  if($('record')?.disabled)return
  if(recognition225){abort240();$('voice-status').textContent=l('recordInfo')}
  $('audio')?.pause()
 }
 const i=currentItem();if(i)speak(base?native(i):t(i),base?state.base:state.target,slow)}
function startStudy(){studyIndex=0;showStudy()}
function showStudy(){const item=studyDeck[studyIndex];render(shell(l('study'),studyIndex+1,studyDeck.length,'<div class="card learn-card stack"><div class="art interactive-art" role="button" tabindex="0" onclick="speakCurrent();this.classList.remove(\'art-pop\');void this.offsetWidth;this.classList.add(\'art-pop\')" onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();this.click()}" aria-label="'+esc(l('listen')+': '+native(item))+'">'+cardIllustration(item)+'<span class="sound-hint">♪</span></div><div class="phrase" dir="auto">'+esc(t(item))+'</div><div class="translation" dir="auto">'+esc(native(item))+'</div><div class="row" style="justify-content:center"><button class="secondary" onclick="speakCurrent()">🔊 '+l('listen')+'</button><button class="ghost" onclick="speakCurrent(true)">🐢 '+l('listenSlow')+'</button><button class="ghost" onclick="speakCurrent(false,true)">🔊 '+lang(state.base)[2]+'</button></div></div><div class="row"><button class="ghost" '+(studyIndex===0?'disabled':'')+' onclick="studyIndex--;showStudy()">‹ '+l('prev')+'</button><button class="primary" onclick="learnNext(true)">'+l('remember')+' →</button></div><button class="ghost full" onclick="learnNext(false)">'+l('again')+'</button>'),'study')}
function learnNext(known){const i=studyDeck[studyIndex];mark(i);state.studySeen[key(i)]=true;save();scheduleMemory(i,known);if(!known)miss(i);else{xp(2);playSound('correct')};if(++studyIndex<studyDeck.length){showStudy();return}if(active.items.every(x=>state.studySeen[key(x)]))done('study');finishScreen('study',studyDeck.length)}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function choices(items,i,code){
 const answer=t(i,code),promptCode=code===state.target?state.base:state.target;
 // A mixed-topic/review deck can contain identical prompts with several valid translations.
 // Do not turn another translation of that prompt into a distractor.
 const promptKey=conflictKey225(t(i,promptCode),promptCode);
 const pool=[...new Set(items.filter(x=>x!==i&&conflictKey225(t(x,promptCode),promptCode)!==promptKey).map(x=>t(x,code)).filter(x=>x!==answer&&x))];
 return shuffle([answer,...shuffle(pool).slice(0,3)])
}
function wordsOf(s,code){if(['zh','hi','ar'].includes(code)&&typeof Intl.Segmenter==='function'){return Array.from(new Intl.Segmenter(lang(code)[3],{granularity:'word'}).segment(s)).filter(x=>x.isWordLike).map(x=>x.segment)}return s.replace(/[!?.,;:。！？，؟]/g,'').trim().split(/\s+/).filter(Boolean)}
function norm(s){return String(s).normalize('NFC').toLowerCase().replace(/[\p{P}\p{S}]/gu,'').replace(/\s+/g,' ').trim()}
const definitions={one:'the number 1',two:'the number 2',three:'the number 3',four:'the number 4',five:'the number 5',six:'the number 6',seven:'the number 7',eight:'the number 8',nine:'the number 9',ten:'the number 10',mother:'a female parent',father:'a male parent',sister:'a female sibling',brother:'a male sibling',grandmother:'the mother of a parent',grandfather:'the father of a parent',child:'a young person',dog:'an animal that often barks',cat:'a small pet that often meows',rabbit:'an animal with long ears',bird:'an animal with feathers',fish:'an animal that lives in water',horse:'a large animal people can ride',elephant:'a very large animal with a trunk',apple:'a round fruit with a core',banana:'a long curved yellow fruit',bread:'food made from baked dough',cheese:'food made from milk',milk:'a white drink produced by some animals',coffee:'a drink made from roasted beans',water:'a clear liquid we drink',red:'the colour of a ripe strawberry',blue:'the colour of a clear sky',green:'the colour of grass',black:'the darkest colour',shirt:'clothing worn on the upper body',trousers:'clothing covering both legs',shoes:'things worn on the feet',house:'a building where people live',bed:'a place to sleep',chair:'a seat for one person',door:'a movable entrance to a room',window:'an opening that lets light into a building',kitchen:'a room used to prepare food',bathroom:'a room with facilities for washing',sun:'the star that gives Earth light',rain:'water falling from clouds',tree:'a tall plant with a wooden trunk',flower:'the colourful part of many plants',mountain:'a very high natural landform',sea:'a large body of salt water',park:'a public green space',passport:'an official document used for international travel','boarding pass':'a document that allows you to board a flight',luggage:'bags you take when travelling','departure gate':'the area where passengers board a plane','train station':'a place where trains stop','bus stop':'a place where people catch a bus',map:'a drawing showing streets and places',menu:'a list of food and drinks you may order',starter:'a small dish served before the main course',dessert:'a sweet dish served after a meal',price:'the amount of money something costs',discount:'a reduction in the normal price',size:'how big or small something is'};
const definitions252={"it": ["numero", "un genitore di sesso femminile", "un genitore di sesso maschile", "figlia dei tuoi genitori, diversa da te", "figlio dei tuoi genitori, diverso da te", "madre di un genitore", "padre di un genitore", "persona in tenera età", "animale che abbaia", "animale che miagola", "animale dalle orecchie lunghe che saltella", "animale con piume e becco", "animale acquatico con pinne e branchie", "animale che si cavalca e nitrisce", "animale enorme con la proboscide", "frutto con torsolo e buccia rossa o verde", "frutto giallo e curvo", "alimento di farina e acqua cotto al forno", "prodotto di latte cagliato", "bevanda bianca che si munge", "bevanda fatta con chicchi tostati", "liquido trasparente che beviamo", "colore delle fragole mature", "colore del cielo sereno", "colore dell’erba fresca", "il colore più scuro", "indumento con colletto e bottoni", "indumento con una parte per ogni gamba", "si portano ai piedi sopra le calze", "edificio in cui si abita", "mobile su cui si dorme", "sedile con schienale per una persona", "si apre per entrare nella stanza", "apertura con vetro che fa entrare la luce", "stanza in cui si prepara il cibo", "stanza con la doccia", "stella che illumina la Terra", "acqua che cade dalle nuvole", "pianta alta con tronco di legno", "parte della pianta con petali", "rilievo naturale molto alto", "grande distesa di acqua salata", "spazio verde pubblico", "documento di viaggio con foto e nazionalità", "documento per salire sull’aereo", "valigie e borse da viaggio", "punto d’imbarco in aeroporto", "luogo dove si prende il treno", "luogo dove si aspetta l’autobus", "disegno di strade e luoghi", "elenco dei piatti al ristorante", "piatto servito prima del primo", "dolce a fine pasto", "quanto costa qualcosa", "riduzione del prezzo", "misura di un capo"], "de": ["Zahl", "weiblicher Elternteil", "männlicher Elternteil", "weibliches Geschwister", "männliches Geschwister", "Mutter eines Elternteils", "Vater eines Elternteils", "sehr junger Mensch", "Tier, das bellt", "Tier, das miaut", "hüpfendes Tier mit langen Ohren", "Tier mit Federn und Schnabel", "Wassertier mit Flossen und Kiemen", "Reittier, das wiehert", "großes Tier mit Rüssel", "runde Frucht mit Kerngehäuse, rot oder grün", "gelbe krumme Frucht", "gebackenes Grundnahrungsmittel aus Mehl und Wasser", "Produkt aus geronnener Milch", "weißes Getränk von der Kuh", "Getränk aus gerösteten Bohnen", "klare Flüssigkeit zum Trinken", "Farbe reifer Erdbeeren", "Farbe des wolkenlosen Himmels", "Farbe von frischem Gras", "die dunkelste Farbe", "Kleidungsstück mit Kragen und Knöpfen", "Kleidungsstück mit zwei Beinen", "trägt man über den Socken", "Gebäude zum Wohnen", "Möbel zum Schlafen", "Sitz mit Lehne für eine Person", "öffnet man zum Betreten eines Zimmers", "verglaste Öffnung für Tageslicht", "Raum zum Kochen", "Raum mit Dusche", "Stern, der die Erde beleuchtet", "Wasser, das aus Wolken fällt", "hohe Pflanze mit Holzstamm", "Pflanze mit auffälligen Blütenblättern", "hohe natürliche Erhebung", "große Fläche aus Salzwasser", "öffentliche Grünanlage", "Reisedokument mit Foto und Staatsangehörigkeit", "Karte zum Einsteigen ins Flugzeug", "Koffer und Reisetaschen", "Ort zum Einsteigen am Flughafen", "hier steigen Fahrgäste in Züge", "hier wartet man auf den Bus", "Zeichnung von Straßen und Orten", "Liste der Gerichte im Restaurant", "kleines Gericht vor dem Hauptgang", "Süßspeise nach dem Essen", "was etwas kostet", "Abzug vom üblichen Preis", "Maß eines Kleidungsstücks"], "ru": ["число", "родитель женского пола", "родитель мужского пола", "дочь твоих родителей, кроме тебя", "сын твоих родителей, кроме тебя", "мать одного из родителей", "отец одного из родителей", "человек, который ещё не вырос", "животное, которое лает", "животное, которое мяукает", "пушистый зверёк с длинными ушами", "животное с клювом и перьями", "водное животное с жабрами и плавниками", "животное, которое ржёт и возит всадника", "огромное животное с хоботом", "круглый плод с огрызком, красный или зелёный", "изогнутый жёлтый фрукт", "продукт из теста, который пекут буханками", "продукт из молока, часто с дырочками", "белый напиток, который даёт корова", "напиток из обжаренных зёрен", "прозрачная жидкость, которую мы пьём", "цвет спелой клубники", "цвет глубокого моря в ясный день", "цвет свежей травы", "самый тёмный цвет", "одежда с воротником и пуговицами", "одежда с двумя штанинами", "их надевают поверх носков", "здание, в котором живут", "мебель для сна", "сиденье со спинкой для одного человека", "её открывают, чтобы войти в комнату", "проём со стеклом, через который проходит свет", "комната, где готовят еду", "комната с душем", "звезда, которая освещает Землю", "капли воды, падающие из облаков", "высокое растение со стволом", "часть растения с лепестками", "высокая природная возвышенность", "большой солёный водоём", "городская зелёная зона для прогулок", "документ для поездок за границу с фото и гражданством", "документ для посадки в самолёт", "чемоданы и дорожные сумки", "место посадки на рейс в аэропорту", "здесь садятся на поезд", "здесь ждут автобус", "изображение улиц и местности", "список блюд в ресторане", "блюдо перед основным", "сладкое блюдо в конце обеда", "сколько стоит товар", "снижение обычной цены", "мерка для выбора одежды"], "fr": ["nombre", "parent de sexe féminin", "parent de sexe masculin", "fille de tes parents autre que toi", "fils de tes parents autre que toi", "mère de l’un des parents", "père de l’un des parents", "personne encore très jeune", "animal qui aboie", "animal qui miaule", "petit animal qui saute et a de longues oreilles", "animal à plumes avec un bec", "animal aquatique à nageoires et à branchies", "monture qui hennit", "grand animal avec une trompe", "fruit rond rouge ou vert avec un trognon", "fruit jaune et courbé", "aliment de base à base de farine cuit au four", "aliment à base de lait caillé", "boisson blanche que donne la vache", "boisson à base de grains torréfiés", "liquide transparent que l’on boit", "couleur des fraises mûres", "couleur du ciel dégagé", "couleur de l’herbe fraîche", "la couleur la plus sombre", "vêtement avec un col et des boutons", "vêtement à deux jambes", "on les porte par-dessus les chaussettes", "bâtiment où l’on habite", "meuble pour dormir", "siège à dossier pour une personne", "on l’ouvre pour entrer dans une pièce", "ouverture vitrée qui laisse passer la lumière", "pièce où l’on prépare les repas", "pièce avec une douche", "étoile qui éclaire la Terre", "eau qui tombe des nuages", "grande plante à tronc de bois", "partie de la plante avec des pétales", "relief naturel très élevé", "grande étendue d’eau salée", "espace vert public", "document de voyage avec photo et nationalité", "document pour monter dans l’avion", "valises et sacs de voyage", "lieu où l’on embarque à l’aéroport", "lieu où l’on prend le train", "lieu où l’on attend le bus", "dessin des rues et des lieux", "liste des plats au restaurant", "petit plat avant le plat principal", "plat sucré en fin de repas", "ce que coûte un article", "baisse du prix habituel", "mesure pour choisir un vêtement"], "es": ["número", "progenitora de una persona", "progenitor masculino", "hija de tus padres distinta de ti", "hijo de tus padres distinto de ti", "madre de uno de los padres", "padre de uno de los padres", "persona de corta edad", "animal que ladra", "animal que maúlla", "animal que salta y tiene orejas largas", "animal con plumas y pico", "animal acuático con aletas y branquias", "animal que relincha y se puede montar", "animal enorme con trompa", "fruta redonda roja o verde con corazón", "fruta amarilla y curva", "alimento básico de harina y agua al horno", "alimento hecho con leche cuajada", "bebida blanca que da la vaca", "bebida de granos tostados", "líquido transparente que bebemos", "color de las fresas maduras", "color del cielo despejado", "color de la hierba fresca", "el color más oscuro", "prenda con cuello y botones", "prenda con dos perneras", "se llevan encima de los calcetines", "edificio donde vive la gente", "mueble para dormir", "asiento con respaldo para una persona", "se abre para entrar en una habitación", "abertura con cristal que deja pasar la luz", "habitación donde se preparan las comidas", "habitación con ducha", "estrella que ilumina la Tierra", "agua que cae de las nubes", "planta alta con tronco de madera", "parte de la planta con pétalos", "gran elevación natural del terreno", "gran extensión de agua salada", "espacio verde público", "documento de viaje con foto y nacionalidad", "documento para subir al avión", "maletas y bolsas de viaje", "lugar donde se embarca en el aeropuerto", "lugar donde se toma el tren", "lugar donde se espera el autobús", "dibujo de calles y lugares", "lista de platos de un restaurante", "plato antes del principal", "plato dulce al final de la comida", "lo que cuesta un artículo", "rebaja del precio habitual", "medida de una prenda"], "pt": ["número", "progenitora de uma pessoa", "progenitor masculino", "filha dos seus pais que não é você", "filho dos seus pais que não é você", "mãe de um dos pais", "pai de um dos pais", "pessoa de pouca idade", "animal que late", "animal que mia", "animal que pula e tem orelhas compridas", "animal com penas e bico", "animal aquático com nadadeiras e brânquias", "animal que relincha e serve de montaria", "animal enorme com tromba", "fruta redonda vermelha ou verde com miolo", "fruta amarela e curva", "alimento básico feito de massa de farinha assada", "alimento feito de leite coalhado", "bebida branca que a vaca produz", "bebida feita de grãos torrados", "líquido transparente que bebemos", "cor do morango maduro", "cor do céu sem nuvens", "cor da grama fresca", "a cor mais escura", "peça de roupa com gola e botões", "peça de roupa com duas pernas", "usados nos pés sobre as meias", "construção onde as pessoas moram", "móvel para dormir", "assento com encosto para uma pessoa", "abre-se para entrar em um cômodo", "abertura de vidro que deixa a luz entrar", "cômodo onde se prepara a comida", "cômodo com chuveiro", "estrela que ilumina a Terra", "água que cai das nuvens", "planta alta com tronco de madeira", "parte da planta com pétalas", "grande elevação natural de terreno", "grande extensão de água salgada", "área verde pública", "documento de viagem com foto e nacionalidade", "documento para entrar no avião", "malas e bolsas de viagem", "local de embarque no aeroporto", "lugar onde se pega o trem", "lugar onde se espera o ônibus", "desenho de ruas e lugares", "lista de pratos de um restaurante", "prato servido antes do principal", "doce servido após a refeição", "quanto custa um produto", "redução do preço normal", "medida de uma roupa"], "zh": ["数字", "父母中的女性", "父母中的男性", "父母的另一个女儿", "父母的另一个儿子", "爸爸的妈妈", "爸爸的爸爸", "还没长大的人", "会汪汪叫的动物", "会喵喵叫的动物", "耳朵长、会蹦跳的小动物", "有羽毛和喙的动物", "有鳍、用鳃呼吸的水生动物", "能骑、会嘶鸣的动物", "鼻子特别长的大型动物", "红色或绿色、有果芯的圆形水果", "弯弯的黄色水果", "用发酵的面团烤成的主食", "用凝固的奶制成的食品", "奶牛产的白色饮品", "用烘焙过的豆子冲泡的饮品", "人每天都要喝的透明液体", "成熟草莓的颜色", "晴天天空的颜色", "青草的颜色", "最暗的颜色", "有领子和一排纽扣的上衣", "有两条裤腿的衣物", "穿在袜子外面的东西", "供人居住的建筑", "睡觉用的家具", "有靠背的单人座位", "进房间时要打开的东西", "墙上装有玻璃、能透光的开口", "做饭的房间", "洗澡的房间", "照亮地球的恒星", "从云里落下的水滴", "有木质主干的高大植物", "植物上有花瓣的部分", "地面自然隆起的高地", "大片的咸水水域", "供公众散步的城市绿地", "有照片和国籍的出国证件", "上飞机用的凭证", "出门旅行带的箱子和包", "机场里上飞机的地方", "坐火车的地方", "等公共汽车的地方", "标有街道和地点的图", "餐厅里的菜品清单", "主菜之前的小菜", "饭后吃的甜食", "买东西要付多少钱", "原价上的减免", "衣服的大小规格"], "ja": ["数字", "親のうち女性のほう", "親のうち男性のほう", "親が同じで自分以外の女の子", "親が同じで自分以外の男の子", "父や母のお母さん", "父や母のお父さん", "まだ大人になっていない人", "ワンワンと鳴く動物", "ニャーと鳴く動物", "耳が長くぴょんぴょん跳ぶ動物", "羽毛とくちばしのある動物", "ひれとえらのある水中の動物", "人が乗れてヒヒーンと鳴く動物", "鼻の長い大きな動物", "赤や緑の皮と芯のある丸い果物", "黄色くて曲がった果物", "小麦粉の生地を発酵させて焼いた主食", "乳を固めて作る食品", "牛から搾る白い飲み物", "炒った豆からいれる飲み物", "毎日飲む透明な液体", "熟したイチゴの色", "晴れた空の色", "若草の色", "いちばん暗い色", "襟とボタンのある上着", "左右の脚を別々に通す衣服", "靴下の上に履くもの", "人が住む建物", "寝るための家具", "背もたれのある一人用の席", "部屋に入るときに開けるもの", "壁にありガラス越しに光が入るところ", "料理をする部屋", "体を洗う部屋", "地球を照らす恒星", "雲から降る水滴", "太い幹のある背の高い植物", "植物の花びらがついている部分", "地面が自然に高く盛り上がった所", "塩水が広がる広い場所", "みんなが遊べる緑の多い公共の場所", "写真と国籍が載った渡航用の身分証明書", "飛行機に乗るために見せる券", "旅行に持っていくかばんやスーツケース", "空港で飛行機に乗る場所", "電車に乗る場所", "バスを待つ場所", "道や場所を示す図", "レストランで注文できる料理の一覧", "メインの前に出る料理", "食後の甘いもの", "品物を買うのに必要な金額", "通常の値段から安くすること", "服の大きさ"], "ar": ["العدد", "الوالدة", "الوالد", "بنت والديك غيرك", "ابن والديك غيرك", "أم أحد الوالدين", "أب أحد الوالدين", "شخص صغير السن", "حيوان ينبح", "حيوان يموء", "حيوان يقفز وله أذنان طويلتان", "حيوان له ريش ومنقار", "حيوان مائي له زعانف وخياشيم", "حيوان يصهل ويركبه الناس", "حيوان ضخم له خرطوم", "فاكهة مستديرة حمراء أو خضراء لها قلب", "فاكهة صفراء مقوسة", "غذاء أساسي من عجين يُطهى في الفرن", "طعام يُصنع من الحليب المتخثر", "شراب أبيض نحصل عليه من البقرة", "شراب من حبوب محمصة", "سائل شفاف نشربه", "لون الفراولة الناضجة", "لون السماء الصافية", "لون العشب الطازج", "أشد الألوان قتامة", "ثوب له ياقة وأزرار", "لباس له ساقان", "ما نلبسه فوق الجوارب", "مبنى يسكن فيه الناس", "قطعة أثاث للنوم", "مقعد له ظهر لشخص واحد", "نفتحه لدخول الغرفة", "فتحة زجاجية يدخل منها الضوء", "غرفة لإعداد الطعام", "غرفة للاستحمام", "النجم الذي يضيء الأرض", "قطرات ماء تسقط من السحب", "نبات طويل له جذع خشبي", "جزء من النبات له بتلات", "ارتفاع طبيعي كبير في الأرض", "مسطح كبير من الماء المالح", "مساحة خضراء عامة", "وثيقة سفر فيها صورة وجنسية", "وثيقة للصعود إلى الطائرة", "حقائب السفر", "مكان الصعود إلى الطائرة في المطار", "مكان ركوب القطار", "مكان انتظار الحافلة", "رسم يوضح الشوارع والأماكن", "لائحة أطباق المطعم", "طبق صغير قبل الطبق الرئيسي", "طبق حلو بعد الوجبة", "المبلغ المطلوب لشراء شيء", "تخفيض في السعر المعتاد", "ما يحدد كبر الثوب أو صغره"], "hi": ["संख्या", "जन्म देने वाली महिला", "माता-पिता में पुरुष", "आपके माता-पिता की बेटी जो आप नहीं हैं", "आपके माता-पिता का बेटा जो आप नहीं हैं", "पिता की माँ", "पिता के पिता", "कम उम्र का इंसान", "भौंकने वाला जानवर", "म्याऊँ करने वाला जानवर", "लंबे कानों वाला फुदकता जानवर", "पंख और चोंच वाला जीव", "गलफड़ों और पंखों वाला जलचर", "हिनहिनाने वाला जानवर जिस पर सवारी करते हैं", "लंबी सूँड़ वाला विशाल जानवर", "लाल या हरे छिलके वाला गोल फल जिसके बीच में बीज होते हैं", "पीला और मुड़ा हुआ फल", "आटे के खमीर उठे हुए गूँधे मिश्रण को सेंककर बना भोजन", "दूध को जमाकर बना खाद्य पदार्थ", "गाय से मिलने वाला सफ़ेद पेय", "भुने हुए दानों से बना पेय", "पीने का पारदर्शी तरल", "पकी स्ट्रॉबेरी का रंग", "साफ़ आसमान का रंग", "ताज़ी घास का रंग", "सबसे गहरा रंग", "कॉलर और बटन वाला कपड़ा", "दो पायचों वाला कपड़ा", "मोज़ों के ऊपर पहने जाते हैं", "इमारत जिसमें लोग रहते हैं", "सोने के लिए फर्नीचर", "एक व्यक्ति के बैठने की पीठ वाली सीट", "कमरे में जाने के लिए इसे खोलते हैं", "दीवार में काँच वाली जगह जिससे रोशनी आती है", "खाना बनाने का कमरा", "नहाने का कमरा", "पृथ्वी को रोशनी देने वाला तारा", "बादलों से गिरती पानी की बूँदें", "लकड़ी के तने वाला ऊँचा पौधा", "पौधे का पंखुड़ियों वाला हिस्सा", "धरती का बहुत ऊँचा प्राकृतिक उभार", "खारे पानी का बड़ा जलाशय", "सार्वजनिक हरी जगह", "फ़ोटो और राष्ट्रीयता वाला यात्रा दस्तावेज़", "विमान में चढ़ने के लिए दिखाया जाने वाला कार्ड", "यात्रा के बैग और सूटकेस", "हवाई अड्डे पर विमान में चढ़ने की जगह", "जहाँ से ट्रेन पकड़ते हैं", "जहाँ बस का इंतज़ार करते हैं", "सड़कें और जगहें दिखाने वाला चित्र", "रेस्तराँ के व्यंजनों की सूची", "मुख्य भोजन से पहले का हल्का व्यंजन", "भोजन के बाद की मिठाई", "किसी वस्तु के लिए चुकाई जाने वाली रकम", "सामान्य दाम में कटौती", "कपड़े का माप"]}
const keys252=new Map(Object.keys(definitions).map((k,i)=>[k,i]))
function clue252(item){
 const k=item.text?.en?.trim().toLowerCase(),n=keys252.get(k)
 if(k==='paternal grandmother'||k==='paternal grandfather')return {"en":["your father’s mother","your father’s father"],"it":["la madre di tuo padre","il padre di tuo padre"],"ru":["мама твоего отца","папа твоего отца"],"es":["la madre de tu padre","el padre de tu padre"],"fr":["la mère de ton père","le père de ton père"],"de":["die Mutter deines Vaters","der Vater deines Vaters"],"pt":["a mãe do teu pai","o pai do teu pai"],"zh":["爸爸的妈妈","爸爸的爸爸"],"ar":["أم أبيك","أبو أبيك"],"hi":["पिता की माँ","पिता के पिता"],"ja":["父のお母さん","父のお父さん"]}[state.target]?.[k==='paternal grandmother'?0:1]||''
 if(n===undefined)return ''
 if(state.target==='en')return definitions[k]
 const row=definitions252[state.target]
 return n<10?row[0]+' '+(n+1):row[n-9]
}
function baseQuestionSet(items){const qs=[];items.forEach((i,j)=>{qs.push({kind:'translate',item:i,opts:choices(items,i,state.base),answer:native(i)});const kind=['listen','reverse','type'][j%3];qs.push({kind,item:i,opts:kind==='reverse'?choices(items,i,state.target):choices(items,i,state.base),answer:kind==='listen'?native(i):t(i)});const parts=wordsOf(t(i),state.target);const def=clue252(i);if(def){qs.push({kind:'definition',item:i,opts:choices(items,i,state.target),answer:t(i),def})}if(parts.length<=2&&Array.from(t(i)).length>=3){const chars=Array.from(t(i));const indices=chars.map((v,k)=>/\p{L}/u.test(v)?k:-1).filter(k=>k>=0);if(indices.length>2){const k=indices[Math.floor(indices.length/2)],part=chars[k];const letters=Array.from(new Set(items.flatMap(x=>Array.from(t(x))).filter(c=>/\p{L}/u.test(c)&&c!==part)));chars[k]='___';qs.push({kind:'cloze',item:i,opts:shuffle([part,...shuffle(letters).slice(0,3)]),answer:part,mask:chars.join('')})}}if(parts.length>2){let part=parts[Math.floor(parts.length/2)];const distract=shuffle([...new Set(items.flatMap(k=>wordsOf(t(k),state.target)).filter(x=>x!==part&&x.length>0))]).slice(0,3);qs.push({kind:'cloze',item:i,opts:shuffle([part,...distract]),answer:part,mask:t(i).replace(part,'_____')});if(parts.length>=3&&j%2===0)qs.push({kind:'order',item:i,answer:parts.join(state.target==='zh'?'':' '),parts,bank:shuffle(parts.map((v,id)=>({v,id}))),picked:[]})}});return qs}
function startPractice(items=active.items,mode='practice'){practiceMode=mode;questions=questionSet(items);qi=0;score=0;showQuestion()}
function showQuestion(){secureOptions225(questions[qi]);locked=false;const q=questions[qi];const map={dialogue:'dialogue',translate:'translate',reverse:'translateTo',listen:'hear',type:'type',cloze:'cloze',order:'order',definition:'definition',picture:'picture',dictation:'dictation'};const hint=q.kind==='dialogue'?'<div class="dialogue-bubble">'+pulseArt('mini')+'<div class="phrase" dir="auto">'+esc(t(q.prompt))+'</div><button class="ghost" onclick="hearDialogue()">🔊 '+l('listen')+'</button></div>':q.kind==='definition'?'<div class="phrase" dir="auto">'+esc(q.def)+'</div>':(q.kind==='listen'||q.kind==='dictation')?'<button class="primary full" onclick="speakCurrent()">🔊 '+l('listen')+'</button><button class="ghost full" onclick="speakCurrent(true)">🐢 '+l('listenSlow')+'</button>':q.kind==='picture'?'<div class="art">'+cardIllustration(q.item)+'</div>':q.kind==='translate'?'<div class="art">'+cardIllustration(q.item)+'</div><div class="phrase" dir="auto">'+esc(t(q.item))+'</div>':q.kind==='cloze'?'<div class="phrase" dir="auto">'+esc(q.mask)+'</div><p class="translation">'+esc(native(q.item))+'</p>':'<div class="art" style="min-height:100px;font-size:55px">'+cardIllustration(q.item)+'</div><div class="phrase" dir="auto">'+esc(native(q.item))+'</div>';let controls=(q.kind==='type'||q.kind==='dictation')?'<input id="typed" class="answer" autocomplete="off" dir="auto" placeholder="'+l(q.kind==='dictation'?'dictation':'type')+'"><button class="primary full" onclick="submitTyped()">'+l('check')+'</button>':q.kind==='order'?'<div id="picked" class="word-bank"></div><div id="bank" class="word-bank"></div><button class="ghost" onclick="clearOrder()">'+l('clear')+'</button><button class="primary full" onclick="submitOrder()">'+l('check')+'</button>':q.opts.map((a,j)=>'<button class="choice" dir="auto" data-choice="'+j+'" onclick="chooseAnswer('+j+')">'+esc(a)+'</button>').join('');render(shell(l(practiceMode==='review'?'replay':practiceMode==='checkpoint'?'checkpoint':practiceMode==='labtest'?'labtest':'practice'),qi+1,questions.length,'<div class="card stack"><h2>'+(q.kind==='dialogue'?pathText('reply'):l(map[q.kind]))+'</h2>'+hint+'</div><div class="stack" style="gap:9px">'+controls+'</div><div id="feedback" aria-live="polite"></div><button id="qnext" class="primary full hidden" onclick="nextQuestion()">'+l('next')+' →</button><button id="qskip" class="ghost full" onclick="checkAnswer(\'\')">'+l('skip')+'</button>'),'question');if(q.kind==='order')drawOrder();if(q.kind==='type'||q.kind==='dictation')$('typed').addEventListener('keydown',e=>{if(e.key==='Enter')submitTyped()})}
function chooseAnswer(j){const q=questions[qi];checkAnswer(q.opts[j],j)}
function submitTyped(){if(locked)return;const val=$('typed').value;if(val.trim())checkAnswer(val)}
function drawOrder(){const q=questions[qi];$('picked').innerHTML=q.picked.map(i=>'<button onclick="unpick('+i+')">'+esc(q.bank.find(b=>b.id===i).v)+'</button>').join('');$('bank').innerHTML=q.bank.filter(b=>!q.picked.includes(b.id)).map(b=>'<button onclick="pickWord('+b.id+')">'+esc(b.v)+'</button>').join('')}
function pickWord(i){if(!locked){questions[qi].picked.push(i);drawOrder()}}
function unpick(i){if(!locked){questions[qi].picked=questions[qi].picked.filter(x=>x!==i);drawOrder()}}
function clearOrder(){if(!locked){questions[qi].picked=[];drawOrder()}}
function submitOrder(){const q=questions[qi];if(q.picked.length)checkAnswer(q.picked.map(i=>q.bank.find(b=>b.id===i).v).join(state.target==='zh'?'':' '))}
function canonical225(value,code,loose=false){
 let s=String(value).normalize('NFC').trim().toLowerCase().replace(/[’‘]/g,"'")
 if(code==='en'){
  s=s.replace(/\b(i'm|i've|i'll|you're|we're|they're|it's|he's|she's|that's|what's|there's|can't|won't|let's)\b/g,x=>({"i'm":"i am","i've":"i have","i'll":"i will","you're":"you are","we're":"we are","they're":"they are","it's":"it is","he's":"he is","she's":"she is","that's":"that is","what's":"what is","there's":"there is","can't":"cannot","won't":"will not","let's":"let us"})[x]).replace(/\b(is|are|has|have|had|was|were|do|does|did|could|would|should)n't\b/g,'$1 not')
  s=s.replace(/\b(center|centers|color|colors|favorite|theater|neighbor|neighbors|traveling|traveled|organized|organization|behavior|apartment)\b/g,x=>({center:'centre',centers:'centres',color:'colour',colors:'colours',favorite:'favourite',theater:'theatre',neighbor:'neighbour',neighbors:'neighbours',traveling:'travelling',traveled:'travelled',organized:'organised',organization:'organisation',behavior:'behaviour',apartment:'apartment'})[x])
  s=s.replace(/\b(you|we|they)'ve\b/g,'$1 have').replace(/\b(you|we|they|he|she|it)'ll\b/g,'$1 will').replace(/\b(must|might|need)n't\b/g,'$1 not')
  if(loose&&/^(an? )?[a-z]+$/.test(s.replace(/[.!?]$/,'')))s=s.replace(/^an? /,'')
 }
 if(code==='hi')s=s.replace(/हूं/g,'हूँ').replace(/ख़र्च/g,'खर्च').replace(/मुलाक़ात/g,'मुलाकात').replace(/[‌‍]/g,'')
 if(code==='ar')s=s.replace(/[\u064b-\u065f\u0670ـ]/g,'')
 
 if(['ja','zh'].includes(code))s=s.replace(/\s/g,'')
 return s.replace(/[.,!?¿¡…।。！？，؟؛:;"«»“”]/gu,'').replace(/\s+/gu,' ').trim()
}
// Context can make these shorter renderings valid. They must not be used
// as incorrect options just because the study card uses an explicit form.
const alternates261={
 'morning':{es:['mañana'],de:['Morgen']},
 'short':{hi:['छोटा','कम लंबाई का']},
 'hi there':{de:['Hallo!','Hi!']},
 'good afternoon':{hi:['नमस्ते!']},
 'good evening':{es:['¡Buenas noches!']},
 'where are my keys':{ja:['鍵はどこですか？','私の鍵はどこにありますか？']},
 'my cat is sleeping':{ja:['私の猫が寝ています。','猫が寝ています。']},
 'food bowl':{it:['ciotola','ciotola per il cibo']},
 'bowl':{fr:['gamelle','un bol']}
}
function equivalents230(item,code,answer){
 const forms=code==='hi'?femaleHi225:feminine225[code]
 const values=new Set([answer,...(variants230.get(item)?.[code]||[])])
 if(item?.text?.en){
  const concept=key225(item.text.en)
  for(const x of alternates261[concept]?.[code]||[])values.add(x)

  for(const x of address238(concept,code)||[])values.add(x)
  // The audit specifies these as equivalent greetings, not as different concepts.
  if(code==='hi'&&concept==='nice to meet you')for(const x of ['आपसे मिलकर अच्छा लगा।','तुमसे मिलकर अच्छा लगा।','तुमसे मिलकर खुशी हुई।'])values.add(x)
 }
 if(forms)for(const [a,b] of Object.entries(forms))if(values.has(a)||values.has(b)){values.add(a);values.add(b)}
 return [...values]
}
function optionLanguage225(q){return ['translate','listen'].includes(q.kind)?state.base:state.target}
function optionValues225(q,code=optionLanguage225(q)){
 return ['translate','reverse','listen','definition'].includes(q.kind)?equivalents230(q.item,code,q.answer):[q.answer]
}
function optionMatches225(q,value,code=optionLanguage225(q),allowed=optionValues225(q,code)){
 if(value===q.answer)return true
 if(!['translate','reverse','listen','definition'].includes(q.kind)||q.fillBlank)return false
 return allowed.some(x=>x&&conflict225(value,x,code))
}
function answer225(q,value,choice){
 if(choice>=0)return optionMatches225(q,value)
 const canonical=x=>canonical225(x,state.target,q.kind==='type'&&!q.fillBlank)
 if(q.fillBlank)return norm(q.answer)===norm(value)
 if(q.kind==='order'){const clean=x=>['zh','ja'].includes(state.target)?norm(x).replace(/\s/g,''):norm(x);return clean(value)===clean(q.answer)}
 const given=canonical(value),accepted=q.kind==='type'?equivalents230(q.item,state.target,q.answer):[q.answer]
 if(state.target==='fr'&&q.kind==='dictation'){
  for(const [,m,f] of pairs242)if(q.answer===m||q.answer===f)accepted.push(m,f)
 }
 if(state.target==='hi'&&q.kind==='type'){
  const original=Object.keys(femaleHi225).find(x=>femaleHi225[x]===q.answer)
  accepted.push(original,femaleHi225[q.answer])
 }
 return accepted.some(x=>x&&canonical(x)===given)
}
function near225(a,b){
 a=Array.from(norm(a));b=Array.from(norm(b))
 if(Math.min(a.length,b.length)<4||Math.abs(a.length-b.length)>1)return false
 let i=0;while(i<a.length&&a[i]===b[i])i++
 if(i===a.length&&i===b.length)return false
 if(a.length===b.length&&a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2).join('')===b.slice(i+2).join(''))return true
 return a.slice(i+Number(a.length>=b.length)).join('')===b.slice(i+Number(b.length>=a.length)).join('')
}
function conflictKey225(value,code){return canonical225(value,code,true).replace(/\s+(madam|sir|ma’am|महोदया|महोदय|signora|signore|señor|señora|monsieur|madame)$/u,'')}
function conflict225(a,b,code){return conflictKey225(a,code)===conflictKey225(b,code)}
function feedback225(q,ok,value,j){
 const box=$('feedback'),alt=ok&&j<0&&norm(value)!==norm(q.answer),near=!ok&&j<0&&near225(value,q.answer)
 const msg=near?ui225('near'):ok?l('correct'):ui225('wrong')
 const text=document.createElement('div')
 text.className='feedback'+(ok?'':' bad')
 text.innerHTML='<strong>'+(ok?'✓ ':near?'≈ ':'✗ ')+esc(msg)+'</strong><p>'+esc(alt?ui225('also'):l('rightAnswer'))+' · <b dir="auto">'+esc(q.answer)+'</b></p>'
 if(!ok&&value&&j<0){
  const line=document.createElement('p');line.dir='auto';line.textContent='✗ '+value;text.append(line)
 }
 const detail=document.createElement('details')
 detail.innerHTML='<summary>'+esc(ui225('why'))+'</summary><p dir="auto">'+esc(t(q.item))+' — '+esc(native(q.item))+'</p>'
 if(!ok&&j<0&&value){
  const a=Array.from(canonical225(value,state.target)),b=Array.from(canonical225(q.answer,state.target))
  let i=0;while(i<a.length&&i<b.length&&a[i]===b[i])i++
  if(i<Math.max(a.length,b.length))detail.insertAdjacentHTML('beforeend','<p dir="auto">'+esc(b.slice(0,i).join(''))+'<mark>'+esc(b.slice(i,i+1).join('')||'∅')+'</mark>'+esc(b.slice(i+1).join(''))+'</p>')
 }
 text.append(detail)
 text.insertAdjacentHTML('beforeend','<div class="row"><button class="ghost" onclick="speakCurrent()">🔊 '+esc(l('listen'))+'</button>'+(!ok?'<button class="secondary" onclick="retry225()">'+esc(ui225('retry'))+'</button>':'')+'</div>')
 box.replaceChildren(text)
 $('qnext').classList.remove('hidden');$('qskip').classList.add('hidden')
 if(app.querySelector('#typed'))$('typed').disabled=true
 const controls=app.querySelector('.card.stack + .stack')
 if(controls&&j<0)controls.style.display='none'
 requestAnimationFrame(()=>requestAnimationFrame(()=>{if($('qnext'))$('qnext').focus({preventScroll:true})}))
}
function retry225(){
 if(!locked)return
 questions[qi].retry225=true
 if(questions[qi].picked)questions[qi].picked=[]
 showQuestion()
}
function checkAnswer(value,j=-1){
 if(locked)return
 locked=true
 const q=questions[qi],ok=answer225(q,value,j)
 if(!q.retry225){
  state.answers++;mark(q.item);scheduleMemory(q.item,ok);if(practiceMode==='memory')Review240.sync(q.item,ok)
  if(practiceMode==='practice')state.practiceSeen[key(q.item)]=true
  if(ok){state.correct++;score++;xp(5)}
  else{miss(q.item);if(practiceMode==='review')reviewFailed.add(q.item.id)}
  save()
 }
 playSound(ok?'correct':'wrong')
 document.querySelectorAll('[data-choice]').forEach((b,k)=>{
  if(optionMatches225(q,q.opts[k])){b.classList.add('good');b.prepend('✓ ')}
  else if(k===j){b.classList.add('bad');b.prepend('✗ ')}
  b.disabled=true
 })
 feedback225(q,ok,value,j)
}
function nextQuestion(){if(!locked)return;if(++qi<questions.length){showQuestion();return}if(practiceMode!=='review')done('practice');finishScreen(practiceMode,score,questions.length)}
function finishScreen(mode,n,total){render('<div class="lesson-shell card stack result-center"><div class="result-art">'+avatarArt(state.avatar,state.gear,'celebrate')+pulseArt('mini')+'</div><h1>'+(isTest&&n===total?lex('Perfect! Champion!','Perfetto! Campione!','Идеально! Чемпион!'):l('complete'))+'</h1><p class="stat">'+(total?Math.round(n/total*100)+'%':'✓')+'</p><p>'+l('done')+': '+l(mode)+'</p>'+pulseBand()+'<button class="primary full" onclick="'+(mode==='study'?'startPractice()':'backTopic()')+'">'+l(mode==='study'?'practice':'continue')+' →</button><button class="ghost full" onclick="home()">'+l('menu')+'</button></div>','result')}
function shortPairs228(items){
 const left=new Set(),right=new Set()
 const short=x=>x&&Array.from(x.trim()).length<=21&&x.trim().split(/\s+/).length<=3
 return items.filter(i=>{
  const a=t(i),b=native(i)
  if(!short(a)||!short(b)||left.has(norm(a))||right.has(norm(b)))return false
  left.add(norm(a));right.add(norm(b));return true
 })
}
function listen228(){
 const items=shuffle(active.items).slice(0,SESSION_SIZE)
 if(!items.length)return
 const pool=items.length>=4?items:items.concat(allItems().slice(0,12))
 practiceMode=active.id==='__lab'?'labtest':'pairlisten'
 questions=items.map(item=>({kind:'listen',item,opts:choices(pool,item,state.base),answer:native(item)}))
 qi=score=0;showQuestion()
}
function startMatch(){
 const items=shuffle(shortPairs228(active.items)).sort((a,b)=>Number(!!state.matchSeen[key(a)])-Number(!!state.matchSeen[key(b)]))
 for(let count=Math.min(5,items.length);count>=3;count--){
  const left=items.slice(0,count),right=shuffle([...left])
  if(right.every((x,j)=>x===left[j]))right.push(right.shift())
  matching={left,right,selected:null,matched:[],total:count,complete:0}
  app.classList.remove('paged219')
  drawMatch(l('wrongPair'))
  if(app.scrollHeight<=app.clientHeight+1){drawMatch();return}
 }
 listen228()
}
function drawMatch(message=''){const m=matching;render(shell(l('match'),Math.min(m.complete+1,m.total),m.total,'<div class="card stack"><h2>'+l('matchPrompt')+'</h2><div class="match-grid"><div class="matching">'+m.left.map((i,j)=>'<button class="choice '+(m.selected===j?'selected':'')+'" '+(m.matched.includes(i.id)?'disabled':'')+' lang="'+lang(state.target)[3]+'" aria-pressed="'+(m.selected===j)+'" onclick="matchLeft('+j+')" dir="auto">'+esc(t(i))+'</button>').join('')+'</div><div class="matching">'+m.right.map((i,j)=>'<button class="choice" '+(m.matched.includes(i.id)?'disabled':'')+' lang="'+lang(state.base)[3]+'" onclick="matchRight('+j+')" dir="auto">'+esc(native(i))+'</button>').join('')+'</div></div><div aria-live="polite" class="muted">'+esc(message)+'</div></div>'),'match')}
function matchLeft(j){matching.selected=j;drawMatch()}
function matchRight(j){const m=matching;if(m.selected===null)return;const a=m.left[m.selected],b=m.right[j];state.answers++;if(a.id!==b.id){playSound('wrong');miss(a);drawMatch(l('wrongPair'));return}playSound('correct');state.correct++;mark(a);if(active?.id!=='__lab')state.matchSeen[key(a)]=true;save();xp(3);m.complete++;m.matched.push(a.id);m.selected=null;if(m.complete===m.total){if(active?.id!=='__lab')done('match');finishScreen('match',m.total);return}drawMatch(l('correct'))}
let readingItem=null,readingOpts=[],readingDone=false,readingCorrect=0,readingIdx=0,readingItems=[],readingComprehension=null;
function readingCardItems(){const s=active.items.filter(i=>/[.!?。！？؟।]$/.test(t(i,'en')));return (s.length?s:active.items).slice(0,5)}
function readingText(code){const mini=miniText[active.id];if(mini&&['en','it','ru'].includes(state.base))return mini[code];const sentences=active.items.filter(i=>/[.!?。！？؟।]$/.test(t(i,'en')));return (sentences.length?sentences:active.items).slice(0,5).map(i=>t(i,code)).join(active.extended?' · ':' ')}
function startReading(){readReveal=false;readingDone=false;readingCorrect=0;readingIdx=0;readingItems=shuffle(READING_Q[active.id]&&['en','it','ru'].includes(state.base)?active.items:readingCardItems()).slice(0,3);readingComprehension=READING_Q[active.id]&&['en','it','ru'].includes(state.base)?local(READING_Q[active.id]):null;readingItem=readingItems[0];readingOpts=readingComprehension?shuffle(readingComprehension.slice(1)):choices(active.items,readingItem,state.base);showReading()}
function showReading(){render('<div class="lesson-shell stack"><div class="between"><button class="ghost" onclick="backTopic()">← '+l('back')+'</button><span class="tag">'+l('reading')+'</span></div><div class="card stack"><div class="art" style="min-height:100px;font-size:65px">'+active.icon+'</div><h2>'+l(active.extended?'contextual':'text')+'</h2><div class="readtext" dir="auto">'+esc(readingText(state.target))+'</div><div class="reading-controls"><button class="secondary" onclick="speak(readingText(state.target))">🔊 '+l('listen')+'</button><button class="ghost" onclick="readReveal=!readReveal;showReading()">'+l(readReveal?'hide':'reveal')+'</button></div>'+(readReveal?'<p class="translation" dir="auto">'+esc(readingText(state.base))+'</p>':'<p class="note">'+l(active.extended?'reveal':'textHelp')+'</p>')+'</div><div class="card stack"><h3>'+(readingComprehension&&readingIdx===0?esc(readingComprehension[0]):l('questionMeaning'))+'</h3>'+(readingComprehension&&readingIdx===0?'':'<div class="phrase" dir="auto">'+esc(t(readingItem))+'</div>')+readingOpts.map((a,j)=>'<button class="choice" data-read="'+j+'" onclick="readAnswer('+j+')" '+(readingDone?'disabled':'')+'>'+esc(a)+'</button>').join('')+'<div id="readfeedback" aria-live="polite"></div><button id="readnext" class="primary hidden" onclick="readingNext()">'+l('next')+'</button></div></div>','reading');if(readingDone){$('readnext').classList.remove('hidden')}}
function readAnswer(j){if(readingDone)return;readingDone=true;const comprehension=readingComprehension&&readingIdx===0;const answer=comprehension?readingComprehension[1]:native(readingItem);const ok=readingOpts[j]===answer;playSound(ok?'correct':'wrong');state.answers++;if(!comprehension)mark(readingItem);if(ok){state.correct++;readingCorrect++;xp(5)}else if(!comprehension)miss(readingItem);save();document.querySelectorAll('[data-read]').forEach((el,k)=>{el.disabled=true;if(readingOpts[k]===answer)el.classList.add('good');else if(k===j)el.classList.add('bad')});$('readfeedback').innerHTML='<p class="feedback '+(ok?'':'bad')+'">'+l(ok?'correct':'wrong')+' '+esc(answer)+'</p>';$('readnext').classList.remove('hidden')}
function readingNext(){if(!readingDone)return;if(++readingIdx===readingItems.length){done('reading');finishScreen('reading',readingCorrect,readingItems.length);return}readingDone=false;readingItem=readingItems[readingIdx];readingOpts=choices(active.items,readingItem,state.base);showReading()}
let capture242=0
function stopVoice(){
 capture242++
 abort240()
 const prior=recording
 recording=null
 if(prior){
  prior.ondataavailable=prior.onstop=prior.onerror=null
  if(prior.state!=='inactive')try{prior.stop()}catch{}
 }
 mediaStream?.getTracks().forEach(x=>x.stop())
 mediaStream=null
 if(voiceURL){URL.revokeObjectURL(voiceURL);voiceURL=null}
 window.speechSynthesis?.cancel()
}
function resetCapture242(){
 if(page!=='speaking')return
 stopVoice()
 const button=$('record')
 if(!button)return
 button.disabled=false;$('stop').disabled=true;$('speaknext').disabled=false
 $('audio').removeAttribute('src');$('audio').classList.add('hidden')
 $('voice-status').textContent=l('recordInfo')
}
window.addEventListener('pagehide',resetCapture242)
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&(mediaStream||recognition225||$('record')?.disabled))resetCapture242()
})
function startSpeaking(){speakingIndex=0;showSpeaking()}
function showSpeaking(){stopVoice();const i=active.items[speakingIndex];render(shell(l('speaking'),speakingIndex+1,active.items.length,'<div class="card learn-card stack"><div class="art">'+i.icon+'</div><h2>'+(active.discussion?pathText('answerOut'):l('speakPrompt'))+'</h2><div class="phrase" dir="auto">'+esc(t(i))+'</div><div class="translation" dir="auto">'+esc(native(i))+'</div><div class="row"><button class="secondary" onclick="speakCurrent()">🔊 '+l('listen')+'</button><button class="ghost" onclick="speakCurrent(true)">🐢 '+l('listenSlow')+'</button></div></div><div class="card stack"><div class="voice"><button class="secondary" id="record" onclick="recordVoice()">🎙️ '+l('record')+'</button><button class="ghost" id="stop" onclick="endRecording()" disabled>■ '+l('stop')+'</button></div><div id="voice-status" aria-live="polite" class="note">'+l('recordInfo')+'</div><audio id="audio" controls class="hidden"></audio><p class="note">'+l('playback')+'</p></div><button class="primary full" id="speaknext" onclick="speakNext()">'+(active.discussion?pathText('answered'):l('self'))+' →</button>'),'speaking')}
async function recordVoice(){
 const source=$('record')
 if(!source||source.disabled||page!=='speaking')return
 abort240();window.speechSynthesis?.cancel();$('audio')?.pause()
 const token=++capture242
 const here=()=>token===capture242&&page==='speaking'&&source===$('record')
 let stream,rec
 const chunks=[]
 const release=()=>{
  stream?.getTracks().forEach(x=>x.stop())
  if(rec===recording)recording=null
  if(stream===mediaStream)mediaStream=null
  if(!here())return
  source.disabled=false;$('stop').disabled=true;$('speaknext').disabled=false
 }
 const fail=()=>{
  if(rec)rec.onstop=rec.ondataavailable=rec.onerror=null
  release()
  if(here())$('voice-status').textContent=l('micError')
 }
 source.disabled=true
 try{
  stream=await navigator.mediaDevices.getUserMedia({audio:true})
  if(!here()){release();return}
  mediaStream=stream;rec=recording=new MediaRecorder(stream)
  rec.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data)}
  rec.onerror=fail
  rec.onstop=()=>{
   release()
   if(!here())return
   if(!chunks.length){fail();return}
   const file=new Blob(chunks,{type:rec.mimeType||chunks[0].type||'audio/webm'})
   if(voiceURL)URL.revokeObjectURL(voiceURL)
   voiceURL=URL.createObjectURL(file)
   $('audio').src=voiceURL;$('audio').classList.remove('hidden')
   $('voice-status').textContent=l('recorded')
  }
  rec.start()
  $('stop').disabled=false;$('speaknext').disabled=true
  $('voice-status').innerHTML='<span class="record-dot">●</span> '+l('record')
 }catch{fail()}
}
function endRecording(){
 if(recording?.state==='recording'){
  $('stop').disabled=true
  try{recording.stop()}catch{resetCapture242();$('voice-status').textContent=l('micError')}
 }
}
function speakNext(){mark(active.items[speakingIndex]);xp(2);if(++speakingIndex<active.items.length){showSpeaking();return}stopVoice();done('speaking');finishScreen('speaking',active.items.length)}
function allItems(){return COURSE.flatMap(c=>c.items)}
function startReview(){stopVoice();const items=allItems().filter(i=>state.missed[key(i)]);if(!items.length){render('<div class="lesson-shell card stack empty"><h2>'+l('review')+'</h2><p>'+l('noReview')+'</p><button class="primary" onclick="home()">'+l('menu')+'</button></div>','review');return}active=null;const pool=items.length>3?items:[...items,...allItems().filter(x=>!items.includes(x)).slice(0,4-items.length)];startPractice(pool,'review')}
function showWords(){stopVoice();render('<div class="stack">'+headline(l('words'),lang(state.target)[2]+' '+esc(displayLang(state.target))+' · '+displayLang(state.base))+'<button class="quick vocab-self" onclick="showMemory()"><span>🌱</span><div><strong>'+pathText('due')+' · '+dueCards().length+'</strong><small>'+pathText('dueNow')+'</small></div></button><button class="quick vocab-self" onclick="showSelfStudy()"><span>🗂️</span><div><strong>'+l('selfstudy')+'</strong><small>'+lex('Flashcards · matching · test','Schede · abbinamenti · test','Карточки · пары · тест')+'</small></div></button><input class="search" id="wordSearch" oninput="drawWords(this.value)" placeholder="'+l('search')+'"><div class="row"><button class="secondary" onclick="drawWords(\'\',false)">'+l('all')+'</button><button class="ghost" onclick="drawWords(\'\',true)">'+l('saved')+'</button></div><div id="wordList" class="grid"></div></div>','words');drawWords('')}
let wordResults=[],wordLimit=20,wordFilter='',wordKnown=false;
function drawWords(filter,known=false,more=false){if(!more){wordLimit=20;wordFilter=filter;wordKnown=known}else wordLimit+=20;const normalized=norm(wordFilter);known=wordKnown;wordResults=allItems().filter(i=>(!known||state.known[key(i)])&&(!normalized||norm(t(i)).includes(normalized)||norm(native(i)).includes(normalized)));$('wordList').innerHTML=wordResults.length?wordResults.slice(0,wordLimit).map((i,n)=>'<div class="card between"><div class="row" style="flex-wrap:nowrap"><div class="tile-art">'+i.icon+'</div><div><strong dir="auto">'+esc(t(i))+'</strong><p class="muted small" dir="auto">'+esc(native(i))+'</p></div></div><button class="iconbutton" onclick="speakWord('+n+')" aria-label="'+l('listen')+'">🔊</button></div>').join('')+(wordResults.length>wordLimit?'<button class="ghost full" onclick="drawWords(wordFilter,wordKnown,true)">'+lex('More words','Altre parole','Ещё слова')+'</button>':''):'<p class="muted">'+l('empty')+'</p>'}
function speakWord(n){speak(t(wordResults[n]))}
function showProgress(){stopVoice();const n=availableCourse().filter(c=>c.id!=='numbers'&&pathGroups(c).filter(g=>g.type==='content').every(g=>g.items.every(i=>state.studySeen[key(i)]))).length;const known=allItems().filter(i=>state.known[key(i)]).length;render('<div class="stack">'+headline(l('progress'))+pulseBand()+'<div class="grid">'+[[state.xp,'XP'],[streakCount(),l('streak')],[n,l('completed')],[known,l('saved')],[state.answers?Math.round(state.correct/state.answers*100)+'%':'—',l('accuracy')]].map(([v,k])=>'<div class="card stack" style="gap:4px"><div class="stat">'+v+'</div><p class="muted">'+k+'</p></div>').join('')+'</div><div class="card stack"><h2>'+l('daily')+'</h2>'+bar(Math.min(state.days[date()]||0,100),100)+'<p>'+Math.min(state.days[date()]||0,100)+' / 100 XP</p></div><button class="primary" onclick="startReview()">'+l('review')+'</button></div>','progress')}
let alphabetSymbols=[],alphabetSounds=[],alphaQ=0,alphaChoices=[],alphaTarget=0,alphaLocked=false,alphaScore=0;
function showAlphabet(p=0){active=null;[alphabetSymbols,alphabetSounds]=ALPHABETS[state.target].map(x=>x.split(' '));const size=12,pages=Math.ceil(alphabetSymbols.length/size);p=Math.max(0,Math.min(p,pages-1));render('<div class="lesson-shell stack"><button class="ghost" onclick="showBasics()">← '+l('back')+'</button>'+headline(l('alphabet'))+'<div class="script-grid alphabet-v9">'+alphabetSymbols.slice(p*size,(p+1)*size).map((a,j)=>{const i=p*size+j;return '<button onclick="speakAlpha('+i+')">'+esc(a)+'<small>'+esc(alphabetSounds[i]||a)+'</small></button>'}).join('')+'</div><div class="course-pager"><button class="ghost" onclick="showAlphabet('+(p-1)+')" '+(p===0?'disabled':'')+'>‹</button><strong>'+(p+1)+' / '+pages+'</strong><button class="ghost" onclick="showAlphabet('+(p+1)+')" '+(p===pages-1?'disabled':'')+'>›</button></div><button class="primary full" onclick="startAlpha()">'+l('alphabetPractice')+'</button></div>','alphabet')}
function speakAlpha(i){speak(alphabetSounds[i]||alphabetSymbols[i])}
function startAlpha(){alphaQ=0;alphaScore=0;alphaStep()}
function alphaStep(){alphaLocked=false;alphaTarget=Math.floor(Math.random()*alphabetSymbols.length);alphaChoices=shuffle([alphaTarget,...shuffle(alphabetSymbols.map((_,j)=>j).filter(j=>j!==alphaTarget)).slice(0,3)]);render('<div class="lesson-shell stack"><button class="ghost" onclick="showAlphabet()">← '+l('back')+'</button>'+bar(alphaQ,10)+'<h2>'+l('alphabetPractice')+' '+(alphaQ+1)+'/10</h2><button class="primary" onclick="speakAlpha(alphaTarget)">🔊 '+l('listen')+'</button><div class="grid">'+alphaChoices.map(j=>'<button class="choice" data-alpha="'+j+'" onclick="alphaAnswer('+j+')">'+esc(alphabetSymbols[j])+'</button>').join('')+'</div><p id="alphafeedback"></p><button id="alphanext" class="primary hidden" onclick="alphaNext()">'+l('next')+'</button></div>','alpha')}
function alphaAnswer(j){if(alphaLocked)return;alphaLocked=true;playSound(j===alphaTarget?'correct':'wrong');if(j===alphaTarget){alphaScore++;xp(3)}state.answers++;if(j===alphaTarget)state.correct++;save();document.querySelectorAll('[data-alpha]').forEach(el=>{el.disabled=true;if(+el.dataset.alpha===alphaTarget)el.classList.add('good');else if(+el.dataset.alpha===j)el.classList.add('bad')});$('alphafeedback').textContent=l(j===alphaTarget?'correct':'wrong')+' '+alphabetSymbols[alphaTarget];$('alphanext').classList.remove('hidden')}
function alphaNext(){if(!alphaLocked)return;if(++alphaQ>=10){finishScreen('alphabet',alphaScore,10);return}alphaStep()}
/* GoEasy v4: compact course navigator and retrieval practice. */
const tr=(en,it,ru)=>local([en,it,ru]);
for(const [k,v] of Object.entries({
 checkpoint:['Pulse test','Test Pulse','Pulse-тест'], streak:['Day streak','Giorni di fila','Дней подряд'], dictation:['Write what you hear','Scrivi ciò che senti','Запиши услышанное'], picture:['Name the picture','Riconosci l’immagine','Назови картинку'], replay:['Pulse Replay','Pulse Replay','Pulse Replay'], testIntro:['Mix the topics in this unit','Ripassa gli argomenti del gruppo','Проверь знания тем этого блока'], replayIntro:['Practice your personal trouble spots','Ripassa i tuoi errori','Повтори именно свои ошибки'], contextual:['Useful expressions','Espressioni utili','Полезные выражения']
})) ['en','it','ru'].forEach((c,j)=>UI[c][k]=v[j]);
state.checkpoints ||= {};
let unitPage=0, checkpointKey='', reviewFailed=new Set();
function availableCourse(){return COURSE.filter(c=>c.items.every(i=>i.text[state.target]&&i.text[state.base]))}
function streakCount(){let d=new Date();if(!state.days[d.toLocaleDateString('en-CA')])d.setDate(d.getDate()-1);let n=0;while(state.days[d.toLocaleDateString('en-CA')]){n++;d.setDate(d.getDate()-1)}return n}
const TOPICS_PER_PAGE=3;
function levelTopics(){return availableCourse().filter(c=>c.level===levelFilter&&c.id!=='numbers')}
function moveUnit(n){unitPage=Math.max(0,Math.min(Math.ceil(levelTopics().length/TOPICS_PER_PAGE)-1,unitPage+n));home()}
function filterLevel(c){levelFilter=c;state.level=c;unitPage=0;save();home()}
function begin(){const first=!state.configured;state.configured=true;levelFilter=state.level;unitPage=0;save();if(first&&!state.avatarChosen)showAvatarInvite();else home()}
function home(){
 stopVoice();active=null;if(!state.configured){showSettings();return}
 if(!LEVELS.some(z=>z[0]===levelFilter))levelFilter=state.level;
 const topics=levelTopics(),pages=Math.max(1,Math.ceil(topics.length/TOPICS_PER_PAGE));
 unitPage=Math.max(0,Math.min(unitPage,pages-1));
 const group=topics.slice(unitPage*TOPICS_PER_PAGE,(unitPage+1)*TOPICS_PER_PAGE),n=topics.filter(c=>pathGroups(c).filter(g=>g.type==='content').every(g=>g.items.every(i=>state.studySeen[key(i)]))).length,errors=allItems().filter(i=>state.missed[key(i)]).length;
 const ck=state.checkpoints[state.target+':'+levelFilter+':'+group.map(c=>c.id).join(',')];
 render('<div class="dashboard dashboard-v9"><div class="dash-heading"><div><h1>'+l('course')+'</h1><p class="course-pair">'+esc(displayLang(state.base))+' → '+esc(displayLang(state.target))+'</p></div><button class="companion-short" onclick="showAvatar()" aria-label="Pulse">'+avatarArt()+'<span>🔥 '+streakCount()+'</span></button></div><div class="course-levels">'+LEVELS.map(z=>'<button class="level '+(z[0]===levelFilter?'selected':'')+'" onclick="filterLevel(\''+z[0]+'\')" aria-label="'+esc(z[0])+'"><strong>'+z[0]+'</strong></button>').join('')+'</div>'+bar(n,topics.length)+(levelFilter==='A1'?'<button class="foundation-top" onclick="showBasics()"><span>Aa</span><div><strong>'+lex('Foundations','Le basi','Основы')+'</strong><small>'+lex('Alphabet, numbers, sounds','Alfabeto, numeri, suoni','Алфавит, числа, звуки')+'</small></div><span>›</span></button>':'')+'<div class="course-list">'+group.map(tile).join('')+'</div><div class="course-pager"><button class="ghost" aria-label="'+l('prev')+'" onclick="moveUnit(-1)" '+(unitPage===0?'disabled':'')+'>‹</button><strong>'+(unitPage+1)+'</strong><button class="ghost" aria-label="'+l('next')+'" onclick="moveUnit(1)" '+(unitPage===pages-1?'disabled':'')+'>›</button></div><div class="course-shortcuts"><button class="quick" onclick="startCheckpoint()"><span>◈</span><strong>'+l('checkpoint')+(ck?' ✓':'')+'</strong></button><button class="quick" onclick="startReview()"><span>↻</span><strong>'+l('review')+' · '+errors+'</strong></button>'+(levelFilter!=='A1'&&levelFilter!=='A2'?'<button class="quick" onclick="showBusiness()"><span>💼</span><strong>'+lex('Business languages','Lingue per il lavoro','Язык для бизнеса')+'</strong></button>':'')+'</div></div>','home')
}
function tile(c){const n=pathProgress(c);return '<button class="topic course-row" onclick="openTopic(\''+c.id+'\')"><div class="tile-art">'+c.icon+'</div><div><h3>'+esc(local(c.title))+'</h3>'+bar(n.done,n.total)+'</div><span class="topic-arrow">›</span></button>'}
function openTopic(id){showPath(id,0)}
function showLessonDetail(){stopVoice();if(!active)return;const stats=state.done[state.target+':'+active.id]||{};const stages=[['study','🧠','study','studyDesc','startStudy()'],['practice','✍️','practice','practiceDesc','startPractice()'],['match','🧩','match','matchDesc','startMatch()'],['reading','📖','reading',active.extended?'contextual':'readingDesc','startReading()'],['speaking','🎙️','speaking','speakingDesc','startSpeaking()']];render('<div class="lesson-shell stack"><div class="between"><button class="ghost" onclick="returnToPath()">← '+l('back')+'</button><span class="tag">'+active.level+'</span></div><div class="topic-head"><div class="tile-art">'+active.icon+'</div><div><h1>'+esc(local(active.title))+'</h1></div></div>'+pulseCoach()+'<div class="stage-grid">'+stages.map(([id,e,k,d,fn])=>'<button class="stage-card" onclick="'+fn+'"><span>'+e+'</span><div style="flex:1"><strong>'+l(k)+'</strong></div>'+(stats[id]?'✓':'›')+'</button>').join('')+'</div>'+(active.grammar[0]&&state.target==='en'&&['en','ru','it'].includes(state.base)?'<div class="card"><h3>'+l('grammar')+'</h3><p class="small">'+esc(local(active.grammar))+'</p></div>':'')+'</div>','topic')}
function allItems(){return availableCourse().flatMap(c=>c.items)}
function recognitionFirst(){
 return ['ja','zh','hi','ar','ru'].includes(state.target)&&['A1','A2'].includes(active?.level||state.level||'A1')
}
function questionSet(items){const beginnerScript=recognitionFirst();const qs=baseQuestionSet(items).filter(q=>!beginnerScript||!['cloze','order'].includes(q.kind)).map(q=>beginnerScript&&q.kind==='type'?{kind:'reverse',item:q.item,opts:choices(items,q.item,state.target),answer:t(q.item)}:q);items.forEach((i,j)=>{if(!beginnerScript&&j%2===0)qs.push({kind:'dictation',item:i,answer:t(i)});const specific=items.filter(x=>x.icon===i.icon).length===1;if((illustrationIndex(i)!==undefined&&['jacket','scarf','trainers','wallet','shopping trolley','fitting room','receipt'].includes(i.text.en.toLowerCase()))||(specific&&i.icon&&j%2===0&&wordsOf(t(i,'en'),'en').length<=2&&!/[.!?]/.test(t(i,'en'))&&['A1','A2'].includes(active?.level||levelFilter)))qs.push({kind:'picture',item:i,opts:choices(items,i,state.target),answer:t(i)})});return shuffle(qs)}
function startCheckpoint(){const group=levelTopics().slice(unitPage*TOPICS_PER_PAGE,(unitPage+1)*TOPICS_PER_PAGE);if(!group.length)return;active=null;checkpointKey=state.target+':'+levelFilter+':'+group.map(c=>c.id).join(',');const pool=group.flatMap(c=>shuffle(c.items).slice(0,2));questions=pool.flatMap(i=>{const kinds=questionSet(pool).filter(q=>q.item===i);return shuffle(kinds).slice(0,1)});practiceMode='checkpoint';qi=score=0;showQuestion()}
function startReview(){stopVoice();const items=Review240.list('review',5);if(!items.length){render('<div class="lesson-shell card stack empty"><h2>Pulse Replay</h2><p>'+l('noReview')+'</p><button class="primary" onclick="home()">'+l('menu')+'</button></div>','review');return}active=null;reviewFailed=new Set();const pool=items.length>3?items:[...items,...allItems().filter(x=>!items.includes(x)).slice(0,4-items.length)];const bank=questionSet(pool);questions=Review240.rounds(items,bank);practiceMode='review';qi=score=0;showQuestion()}
function nextQuestion(){if(!locked)return;if(++qi<questions.length){showQuestion();return}if(practiceMode==='checkpoint'){let result=Math.round(score/questions.length*100);const best=state.checkpoints[checkpointKey]||0;if(result>=80&&best<80)xp(30);state.checkpoints[checkpointKey]=Math.max(best,result);save()}else if(practiceMode==='review'){Review240.finish(questions,reviewFailed)}else if(practiceMode==='practice'&&active?.items.every(i=>state.practiceSeen[key(i)]))done('practice');finishScreen(practiceMode,score,questions.length)}

/* Pulse companion & wardrobe. Everything stays on this device. */
const PULSE_AVATARS=[
 ['maya',['Maya','Maya','Майя'],'👩🏽'],
 ['leo',['Leo','Leo','Лео'],'👨🏾'],
 ['chameleon',['Chameleon','Camaleonte','Хамелеон'],'🦎'],['alien',['Nova','Nova','Нова'],'👽'],['fox',['Fox','Volpe','Лисёнок'],'🦊']
];
const PULSE_GEAR=[
 [0,'starter',['Explorer','Esploratore','Исследователь'],'✦'],
 [50,'scarf',['Travel scarf','Sciarpa da viaggio','Шарф путешественника'],'🧣'],
 [150,'headphones',['Studio headphones','Cuffie da studio','Наушники'],'🎧'],
 [350,'star',['Star badge','Spilla stellare','Звёздный значок'],'🌟'],
 [700,'aura',['Aurora aura','Aura aurora','Аура сияния'],'✨']
];
state.avatar= (PULSE_AVATARS.some(a=>a[0]===state.avatar)||['sofia','kai','rio','alex','yorkie','ugo'].includes(state.avatar))?state.avatar:'chameleon';
state.gear= PULSE_GEAR.some(a=>a[1]===state.gear&&state.xp>=a[0])?state.gear:'starter';
function pulseTier(){return PULSE_GEAR.filter(a=>state.xp>=a[0]).length}
function pulseNext(){return PULSE_GEAR.find(a=>state.xp<a[0])}
function pulseArt(extra=''){return '<span class="pulse-orb '+extra+'" aria-hidden="true"><i></i></span>'}
function avatarArt(id=state.avatar,gear=state.gear,extra=''){const a=PULSE_AVATARS.find(x=>x[0]===id)||PULSE_AVATARS[2];const g=PULSE_GEAR.find(x=>x[1]===gear)||PULSE_GEAR[0];return '<span class="avatar-art avatar-'+id+' tier-'+pulseTier()+' win-'+((state.pulseWins||0)%5)+' growth-'+Math.min(5,state.pulseWins||0)+' gear-'+g[1]+' '+extra+(hasCustomAvatar(id)?' has-custom':'')+'" role="img" aria-label="'+esc(local(a[1]))+'"><span class="avatar-fallback">'+a[2]+'</span>'+(hasCustomAvatar(id)?customDrawing(id):'')+(gear==='starter'?'':'<span class="gear-accessory">'+g[3]+'</span>')+'</span>'}
function pulseBand(){const nxt=pulseNext(), cur=PULSE_GEAR[pulseTier()-1][0], label=nxt?tr('Next unlock','Prossimo premio','Следующая награда')+': '+local(nxt[2])+' · '+(nxt[0]-state.xp)+' XP':tr('All rewards unlocked','Premi sbloccati','Все награды открыты');return '<button class="pulse-band" onclick="showAvatar()">'+avatarArt()+'<div class="pulse-copy"><div class="pulse-name">Pulse <small> · '+tr('Level','Livello','Уровень')+' '+pulseTier()+'</small></div><small>'+esc(label)+'</small>'+bar(nxt?state.xp-cur:1,nxt?nxt[0]-cur:1)+'</div>'+pulseArt('mini')+'<span class="pulse-arrow">›</span></button>'}
const coach252={"en": ["Tap for a study tip", "Say the phrase aloud. Cover the translation and recall it.", "Say your answer before you check it.", "Listen once for meaning, then for detail."], "it": ["Tocca per un consiglio", "Ripeti la frase a voce alta. Copri la traduzione e prova a ricordarla.", "Di’ la risposta prima di controllarla.", "Ascolta prima il senso generale, poi i dettagli."], "ru": ["Нажми для подсказки", "Произнеси фразу вслух. Закрой перевод и вспомни его.", "Сначала произнеси ответ, потом проверь себя.", "При первом прослушивании улови смысл, при втором — детали."], "de": ["Tipp anzeigen", "Sprich den Satz laut aus. Decke die Übersetzung ab und versuche, dich daran zu erinnern.", "Sag die Antwort laut, bevor du sie überprüfst.", "Achte zuerst auf den Sinn, dann auf die Einzelheiten."], "es": ["Toca para ver un consejo", "Di la frase en voz alta. Tapa la traducción e intenta recordarla.", "Di tu respuesta antes de comprobarla.", "Escucha primero la idea general y después los detalles."], "fr": ["Appuie pour un conseil", "Lis la phrase à voix haute. Cache la traduction et essaie de la retrouver.", "Dis ta réponse avant de la vérifier.", "Écoute une fois pour le sens général, puis pour les détails."], "pt": ["Toque para ver uma dica", "Diga a frase em voz alta. Cubra a tradução e tente se lembrar dela.", "Diga a resposta antes de conferir.", "Ouça primeiro para entender a ideia geral, depois os detalhes."], "ja": ["ヒントを見る", "声に出して読み、訳を隠して思い出してみよう。", "答えを確認する前に声に出してみよう。", "まず全体の意味を聞き取り、次に細かい点に注意しよう。"], "zh": ["点按查看学习建议", "大声读出句子，遮住译文，再试着回想。", "先说出答案，再核对。", "第一遍听大意，第二遍听细节。"], "hi": ["सुझाव के लिए टैप करें", "वाक्य ज़ोर से बोलिए। अनुवाद छिपाकर उसे याद करने की कोशिश कीजिए।", "जाँचने से पहले अपना जवाब बोलकर देखिए।", "पहली बार पूरा मतलब समझिए, दूसरी बार बारीकियों पर ध्यान दीजिए।"], "ar": ["اضغط لعرض نصيحة", "اقرأ الجملة بصوت عالٍ، ثم غطِّ الترجمة وحاول تذكّرها.", "قل الإجابة قبل التحقق منها.", "استمع أولًا لفهم المعنى العام ثم ركّز على التفاصيل."]}
function pulseTip(){
 const index=page==='study'?1:page==='question'?(questions[qi]?.kind==='listen'||questions[qi]?.kind==='dictation'?3:2):0
 toast(index?coach252[state.base][index]:ui225('advice'))
}
function pulseCoach(){return '<button class="pulse-coach" onclick="pulseTip()">'+pulseArt('mini')+'<span><strong>Pulse</strong><small>'+esc(coach252[state.base][0])+'</small></span><span class="pulse-tip-icon">✧</span></button>'}
function selectAvatar(id){if(!PULSE_AVATARS.some(a=>a[0]===id))return;state.avatar=id;state.avatarChosen=true;save();showAvatar()}
function chooseGear(id){const g=PULSE_GEAR.find(a=>a[1]===id);if(!g||state.xp<g[0])return;state.gear=id;save();showAvatar()}
function showAvatarInvite(){render('<div class="lesson-shell card stack result-center">'+avatarArt(state.avatar,state.gear,'big')+'<h1>'+tr('Choose your avatar','Scegli il tuo avatar','Хочешь выбрать своего персонажа?')+'</h1><p class="muted">'+tr('Your learning companion','Il tuo compagno di studio','Твой спутник в обучении')+'</p><button class="primary full" onclick="showAvatar()">'+tr('Choose your avatar','Scegli il tuo avatar','Выбрать персонажа')+'</button><button class="ghost full" onclick="avatarDone()">'+l('skip')+' →</button></div>','invite')}
function avatarDone(){state.avatarChosen=true;save();home()}
function showAvatar(){stopVoice();const a=PULSE_AVATARS.find(x=>x[0]===state.avatar),nxt=pulseNext();render('<div class="avatar-screen stack"><div class="between"><button class="ghost" onclick="avatarDone()">← '+l('back')+'</button><span class="tag">⚡ '+state.xp+' XP</span></div><div class="avatar-hero">'+avatarArt(state.avatar,state.gear,'big')+'<div><div class="pulse-name">'+pulseArt('mini')+' Pulse</div><h1>'+esc(local(a[1]))+'</h1><p class="muted small">'+tr('Your learning companion','Il tuo compagno di studio','Твой спутник в обучении')+'</p><strong>'+tr('Level','Livello','Уровень')+' '+pulseTier()+' / 5</strong>'+bar(nxt?state.xp-PULSE_GEAR[pulseTier()-1][0]:1,nxt?nxt[0]-PULSE_GEAR[pulseTier()-1][0]:1)+'<small>'+esc(nxt?tr('Next unlock at','Prossimo premio a','Новая награда при')+' '+nxt[0]+' XP':tr('All rewards unlocked','Tutti i premi sbloccati','Все награды открыты'))+'</small></div></div><h2>'+tr('Choose your avatar','Scegli il tuo avatar','Выбери персонажа')+'</h2><div class="avatar-choices">'+PULSE_AVATARS.map(x=>'<button class="avatar-choice '+(state.avatar===x[0]?'selected':'')+'" onclick="selectAvatar(\''+x[0]+'\')" aria-pressed="'+(state.avatar===x[0])+'">'+avatarArt(x[0],'starter','select-preview')+'<strong>'+esc(local(x[1]))+'</strong></button>').join('')+'</div>'+lookEditor()+'<h2>'+tr('Wardrobe & rewards','Guardaroba e premi','Гардероб и награды')+'</h2><div class="gear-list">'+PULSE_GEAR.map(g=>'<button class="gear-choice '+(state.gear===g[1]?'selected':'')+'" onclick="chooseGear(\''+g[1]+'\')" '+(state.xp<g[0]?'disabled':'')+'><span>'+g[3]+'</span><small>'+esc(local(g[2]))+'</small><small>'+(state.xp<g[0]?'🔒 '+g[0]+' XP':state.gear===g[1]?'✓':tr('Wear','Indossa','Надеть'))+'</small></button>').join('')+'</div><button class="primary full" onclick="avatarDone()">'+l('continue')+' →</button></div>','avatar')}

const ILLUSTRATIONS={'price':0,'price tag':0,'jacket':1,'scarf':2,'trainers':3,'wallet':4,'shopping trolley':5,'fitting room':6,'where is the fitting room?':6,'can i try this on?':6,'can i pay by card?':7,'receipt':8,'could i have the receipt, please?':8,'can i return this item?':8};
function illustrationIndex(i){return ILLUSTRATIONS[i.text.en.toLowerCase()]}
function cardIllustration(i){const idx=illustrationIndex(i);return idx===undefined?i.icon:'<span class="card-photo p'+idx+'" role="img" aria-label="'+esc(native(i))+'"></span>'}

/* Localized language labels and intentional welcome screen. */
const LANG_LABELS={
 en:{en:'English',it:'Italian',ru:'Russian',es:'Spanish',fr:'French',de:'German',pt:'Portuguese',zh:'Mandarin Chinese',ar:'Arabic',hi:'Hindi'},
 it:{en:'Inglese',it:'Italiano',ru:'Russo',es:'Spagnolo',fr:'Francese',de:'Tedesco',pt:'Portoghese',zh:'Cinese mandarino',ar:'Arabo',hi:'Hindi'},
 ru:{en:'Английский',it:'Итальянский',ru:'Русский',es:'Испанский',fr:'Французский',de:'Немецкий',pt:'Португальский',zh:'Китайский (мандаринский)',ar:'Арабский',hi:'Хинди'}
};
function displayLang(id){return EXTRA_LANG_NAMES[state.base]?.[LANGS.findIndex(a=>a[0]===id)]||LANG_LABELS[state.base]?.[id]||LANG_LABELS.en[id]||lang(id)?.[1]||id}
function setWelcomeLanguage(id){const auto=id==='auto';if(auto)id=initial225;if(!UI[id])return;state.manualBase229=!auto;state.base=id;if(state.target===id)state.target=id==='en'?'it':'en';save();showWelcome()}
function welcomeContinue(){if(state.configured)home();else showSettings()}
function showWelcome(){
 stopVoice();active=null;
 const flags=LANGS.map(x=>x[0]);
 const world=flags.map((id,j)=>'<span style="left:'+(50+44*Math.sin(j*2*Math.PI/flags.length))+'%;top:'+(50-44*Math.cos(j*2*Math.PI/flags.length))+'%" class="orbit-flag flag-'+j+'" aria-hidden="true">'+lang(id)[2]+'</span>').join('');
 const copy=tr('One world. Many voices.','Un mondo. Tante voci.','Один мир. Множество голосов.');
 const subtitle=tr('Learn a language, open up a world.','Impara una lingua, apri un mondo.','Учи язык. Открывай мир.');
 const [speak,learn,device]=({
 ru:['Я говорю','Учу','Язык устройства'],en:['I speak','Learning','Device language'],it:['Parlo','Studio','Lingua del dispositivo'],fr:['Je parle','J’apprends','Langue de l’appareil'],es:['Hablo','Aprendo','Idioma del dispositivo'],de:['Ich spreche','Ich lerne','Gerätesprache'],pt:['Falo','Aprendo','Idioma do dispositivo'],hi:['मेरी भाषा','सीख रहा/रही हूँ','डिवाइस की भाषा'],zh:['我的语言','正在学','设备语言'],ja:['母語','学習中','端末の言語'],ar:['أتحدث','أتعلم','لغة الجهاز']
 })[state.base]
 const saved='<button type="button" class="welcome-course" onclick="showSettings()"><span class="role229">'+learn+'</span><strong>'+lang(state.target)[2]+' '+esc(displayLang(state.target))+' '+esc(state.level)+'</strong><span aria-hidden="true">⌄</span></button>'
 const picker='<label class="welcome-language"><span class="role229">'+speak+'</span><select class="welcome-select" aria-label="'+speak+'" onchange="setWelcomeLanguage(this.value)"><option value="auto">'+device+' · '+esc(lang(initial225)?.[1]||initial225)+'</option>'+LANGS.map(a=>'<option value="'+a[0]+'" '+(a[0]===state.base?'selected':'')+'>'+a[2]+' '+esc(a[1])+'</option>').join('')+'</select></label>'
 render('<section class="welcome-screen"><div class="welcome-core"><div class="welcome-orbit"><div class="orbit-ring ring-one"></div><div class="orbit-ring ring-two"></div><div class="orbit-ring ring-three"></div><div class="welcome-glow"></div><img class="welcome-pulse" src="./pulse-icon-512.png" alt="Pulse" width="512" height="512"><div class="orbit26" aria-hidden="true">'+world+'</div><div class="glints26" aria-hidden="true"><i>✦</i><i>✧</i><i>✦</i><i>✦</i></div></div><div class="welcome-brand"><span>Go<span class="welcome-accent">Easy</span><sup>✦</sup></span><small>LANGUAGES</small></div><h1>'+esc(copy)+'</h1><p class="welcome-subtitle">'+esc(subtitle)+'</p></div><div class="welcome-actions">'+picker+saved+'<button class="primary welcome-cta" onclick="welcomeContinue()">'+esc(state.configured?l('continue'):l('start'))+' <span>→</span></button></div></section>','welcome')
}

/* Short sessions, independent vocabulary review and foundations. */
const SESSION_SIZE=10;
state.pulseWins=state.pulseWins||0;state.matchSeen=state.matchSeen||{};
state.studySeen=state.studySeen||{};state.practiceSeen=state.practiceSeen||{};
let studyDeck=[],studyRemaining=0,labScope='known',labDeck=[],labIndex=0,labFlipped=false,labCorrect=0,basicMode='numbers',basicPage=0,basicQuiz=[],basicIndex=0,basicScore=0,basicLocked=false;
const lex=(en,it,ru)=>tr(en,it,ru);
Object.assign(UI.en,{selfstudy:'Self-study',labtest:'Vocabulary test',basictest:'Foundations test'});
Object.assign(UI.it,{selfstudy:'Studio autonomo',labtest:'Test di vocabolario',basictest:'Test delle basi'});
Object.assign(UI.ru,{selfstudy:'Самопроверка',labtest:'Тест словаря',basictest:'Тест основ'});
function sessionItems(items,record){const untested=items.filter(i=>!record[key(i)]);return (untested.length?untested:items).slice(0,SESSION_SIZE)}
function startStudy(){studyDeck=sessionItems(active.items,state.studySeen);studyRemaining=Math.max(0,active.items.filter(i=>!state.studySeen[key(i)]).length-studyDeck.length);studyIndex=0;showStudy()}
function startPractice(items=active.items,mode='practice'){
 practiceMode=mode;const target=mode==='practice'?sessionItems(items,state.practiceSeen):items.slice(0,SESSION_SIZE);
 const pool=items.length>=4?items:[...items,...allItems().filter(i=>!items.includes(i)).slice(0,4-items.length)];
 const bank=questionSet(pool);
 // Take a range of question types, one item per question where possible.
 const kinds=['definition','picture','order','cloze','dictation','type','listen','reverse','translate'];
 let selected=[],used=new Set();
 for(const kind of kinds){const q=bank.find(x=>x.kind===kind&&target.includes(x.item)&&!used.has(x.item.id));if(q){selected.push(q);used.add(q.item.id)}}
 for(const i of target){if(!used.has(i.id)){const q=bank.find(x=>x.item===i);if(q)selected.push(q)}}
 questions=shuffle(selected).slice(0,SESSION_SIZE);qi=score=0;if(questions.length)showQuestion()
}
function finishScreen(mode,n,total){
 recordPathScore(mode,n,total);syncTopicProgress();
 const isTest=typeof total==='number'&&total>0&&['practice','checkpoint','review','labtest','alphabet','basictest','pairlisten','pathlisten','pathmaster','pathdialogue','memory','preview'].includes(mode);
 const passed=isTest&&mode!=='preview'&&n/total>=.8;
 if(passed){state.pulseWins++;save()}playSound(isTest&&n===total?'perfect':(passed||!isTest)?'complete':'correct')
 const actor=avatarArt(state.avatar,state.gear,'celebrate '+(passed?'celebrate-success':''));
 const next=mode==='study'?(studyRemaining>0?'startStudy()':'startPractice()'):mode==='practice'&&active&&active.items.some(i=>!state.practiceSeen[key(i)])?'startPractice()':(mode==='labtest'||mode==='selfstudy'||active?.id==='__lab')?'showSelfStudy()':mode==='basictest'?'showBasics()':mode==='memory'?'showMemory()':'backTopic()';
 const nextLabel=mode==='study'&&studyRemaining>0?lex('Next 10 cards','Prossime 10 schede','Следующие 10 карточек'):mode==='study'?l('practice'):(next==='startPractice()'||next==='startMatch()')?lex('Next short session','Prossima sessione breve','Следующая короткая сессия'):l('continue');
 const msg=passed?'<div class="celebration-note">✦ '+lex('Pulse grew!','Pulse è cresciuto!','Pulse вырос!')+' · '+state.pulseWins+' '+lex('successful tests','test superati','успешных тестов')+'</div>':isTest?'<p class="muted small">'+lex('Every attempt helps you learn.','Ogni tentativo ti aiuta a imparare.','Каждая попытка помогает учиться.')+'</p>':'';
 render('<div class="lesson-shell card stack result-center"><div class="result-art result-growth" style="--grow:'+Math.min(1.25,1+state.pulseWins*.025)+'">'+actor+ pulseArt('mini')+'</div><h1>'+(isTest&&n===total?lex('Perfect! Champion!','Perfetto! Campione!','Идеально! Чемпион!'):l('complete'))+'</h1><p class="stat">'+(total?Math.round(n/total*100)+'%':'✓')+'</p>'+msg+'<p class="muted small">'+lex('Take a break or keep going.','Fai una pausa o continua.','Можно отдохнуть или продолжить.')+'</p>'+pulseBand()+'<button class="primary full" onclick="'+next+'">'+nextLabel+' →</button><button class="ghost full" onclick="home()">'+l('menu')+'</button></div>','result')
}
function returnToPath(){if(active?.parentId)showPath(active.parentId,pathPage);else if(pathParentId)showPath(pathParentId,pathPage);else home()}
function backTopic(){stopVoice();if(active?.id==='__lab'||['labflip','lab'].includes(page)||practiceMode==='labtest'&&page==='question'){showSelfStudy();return}if(practiceMode==='memory'&&page==='question'){showMemory();return}if(active?.parentId){if(page!=='result'&&pathGroups(findTopic(active.parentId)).some(g=>g.id===active.groupId&&g.type==='content'))showLessonDetail();else returnToPath();return}if(active)openTopic(active.id);else home()}
function labItems(scope=labScope){const items=allItems();return scope==='known'?items.filter(i=>state.known[key(i)]):scope==='missed'?items.filter(i=>state.missed[key(i)]):availableCourse().filter(c=>c.level===state.level).flatMap(c=>c.items)}
function showSelfStudy(scope=labScope){stopVoice();active=null;labScope=scope;const pool=labItems();render('<div class="lesson-shell stack"><div class="between"><button class="ghost" onclick="showWords()">← '+l('back')+'</button></div>'+headline(l('selfstudy'),lex('Short practice with your vocabulary.','Esercizi brevi con il tuo vocabolario.','Короткие тренировки со своим словарём.'))+pulseBand()+'<div class="scope-row">'+[['known',lex('Learned','Studiate','Изученные')],['missed',lex('Mistakes','Errori','Ошибки')],['level',state.level]].map(([k,v])=>'<button class="secondary '+(k===labScope?'selected':'')+'" onclick="showSelfStudy(\''+k+'\')">'+v+'</button>').join('')+'</div>'+(pool.length?'<div class="lab-grid"><button class="stage-card" onclick="startLab(\'flip\')"><span>🗂️</span><div><strong>'+lex('Flashcards','Schede','Карточки')+'</strong><p class="muted small">'+lex('Tap to flip and recall','Tocca e ricorda','Переверни и вспомни')+'</p></div></button><button class="stage-card" onclick="startLab(\'match\')"><span>🧩</span><div><strong>'+l('match')+'</strong><p class="muted small">'+lex('Connect words and meanings','Abbina parole e significati','Соедини слова и значения')+'</p></div></button><button class="stage-card" onclick="startLab(\'test\')"><span>✍️</span><div><strong>'+l('labtest')+'</strong><p class="muted small">'+lex('Up to 10 varied questions','Fino a 10 domande diverse','До 10 разных вопросов')+'</p></div></button></div>':'<div class="card stack"><p>'+lex('No cards here yet. Try your current level.','Nessuna scheda. Prova il tuo livello.','Здесь пока нет карточек. Попробуй свой уровень.')+'</p><button class="primary" onclick="showSelfStudy(\'level\')">'+state.level+'</button></div>')+'</div>','lab')}
function startLab(mode){const pool=labItems(),pairs=mode==='match'?shortPairs228(pool):[];labDeck=shuffle(pairs.length>=3?pairs:pool).slice(0,SESSION_SIZE);if(!labDeck.length)return;active={id:'__lab',level:state.level,items:labDeck};labIndex=0;labFlipped=false;labCorrect=0;if(mode==='flip'){showLabFlip();return}if(mode==='match'){startMatch();return}startPractice(labDeck,'labtest')}
function showLabFlip(){const i=labDeck[labIndex];render(shell(l('selfstudy'),labIndex+1,labDeck.length,'<button class="flip-card '+(labFlipped?'flipped':'')+'" onclick="labFlipped=!labFlipped;showLabFlip()"><span class="flip-label">'+lex(labFlipped?'Meaning':'Recall the meaning',labFlipped?'Significato':'Ricorda il significato',labFlipped?'Значение':'Вспомни значение')+'</span><span class="flip-art">'+cardIllustration(i)+'</span><strong dir="auto">'+esc(labFlipped?native(i):t(i))+'</strong><small>↻ '+lex('Tap to flip','Tocca per girare','Нажми, чтобы перевернуть')+'</small></button><button class="secondary" onclick="speakLab()">🔊 '+l('listen')+'</button>'+(labFlipped?'<div class="row"><button class="ghost" onclick="nextLabFlip(false)">'+l('again')+'</button><button class="primary" onclick="nextLabFlip(true)">'+l('remember')+'</button></div>':'<button class="primary" onclick="labFlipped=true;showLabFlip()">'+l('reveal')+'</button>')),'labflip')}
function speakLab(){speak(t(labDeck[labIndex]))}
function nextLabFlip(ok){const i=labDeck[labIndex];if(ok){labCorrect++;mark(i);xp(1)}else miss(i);if(++labIndex===labDeck.length){finishScreen('selfstudy',labCorrect,labDeck.length);return}labFlipped=false;showLabFlip()}
const BUSINESS_IDS=['work','jobinterview','workmeeting','customer','leadership','remote','marketing','logistics','presentations','conflict','careerchange','financebusiness','projectmanagement','humanresources','consumer','negotiation','formal','audit','strategy','risk','negotiationadvanced','entrepreneurship','organisations'];
function showBusiness(p=0){stopVoice();active=null;const topics=availableCourse().filter(c=>BUSINESS_IDS.includes(c.id)),pages=Math.max(1,Math.ceil(topics.length/TOPICS_PER_PAGE));p=Math.min(Math.max(0,p),pages-1);render('<div class="stack"><div class="between"><button class="ghost" onclick="home()">← '+l('back')+'</button><span class="tag">'+topics.length+' '+l('units')+'</span></div>'+headline(lex('Business languages','Lingue per il lavoro','Язык для бизнеса'),lex('Work, meetings, customers and strategy.','Lavoro, riunioni, clienti e strategia.','Работа, встречи, клиенты и стратегия.'))+'<div class="topic-grid">'+topics.slice(p*TOPICS_PER_PAGE,(p+1)*TOPICS_PER_PAGE).map(tile).join('')+'</div><div class="between"><button class="ghost" onclick="showBusiness('+(p-1)+')" '+(p===0?'disabled':'')+'>‹</button><small>'+(p+1)+' / '+pages+'</small><button class="ghost" onclick="showBusiness('+(p+1)+')" '+(p===pages-1?'disabled':'')+'>›</button></div></div>','business')}
const NUMBER_VALUES=[...Array.from({length:21},(_,i)=>i),30,40,50,60,70,80,90,100];
const BASIC_NUMBERS={
 en:'zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|one hundred',
 fr:'zéro|un|deux|trois|quatre|cinq|six|sept|huit|neuf|dix|onze|douze|treize|quatorze|quinze|seize|dix-sept|dix-huit|dix-neuf|vingt|trente|quarante|cinquante|soixante|soixante-dix|quatre-vingts|quatre-vingt-dix|cent',
 it:'zero|uno|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|undici|dodici|tredici|quattordici|quindici|sedici|diciassette|diciotto|diciannove|venti|trenta|quaranta|cinquanta|sessanta|settanta|ottanta|novanta|cento',
 ru:'ноль|один|два|три|четыре|пять|шесть|семь|восемь|девять|десять|одиннадцать|двенадцать|тринадцать|четырнадцать|пятнадцать|шестнадцать|семнадцать|восемнадцать|девятнадцать|двадцать|тридцать|сорок|пятьдесят|шестьдесят|семьдесят|восемьдесят|девяносто|сто',
 es:'cero|uno|dos|tres|cuatro|cinco|seis|siete|ocho|nueve|diez|once|doce|trece|catorce|quince|dieciséis|diecisiete|dieciocho|diecinueve|veinte|treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa|cien',
 de:'null|eins|zwei|drei|vier|fünf|sechs|sieben|acht|neun|zehn|elf|zwölf|dreizehn|vierzehn|fünfzehn|sechzehn|siebzehn|achtzehn|neunzehn|zwanzig|dreißig|vierzig|fünfzig|sechzig|siebzig|achtzig|neunzig|hundert',
 pt:'zero|um|dois|três|quatro|cinco|seis|sete|oito|nove|dez|onze|doze|treze|catorze|quinze|dezasseis|dezassete|dezoito|dezanove|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|cem',
 zh:'零|一|二|三|四|五|六|七|八|九|十|十一|十二|十三|十四|十五|十六|十七|十八|十九|二十|三十|四十|五十|六十|七十|八十|九十|一百',
 ar:'صفر|واحد|اثنان|ثلاثة|أربعة|خمسة|ستة|سبعة|ثمانية|تسعة|عشرة|أحد عشر|اثنا عشر|ثلاثة عشر|أربعة عشر|خمسة عشر|ستة عشر|سبعة عشر|ثمانية عشر|تسعة عشر|عشرون|ثلاثون|أربعون|خمسون|ستون|سبعون|ثمانون|تسعون|مئة',
 hi:'शून्य|एक|दो|तीन|चार|पाँच|छह|सात|आठ|नौ|दस|ग्यारह|बारह|तेरह|चौदह|पंद्रह|सोलह|सत्रह|अठारह|उन्नीस|बीस|तीस|चालीस|पचास|साठ|सत्तर|अस्सी|नब्बे|सौ'
};
const BASIC_SOUNDS={
 fr:'ou~/u/~roue|oi~/wa/~moi|ch~/ʃ/~chat|eau~/o/~eau|au~/o/~chaud|on~/ɔ̃/~bon|an / en~/ɑ̃/~sans|in~/ɛ̃/~vin|gn~/ɲ/~montagne|ai~/ɛ/~mais|é~/e/~été|u~/y/~lune',
 en:'sh~/ʃ/~ship|ch~/tʃ/~chair|th~/θ/~think|th~/ð/~this|ee~/iː/~see|oo~/uː/~moon|ou~/aʊ/~house|ai~/eɪ/~rain|ng~/ŋ/~sing|oa~/əʊ/~boat|ph~/f/~phone|igh~/aɪ/~night',
 it:'ch~/k/~chi|gh~/ɡ/~ghiaccio|ci~/tʃ/~ciao|gi~/dʒ/~giorno|gn~/ɲ/~gnocchi|gli~/ʎ/~figlio|sc~/ʃ/~scena|qu~/kw/~quattro|ce~/tʃ/~cena|ge~/dʒ/~gelato|zz~/ts/~pizza|rr~/rː/~terra',
 ru:'ша~/ʂa/~шапка|ща~/ɕːa/~щавель|ча~/tɕa/~чашка|жа~/ʐa/~жара|я~/ja/~яблоко|ю~/ju/~юг|ё~/jo/~ёлка|й~/j/~йогурт|ы~/ɨ/~рыба|жи~/ʐɨ/~жизнь',
 es:'ch~/tʃ/~chico|ñ~/ɲ/~niño|ll~/ʝ/~llave|rr~/r/~perro|j~/x/~jardín|qu~/k/~queso|gue~/ɡe/~guerra|güe~/ɡwe/~vergüenza|h~∅~hola|z~/θ/ (Spain)~zapato',
 de:'sch~/ʃ/~Schule|ch~/ç/~ich|ch~/x/~Buch|ei~/aɪ/~Eis|ie~/iː/~Liebe|eu~/ɔʏ/~heute|au~/aʊ/~Haus|sp~/ʃp/~Sport|st~/ʃt/~Straße|pf~/pf/~Pferd|ü~/yː/~Tür|ö~/øː/~schön',
 pt:'nh~/ɲ/~ninho|lh~/ʎ/~filho|ch~/ʃ/~chá|ão~/ɐ̃w̃/~pão|rr~/ʁ/~carro|qu~/k/~que|ç~/s/~coração|ou~/o/~ouro|ei~/ɐj/~leite|j~/ʒ/~janela',
 zh:'mā~1 · high~妈|má~2 · rising~麻|mǎ~3 · low/dipping~马|mà~4 · falling~骂|ma~neutral~吗|zh~retroflex~知|ch~aspirated~吃|sh~retroflex~诗|x~/ɕ/~西|q~aspirated~七',
 ar:'بَ~ba~بَاب|بِ~bi~بِنْت|بُ~bu~بُرْج|تَ~ta~تَاج|مَ~ma~مَاء|سَ~sa~سَمَك|شَ~sha~شَمْس|خَ~kha~خُبْز|عَ~ʿa~عَيْن|قَ~qa~قَلَم',
 hi:'क~ka~कमल|का~kā~काम|कि~ki~किताब|की~kī~कीमत|कु~ku~कुत्ता|के~ke~केला|को~ko~कोना|ख~kha~खाना|च~cha~चाय|श~sha~शहर'
};
function basicRows(){return basicMode==='numbers'?BASIC_NUMBERS[state.target].split('|').map((x,i)=>[String(NUMBER_VALUES[i]),x,x]):BASIC_SOUNDS[state.target].split('|').map(r=>r.split('~'))}
function showBasics(mode=basicMode,p=0){stopVoice();active=null;basicMode=mode;basicPage=p;const rows=basicRows(),pages=Math.ceil(rows.length/6),visible=rows.slice(p*6,p*6+6);render('<div class="lesson-shell stack"><button class="ghost" onclick="home()">← '+l('back')+'</button>'+headline(lex('Foundations','Le basi','Основы'),lex('Letters, sounds and numbers.','Lettere, suoni e numeri.','Буквы, звуки, числа.'))+'<div class="scope-row"><button class="secondary" onclick="showAlphabet()">'+l('alphabet')+'</button><button class="secondary '+(mode==='numbers'?'selected':'')+'" onclick="showBasics(\'numbers\')">'+lex('Numbers','Numeri','Числа')+'</button><button class="secondary '+(mode==='sounds'?'selected':'')+'" onclick="showBasics(\'sounds\')">'+lex('Sounds','Suoni','Звуки')+'</button></div><p class="muted small">'+(mode==='numbers'?lex('Tap a number to hear it.','Tocca un numero per ascoltarlo.','Нажми на число, чтобы услышать его.'):lex('Tap an example to hear the sound in a word. Pronunciation can vary by accent.','Tocca un esempio per ascoltare il suono. La pronuncia può variare.','Нажми на пример, чтобы услышать звук в слове. Произношение зависит от акцента.'))+'</p><div class="basic-grid">'+visible.map((row,j)=>'<button class="basic-tile" onclick="speakBasic('+(p*6+j)+')"><strong dir="auto">'+esc(row[0])+'</strong><span dir="auto">'+esc(row[1])+'</span>'+(mode==='sounds'?'<small dir="auto">'+esc(row[2])+'</small>':'')+'<i>♪</i></button>').join('')+'</div><div class="between"><button class="ghost" onclick="showBasics(basicMode,'+Math.max(0,p-1)+')" '+(p===0?'disabled':'')+'>‹</button><small>'+(p+1)+' / '+pages+'</small><button class="ghost" onclick="showBasics(basicMode,'+Math.min(pages-1,p+1)+')" '+(p===pages-1?'disabled':'')+'>›</button></div><button class="primary full" onclick="startBasicQuiz()">'+lex('Listen and identify','Ascolta e riconosci','Послушай и найди')+' →</button></div>','basics')}
function speakBasic(j){speak(basicRows()[j][2])}
function startBasicQuiz(){basicQuiz=shuffle(basicRows().map((_,j)=>j)).slice(0,10);basicIndex=basicScore=0;showBasicQuestion()}
function showBasicQuestion(){basicLocked=false;const rows=basicRows(),answer=basicQuiz[basicIndex];const opts=shuffle([answer,...shuffle(rows.map((_,j)=>j).filter(j=>j!==answer)).slice(0,3)]);render('<div class="lesson-shell stack"><button class="ghost" onclick="showBasics(basicMode,basicPage)">← '+l('back')+'</button>'+bar(basicIndex,basicQuiz.length)+'<h2>'+lex('What do you hear?','Cosa senti?','Что ты слышишь?')+'</h2><button class="primary full" onclick="speakBasic('+answer+')">🔊 '+l('listen')+'</button><div class="grid">'+opts.map(j=>'<button class="choice" data-basic="'+j+'" onclick="answerBasic('+j+')">'+esc(rows[j][0])+(basicMode==='sounds'?' · '+esc(rows[j][2]):'')+'</button>').join('')+'</div><p id="basicfeedback" aria-live="polite"></p><button id="basicnext" class="primary hidden" onclick="nextBasic()">'+l('next')+'</button></div>','basicquiz')}
function answerBasic(j){if(basicLocked)return;basicLocked=true;const a=basicQuiz[basicIndex],ok=j===a;state.answers++;playSound(ok?'correct':'wrong');if(ok){state.correct++;basicScore++;xp(3)}save();document.querySelectorAll('[data-basic]').forEach(b=>{b.disabled=true;if(+b.dataset.basic===a)b.classList.add('good');else if(+b.dataset.basic===j)b.classList.add('bad')});$('basicfeedback').textContent=l(ok?'correct':'wrong')+' · '+basicRows()[a][0]+' '+basicRows()[a][2];$('basicnext').classList.remove('hidden')}
function nextBasic(){if(!basicLocked)return;if(++basicIndex>=basicQuiz.length){finishScreen('basictest',basicScore,basicQuiz.length);return}showBasicQuestion()}

/* Local sound effects, original simple tones; voice choice uses installed voices. */
state.sounds=state.sounds!==false;state.voiceChoices=state.voiceChoices||{};
let audioEngine=null;
function playSound(kind='tap'){
 if(!state.sounds)return;
 try{const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)return;audioEngine ||=new Audio();const ctx=audioEngine;if(ctx.state==='suspended'||ctx.state==='interrupted')ctx.resume().catch(()=>{});
 const patterns={tap:[[72,0,.065,.045]],correct:[[72,0,.24,.14],[76,.095,.35,.13],[79,.19,.44,.12]],wrong:[[55,0,.20,.055],[53,.12,.19,.045]],complete:[[60,0,.34,.12],[64,.14,.34,.12],[67,.28,.40,.12],[72,.42,.8,.11],[67,.42,.8,.07],[64,.42,.8,.07]],perfect:[[60,0,.28,.10],[64,.12,.28,.12],[67,.24,.32,.13],[72,.36,.33,.13],[74,.58,.34,.12],[76,.8,.42,.14],[79,1.02,.85,.14],[72,1.02,.85,.09],[67,1.02,.85,.08],[60,1.02,.85,.08]]};
 const at=ctx.currentTime+.018;for(const [midi,delay,duration,volume] of patterns[kind]||patterns.tap){const start=at+delay;for(const [harmonic,amp] of [[1,1],[2,.18],[3,.055]]){const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';osc.frequency.value=440*2**((midi-69)/12)*harmonic;gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(volume*amp,start+.012);gain.gain.exponentialRampToValueAtTime(.0001,start+duration);osc.connect(gain);gain.connect(ctx.destination);osc.start(start);osc.stop(start+duration+.01)}}}
 catch{}
}
document.addEventListener?.('click',e=>{const b=e.target.closest?.('button');if(b&&!b.disabled&&!b.matches('[data-choice], [data-alpha], [data-read], #qnext, #alphanext, #readnext')&&!/checkAnswer|matchRight|learnNext|speak|playSound|nextQuestion|toggleSounds|alphaAnswer|readAnswer/.test(b.getAttribute('onclick')||''))playSound('tap')},{capture:true});
function matchingVoices(code){if(!('speechSynthesis' in window))return [];const locale=lang(code)[3].toLowerCase(),all=speechSynthesis.getVoices();return all.filter(v=>v.lang.toLowerCase().split('-')[0]===locale.split('-')[0]&&!/^(bad news|bahh|bells|boing|bubbles|cellos|good news|jester|junior|organ|ralph|superstar|trinoids|whisper|wobble|zarvox|albert|fred)(?:\s|$)/i.test(v.name)).sort((a,b)=>{const rank=v=>(/natural|neural|premium|enhanced|siri/i.test(v.name)?200:/google/i.test(v.name)?100:0)+(v.lang.toLowerCase()===locale?10:0)+(v.default?2:0);return rank(b)-rank(a)})}
function speak(str,code=state.target,slow=false){if(!('speechSynthesis' in window)){toast(l('noSpeech'));return}if(!str)return;speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(String(str).normalize('NFC').trim());u.lang=lang(code)[3];u.rate=slow?.83:1;u.pitch=1;const list=matchingVoices(code),chosen=list.find(v=>v.voiceURI===state.voiceChoices[code])||list[0];if(chosen){u.voice=chosen;u.lang=chosen.lang}u.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))toast(l('voiceMissing'))};speechSynthesis.speak(u)}
function toggleSounds(){state.sounds=!state.sounds;save();if(state.sounds)playSound('correct');showAudioSettings()}
function setLearningVoice(index){const voice=matchingVoices(state.target)[Number(index)];if(voice)state.voiceChoices[state.target]=voice.voiceURI;else delete state.voiceChoices[state.target];save();showAudioSettings()}
function testLearningVoice(){const c=availableCourse().find(c=>c.id==='greetings')||availableCourse()[0];if(c)speak(t(c.items[0])+' '+t(c.items[1])+' '+t(c.items[4]))}
function showAudioSettings(){const voices=matchingVoices(state.target);render('<div class="lesson-shell stack"><button class="ghost" onclick="showSettings()">← '+l('back')+'</button>'+headline(lex('Voice & sound','Voce e suoni','Голос и звуки'),esc(displayLang(state.target)))+'<div class="card stack"><h2>'+lex('Pronunciation voice','Voce di pronuncia','Голос озвучки')+'</h2><select class="lang-select" id="voice-select" onchange="setLearningVoice(this.value)"><option value="-1" '+(!state.voiceChoices[state.target]?'selected':'')+'>'+lex('Automatic · natural voice preferred','Automatico · voce naturale preferita','Автоматически · предпочтение естественному голосу')+'</option>'+voices.map((v,j)=>'<option value="'+j+'" '+(v.voiceURI===state.voiceChoices[state.target]?'selected':'')+'>'+esc(v.name+' · '+v.lang)+'</option>').join('')+'</select><button class="secondary" onclick="testLearningVoice()">🔊 '+lex('Listen to sample','Ascolta un esempio','Прослушать образец')+'</button><p class="muted small">'+lex('Available voices depend on the device. Install enhanced voices in system settings for better quality.','Le voci disponibili dipendono dal dispositivo. Installa voci migliorate nelle impostazioni di sistema.','Доступные голоса зависят от устройства. В настройках системы можно установить улучшенные голоса.')+'</p></div><div class="card between"><div><strong>'+lex('Sound effects','Effetti sonori','Звуковые эффекты')+'</strong><p class="muted small">'+lex('Buttons, answers and celebrations','Pulsanti, risposte e risultati','Кнопки, ответы и победы')+'</p></div><button class="secondary" onclick="toggleSounds()">'+(state.sounds?'✓ '+lex('On','Attivi','Включены'):lex('Off','Disattivi','Выключены'))+'</button></div><button class="ghost" onclick="playSound(\'perfect\')">♫ '+lex('Play victory sound','Ascolta il suono della vittoria','Прослушать звук победы')+'</button></div>','audio')}

/* Theme paths: five content units where authored; otherwise small vocabulary batches
   plus listening, speaking and mastery. All progress stays on the learner's device. */
const PATH_COPY={
 parts:['Part','Parte','Часть','Parte','Partie','Teil','Parte','第','الجزء','भाग'],
 listening:['Listening lab','Laboratorio di ascolto','Лаборатория слуха','Laboratorio de escucha','Atelier d’écoute','Hörlabor','Laboratório de escuta','听力练习','مختبر الاستماع','श्रवण अभ्यास'],
 discussion:['Open discussion','Conversazione libera','Свободная дискуссия','Conversación libre','Discussion libre','Freies Gespräch','Conversa livre','自由讨论','نقاش مفتوح','खुली बातचीत'],
 answerOut:['Answer in your own words','Rispondi con parole tue','Ответь своими словами','Responde con tus propias palabras','Répondez avec vos propres mots','Antworte in eigenen Worten','Responda com suas próprias palavras','用自己的话回答','أجب بكلماتك الخاصة','अपने शब्दों में उत्तर दें'],
 answered:['I answered','Ho risposto','Я ответил(а)','He respondido','J’ai répondu','Ich habe geantwortet','Respondi','我已回答','أجبت','मैंने उत्तर दिया'],
 speaking:['Speak out loud','Parla ad alta voce','Говорим вслух','Habla en voz alta','Parlez à voix haute','Laut sprechen','Fale em voz alta','大声说','تحدث بصوت عالٍ','ज़ोर से बोलें'],
 mastery:['Mastery challenge','Sfida finale','Финальный тест','Reto final','Défi final','Abschlusstest','Desafio final','掌握挑战','التحدي النهائي','अंतिम चुनौती'],
 dialogue:['Real-life replies','Risposte nella vita reale','Живой диалог','Respuestas reales','Réponses en situation','Antworten im Alltag','Respostas reais','情景对话','ردود واقعية','वास्तविक बातचीत'],
 lessons:['lessons','lezioni','уроков','lecciones','leçons','Lektionen','lições','节课','دروس','पाठ'],
 completed:['Completed','Completato','Завершено','Completado','Terminé','Abgeschlossen','Concluído','已完成','مكتمل','पूरा'],
 due:['Memory garden','Giardino della memoria','Сад памяти','Jardín de memoria','Jardin de mémoire','Gedächtnisgarten','Jardim da memória','记忆花园','حديقة الذاكرة','स्मृति उद्यान'],
 dueNow:['Ready to review','Da ripassare','Пора повторить','Listas para repasar','À réviser','Jetzt wiederholen','Prontas para revisão','待复习','جاهزة للمراجعة','दोहराने के लिए तैयार'],
 notDue:['Come back when your words are due.','Torna quando sarà ora di ripassare.','Возвращайся, когда придёт время повторения.','Vuelve cuando toque repasar.','Revenez le moment venu.','Komm zum nächsten Wiederholtermin zurück.','Volte na hora da revisão.','到复习时间再来。','عُد عند موعد المراجعة.','दोहराने का समय होने पर लौटें।'],
 reply:['Choose the natural reply','Scegli la risposta naturale','Выбери естественный ответ','Elige la respuesta natural','Choisissez la réponse naturelle','Wähle die passende Antwort','Escolha a resposta natural','选择自然的回答','اختر الرد المناسب','स्वाभाविक उत्तर चुनें'],
 preview:['Quick warm-up','Riscaldamento','Разминка','Calentamiento','Échauffement','Aufwärmen','Aquecimento','热身','إحماء','अभ्यास से पहले'],
 cards:['New expressions','Nuove espressioni','Новые выражения','Expresiones nuevas','Nouvelles expressions','Neue Ausdrücke','Novas expressões','新表达','عبارات جديدة','नए भाव'],
};
function pathText(k){return PATH_COPY[k][LANGS.findIndex(a=>a[0]===state.base)]||PATH_COPY[k][0]}
function groupTitle(g){return g.names?.[state.base]||g.names?.en||g.label||pathText(g.type)}
function pathGroups(c){
 const named=LESSON_GROUPS[c.id];
 const group=named?named.map(g=>({...g,type:'content'})):Array.from({length:Math.max(2,Math.ceil(c.items.length/5))},(_,j,arr)=>null);
 if(!named){const count=group.length,size=Math.ceil(c.items.length/count);group.splice(0,group.length,...Array.from({length:count},(_,j)=>({id:'part'+(j+1),type:'content',label:pathText('parts')+' '+(j+1),items:c.items.slice(j*size,(j+1)*size)})).filter(g=>g.items.length));}
 // Real-life dialogue is available only for themes with hand-authored response pairs.
 group.push({id:'listen',type:'listening',items:c.items},{id:'speak',type:'speaking',items:c.items},{id:'master',type:'mastery',items:c.items});
 if(c.conversation)group.push({id:'discussion',type:'discussion',items:c.items.filter(i=>/[?？؟]$/.test(i.text.en))});
 if(DIALOGUES[c.id])group.push({id:'dialogue',type:'dialogue',items:c.items});
 return group;
}
function pathKey(c,g){return state.target+':'+c.id+'~'+g.id}
function groupProgress(c,g){
 if(g.type==='content'){const total=g.items.length*2,seen=g.items.reduce((s,i)=>s+Number(!!state.studySeen[key(i)])+Number(!!state.practiceSeen[key(i)]),0);return {seen,total,done:seen===total}}
 if(g.type==='speaking'||g.type==='discussion'){const done=!!state.done[pathKey(c,g)]?.speaking;return {seen:done?1:0,total:1,done}}
 const done=(state.pathScores?.[pathKey(c,g)]||0)>=80;return {seen:done?1:0,total:1,done}
}
function pathProgress(c){const groups=pathGroups(c);return {done:groups.filter(g=>groupProgress(c,g).done).length,total:groups.length}}
let pathParentId=null,pathPage=0;
function findTopic(id){return availableCourse().find(c=>c.id===id)}
function showPath(id,p=0){stopVoice();const c=findTopic(id);if(!c)return;active=c;pathParentId=id;const groups=pathGroups(c),pages=Math.ceil(groups.length/3);pathPage=Math.max(0,Math.min(p,pages-1));const stat=pathProgress(c);render('<div class="lesson-shell stack topic-path"><div class="between"><button class="ghost" onclick="home()">← '+l('back')+'</button><span class="tag">'+c.level+'</span></div><div class="topic-head"><div class="tile-art">'+c.icon+'</div><div><h1>'+esc(local(c.title))+'</h1></div></div>'+bar(stat.done,stat.total)+'<div class="path-rows">'+groups.slice(pathPage*3,pathPage*3+3).map((g,j)=>{const prog=groupProgress(c,g),icon={content:'📘',listening:'🎧',speaking:'🎙️',discussion:'🗣️',mastery:'🏆',dialogue:'💬'}[g.type];return '<button class="topic course-row path-row" onclick="openPathGroup(\''+id+'\',\''+g.id+'\')"><div class="tile-art">'+icon+'</div><div><h3>'+esc(groupTitle(g))+'</h3>'+(prog.done?'<small>✓ '+pathText('completed')+'</small>':'')+''+bar(prog.seen,prog.total)+'</div><span class="topic-arrow">›</span></button>'}).join('')+'</div><div class="course-pager"><button class="ghost" aria-label="'+l('prev')+'" onclick="showPath(\''+id+'\','+(pathPage-1)+')" '+(pathPage===0?'disabled':'')+'>‹</button><strong>'+(pathPage+1)+'</strong><button class="ghost" aria-label="'+l('next')+'" onclick="showPath(\''+id+'\','+(pathPage+1)+')" '+(pathPage===pages-1?'disabled':'')+'>›</button></div><button class="secondary full" onclick="previewTopic(\''+id+'\')">✦ '+pathText('preview')+'</button><button class="ghost full" onclick="showMemory()">🌱 '+pathText('due')+' · '+dueCards().length+'</button></div>','topic')}
function pathActive(c,g){return {...c,id:c.id+'~'+g.id,parentId:c.id,groupId:g.id,title:[groupTitle(g),groupTitle(g),groupTitle(g)],description:[],grammar:[],items:g.type==='speaking'?c.items.slice(0,8):g.items,extended:true}}
function openPathGroup(id,gid){const c=findTopic(id),g=c&&pathGroups(c).find(x=>x.id===gid);if(!g)return;active=pathActive(c,g);pathParentId=c.id;
 if(g.type==='content'){showLessonDetail();return}
 if(g.type==='speaking'||g.type==='discussion'){if(g.type==='discussion')active.discussion=true;startSpeaking();return}
 if(g.type==='dialogue'){startDialogue(c);return}
 const items=shuffle(c.items).slice(0,10),pool=c.items,bank=questionSet(pool);
 practiceMode=g.type==='listening'?'pathlisten':'pathmaster';
 questions=g.type==='listening'?items.map(i=>({kind:'listen',item:i,opts:choices(pool,i,state.base),answer:native(i)})):items.map(i=>bank.find(q=>q.item===i&&['reverse','cloze','type','order','dictation'].includes(q.kind))||bank.find(q=>q.item===i)||{kind:'translate',item:i,opts:choices(pool,i,state.base),answer:native(i)});
 qi=score=0;showQuestion()
}
function previewTopic(id){const c=findTopic(id);if(!c)return;active={...c,id:c.id+'~preview',parentId:c.id,groupId:'preview'};practiceMode='preview';questions=shuffle(c.items).slice(0,4).map(i=>({kind:'translate',item:i,opts:choices(c.items,i,state.base),answer:native(i)}));qi=score=0;showQuestion()}
function recordPathScore(mode,n,total){if(!active?.parentId||!['pathlisten','pathmaster','pathdialogue'].includes(mode)||!total)return;state.pathScores ||= {};const k=state.target+':'+active.id;state.pathScores[k]=Math.max(state.pathScores[k]||0,Math.round(n/total*100));save()}
function syncTopicProgress(){if(!active?.parentId)return;const c=findTopic(active.parentId);if(!c)return;const groups=pathGroups(c).filter(g=>g.type==='content');const k=state.target+':'+c.id;
 state.done[k]={...(state.done[k]||{}),study:groups.every(g=>g.items.every(i=>state.studySeen[key(i)])),practice:groups.every(g=>g.items.every(i=>state.practiceSeen[key(i)]))};save()
}
/* Spaced retrieval: one day, three days, a week, two weeks, a month.
   A wrong answer brings the card back today. */
const MEMORY_INTERVALS=[1,3,7,14,30];
state.memory ||= {};
function scheduleMemory(i,ok){if(!i)return;const k=key(i),old=state.memory[k],now=Date.now();if(ok&&old&&old.due>now)return;
 const step=ok?Math.min((old?.step??-1)+1,MEMORY_INTERVALS.length-1): -1;
 state.memory[k]={step,due:ok?now+MEMORY_INTERVALS[step]*86400000:now};save()
}
function dueCards(){return Review240.list('memory')}
function showMemory(){stopVoice();active=null;const due=dueCards(),total=allItems().filter(i=>state.memory[key(i)]).length;render('<div class="lesson-shell card stack result-center memory-garden"><button class="ghost" onclick="home()">← '+l('back')+'</button><div class="garden-art">🌱 '+avatarArt(state.avatar,state.gear,'big')+' 🌿</div><h1>'+pathText('due')+'</h1><p class="stat">'+due.length+'</p><p>'+pathText('dueNow')+'</p>'+(due.length?'<button class="primary full" onclick="startMemory()">'+l('review')+' →</button>':'<p class="muted">'+pathText('notDue')+'</p>')+'</div>','memory')}
function startMemory(){const items=Review240.list('memory',10);if(!items.length){showMemory();return}active=null;const pool=[...items,...allItems().filter(i=>!items.includes(i)).slice(0,Math.max(0,4-items.length))];questions=items.map((i,j)=>j%2?{kind:'reverse',item:i,opts:choices(pool,i,state.target),answer:t(i)}:{kind:'listen',item:i,opts:choices(pool,i,state.base),answer:native(i)});practiceMode='memory';qi=score=0;showQuestion()}
/* Hand-written dialogue prompts and non-competing replies selected from the lesson. */
const DIALOGUES={
 greetings:[
 ['How are you?','I am fine, thank you.',['See you tomorrow!','Good night!','Thank you very much.']],
 ['Thank you very much.',"You're welcome.",['Good night!','Good afternoon!','I\'m a little tired.']],
 ["I'm sorry.",'No problem.',['Good morning!','See you tomorrow!','Good night!']]
 ],
 introductions:[
 ['What is your name?','My name is Anna.',['I am from Italy.','I speak English.','I am learning a language.']],
 ['Where are you from?','I am from Italy.',['My name is Anna.','Nice to meet you.','I speak English.']],
 ['What languages do you speak?','I speak English.',['My name is Anna.','I live in Rome.','I grew up in Spain.']],
 ['What do you enjoy doing?','I enjoy listening to music.',['I am from Italy.','My name is Anna.','I speak English.']]
 ],
 travel:[
 ['How far is the hotel?', "It's a five-minute walk.",['One single ticket, please.','My phone battery is dead.','Thank you for your help.']],
 ['Could you show me on the map?','Turn right at the traffic lights.',['I need a return ticket.','My phone battery is dead.','One single ticket, please.']]
 ],
 workmeeting:[
 ['Shall we get started?','Here is what we need to achieve today.',['I\'ll circulate the minutes by tomorrow.','Can we set a realistic deadline?','Who will take responsibility for this?']],
 ['Are we all agreed?','I agree with your suggestion.',['Could you clarify your point?','I\'ll send a summary later.','Has everyone received the agenda?']]
 ]
};
function startDialogue(c){const get=s=>c.items.find(i=>i.text.en===s);questions=DIALOGUES[c.id].map(([prompt,answer,distractors])=>{const p=get(prompt),a=get(answer),ds=distractors.map(get);if(!p||!a||ds.some(i=>!i))return null;return {kind:'dialogue',item:a,prompt:p,opts:shuffle([a,...ds].map(i=>t(i))),answer:t(a)}}).filter(Boolean);if(!questions.length){showPath(c.id,pathPage);return}practiceMode='pathdialogue';qi=score=0;showQuestion()}
function hearDialogue(){const q=questions[qi];if(q?.prompt)speak(t(q.prompt))}

$('brand').onclick=showWelcome;
showWelcome();
if('serviceWorker' in navigator&&location.protocol!=='file:')window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(console.warn));
