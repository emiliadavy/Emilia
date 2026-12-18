/* Original interface translations: ES | FR | DE | PT-BR | ZH-Hans | AR | HI. */
const EXTRA_CODES=['es','fr','de','pt','zh','ar','hi'];
const EXTRA_UI=Object.fromEntries(EXTRA_CODES.map(c=>[c,{}]));
const EXTRA_COPY={};
function addTranslations(raw,dest){for(const line of raw.trim().split('\n')){const [key,...vals]=line.split('|');if(vals.length!==7)throw Error('Missing translation: '+key);if(dest===EXTRA_UI)EXTRA_CODES.forEach((c,j)=>dest[c][key]=vals[j]);else dest[key]=Object.fromEntries(EXTRA_CODES.map((c,j)=>[c,vals[j]]));}}
addTranslations(`
learn|Aprender|Apprendre|Lernen|Aprender|学习|تعلّم|सीखें
words|Vocabulario|Vocabulaire|Wortschatz|Vocabulário|词汇|المفردات|शब्दावली
progress|Progreso|Progrès|Fortschritt|Progresso|进度|التقدّم|प्रगति
settings|Ajustes|Paramètres|Einstellungen|Configurações|设置|الإعدادات|सेटिंग्स
welcome|Tu camino hacia la fluidez|Votre chemin vers la fluidité|Dein Weg zum flüssigen Sprechen|Seu caminho para a fluência|开启流利表达之旅|طريقك إلى الطلاقة|धाराप्रवाह बोलने की राह
subtitle|Elige un idioma, nivel y tema. Aprende y practica.|Choisissez une langue, un niveau et un thème. Apprenez puis entraînez-vous.|Wähle Sprache, Niveau und Thema. Lerne und übe.|Escolha idioma, nível e tema. Aprenda e pratique.|选择语言、级别和主题，先学习再练习。|اختر اللغة والمستوى والموضوع. تعلّم ثم تدرّب.|भाषा, स्तर और विषय चुनें। पहले सीखें, फिर अभ्यास करें।
base|Hablo|Je parle|Ich spreche|Eu falo|我会说|أتحدث|मैं बोलता/बोलती हूँ
target|Quiero aprender|Je veux apprendre|Ich möchte lernen|Quero aprender|我想学习|أريد تعلّم|मैं सीखना चाहता/चाहती हूँ
level|Mi nivel|Mon niveau|Mein Niveau|Meu nível|我的水平|مستواي|मेरा स्तर
choose|Elegir curso|Choisir le cours|Kurs wählen|Escolher curso|选择课程|اختر الدورة|कोर्स चुनें
start|Empezar a aprender|Commencer à apprendre|Jetzt lernen|Começar a aprender|开始学习|ابدأ التعلّم|सीखना शुरू करें
change|Cambiar curso|Changer de cours|Kurs wechseln|Mudar de curso|切换课程|غيّر الدورة|कोर्स बदलें
topics|Temas del curso|Thèmes du cours|Kursthemen|Temas do curso|课程主题|مواضيع الدورة|कोर्स के विषय
all|Todos|Tous|Alle|Todos|全部|الكل|सभी
continue|Continuar|Continuer|Weiter|Continuar|继续|تابع|जारी रखें
back|Volver|Retour|Zurück|Voltar|返回|رجوع|वापस
exit|Salir de la lección|Quitter la leçon|Lektion verlassen|Sair da lição|退出课程|اخرج من الدرس|पाठ छोड़ें
study|Estudiar|Étudier|Lernen|Estudar|学习|دراسة|अध्ययन
studyDesc|Tarjetas ilustradas con traducción y audio|Cartes illustrées avec traduction et audio|Bildkarten mit Übersetzung und Aussprache|Cartões ilustrados com tradução e áudio|带图片、翻译和发音的卡片|بطاقات مصوّرة مع ترجمة ونطق|चित्र, अनुवाद और उच्चारण वाले कार्ड
practice|Practicar|S’entraîner|Üben|Praticar|练习|تدرّب|अभ्यास
practiceDesc|Traducción, escucha, huecos y orden|Traduction, écoute, mots manquants et ordre|Übersetzen, hören, Lücken und Satzbau|Tradução, escuta, lacunas e ordem|翻译、听力、填空和排序|ترجمة واستماع وفراغات وترتيب|अनुवाद, सुनना, रिक्त स्थान और क्रम
match|Emparejar|Associer|Zuordnen|Associar|配对|مطابقة|जोड़े मिलाएँ
matchDesc|Empareja palabras y significados|Associez mots et significations|Wörter und Bedeutungen zuordnen|Associe palavras e significados|匹配单词和含义|طابق الكلمات ومعانيها|शब्द और अर्थ मिलाएँ
reading|Lectura|Lecture|Lesen|Leitura|阅读|قراءة|पठन
readingDesc|Texto breve, audio y preguntas|Texte court, audio et questions|Kurztext, Audio und Fragen|Texto curto, áudio e perguntas|短文、音频和问题|نص قصير وصوت وأسئلة|छोटा पाठ, ऑडियो और सवाल
speaking|Hablar|Parler|Sprechen|Falar|口语|محادثة|बोलना
speakingDesc|Escucha, repite y graba tu voz|Écoutez, répétez et enregistrez votre voix|Hören, nachsprechen und aufnehmen|Ouça, repita e grave sua voz|听、跟读并录音|استمع وكرّر وسجّل صوتك|सुनें, दोहराएँ और रिकॉर्ड करें
review|Repaso|Révision|Wiederholen|Revisão|复习|مراجعة|दोहराएँ
reviewDesc|Repasa las palabras difíciles|Révisez les mots difficiles|Schwierige Wörter wiederholen|Revise palavras difíceis|复习难词|راجع الكلمات الصعبة|कठिन शब्द दोहराएँ
listen|Escuchar|Écouter|Anhören|Ouvir|听一听|استمع|सुनें
listenSlow|Despacio|Lentement|Langsam|Devagar|慢速|ببطء|धीरे
next|Siguiente|Suivant|Weiter|Próximo|下一步|التالي|अगला
prev|Anterior|Précédent|Zurück|Anterior|上一步|السابق|पिछला
check|Comprobar|Vérifier|Prüfen|Verificar|检查|تحقّق|जाँचें
correct|¡Correcto!|Bravo !|Richtig!|Correto!|答对了！|صحيح!|सही!
wrong|Casi|Pas tout à fait|Nicht ganz|Quase|再试试|ليس تمامًا|फिर कोशिश करें
rightAnswer|Respuesta correcta|Bonne réponse|Richtige Antwort|Resposta correta|正确答案|الإجابة الصحيحة|सही उत्तर
type|Escribe la traducción|Écrivez la traduction|Schreibe die Übersetzung|Digite a tradução|输入翻译|اكتب الترجمة|अनुवाद लिखें
translate|Elige la traducción|Choisissez la traduction|Wähle die Übersetzung|Escolha a tradução|选择翻译|اختر الترجمة|अनुवाद चुनें
translateTo|Traduce al idioma que estudias|Traduisez dans la langue étudiée|Übersetze in die Zielsprache|Traduza para o idioma estudado|翻译成目标语言|ترجم إلى اللغة التي تتعلّمها|सीखी जा रही भाषा में अनुवाद करें
cloze|Completa el hueco|Complétez le blanc|Fülle die Lücke|Complete a lacuna|填空|أكمل الفراغ|खाली स्थान भरें
order|Ordena la frase|Remettez la phrase en ordre|Ordne den Satz|Ordene a frase|排列句子|رتّب الجملة|वाक्य क्रम में लगाएँ
hear|Escucha y elige el significado|Écoutez et choisissez le sens|Höre und wähle die Bedeutung|Ouça e escolha o significado|听音选义|استمع واختر المعنى|सुनें और अर्थ चुनें
matchPrompt|Une cada palabra con su traducción|Reliez chaque mot à sa traduction|Ordne jedem Wort seine Übersetzung zu|Associe cada palavra à sua tradução|将单词与翻译配对|طابق كل كلمة بترجمتها|हर शब्द को उसके अनुवाद से मिलाएँ
pick|Elige una respuesta|Choisissez une réponse|Wähle eine Antwort|Escolha uma resposta|选择答案|اختر إجابة|उत्तर चुनें
reveal|Mostrar traducción|Afficher la traduction|Übersetzung anzeigen|Mostrar tradução|显示翻译|أظهر الترجمة|अनुवाद दिखाएँ
hide|Ocultar traducción|Masquer la traduction|Übersetzung ausblenden|Ocultar tradução|隐藏翻译|أخفِ الترجمة|अनुवाद छिपाएँ
record|Grabar voz|Enregistrer la voix|Stimme aufnehmen|Gravar voz|录音|سجّل صوتك|आवाज़ रिकॉर्ड करें
stop|Detener|Arrêter|Stoppen|Parar|停止|توقّف|रोकें
playback|Escucha tu grabación y compárala|Réécoutez votre enregistrement et comparez|Höre deine Aufnahme an und vergleiche|Ouça sua gravação e compare|回听录音并对比|استمع إلى تسجيلك وقارنه|रिकॉर्डिंग सुनें और तुलना करें
recordInfo|La grabación queda en el dispositivo. Sin evaluación automática.|Enregistrement local, sans évaluation automatique.|Aufnahme bleibt auf dem Gerät. Keine automatische Bewertung.|Gravação local, sem avaliação automática.|录音仅保存在设备上，不自动评分。|يبقى التسجيل على جهازك دون تقييم آلي.|रिकॉर्डिंग डिवाइस पर रहती है, स्वतः मूल्यांकन नहीं होता।
micError|Permite el acceso al micrófono.|Autorisez l’accès au microphone.|Erlaube den Mikrofonzugriff.|Permita acesso ao microfone.|请允许麦克风访问。|اسمح بالوصول إلى الميكروفون.|माइक्रोफ़ोन की अनुमति दें।
noSpeech|Audio no disponible en este navegador.|Synthèse vocale indisponible.|Sprachausgabe nicht verfügbar.|Síntese de voz indisponível.|浏览器不支持语音。|النطق الصوتي غير متاح.|इस ब्राउज़र में आवाज़ उपलब्ध नहीं है।
voiceMissing|Instala una voz para este idioma.|Installez une voix pour cette langue.|Installiere eine Stimme für diese Sprache.|Instale uma voz para este idioma.|请安装此语言的语音。|ثبّت صوتًا لهذه اللغة.|इस भाषा की आवाज़ इंस्टॉल करें।
complete|¡Buen trabajo!|Excellent travail !|Gut gemacht!|Muito bem!|太棒了！|أحسنت!|बहुत बढ़िया!
done|Completado|Terminé|Abgeschlossen|Concluído|已完成|مكتمل|पूरा हुआ
finish|Terminar|Terminer|Beenden|Concluir|完成|إنهاء|समाप्त करें
lesson|Lección|Leçon|Lektion|Lição|课|درس|पाठ
items|tarjetas|cartes|Karten|cartões|张卡片|بطاقات|कार्ड
activities|actividades|activités|Übungen|atividades|种练习|تمارين|अभ्यास
today|Hoy|Aujourd’hui|Heute|Hoje|今天|اليوم|आज
days|Días activos|Jours actifs|Aktive Tage|Dias ativos|活跃天数|أيام نشطة|सक्रिय दिन
completed|Temas estudiados|Thèmes étudiés|Gelernte Themen|Temas estudados|已学主题|مواضيع مدروسة|सीखे गए विषय
accuracy|Precisión|Précision|Genauigkeit|Precisão|准确率|الدقة|सटीकता
empty|Aún no hay palabras. ¡Empieza una lección!|Aucun mot. Commencez une leçon !|Noch keine Wörter. Starte eine Lektion!|Nenhuma palavra. Comece uma lição!|还没有单词，开始学习吧！|لا كلمات بعد. ابدأ درسًا!|अभी शब्द नहीं हैं। पाठ शुरू करें!
saved|Palabras estudiadas|Mots étudiés|Gelernte Wörter|Palavras estudadas|已学单词|كلمات مدروسة|सीखे गए शब्द
search|Buscar una palabra o traducción|Chercher un mot ou une traduction|Wort oder Übersetzung suchen|Buscar palavra ou tradução|搜索单词或翻译|ابحث عن كلمة أو ترجمة|शब्द या अनुवाद खोजें
alphabet|Alfabeto y escritura|Alphabet et écriture|Alphabet und Schrift|Alfabeto e escrita|字母与文字|الأبجدية والكتابة|वर्णमाला और लिपि
alphabetDesc|Letras, signos y sonidos|Lettres, signes et sons|Buchstaben, Zeichen und Laute|Letras, sinais e sons|字母、字符与读音|حروف ورموز وأصوات|अक्षर, चिह्न और ध्वनियाँ
alphabetHint|Toca los signos para escucharlos.|Touchez les caractères pour les écouter.|Tippe auf Zeichen, um sie zu hören.|Toque nos caracteres para ouvir.|点击字符听读音。|اضغط على الرموز لسماعها.|ध्वनि सुनने के लिए अक्षर छुएँ।
alphabetPractice|Elige el signo que oyes|Choisissez le signe entendu|Wähle das gehörte Zeichen|Escolha o sinal que ouviu|选择听到的字符|اختر الرمز الذي تسمعه|सुना हुआ अक्षर चुनें
course|Curso|Cours|Kurs|Curso|课程|الدورة|कोर्स
text|Lee el texto breve|Lisez le texte court|Lies den Kurztext|Leia o texto curto|阅读短文|اقرأ النص القصير|छोटा पाठ पढ़ें
textHelp|Muestra la traducción después de leer.|Affichez la traduction après lecture.|Zeige die Übersetzung nach dem Lesen.|Mostre a tradução após ler.|阅读后查看翻译。|أظهر الترجمة بعد القراءة.|पढ़ने के बाद अनुवाद देखें।
question|¿Qué frase aparece?|Quelle phrase apparaît ?|Welcher Satz steht im Text?|Qual frase aparece?|哪句话出现在文中？|أي جملة وردت؟|कौन सा वाक्य पाठ में है?
questionMeaning|Elige el significado de la frase|Choisissez le sens de la phrase|Wähle die Bedeutung des Satzes|Escolha o significado da frase|选择句子含义|اختر معنى العبارة|वाक्य का अर्थ चुनें
retry|Reintentar|Réessayer|Erneut versuchen|Tentar novamente|重试|أعد المحاولة|फिर कोशिश करें
skip|Omitir|Passer|Überspringen|Pular|跳过|تخطّ|छोड़ें
mode|Modo|Mode|Modus|Modo|模式|الوضع|मोड
daily|Tu objetivo diario|Votre objectif quotidien|Dein Tagesziel|Sua meta diária|每日目标|هدفك اليومي|दैनिक लक्ष्य
remember|Lo recuerdo|Je m’en souviens|Gewusst|Lembrei|记住了|تذكّرت|याद है
again|Repasar luego|Revoir plus tard|Später wiederholen|Revisar depois|稍后复习|راجع لاحقًا|बाद में दोहराएँ
noReview|No hay palabras para repasar.|Aucun mot à réviser.|Keine Wörter zum Wiederholen.|Nenhuma palavra para revisar.|没有待复习的单词。|لا كلمات للمراجعة.|दोहराने के लिए शब्द नहीं हैं।
levelHint|Cinco niveles, de básico a avanzado.|Cinq niveaux, de débutant à avancé.|Fünf Niveaus, von Grundlagen bis fortgeschritten.|Cinco níveis, do básico ao avançado.|从入门到高级的五个级别。|خمسة مستويات من المبتدئ إلى المتقدم.|शुरुआत से उन्नत तक पाँच स्तर।
limited|Curso en desarrollo.|Cours en développement.|Kurs in Entwicklung.|Curso em desenvolvimento.|课程持续更新中。|الدورة قيد التطوير.|कोर्स विकसित हो रहा है।
install|iPhone: Safari → Compartir → Añadir a inicio.|iPhone : Safari → Partager → Sur l’écran d’accueil.|iPhone: Safari → Teilen → Zum Home-Bildschirm.|iPhone: Safari → Compartilhar → Adicionar à Tela de Início.|iPhone：Safari → 分享 → 添加到主屏幕。|iPhone: Safari ← مشاركة ← إضافة إلى الشاشة الرئيسية.|iPhone: Safari → शेयर → होम स्क्रीन में जोड़ें।
settingsIntro|El idioma de la interfaz sigue tu idioma de partida.|L’interface suit votre langue de départ.|Die Oberfläche folgt deiner Ausgangssprache.|A interface segue seu idioma de origem.|界面使用你的基础语言。|تتبع الواجهة لغتك الأساسية.|इंटरफ़ेस आपकी मूल भाषा में है।
speakPrompt|Escucha y repite en voz alta|Écoutez et répétez à voix haute|Höre zu und sprich laut nach|Ouça e repita em voz alta|听后大声跟读|استمع وكرّر بصوت عالٍ|सुनें और ज़ोर से दोहराएँ
example|Ejemplo|Exemple|Beispiel|Exemplo|示例|مثال|उदाहरण
lessonContent|Material de la lección|Contenu de la leçon|Lernmaterial|Material da lição|课程材料|محتوى الدرس|पाठ सामग्री
clear|Borrar|Effacer|Löschen|Limpar|清除|امسح|साफ़ करें
selected|Seleccionado|Sélectionné|Ausgewählt|Selecionado|已选择|محدّد|चुना गया
premium|Versión gratuita|Version gratuite|Kostenlose Lernversion|Versão gratuita|免费学习版|نسخة تعليمية مجانية|मुफ़्त अध्ययन संस्करण
native|Idioma de partida|Langue de départ|Ausgangssprache|Idioma de origem|基础语言|اللغة الأساسية|मूल भाषा
chooseLevel|Elige tu nivel|Choisissez le niveau|Wähle dein Niveau|Escolha o nível|选择级别|اختر المستوى|स्तर चुनें
units|temas|thèmes|Themen|temas|个主题|مواضيع|विषय
learnMore|Continuar curso|Continuer le cours|Kurs fortsetzen|Continuar curso|继续课程|تابع الدورة|कोर्स जारी रखें
audio|Escucha|Écoute|Hören|Escuta|听力|استماع|सुनना
typing|Escritura|Écriture|Schreiben|Escrita|书写|كتابة|लेखन
definition|Significado|Sens|Bedeutung|Significado|含义|المعنى|अर्थ
score|Respuestas correctas|Bonnes réponses|Richtige Antworten|Respostas corretas|正确答案数|إجابات صحيحة|सही उत्तर
recorded|Grabación lista|Enregistrement prêt|Aufnahme bereit|Gravação pronta|录音完成|التسجيل جاهز|रिकॉर्डिंग तैयार
self|Lo he repetido|J’ai répété|Ich habe nachgesprochen|Repeti|我已跟读|كرّرت|मैंने दोहराया
grammar|Nota lingüística|Note linguistique|Sprachhinweis|Nota linguística|语言提示|ملاحظة لغوية|भाषा संबंधी नोट
onboarding|Configura tu curso|Configurez votre cours|Richte deinen Kurs ein|Configure seu curso|设置课程|اضبط دورتك|अपना कोर्स सेट करें
menu|Inicio|Accueil|Startseite|Início|首页|الرئيسية|मुखपृष्ठ
practiceFirst|Estudia las tarjetas y después practica.|Étudiez les cartes puis entraînez-vous.|Lerne zuerst die Karten, dann übe.|Estude os cartões e depois pratique.|先学习卡片，再练习。|ادرس البطاقات ثم تدرّب.|पहले कार्ड पढ़ें, फिर अभ्यास करें।
word|Palabra|Mot|Wort|Palavra|单词|كلمة|शब्द
wrongPair|No coinciden. Intenta de nuevo.|Ce n’est pas la bonne paire. Réessayez.|Kein Paar. Versuche es erneut.|Não é um par. Tente novamente.|配对不正确，再试试。|ليسا زوجًا. حاول مجددًا.|जोड़ी सही नहीं है। फिर कोशिश करें।
checkpoint|Test Pulse|Test Pulse|Pulse-Test|Teste Pulse|Pulse 测试|اختبار Pulse|Pulse टेस्ट
streak|Días seguidos|Jours consécutifs|Tage in Folge|Dias seguidos|连续学习天数|أيام متتالية|लगातार दिन
dictation|Escribe lo que oyes|Écrivez ce que vous entendez|Schreibe, was du hörst|Escreva o que ouviu|听写|اكتب ما تسمع|जो सुनें वह लिखें
picture|Identifica la imagen|Identifiez l’image|Benenne das Bild|Identifique a imagem|看图选词|تعرّف على الصورة|चित्र पहचानें
replay|Pulse Replay|Pulse Replay|Pulse Replay|Pulse Replay|Pulse Replay|Pulse Replay|Pulse Replay
testIntro|Repasa los temas de este grupo|Révisez les thèmes de ce groupe|Wiederhole die Themen dieser Gruppe|Revise os temas deste grupo|复习本单元主题|راجع مواضيع هذه الوحدة|इस समूह के विषय दोहराएँ
replayIntro|Practica tus errores|Retravaillez vos erreurs|Übe deine Fehler|Pratique seus erros|复习错题|تدرّب على أخطائك|अपनी गलतियों का अभ्यास करें
contextual|Expresiones útiles|Expressions utiles|Nützliche Ausdrücke|Expressões úteis|实用表达|عبارات مفيدة|उपयोगी अभिव्यक्तियाँ
selfstudy|Autoestudio|Étude personnelle|Selbststudium|Estudo individual|自主学习|دراسة ذاتية|स्वाध्याय
labtest|Test de vocabulario|Test de vocabulaire|Wortschatztest|Teste de vocabulário|词汇测试|اختبار المفردات|शब्दावली टेस्ट
basictest|Test de bases|Test des bases|Grundlagentest|Teste de fundamentos|基础测试|اختبار الأساسيات|बुनियादी टेस्ट
`,EXTRA_UI);
const EXTRA_LANG_NAMES={
es:['Inglés','Italiano','Ruso','Español','Francés','Alemán','Portugués','Chino mandarín','Árabe','Hindi'],
fr:['Anglais','Italien','Russe','Espagnol','Français','Allemand','Portugais','Chinois mandarin','Arabe','Hindi'],
de:['Englisch','Italienisch','Russisch','Spanisch','Französisch','Deutsch','Portugiesisch','Mandarin-Chinesisch','Arabisch','Hindi'],
pt:['Inglês','Italiano','Russo','Espanhol','Francês','Alemão','Português','Chinês mandarim','Árabe','Hindi'],
zh:['英语','意大利语','俄语','西班牙语','法语','德语','葡萄牙语','普通话','阿拉伯语','印地语'],
ar:['الإنجليزية','الإيطالية','الروسية','الإسبانية','الفرنسية','الألمانية','البرتغالية','الصينية (الماندرين)','العربية','الهندية'],
hi:['अंग्रेज़ी','इतालवी','रूसी','स्पेनिश','फ़्रांसीसी','जर्मन','पुर्तगाली','मंदारिन चीनी','अरबी','हिंदी']};
const EXTRA_LEVELS={
es:['Principiante','Preintermedio','Intermedio','Intermedio alto','Avanzado'],
fr:['Débutant','Pré-intermédiaire','Intermédiaire','Intermédiaire supérieur','Avancé'],
de:['Anfänger','Grundstufe','Mittelstufe','Obere Mittelstufe','Fortgeschritten'],
pt:['Iniciante','Pré-intermediário','Intermediário','Intermediário superior','Avançado'],
zh:['入门','初级','中级','中高级','高级'],
ar:['مبتدئ','أساسي','متوسط','فوق المتوسط','متقدم'],
hi:['शुरुआती','प्रारंभिक','मध्यम','उच्च मध्यम','उन्नत']};
const EXTRA_TOPICS={};
addTranslations(`
greetings|Saludos|Salutations|Begrüßungen|Saudações|问候|التحيات|अभिवादन
introductions|Presentaciones|Présentations|Vorstellungen|Apresentações|自我介绍|التعارف|परिचय
numbers|Números|Nombres|Zahlen|Números|数字|الأرقام|संख्याएँ
family|Familia|Famille|Familie|Família|家庭|العائلة|परिवार
animals|Animales y mascotas|Animaux de compagnie|Tiere und Haustiere|Animais de estimação|动物与宠物|الحيوانات والأليفة|जानवर और पालतू
food|Comida y bebida|Alimentation et boissons|Essen und Trinken|Comidas e bebidas|食物与饮料|الطعام والشراب|खाना और पेय
colors|Colores y ropa|Couleurs et vêtements|Farben und Kleidung|Cores e roupas|颜色与衣服|الألوان والملابس|रंग और कपड़े
home|En casa|À la maison|Zu Hause|Em casa|在家|في المنزل|घर पर
hobbies|Aficiones y ocio|Loisirs|Hobbys und Freizeit|Hobbies e lazer|兴趣与休闲|الهوايات ووقت الفراغ|शौक और खाली समय
outdoors|Al aire libre|Plein air|In der Natur|Ao ar livre|户外生活|في الهواء الطلق|बाहरी जीवन
time|Días y horas|Jours et heures|Tage und Uhrzeit|Dias e horas|日期与时间|الأيام والوقت|दिन और समय
airport|Aeropuerto y vuelos|Aéroport et vols|Flughafen und Flüge|Aeroporto e voos|机场与航班|المطار والطيران|हवाई अड्डा और उड़ान
travel|Por la ciudad|En ville|In der Stadt|Pela cidade|城市出行|في المدينة|शहर में
restaurant|En el restaurante|Au restaurant|Im Restaurant|No restaurante|在餐厅|في المطعم|रेस्तराँ में
shopping|Compras|Achats|Einkaufen|Compras|购物|التسوّق|खरीदारी
routine|Rutina diaria|Routine quotidienne|Tagesablauf|Rotina diária|日常生活|الروتين اليومي|दैनिक दिनचर्या
hotel|En el hotel|À l’hôtel|Im Hotel|No hotel|在酒店|في الفندق|होटल में
experiences|Experiencias de vida|Expériences de vie|Lebenserfahrungen|Experiências de vida|人生经历|تجارب الحياة|जीवन के अनुभव
work|Trabajo y carrera|Travail et carrière|Arbeit und Karriere|Trabalho e carreira|工作与职业|العمل والمسار المهني|काम और करियर
health|Bienestar y hábitos|Bien-être et habitudes|Wohlbefinden und Gewohnheiten|Bem-estar e hábitos|健康与习惯|العافية والعادات|स्वास्थ्य और आदतें
opinions|Opiniones y debate|Opinions et débat|Meinungen und Debatte|Opiniões e debate|观点与辩论|الآراء والنقاش|राय और बहस
negotiation|Negociación|Négociation|Verhandlungen|Negociação|谈判|التفاوض|वार्ता
critical|Pensamiento crítico|Pensée critique|Kritisches Denken|Pensamento crítico|批判性思维|التفكير النقدي|आलोचनात्मक सोच
formal|Comunicación formal|Communication formelle|Formelle Kommunikation|Comunicação formal|正式沟通|التواصل الرسمي|औपचारिक संवाद
`,EXTRA_TOPICS);
addTranslations(`
Interface language|Idioma de la interfaz|Langue de l’interface|Oberflächensprache|Idioma da interface|界面语言|لغة الواجهة|इंटरफ़ेस भाषा
One world. Many voices.|Un mundo. Muchas voces.|Un monde. Mille voix.|Eine Welt. Viele Stimmen.|Um mundo. Muitas vozes.|一个世界，多种声音。|عالم واحد، أصوات كثيرة.|एक दुनिया, कई आवाज़ें।
Learn a language, open up a world.|Aprende un idioma, descubre un mundo.|Apprenez une langue, découvrez un monde.|Lerne eine Sprache, entdecke eine Welt.|Aprenda um idioma, descubra um mundo.|学习一门语言，打开一个世界。|تعلّم لغة واكتشف عالمًا.|एक भाषा सीखें, एक दुनिया खोलें।
Your course|Tu curso|Votre cours|Dein Kurs|Seu curso|你的课程|دورتك|आपका कोर्स
Voice & sound|Voz y sonido|Voix et sons|Stimme und Klang|Voz e som|语音与音效|الصوت والمؤثرات|आवाज़ और ध्वनि
Foundations|Fundamentos|Les bases|Grundlagen|Fundamentos|基础|الأساسيات|बुनियाद
Alphabet, numbers, sounds|Alfabeto, números, sonidos|Alphabet, nombres, sons|Alphabet, Zahlen, Laute|Alfabeto, números, sons|字母、数字、发音|الحروف والأرقام والأصوات|वर्णमाला, संख्या, ध्वनियाँ
Business languages|Idiomas para negocios|Langues professionnelles|Berufssprachen|Idiomas para negócios|商务语言|لغات الأعمال|व्यावसायिक भाषा
Work, meetings, customers and strategy.|Trabajo, reuniones, clientes y estrategia.|Travail, réunions, clients et stratégie.|Arbeit, Meetings, Kunden und Strategie.|Trabalho, reuniões, clientes e estratégia.|工作、会议、客户与战略。|العمل والاجتماعات والعملاء والاستراتيجية.|काम, बैठकें, ग्राहक और रणनीति।
Perfect! Champion!|¡Perfecto! ¡Campeón!|Parfait ! Champion !|Perfekt! Champion!|Perfeito! Campeão!|满分！冠军！|ممتاز! أنت بطل!|शानदार! चैंपियन!
Pulse grew!|¡Pulse ha crecido!|Pulse a grandi !|Pulse ist gewachsen!|Pulse cresceu!|Pulse 长大了！|كبر Pulse!|Pulse बड़ा हुआ!
Next 10 cards|10 tarjetas más|10 cartes suivantes|Nächste 10 Karten|Próximos 10 cartões|接下来十张卡片|البطاقات العشر التالية|अगले 10 कार्ड
Next short session|Siguiente sesión breve|Session courte suivante|Nächste kurze Einheit|Próxima sessão curta|下一节短课|الجلسة القصيرة التالية|अगला छोटा सत्र
Flashcards|Tarjetas|Cartes mémoire|Lernkarten|Cartões|闪卡|بطاقات|फ़्लैशकार्ड
Flashcards · matching · test|Tarjetas · parejas · test|Cartes · associations · test|Karten · Paare · Test|Cartões · pares · teste|闪卡 · 配对 · 测试|بطاقات · مطابقة · اختبار|कार्ड · जोड़े · टेस्ट
Learned|Aprendidas|Étudiés|Gelernt|Aprendidas|已学|مدروسة|सीखे गए
Mistakes|Errores|Erreurs|Fehler|Erros|错题|أخطاء|गलतियाँ
More words|Más palabras|Plus de mots|Weitere Wörter|Mais palavras|更多单词|كلمات أخرى|और शब्द
Tap to flip|Toca para girar|Touchez pour retourner|Tippe zum Umdrehen|Toque para virar|点击翻面|اضغط لقلب البطاقة|पलटने के लिए छुएँ
Tap to flip and recall|Toca para girar y recordar|Retournez et remémorez-vous|Umdrehen und erinnern|Vire e relembre|翻面并回忆|اقلب البطاقة وتذكّر|पलटें और याद करें
Connect words and meanings|Une palabras y significados|Associez mots et sens|Wörter und Bedeutungen verbinden|Associe palavras e significados|匹配单词和含义|اربط الكلمات بمعانيها|शब्द और अर्थ जोड़ें
Up to 10 varied questions|Hasta 10 preguntas variadas|Jusqu’à 10 questions variées|Bis zu 10 verschiedene Fragen|Até 10 perguntas variadas|最多十道不同类型的题|حتى 10 أسئلة متنوعة|10 तक विविध प्रश्न
Numbers|Números|Nombres|Zahlen|Números|数字|الأرقام|संख्याएँ
Sounds|Sonidos|Sons|Laute|Sons|发音|الأصوات|ध्वनियाँ
Letters, sounds and numbers.|Letras, sonidos y números.|Lettres, sons et nombres.|Buchstaben, Laute und Zahlen.|Letras, sons e números.|字母、发音和数字。|حروف وأصوات وأرقام.|अक्षर, ध्वनियाँ और संख्याएँ।
Listen and identify|Escucha e identifica|Écoutez et identifiez|Hören und erkennen|Ouça e identifique|听音辨认|استمع وحدّد|सुनें और पहचानें
Tap a number to hear it.|Toca un número para escucharlo.|Touchez un nombre pour l’écouter.|Tippe auf eine Zahl, um sie zu hören.|Toque em um número para ouvi-lo.|点击数字播放读音。|اضغط على رقم لسماعه.|संख्या सुनने के लिए छुएँ।
What do you hear?|¿Qué oyes?|Qu’entendez-vous ?|Was hörst du?|O que você ouve?|你听到了什么？|ماذا تسمع؟|आप क्या सुनते हैं?
Pronunciation voice|Voz de pronunciación|Voix de prononciation|Aussprachestimme|Voz de pronúncia|发音语音|صوت النطق|उच्चारण की आवाज़
Automatic · natural voice preferred|Automático · voz natural preferida|Automatique · voix naturelle privilégiée|Automatisch · natürliche Stimme bevorzugt|Automático · preferência por voz natural|自动 · 优先自然语音|تلقائي · تفضيل الصوت الطبيعي|स्वतः · प्राकृतिक आवाज़ को प्राथमिकता
Listen to sample|Escuchar muestra|Écouter un extrait|Hörprobe|Ouvir amostra|试听|استمع إلى عيّنة|नमूना सुनें
Sound effects|Efectos de sonido|Effets sonores|Soundeffekte|Efeitos sonoros|音效|مؤثرات صوتية|ध्वनि प्रभाव
Buttons, answers and celebrations|Botones, respuestas y celebraciones|Boutons, réponses et réussites|Tasten, Antworten und Erfolge|Botões, respostas e conquistas|按钮、答题与庆祝|الأزرار والإجابات والاحتفالات|बटन, उत्तर और जश्न
On|Activado|Activés|Ein|Ativados|开启|تشغيل|चालू
Off|Desactivado|Désactivés|Aus|Desativados|关闭|إيقاف|बंद
Play victory sound|Escuchar sonido de victoria|Écouter le son de victoire|Siegesklang abspielen|Ouvir som de vitória|播放胜利音效|شغّل صوت الفوز|जीत की ध्वनि सुनें
Choose your avatar|Elige tu avatar|Choisissez votre avatar|Wähle deinen Avatar|Escolha seu avatar|选择你的角色|اختر شخصيتك|अपना अवतार चुनें
Wardrobe & rewards|Vestuario y premios|Garde-robe et récompenses|Garderobe und Belohnungen|Guarda-roupa e recompensas|衣橱与奖励|الملابس والمكافآت|पोशाक और पुरस्कार
Your learning companion|Tu compañero de aprendizaje|Votre compagnon d’apprentissage|Dein Lernbegleiter|Seu companheiro de aprendizagem|你的学习伙伴|رفيقك في التعلّم|आपका सीखने का साथी
Level|Nivel|Niveau|Niveau|Nível|等级|المستوى|स्तर
Wear|Vestir|Porter|Tragen|Usar|穿戴|ارتدِ|पहनें
All rewards unlocked|Todos los premios desbloqueados|Toutes les récompenses obtenues|Alle Belohnungen freigeschaltet|Todas as recompensas desbloqueadas|已解锁全部奖励|فُتحت كل المكافآت|सभी पुरस्कार अनलॉक
Next unlock|Próxima recompensa|Prochaine récompense|Nächste Belohnung|Próxima recompensa|下一个奖励|المكافأة التالية|अगला पुरस्कार
Next unlock at|Próxima recompensa a|Prochaine récompense à|Nächste Belohnung bei|Próxima recompensa em|下次解锁所需|المكافأة التالية عند|अगला पुरस्कार
Take a break or keep going.|Descansa o continúa.|Faites une pause ou continuez.|Mach eine Pause oder lerne weiter.|Faça uma pausa ou continue.|休息一下或继续。|خذ استراحة أو تابع.|आराम करें या जारी रखें।
Every attempt helps you learn.|Cada intento te ayuda a aprender.|Chaque essai aide à progresser.|Jeder Versuch hilft dir beim Lernen.|Cada tentativa ajuda você a aprender.|每次尝试都有收获。|كل محاولة تساعدك على التعلّم.|हर कोशिश सीखने में मदद करती है।
successful tests|tests superados|tests réussis|bestandene Tests|testes concluídos|次通过测试|اختبارات ناجحة|सफल टेस्ट
Short practice with your vocabulary.|Práctica breve con tu vocabulario.|Entraînement court avec votre vocabulaire.|Kurze Übungen mit deinem Wortschatz.|Prática curta com seu vocabulário.|词汇短练习。|تدريب قصير على مفرداتك.|अपनी शब्दावली का छोटा अभ्यास।
No cards here yet. Try your current level.|Sin tarjetas aún. Prueba tu nivel actual.|Aucune carte. Essayez votre niveau actuel.|Noch keine Karten. Versuche dein aktuelles Niveau.|Sem cartões ainda. Tente seu nível atual.|暂无卡片，试试当前级别。|لا بطاقات بعد. جرّب مستواك الحالي.|अभी कार्ड नहीं हैं। अपना वर्तमान स्तर आज़माएँ।
Available voices depend on the device. Install enhanced voices in system settings for better quality.|Las voces dependen del dispositivo. Instala voces mejoradas en los ajustes.|Les voix dépendent de l’appareil. Installez des voix améliorées dans les réglages.|Stimmen hängen vom Gerät ab. Installiere hochwertige Stimmen in den Systemeinstellungen.|As vozes dependem do dispositivo. Instale vozes aprimoradas nas configurações.|语音取决于设备，可在系统设置中安装增强语音。|تعتمد الأصوات على الجهاز. ثبّت أصواتًا محسّنة من إعدادات النظام.|आवाज़ें डिवाइस पर निर्भर हैं। सिस्टम सेटिंग्स में बेहतर आवाज़ इंस्टॉल करें।
`,EXTRA_COPY);
const FRENCH_TOPIC_TITLES=Object.fromEntries(`
school|École et salle de classe
body|Parties du corps
jobs|Métiers et professions
fruit|Fruits et légumes
weather|Météo et saisons
transport|Transports
town|Lieux en ville
actions|Actions quotidiennes
feelings|Sentiments et émotions
breakfast|Petit-déjeuner
furniture|Meubles
directionsbasic|Indications simples
shapes|Formes et tailles
countries|Pays et langues
sports|Sports
bathroom|Hygiène personnelle
calendar|Mois et jours de la semaine
phone|Téléphone et messages
petscare|S’occuper d’un animal
schedules|Prendre rendez-vous
directions|Trouver son chemin
doctor|Chez le médecin
pharmacy|À la pharmacie
banking|À la banque
postoffice|À la poste
renting|Louer un logement
housework|Travaux ménagers
cooking|Instructions de cuisine
supermarket|Au supermarché
clothing|Vêtements et essayage
publictransport|Transports publics
weekend|Projets du week-end
cinema|Cinéma et divertissement
online|Utiliser Internet
party|Fêtes
museum|Musées et culture
emergency|Demander de l’aide
education|Études et cours
friends|Amis et invitations
vacation|Activités de vacances
petsvet|Chez le vétérinaire
makingcalls|Conversations téléphoniques
weatherplans|Météo et projets
storytelling|Raconter une histoire
jobinterview|Entretiens d’embauche
learning|Stratégies d’apprentissage
relationships|Relations humaines
community|Vie communautaire
environment|Environnement
technology|Technologie et vie quotidienne
socialmedia|Réseaux sociaux
shoppingonline|Achats en ligne
housing|S’installer ailleurs
complaints|Faire une réclamation
news|Actualités
media|Médias et podcasts
fitness|Sport et forme physique
emotions|Gérer ses émotions
educationfuture|Projets d’études
workmeeting|Réunions d’équipe
customer|Service client
cultural|Différences culturelles
travelproblems|Imprévus en voyage
foodculture|Culture alimentaire
personalfinance|Budget quotidien
creativity|Créativité et loisirs
books|Livres et lecture
problem|Résolution de problèmes
future|Objectifs d’avenir
communication|Communication claire
leadership|Leadership
remote|Télétravail
sustainability|Développement durable
digitalrights|Vie privée numérique
marketing|Marketing et image de marque
logistics|Logistique et chaînes d’approvisionnement
presentations|Présentations
conflict|Résolution de conflits
publicspeaking|Prise de parole en public
innovation|Innovation
globalisation|Mondialisation
educationpolicy|Systèmes éducatifs
science|Science et recherche
urban|Urbanisme
media literacy|Éducation aux médias
careerchange|Reconversion professionnelle
financebusiness|Performance de l’entreprise
projectmanagement|Gestion de projet
humanresources|Ressources humaines
artdesign|Art et design
literature|Analyse littéraire
psychology|Psychologie et comportement
consumer|Comportement des consommateurs
ai|Intelligence artificielle
transportpolicy|Mobilité et infrastructures
travelculture|Voyage responsable
timeproductivity|Gestion du temps
socialissues|Enjeux sociaux
rhetoric|Rhétorique et persuasion
academicwriting|Rédaction universitaire
ethics|Dilemmes éthiques
diplomacy|Diplomatie
governance|Gouvernance et institutions
economics|Analyse économique
strategy|Pensée stratégique
evidence|Interprétation des données
audit|Audit et éléments probants
risk|Risques et incertitude
lawlanguage|Langage juridique
philosophy|Questionnement philosophique
literarycrit|Critique littéraire avancée
journalism|Journalisme d’investigation
climatescience|Climat et politiques publiques
healthsystems|Systèmes de santé publique
economicpolicy|Évaluation des politiques publiques
organisations|Changement organisationnel
language|Nuances de la langue
negotiationadvanced|Négociation avancée
designthinking|Pensée design
cyberpolicy|Gouvernance technologique
researchmethods|Méthodologie de recherche
migration|Migration et intégration
entrepreneurship|Entrepreneuriat
futures|Prospective et scénarios
complexsystems|Systèmes complexes
culturalanalysis|Analyse culturelle
`.trim().split('\n').map(s=>s.split('|')));
