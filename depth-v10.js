/* Original thematic lesson expansions, aligned to LANGS. Existing card IDs stay unchanged. */
const LESSON_GROUPS={};
function addLesson(topicId,groupId,title,old,raw){
 const c=COURSE.find(c=>c.id===topicId);if(!c)throw Error(topicId);
 const items=old.map(n=>c.items[n]);if(items.some(i=>!i))throw Error(topicId+' index');
 for(const line of raw.trim().split('\n').filter(Boolean)){
  const [icon,...values]=line.split('|');if(values.length!==10||values.some(v=>!v.trim()))throw Error(topicId+' '+line);
  const item={id:topicId+'-'+c.items.length,icon,text:Object.fromEntries(LANGS.map((a,j)=>[a[0],values[j]]))};
  c.items.push(item);items.push(item);
 }
 const names=title.split('|');if(names.length!==10)throw Error('title '+groupId);
 (LESSON_GROUPS[topicId]??=[]).push({id:groupId,names:Object.fromEntries(LANGS.map((a,j)=>[a[0],names[j]])),items});
}
addLesson('greetings','hello','First greetings|Primi saluti|Первые приветствия|Primeros saludos|Premières salutations|Erste Grüße|Primeiras saudações|初次问候|التحيات الأولى|पहला अभिवादन',[0,1,2],`
👋|Hi there!|Ehi, ciao!|Приветик!|¡Hola!|Coucou !|Hallo zusammen!|Oi!|嗨！|أهلًا!|हाय!
☀️|Good afternoon!|Buon pomeriggio!|Добрый день!|¡Buenas tardes!|Bon après-midi !|Guten Tag!|Boa tarde!|下午好！|مساء الخير!|नमस्कार!
😊|It's good to see you!|Che bello vederti!|Рад тебя видеть!|¡Qué bueno verte!|Ça fait plaisir de te voir !|Schön, dich zu sehen!|Que bom te ver!|很高兴见到你！|سعيد برؤيتك!|तुमसे मिलकर अच्छा लगा!
`);
addLesson('greetings','smalltalk','How are you?|Come stai?|Как дела?|¿Cómo estás?|Comment ça va ?|Wie geht es dir?|Como vai?|你好吗？|كيف حالك؟|आप कैसे हैं?',[4,5],`
🙂|Pretty well, thanks.|Abbastanza bene, grazie.|Довольно хорошо, спасибо.|Bastante bien, gracias.|Plutôt bien, merci.|Ganz gut, danke.|Muito bem, obrigado.|挺好的，谢谢。|بخير إلى حد كبير، شكرًا.|काफ़ी अच्छा, धन्यवाद।
😐|Not too bad.|Non c’è male.|Неплохо.|No está mal.|Pas mal.|Nicht schlecht.|Nada mal.|还不错。|لا بأس.|बुरा नहीं।
💬|And you?|E tu?|А ты?|¿Y tú?|Et toi ?|Und dir?|E você?|你呢？|وأنت؟|और आप?
😴|I'm a little tired.|Sono un po’ stanco.|Я немного устал.|Estoy un poco cansado.|Je suis un peu fatigué.|Ich bin etwas müde.|Estou um pouco cansado.|我有点累。|أنا متعب قليلًا.|मैं थोड़ा थका हूँ।
`);
addLesson('greetings','polite','Being polite|Cortesia|Вежливость|Cortesía|Politesse|Höflichkeit|Cortesia|礼貌用语|عبارات اللباقة|शिष्टाचार',[6,7,8],`
🙏|You're welcome.|Prego.|Пожалуйста (в ответ на спасибо).|De nada.|De rien.|Gern geschehen.|De nada.|不客气。|عفوًا.|आपका स्वागत है।
😅|I'm sorry.|Mi dispiace.|Мне жаль.|Lo siento.|Je suis désolé.|Es tut mir leid.|Sinto muito.|对不起。|أنا آسف.|मुझे माफ़ कीजिए।
🤝|No problem.|Nessun problema.|Без проблем.|No hay problema.|Pas de problème.|Kein Problem.|Sem problema.|没问题。|لا مشكلة.|कोई बात नहीं।
`);
addLesson('greetings','goodbye','Saying goodbye|Congedarsi|Прощание|Despedidas|Dire au revoir|Abschied|Despedidas|告别|الوداع|विदाई',[3,9],`
👋|Goodbye!|Arrivederci!|До свидания!|¡Adiós!|Au revoir !|Auf Wiedersehen!|Até logo!|再见！|إلى اللقاء!|अलविदा!
🌇|See you later!|A dopo!|Увидимся позже!|¡Hasta luego!|À plus tard !|Bis später!|Até mais tarde!|回头见！|أراك لاحقًا!|फिर मिलेंगे!
🌞|Have a nice day!|Buona giornata!|Хорошего дня!|¡Que tengas un buen día!|Bonne journée !|Einen schönen Tag noch!|Tenha um bom dia!|祝你今天愉快！|أتمنى لك يومًا سعيدًا!|आपका दिन शुभ हो!
💚|Take care!|Stammi bene!|Береги себя!|¡Cuídate!|Prends soin de toi !|Pass auf dich auf!|Cuide-se!|保重！|اعتنِ بنفسك!|अपना ध्यान रखना!
`);
addLesson('greetings','formal','Formal greetings|Saluti formali|Официальное общение|Saludos formales|Salutations formelles|Formelle Begrüßung|Saudações formais|正式问候|التحية الرسمية|औपचारिक अभिवादन',[],`
🤝|Good morning, sir.|Buongiorno, signore.|Доброе утро, сэр.|Buenos días, señor.|Bonjour, monsieur.|Guten Morgen, mein Herr.|Bom dia, senhor.|早上好，先生。|صباح الخير، سيدي.|सुप्रभात, महोदय।
👩|Good evening, madam.|Buonasera, signora.|Добрый вечер, мадам.|Buenas tardes, señora.|Bonsoir, madame.|Guten Abend, meine Dame.|Boa noite, senhora.|晚上好，女士。|مساء الخير، سيدتي.|शुभ संध्या, महोदया।
💬|How do you do?|Molto lieto.|Очень приятно познакомиться.|Mucho gusto.|Enchanté.|Sehr erfreut.|Muito prazer.|幸会。|تشرفنا.|आपसे मिलकर प्रसन्नता हुई।
🏢|Welcome to our office.|Benvenuti nel nostro ufficio.|Добро пожаловать в наш офис.|Bienvenido a nuestra oficina.|Bienvenue dans nos bureaux.|Willkommen in unserem Büro.|Bem-vindo ao nosso escritório.|欢迎来到我们的办公室。|مرحبًا بكم في مكتبنا.|हमारे कार्यालय में आपका स्वागत है।
🙏|Thank you for coming.|Grazie per essere venuto.|Спасибо, что пришли.|Gracias por venir.|Merci d’être venu.|Danke, dass Sie gekommen sind.|Obrigado por vir.|谢谢您的到来。|شكرًا على حضورك.|आने के लिए धन्यवाद।
`);
addLesson('introductions','names','Names and introductions|Nomi e presentazioni|Имена и знакомство|Nombres y presentaciones|Noms et présentations|Namen und Vorstellung|Nomes e apresentações|姓名与介绍|الأسماء والتعارف|नाम और परिचय',[0,1,2],`
💬|You can call me Alex.|Puoi chiamarmi Alex.|Можешь звать меня Алекс.|Puedes llamarme Alex.|Tu peux m’appeler Alex.|Du kannst mich Alex nennen.|Pode me chamar de Alex.|你可以叫我亚历克斯。|يمكنك مناداتي أليكس.|तुम मुझे एलेक्स कह सकते हो।
🤝|I'd like to introduce myself.|Vorrei presentarmi.|Я хотел бы представиться.|Me gustaría presentarme.|J’aimerais me présenter.|Ich möchte mich vorstellen.|Gostaria de me apresentar.|我想自我介绍一下。|أود أن أعرّف بنفسي.|मैं अपना परिचय देना चाहता हूँ।
📝|How do you spell your name?|Come si scrive il tuo nome?|Как пишется твоё имя?|¿Cómo se escribe tu nombre?|Comment s’écrit ton prénom ?|Wie schreibt man deinen Namen?|Como se escreve o seu nome?|你的名字怎么拼写？|كيف يُكتب اسمك؟|आपका नाम कैसे लिखा जाता है?
`);
addLesson('introductions','origin','Where are you from?|Di dove sei?|Откуда ты?|¿De dónde eres?|D’où viens-tu ?|Woher kommst du?|De onde você é?|你来自哪里？|من أين أنت؟|आप कहाँ से हैं?',[3,4,5],`
🌍|I grew up in Spain.|Sono cresciuto in Spagna.|Я вырос в Испании.|Crecí en España.|J’ai grandi en Espagne.|Ich bin in Spanien aufgewachsen.|Cresci na Espanha.|我在西班牙长大。|نشأت في إسبانيا.|मैं स्पेन में बड़ा हुआ।
🏠|I moved here last year.|Mi sono trasferito qui l’anno scorso.|Я переехал сюда в прошлом году.|Me mudé aquí el año pasado.|J’ai emménagé ici l’année dernière.|Ich bin letztes Jahr hierhergezogen.|Mudei para cá no ano passado.|我去年搬到这里。|انتقلت إلى هنا العام الماضي.|मैं पिछले साल यहाँ आया।
📍|Do you live nearby?|Abiti qui vicino?|Ты живёшь поблизости?|¿Vives cerca?|Tu habites près d’ici ?|Wohnst du in der Nähe?|Você mora perto daqui?|你住在附近吗？|هل تسكن بالقرب من هنا؟|क्या आप पास में रहते हैं?
`);
addLesson('introductions','languages','Languages|Lingue|Языки|Idiomas|Langues|Sprachen|Idiomas|语言|اللغات|भाषाएँ',[6,7],`
🗣️|What languages do you speak?|Che lingue parli?|На каких языках ты говоришь?|¿Qué idiomas hablas?|Quelles langues parles-tu ?|Welche Sprachen sprichst du?|Que idiomas você fala?|你会说哪些语言？|ما اللغات التي تتحدثها؟|आप कौन-कौन सी भाषाएँ बोलते हैं?
🇫🇷|I speak a little French.|Parlo un po’ di francese.|Я немного говорю по-французски.|Hablo un poco de francés.|Je parle un peu français.|Ich spreche ein bisschen Französisch.|Falo um pouco de francês.|我会说一点法语。|أتحدث قليلًا من الفرنسية.|मैं थोड़ी फ़्रांसीसी बोलता हूँ।
🐢|Could you speak more slowly?|Potresti parlare più lentamente?|Не мог бы ты говорить медленнее?|¿Podrías hablar más despacio?|Pourrais-tu parler plus lentement ?|Könntest du langsamer sprechen?|Você poderia falar mais devagar?|你能说慢一点吗？|هل يمكنك التحدث ببطء أكثر؟|क्या आप थोड़ा धीरे बोल सकते हैं?
🔁|Could you repeat that?|Potresti ripeterlo?|Можешь повторить это?|¿Podrías repetirlo?|Pourrais-tu répéter ?|Könntest du das wiederholen?|Poderia repetir?|你能再说一遍吗？|هل يمكنك تكرار ذلك؟|क्या आप उसे दोहरा सकते हैं?
`);
addLesson('introductions','interests','Work and interests|Lavoro e interessi|Работа и интересы|Trabajo e intereses|Travail et intérêts|Arbeit und Interessen|Trabalho e interesses|工作与兴趣|العمل والاهتمامات|काम और रुचियाँ',[],`
💼|What do you do for work?|Che lavoro fai?|Кем ты работаешь?|¿A qué te dedicas?|Tu fais quoi dans la vie ?|Was machst du beruflich?|Com o que você trabalha?|你做什么工作？|ماذا تعمل؟|आप क्या काम करते हैं?
🎓|I'm a student.|Sono uno studente.|Я студент.|Soy estudiante.|Je suis étudiant.|Ich bin Student.|Sou estudante.|我是一名学生。|أنا طالب.|मैं विद्यार्थी हूँ।
🎨|What do you enjoy doing?|Cosa ti piace fare?|Что ты любишь делать?|¿Qué te gusta hacer?|Qu’est-ce que tu aimes faire ?|Was machst du gerne?|O que você gosta de fazer?|你喜欢做什么？|ماذا تحب أن تفعل؟|आपको क्या करना पसंद है?
🎵|I enjoy listening to music.|Mi piace ascoltare musica.|Мне нравится слушать музыку.|Me gusta escuchar música.|J’aime écouter de la musique.|Ich höre gerne Musik.|Gosto de ouvir música.|我喜欢听音乐。|أحب الاستماع إلى الموسيقى.|मुझे संगीत सुनना पसंद है।
🎸|We have a lot in common.|Abbiamo molto in comune.|У нас много общего.|Tenemos mucho en común.|Nous avons beaucoup en commun.|Wir haben viel gemeinsam.|Temos muito em comum.|我们有很多共同点。|لدينا الكثير من الأشياء المشتركة.|हममें बहुत कुछ समान है।
`);
addLesson('introductions','contacts','Keeping in touch|Restare in contatto|Остаёмся на связи|Mantener el contacto|Garder contact|In Kontakt bleiben|Manter contato|保持联系|البقاء على تواصل|संपर्क में रहना',[],`
📱|Can I have your number?|Posso avere il tuo numero?|Можно твой номер?|¿Me das tu número?|Je peux avoir ton numéro ?|Kann ich deine Nummer haben?|Posso ter seu número?|可以给我你的电话号码吗？|هل يمكنني الحصول على رقمك؟|क्या मुझे आपका नंबर मिल सकता है?
💬|Let's keep in touch.|Restiamo in contatto.|Давай оставаться на связи.|Sigamos en contacto.|Gardons le contact.|Lass uns in Kontakt bleiben.|Vamos manter contato.|我们保持联系吧。|لنبقَ على تواصل.|संपर्क में रहें।
📧|What's your email address?|Qual è il tuo indirizzo email?|Какой у тебя электронный адрес?|¿Cuál es tu correo electrónico?|Quelle est ton adresse e-mail ?|Wie lautet deine E-Mail-Adresse?|Qual é seu e-mail?|你的电子邮箱是什么？|ما عنوان بريدك الإلكتروني؟|आपका ईमेल पता क्या है?
☕|Would you like to meet again?|Ti va di rivederci?|Хочешь встретиться снова?|¿Te gustaría volver a vernos?|Tu voudrais qu’on se revoie ?|Möchtest du dich wieder treffen?|Gostaria de nos encontrar de novo?|你想再见面吗？|هل تود أن نلتقي مرة أخرى؟|क्या आप फिर मिलना चाहेंगे?
👋|It was lovely meeting you.|È stato un piacere conoscerti.|Было приятно познакомиться.|Ha sido un placer conocerte.|Ça m’a fait plaisir de te rencontrer.|Es war schön, dich kennenzulernen.|Foi um prazer conhecer você.|很高兴认识你。|سعدت بلقائك.|आपसे मिलकर बहुत अच्छा लगा।
`);
addLesson('airport','checkin','Check-in|Check-in|Регистрация|Facturación|Enregistrement|Check-in|Check-in|值机|تسجيل الوصول|चेक-इन',[0,1,2,5],`
🧳|Can I check in this bag?|Posso registrare questa valigia?|Можно сдать эту сумку в багаж?|¿Puedo facturar esta maleta?|Puis-je enregistrer ce bagage ?|Kann ich diese Tasche aufgeben?|Posso despachar esta mala?|我可以托运这个包吗？|هل يمكنني شحن هذه الحقيبة؟|क्या मैं यह बैग चेक-इन कर सकता हूँ?
📝|Here is my booking confirmation.|Ecco la conferma della prenotazione.|Вот подтверждение моего бронирования.|Aquí está la confirmación de mi reserva.|Voici ma confirmation de réservation.|Hier ist meine Buchungsbestätigung.|Aqui está minha confirmação de reserva.|这是我的预订确认单。|إليك تأكيد حجزي.|यह मेरी बुकिंग की पुष्टि है।
`);
addLesson('airport','security','Security|Controlli di sicurezza|Контроль безопасности|Control de seguridad|Contrôle de sécurité|Sicherheitskontrolle|Controle de segurança|安检|التفتيش الأمني|सुरक्षा जाँच',[8],`
🔍|Where is the security checkpoint?|Dov’è il controllo di sicurezza?|Где досмотр?|¿Dónde está el control de seguridad?|Où se trouve le contrôle de sécurité ?|Wo ist die Sicherheitskontrolle?|Onde fica o controle de segurança?|安检在哪里？|أين نقطة التفتيش الأمني؟|सुरक्षा जाँच कहाँ है?
💻|Do I need to take out my laptop?|Devo togliere il portatile dalla borsa?|Нужно ли вынуть ноутбук?|¿Tengo que sacar el portátil?|Dois-je sortir mon ordinateur portable ?|Muss ich meinen Laptop herausnehmen?|Preciso tirar o notebook da bolsa?|我需要把笔记本电脑拿出来吗？|هل يجب أن أخرج حاسوبي المحمول؟|क्या मुझे लैपटॉप निकालना होगा?
🛂|I am here on holiday.|Sono qui in vacanza.|Я здесь в отпуске.|Estoy aquí de vacaciones.|Je suis ici en vacances.|Ich bin hier im Urlaub.|Estou aqui de férias.|我是来度假的。|أنا هنا لقضاء العطلة.|मैं यहाँ छुट्टियाँ मनाने आया हूँ।
📅|I'm staying for one week.|Rimango per una settimana.|Я останусь на неделю.|Me quedo una semana.|Je reste une semaine.|Ich bleibe eine Woche.|Vou ficar uma semana.|我会待一周。|سأبقى أسبوعًا.|मैं एक सप्ताह रहूँगा।
`);
addLesson('airport','boarding','Boarding|Imbarco|Посадка|Embarque|Embarquement|Einsteigen|Embarque|登机|الصعود للطائرة|बोर्डिंग',[3,4],`
⏰|What time does boarding begin?|A che ora inizia l’imbarco?|Во сколько начинается посадка?|¿A qué hora empieza el embarque?|À quelle heure commence l’embarquement ?|Wann beginnt das Boarding?|A que horas começa o embarque?|几点开始登机？|متى يبدأ الصعود إلى الطائرة؟|बोर्डिंग कितने बजे शुरू होती है?
📢|Has the gate changed?|È cambiato il gate?|Выход на посадку изменился?|¿Ha cambiado la puerta de embarque?|La porte d’embarquement a-t-elle changé ?|Hat sich das Gate geändert?|O portão mudou?|登机口变了吗？|هل تغيرت بوابة الصعود؟|क्या गेट बदल गया है?
✈️|My flight has been cancelled.|Il mio volo è stato cancellato.|Мой рейс отменили.|Han cancelado mi vuelo.|Mon vol a été annulé.|Mein Flug wurde gestrichen.|Meu voo foi cancelado.|我的航班被取消了。|أُلغيت رحلتي الجوية.|मेरी उड़ान रद्द हो गई है।
🎫|Can I change my flight?|Posso cambiare il mio volo?|Могу ли я поменять рейс?|¿Puedo cambiar mi vuelo?|Puis-je changer mon vol ?|Kann ich meinen Flug umbuchen?|Posso alterar meu voo?|我可以改签航班吗？|هل يمكنني تغيير رحلتي؟|क्या मैं अपनी उड़ान बदल सकता हूँ?
`);
addLesson('airport','flight','On the plane|In aereo|В самолёте|En el avión|Dans l’avion|Im Flugzeug|No avião|在飞机上|على متن الطائرة|विमान में',[6,7],`
💺|Is this seat taken?|Questo posto è occupato?|Это место занято?|¿Está ocupado este asiento?|Cette place est-elle prise ?|Ist dieser Platz besetzt?|Este assento está ocupado?|这个座位有人吗？|هل هذا المقعد مشغول؟|क्या यह सीट खाली नहीं है?
💧|Could I have some water, please?|Potrei avere dell’acqua, per favore?|Можно воды, пожалуйста?|¿Me podría dar agua, por favor?|Pourrais-je avoir de l’eau, s’il vous plaît ?|Könnte ich bitte etwas Wasser bekommen?|Poderia me trazer água, por favor?|请给我一些水好吗？|هل يمكنني الحصول على بعض الماء من فضلك؟|कृपया थोड़ा पानी मिल सकता है?
🛬|Is this a direct flight?|È un volo diretto?|Это прямой рейс?|¿Es un vuelo directo?|C’est un vol direct ?|Ist das ein Direktflug?|É um voo direto?|这是直达航班吗？|هل هذه رحلة مباشرة؟|क्या यह सीधी उड़ान है?
`);
addLesson('airport','arrival','Arrival and luggage|Arrivo e bagagli|Прибытие и багаж|Llegada y equipaje|Arrivée et bagages|Ankunft und Gepäck|Chegada e bagagem|抵达与行李|الوصول والأمتعة|आगमन और सामान',[9],`
🧳|Where is baggage claim?|Dov’è il ritiro bagagli?|Где выдача багажа?|¿Dónde se recoge el equipaje?|Où récupère-t-on les bagages ?|Wo ist die Gepäckausgabe?|Onde retiro minha bagagem?|行李提取处在哪里？|أين استلام الأمتعة؟|सामान कहाँ मिलेगा?
🔎|My suitcase is missing.|La mia valigia è scomparsa.|Мой чемодан пропал.|No encuentro mi maleta.|Ma valise a disparu.|Mein Koffer fehlt.|Minha mala desapareceu.|我的行李箱不见了。|حقيبتي مفقودة.|मेरा सूटकेस गायब है।
🚕|Where can I get a taxi?|Dove posso prendere un taxi?|Где можно взять такси?|¿Dónde puedo tomar un taxi?|Où puis-je prendre un taxi ?|Wo finde ich ein Taxi?|Onde posso pegar um táxi?|在哪里可以打车？|أين يمكنني ركوب سيارة أجرة؟|टैक्सी कहाँ मिलेगी?
📍|How do I get to the city centre?|Come arrivo in centro?|Как добраться до центра города?|¿Cómo llego al centro?|Comment aller au centre-ville ?|Wie komme ich ins Stadtzentrum?|Como chego ao centro da cidade?|怎么去市中心？|كيف أصل إلى وسط المدينة؟|मैं शहर के केंद्र कैसे पहुँचूँ?
`);
addLesson('travel','places','Useful places|Luoghi utili|Места в городе|Lugares útiles|Lieux utiles|Wichtige Orte|Lugares úteis|实用地点|أماكن مهمة|उपयोगी स्थान',[0,1,2],`
🏛️|tourist information centre|ufficio informazioni turistiche|туристический информационный центр|oficina de información turística|office de tourisme|Touristeninformation|centro de informações turísticas|旅游咨询中心|مركز المعلومات السياحية|पर्यटक सूचना केंद्र
🚻|public toilet|bagno pubblico|общественный туалет|baño público|toilettes publiques|öffentliche Toilette|banheiro público|公共卫生间|مرحاض عام|सार्वजनिक शौचालय
🏧|cash machine|bancomat|банкомат|cajero automático|distributeur automatique|Geldautomat|caixa eletrônico|自动取款机|صراف آلي|एटीएम
`);
addLesson('travel','directions','Asking the way|Chiedere indicazioni|Уточняем дорогу|Pedir indicaciones|Demander son chemin|Nach dem Weg fragen|Pedir informações|问路|السؤال عن الطريق|रास्ता पूछना',[3,4,7],`
➡️|Turn right at the traffic lights.|Gira a destra al semaforo.|Поверни направо у светофора.|Gira a la derecha en el semáforo.|Tournez à droite au feu.|Biegen Sie an der Ampel rechts ab.|Vire à direita no semáforo.|在红绿灯处右转。|انعطف يمينًا عند الإشارة.|ट्रैफ़िक लाइट पर दाएँ मुड़ें।
🌉|Cross the bridge.|Attraversa il ponte.|Перейди через мост.|Cruza el puente.|Traversez le pont.|Überqueren Sie die Brücke.|Atravesse a ponte.|穿过那座桥。|اعبر الجسر.|पुल पार करें।
🚶|Keep walking until the square.|Continua a camminare fino alla piazza.|Иди прямо до площади.|Sigue caminando hasta la plaza.|Continuez jusqu’à la place.|Gehen Sie weiter bis zum Platz.|Continue andando até a praça.|一直走到广场。|واصل المشي حتى الساحة.|चौक तक चलते रहें।
`);
addLesson('travel','tickets','Tickets and routes|Biglietti e percorsi|Билеты и маршруты|Billetes y rutas|Billets et trajets|Tickets und Strecken|Passagens e rotas|车票与路线|التذاكر والمسارات|टिकट और मार्ग',[5],`
🎫|One single ticket, please.|Un biglietto di sola andata, per favore.|Один билет в одну сторону, пожалуйста.|Un billete de ida, por favor.|Un aller simple, s’il vous plaît.|Eine einfache Fahrkarte, bitte.|Uma passagem só de ida, por favor.|请给我一张单程票。|تذكرة ذهاب واحدة، من فضلك.|एक तरफ़ का टिकट, कृपया।
🚉|Which line should I take?|Quale linea devo prendere?|На какую линию мне сесть?|¿Qué línea debo tomar?|Quelle ligne dois-je prendre ?|Welche Linie soll ich nehmen?|Qual linha devo pegar?|我应该坐哪条线？|أي خط يجب أن أستقل؟|मुझे कौन-सी लाइन लेनी चाहिए?
⏰|When is the last bus?|Quando parte l’ultimo autobus?|Когда последний автобус?|¿Cuándo sale el último autobús?|Quand part le dernier bus ?|Wann fährt der letzte Bus?|Quando sai o último ônibus?|末班公交车几点发车？|متى تنطلق الحافلة الأخيرة؟|आख़िरी बस कब है?
💳|Where can I buy a ticket?|Dove posso comprare un biglietto?|Где купить билет?|¿Dónde puedo comprar un billete?|Où puis-je acheter un billet ?|Wo kann ich eine Fahrkarte kaufen?|Onde posso comprar uma passagem?|哪里可以买票？|أين يمكنني شراء تذكرة؟|मैं टिकट कहाँ खरीद सकता हूँ?
`);
addLesson('travel','distance','Distance and time|Distanze e tempi|Расстояние и время|Distancia y tiempo|Distance et durée|Entfernung und Zeit|Distância e tempo|距离与时间|المسافة والوقت|दूरी और समय',[6,8],`
🚶|It's a five-minute walk.|Sono cinque minuti a piedi.|Это пять минут пешком.|Está a cinco minutos a pie.|C’est à cinq minutes à pied.|Es sind fünf Minuten zu Fuß.|São cinco minutos a pé.|步行五分钟就到。|يبعد خمس دقائق سيرًا.|पैदल पाँच मिनट लगते हैं।
🚌|Is it quicker by bus?|È più veloce in autobus?|На автобусе быстрее?|¿Es más rápido en autobús?|C’est plus rapide en bus ?|Geht es schneller mit dem Bus?|É mais rápido de ônibus?|坐公交车更快吗？|هل الحافلة أسرع؟|क्या बस से जल्दी पहुँचा जा सकता है?
🗺️|Is it near the station?|È vicino alla stazione?|Это рядом с вокзалом?|¿Está cerca de la estación?|C’est près de la gare ?|Ist es in der Nähe des Bahnhofs?|É perto da estação?|离车站近吗？|هل هو قريب من المحطة؟|क्या यह स्टेशन के पास है?
`);
addLesson('travel','help','Getting help|Chiedere aiuto|Просим помощи|Pedir ayuda|Demander de l’aide|Um Hilfe bitten|Pedir ajuda|寻求帮助|طلب المساعدة|मदद माँगना',[9],`
🧭|I have lost my way.|Mi sono perso.|Я заблудился.|Me he perdido.|Je me suis perdu.|Ich habe mich verlaufen.|Eu me perdi.|我迷路了。|ضللت الطريق.|मैं रास्ता भूल गया हूँ।
📍|Could you write the address down?|Potresti scrivere l’indirizzo?|Можешь записать адрес?|¿Podrías apuntar la dirección?|Pourriez-vous noter l’adresse ?|Könnten Sie die Adresse aufschreiben?|Poderia anotar o endereço?|您能写下地址吗？|هل يمكنك كتابة العنوان؟|क्या आप पता लिख सकते हैं?
📱|My phone battery is dead.|Il mio telefono è scarico.|Мой телефон разрядился.|Mi móvil se ha quedado sin batería.|Mon téléphone n’a plus de batterie.|Mein Handyakku ist leer.|Meu celular está sem bateria.|我的手机没电了。|نفدت بطارية هاتفي.|मेरे फ़ोन की बैटरी ख़त्म हो गई है।
🙏|Thank you for your help.|Grazie per l’aiuto.|Спасибо за помощь.|Gracias por tu ayuda.|Merci pour votre aide.|Danke für Ihre Hilfe.|Obrigado pela ajuda.|谢谢您的帮助。|شكرًا على مساعدتك.|आपकी मदद के लिए धन्यवाद।
`);
addLesson('clothing','wardrobe','Everyday clothes|Vestiti quotidiani|Повседневная одежда|Ropa cotidiana|Vêtements du quotidien|Alltagskleidung|Roupas do dia a dia|日常服装|الملابس اليومية|रोज़मर्रा के कपड़े',[1,4],`
👕|T-shirt|maglietta|футболка|camiseta|tee-shirt|T-Shirt|camiseta|T恤|قميص قصير الأكمام|टी-शर्ट
👖|jeans|jeans|джинсы|vaqueros|jean|Jeans|calça jeans|牛仔裤|بنطال جينز|जींस
🧥|coat|cappotto|пальто|abrigo|manteau|Mantel|casaco|大衣|معطف|कोट
🧦|socks|calzini|носки|calcetines|chaussettes|Socken|meias|袜子|جوارب|मोज़े
`);
addLesson('clothing','accessories','Shoes and accessories|Scarpe e accessori|Обувь и аксессуары|Zapatos y accesorios|Chaussures et accessoires|Schuhe und Accessoires|Sapatos e acessórios|鞋与配饰|الأحذية والإكسسوارات|जूते और सहायक वस्तुएँ',[2,3],`
👢|boots|stivali|сапоги|botas|bottes|Stiefel|botas|靴子|أحذية طويلة|बूट
👟|trainers|scarpe da ginnastica|кроссовки|zapatillas deportivas|baskets|Turnschuhe|tênis|运动鞋|أحذية رياضية|स्पोर्ट्स शूज़
👜|handbag|borsetta|дамская сумка|bolso|sac à main|Handtasche|bolsa de mão|手提包|حقيبة يد|हैंडबैग
🧢|cap|berretto|кепка|gorra|casquette|Kappe|boné|鸭舌帽|قبعة بواقية|टोपी
`);
addLesson('clothing','fitting','Fitting and sizes|Prova e taglie|Примерка и размер|Prueba y tallas|Essayage et tailles|Anprobe und Größen|Prova e tamanhos|试穿与尺码|القياس والمقاسات|नाप और ट्रायल',[0,5,6],`
📏|What size are you?|Che taglia porti?|Какой у тебя размер?|¿Qué talla usas?|Quelle taille fais-tu ?|Welche Größe trägst du?|Qual tamanho você usa?|你穿多大号？|ما مقاسك؟|आपका साइज़ क्या है?
👚|It's too loose.|È troppo largo.|Это слишком свободно.|Me queda demasiado holgado.|C’est trop large.|Es ist zu weit.|Está folgado demais.|太松了。|إنه واسع جدًا.|यह बहुत ढीला है।
🧵|Do you have a smaller size?|Ha una taglia più piccola?|Есть размер поменьше?|¿Tiene una talla más pequeña?|Avez-vous une taille plus petite ?|Haben Sie eine kleinere Größe?|Tem um tamanho menor?|有小一号的吗？|هل لديكم مقاس أصغر؟|क्या छोटा साइज़ है?
`);
addLesson('clothing','styles','Colours and styles|Colori e stili|Цвета и стили|Colores y estilos|Couleurs et styles|Farben und Stile|Cores e estilos|颜色与风格|الألوان والأنماط|रंग और शैली',[7,8],`
🎨|I prefer neutral colours.|Preferisco i colori neutri.|Я предпочитаю нейтральные цвета.|Prefiero los colores neutros.|Je préfère les couleurs neutres.|Ich bevorzuge neutrale Farben.|Prefiro cores neutras.|我更喜欢中性色。|أفضل الألوان المحايدة.|मुझे हल्के तटस्थ रंग पसंद हैं।
👔|I'm looking for something formal.|Cerco qualcosa di elegante.|Я ищу что-нибудь официальное.|Busco algo formal.|Je cherche quelque chose de formel.|Ich suche etwas Formelles.|Estou procurando algo formal.|我在找正式一点的衣服。|أبحث عن شيء رسمي.|मैं औपचारिक कपड़े ढूँढ़ रहा हूँ।
🌿|Is it made of cotton?|È di cotone?|Это из хлопка?|¿Es de algodón?|C’est en coton ?|Ist es aus Baumwolle?|É de algodão?|这是棉质的吗？|هل هو مصنوع من القطن؟|क्या यह सूती है?
`);
addLesson('clothing','purchase','Choosing and buying|Scegliere e comprare|Выбираем и покупаем|Elegir y comprar|Choisir et acheter|Auswählen und kaufen|Escolher e comprar|挑选与购买|الاختيار والشراء|चुनना और खरीदना',[9],`
💬|Which one looks better?|Quale sta meglio?|Какой выглядит лучше?|¿Cuál queda mejor?|Lequel me va le mieux ?|Welches sieht besser aus?|Qual fica melhor?|哪件更好看？|أيهما يبدو أفضل؟|कौन-सा बेहतर दिखता है?
🛍️|I'll buy both.|Li compro entrambi.|Я куплю оба.|Me llevo los dos.|Je prends les deux.|Ich nehme beide.|Vou levar os dois.|两件我都买。|سأشتري كليهما.|मैं दोनों खरीदूँगा।
🧾|Can I exchange this later?|Posso cambiarlo più tardi?|Могу ли я обменять это позже?|¿Puedo cambiarlo más tarde?|Puis-je l’échanger plus tard ?|Kann ich es später umtauschen?|Posso trocar depois?|以后可以换货吗？|هل يمكنني استبداله لاحقًا؟|क्या मैं इसे बाद में बदल सकता हूँ?
`);
addLesson('shopping','prices','Prices and offers|Prezzi e offerte|Цены и скидки|Precios y ofertas|Prix et promotions|Preise und Angebote|Preços e ofertas|价格与优惠|الأسعار والعروض|दाम और ऑफ़र',[0,1,4,17],`
💰|Is there a cheaper one?|Ce n’è uno più economico?|Есть подешевле?|¿Hay uno más barato?|Y en a-t-il un moins cher ?|Gibt es ein günstigeres?|Tem um mais barato?|有便宜一点的吗？|هل يوجد واحد أرخص؟|क्या इससे सस्ता है?
🏷️|Is the discount included?|Lo sconto è già incluso?|Скидка уже учтена?|¿Está incluido el descuento?|La réduction est-elle comprise ?|Ist der Rabatt schon enthalten?|O desconto já está incluído?|折扣已经算进去了吗？|هل الخصم محسوب بالفعل؟|क्या छूट शामिल है?
`);
addLesson('shopping','items','Shopping vocabulary|Vocabolario degli acquisti|Словарь покупок|Vocabulario de compras|Vocabulaire des achats|Einkaufswortschatz|Vocabulário de compras|购物词汇|مفردات التسوق|खरीदारी के शब्द',[8,9,10,11,12],`
🛍️|shopping bag|borsa della spesa|пакет для покупок|bolsa de compras|sac de courses|Einkaufstasche|sacola de compras|购物袋|كيس تسوق|खरीदारी का थैला
`);
addLesson('shopping','tryon','Trying on|Provare|Примерка|Probarse ropa|Essayer des vêtements|Anprobieren|Experimentar roupas|试穿|تجربة الملابس|कपड़े आज़माना',[2,3,5,14,15,16],`
🪞|Can I see myself in the mirror?|Posso guardarmi allo specchio?|Можно посмотреть на себя в зеркало?|¿Puedo mirarme en el espejo?|Puis-je me regarder dans le miroir ?|Kann ich mich im Spiegel ansehen?|Posso me ver no espelho?|我可以照照镜子吗？|هل يمكنني النظر إلى نفسي في المرآة؟|क्या मैं आईने में देख सकता हूँ?
`);
addLesson('shopping','payment','At the checkout|Alla cassa|На кассе|En caja|À la caisse|An der Kasse|No caixa|结账|عند صندوق الدفع|कैश काउंटर पर',[13,18,19],`
💳|Do you accept contactless payments?|Accettate pagamenti contactless?|Вы принимаете бесконтактную оплату?|¿Aceptan pagos sin contacto?|Acceptez-vous le paiement sans contact ?|Akzeptieren Sie kontaktlose Zahlungen?|Aceitam pagamento por aproximação?|可以非接触支付吗？|هل تقبلون الدفع دون تلامس؟|क्या आप संपर्करहित भुगतान स्वीकार करते हैं?
🪙|I’ll pay in cash.|Pago in contanti.|Я заплачу наличными.|Pagaré en efectivo.|Je paie en espèces.|Ich bezahle bar.|Vou pagar em dinheiro.|我付现金。|سأدفع نقدًا.|मैं नकद भुगतान करूँगा।
`);
addLesson('shopping','returns','Returns and help|Resi e assistenza|Возврат и помощь|Devoluciones y ayuda|Retours et aide|Rückgabe und Hilfe|Devoluções e ajuda|退货与帮助|الإرجاع والمساعدة|वापसी और सहायता',[6,7],`
🧾|I still have the receipt.|Ho ancora lo scontrino.|У меня сохранился чек.|Sigo teniendo el recibo.|J’ai encore le ticket de caisse.|Ich habe die Quittung noch.|Ainda tenho o recibo.|我还留着收据。|ما زال الإيصال معي.|मेरे पास अभी भी रसीद है।
📦|This item is damaged.|Questo articolo è danneggiato.|Этот товар повреждён.|Este artículo está dañado.|Cet article est abîmé.|Dieser Artikel ist beschädigt.|Este produto está danificado.|这件商品损坏了。|هذه السلعة تالفة.|यह सामान क्षतिग्रस्त है।
↩️|I'd like a refund.|Vorrei un rimborso.|Я хотел бы вернуть деньги.|Quisiera un reembolso.|Je voudrais un remboursement.|Ich möchte eine Rückerstattung.|Gostaria de um reembolso.|我想退款。|أريد استرداد المبلغ.|मुझे पैसे वापस चाहिए।
`);
addLesson('workmeeting','opening','Opening a meeting|Aprire una riunione|Начало встречи|Abrir una reunión|Ouvrir une réunion|Eine Sitzung eröffnen|Abrir uma reunião|开启会议|افتتاح الاجتماع|बैठक शुरू करना',[0,5],`
📋|Has everyone received the agenda?|Tutti hanno ricevuto l’ordine del giorno?|Все получили повестку?|¿Todos han recibido la agenda?|Tout le monde a reçu l’ordre du jour ?|Haben alle die Tagesordnung erhalten?|Todos receberam a pauta?|大家都收到议程了吗？|هل تلقّى الجميع جدول الأعمال؟|क्या सभी को कार्यसूची मिली है?
🎯|Here is what we need to achieve today.|Ecco cosa dobbiamo raggiungere oggi.|Вот чего нам нужно достичь сегодня.|Esto es lo que debemos conseguir hoy.|Voici ce que nous devons accomplir aujourd’hui.|Das möchten wir heute erreichen.|Aqui está o que precisamos alcançar hoje.|这是我们今天需要实现的目标。|إليك ما علينا تحقيقه اليوم.|आज हमें यह हासिल करना है।
💬|Let's hear everyone's views.|Sentiamo le opinioni di tutti.|Давайте выслушаем всех.|Escuchemos la opinión de todos.|Écoutons l’avis de chacun.|Hören wir uns alle Meinungen an.|Vamos ouvir a opinião de todos.|我们听听大家的意见吧。|لنستمع إلى آراء الجميع.|आइए सबकी राय सुनें।
`);
addLesson('workmeeting','discussion','Discussion and clarification|Discussione e chiarimenti|Обсуждение и уточнения|Debate y aclaración|Discussion et clarification|Diskussion und Klärung|Discussão e esclarecimentos|讨论与澄清|النقاش والتوضيح|चर्चा और स्पष्टीकरण',[6,7],`
❓|Could you clarify your point?|Potresti chiarire il tuo punto?|Можешь пояснить свою мысль?|¿Podrías aclarar tu argumento?|Pourrais-tu préciser ton propos ?|Könntest du deinen Punkt erläutern?|Poderia esclarecer seu ponto?|你能进一步说明你的观点吗？|هل يمكنك توضيح وجهة نظرك؟|क्या आप अपनी बात स्पष्ट कर सकते हैं?
🤝|I see your point, but I have a concern.|Capisco il tuo punto, ma ho una perplessità.|Понимаю твою мысль, но есть сомнение.|Entiendo tu punto, pero tengo una inquietud.|Je comprends ton point de vue, mais j’ai une inquiétude.|Ich verstehe deinen Standpunkt, habe aber Bedenken.|Entendo seu ponto, mas tenho uma preocupação.|我理解你的观点，但我有些顾虑。|أتفهم وجهة نظرك، لكن لديّ قلق.|आपकी बात समझता हूँ, लेकिन मुझे एक चिंता है।
📊|Can we look at the figures first?|Possiamo prima esaminare i dati?|Можем сначала посмотреть цифры?|¿Podemos revisar las cifras primero?|Pouvons-nous d’abord examiner les chiffres ?|Können wir uns zuerst die Zahlen ansehen?|Podemos analisar os números primeiro?|我们能先看看数据吗？|هل يمكننا النظر إلى الأرقام أولًا؟|क्या हम पहले आँकड़े देख सकते हैं?
`);
addLesson('workmeeting','decisions','Decisions|Decisioni|Принятие решений|Decisiones|Décisions|Entscheidungen|Decisões|决策|القرارات|निर्णय',[8],`
✅|Are we all agreed?|Siamo tutti d’accordo?|Мы все согласны?|¿Estamos todos de acuerdo?|Sommes-nous tous d’accord ?|Sind wir uns alle einig?|Estamos todos de acordo?|大家都同意吗？|هل نحن جميعًا متفقون؟|क्या हम सब सहमत हैं?
⏳|Let's postpone the decision until Friday.|Rimandiamo la decisione a venerdì.|Отложим решение до пятницы.|Aplacemos la decisión hasta el viernes.|Reportons la décision à vendredi.|Verschieben wir die Entscheidung auf Freitag.|Vamos adiar a decisão até sexta-feira.|把决定推迟到周五吧。|لنؤجل القرار إلى الجمعة.|निर्णय शुक्रवार तक टाल दें।
✍️|Let's put that in the minutes.|Mettiamolo a verbale.|Внесём это в протокол.|Incluyámoslo en el acta.|Inscrivons cela au compte rendu.|Nehmen wir das ins Protokoll auf.|Vamos registrar isso na ata.|把这点记入会议纪要吧。|لنُدرج ذلك في المحضر.|इसे बैठक के विवरण में लिख लें।
`);
addLesson('workmeeting','actions','Action points|Azioni da intraprendere|Следующие действия|Tareas pendientes|Actions à mener|Nächste Schritte|Próximas ações|行动事项|خطوات العمل|अगले कदम',[1,2],`
👤|Who will take responsibility for this?|Chi si assumerà la responsabilità?|Кто за это ответит?|¿Quién se hará responsable de esto?|Qui prendra la responsabilité de cela ?|Wer übernimmt dafür die Verantwortung?|Quem assumirá a responsabilidade por isso?|谁来负责这件事？|من سيتحمل مسؤولية ذلك؟|इसकी ज़िम्मेदारी कौन लेगा?
📅|Can we set a realistic deadline?|Possiamo fissare una scadenza realistica?|Можем установить реалистичный срок?|¿Podemos fijar un plazo realista?|Pouvons-nous fixer une échéance réaliste ?|Können wir eine realistische Frist setzen?|Podemos definir um prazo realista?|我们能设定一个现实的截止日期吗？|هل يمكننا تحديد موعد نهائي واقعي؟|क्या हम एक यथार्थवादी समय-सीमा तय कर सकते हैं?
`);
addLesson('workmeeting','followup','Follow-up|Seguito|После встречи|Seguimiento|Suivi|Nachbereitung|Acompanhamento|会议后续|المتابعة|अनुवर्ती कार्रवाई',[3,4,9],`
📨|I'll circulate the minutes by tomorrow.|Invierò il verbale entro domani.|Разошлю протокол до завтра.|Enviaré el acta a todos antes de mañana.|Je diffuserai le compte rendu d’ici demain.|Ich werde das Protokoll bis morgen verschicken.|Vou enviar a ata a todos até amanhã.|我会在明天之前发送会议纪要。|سأوزع المحضر بحلول الغد.|मैं कल तक बैठक का विवरण सबको भेज दूँगा।
🔁|Let's check our progress next week.|Verifichiamo i progressi la prossima settimana.|Проверим прогресс на следующей неделе.|Revisemos el progreso la próxima semana.|Faisons le point la semaine prochaine.|Überprüfen wir nächste Woche den Fortschritt.|Vamos verificar o progresso na próxima semana.|我们下周检查进展吧。|لنراجع تقدمنا الأسبوع المقبل.|अगले सप्ताह प्रगति की समीक्षा करें।
`);
/* Advanced conversation modules: freely selectable, not locked by earlier lessons. */
function newAdvancedTopic(id,level,icon,title){
 const v=title.split('|');if(v.length!==10||COURSE.some(c=>c.id===id))throw Error('Advanced topic '+id);
 COURSE.push({id,level,icon,title:[v[0],v[1],v[2]],names:Object.fromEntries(LANGS.map((a,j)=>[a[0],v[j]])),description:[],grammar:[],items:[],extended:true,conversation:true});
}
newAdvancedTopic('equality','B2','⚖️','Social issues & equality|Questioni sociali e uguaglianza|Социальные проблемы и равенство|Problemas sociales e igualdad|Questions sociales et égalité|Soziale Fragen und Gleichberechtigung|Questões sociais e igualdade|社会问题与平等|القضايا الاجتماعية والمساواة|सामाजिक मुद्दे और समानता');
addLesson('equality','opportunity','Equal opportunities|Pari opportunità|Равные возможности|Igualdad de oportunidades|Égalité des chances|Chancengleichheit|Igualdade de oportunidades|机会平等|تكافؤ الفرص|समान अवसर',[],`
⚖️|equal opportunities|pari opportunità|равные возможности|igualdad de oportunidades|égalité des chances|Chancengleichheit|igualdade de oportunidades|机会平等|تكافؤ الفرص|समान अवसर
🎓|Access to education should not depend on income.|L’accesso all’istruzione non dovrebbe dipendere dal reddito.|Доступ к образованию не должен зависеть от дохода.|El acceso a la educación no debería depender de los ingresos.|L’accès à l’éducation ne devrait pas dépendre du revenu.|Der Zugang zu Bildung sollte nicht vom Einkommen abhängen.|O acesso à educação não deveria depender da renda.|受教育的机会不应该取决于收入。|يجب ألا يعتمد الوصول إلى التعليم على الدخل.|शिक्षा तक पहुँच आय पर निर्भर नहीं होनी चाहिए।
💬|What does equality of opportunity mean to you?|Che cosa significano per te le pari opportunità?|Что для тебя значит равенство возможностей?|¿Qué significa para ti la igualdad de oportunidades?|Que signifie pour vous l’égalité des chances ?|Was bedeutet Chancengleichheit für dich?|O que significa igualdade de oportunidades para você?|机会平等对你意味着什么？|ماذا يعني لك تكافؤ الفرص؟|आपके लिए समान अवसर का क्या अर्थ है?
🧭|Removing barriers can create more opportunities.|Eliminare le barriere può creare maggiori opportunità.|Устранение барьеров может создать больше возможностей.|Eliminar barreras puede crear más oportunidades.|Supprimer les obstacles peut créer davantage d’opportunités.|Der Abbau von Barrieren kann mehr Chancen schaffen.|Eliminar barreiras pode criar mais oportunidades.|消除障碍可以创造更多机会。|يمكن لإزالة الحواجز أن تخلق مزيدًا من الفرص.|बाधाएँ दूर करने से अधिक अवसर पैदा हो सकते हैं।
`);
addLesson('equality','fairness','Fairness and inclusion|Equità e inclusione|Справедливость и инклюзия|Equidad e inclusión|Équité et inclusion|Fairness und Inklusion|Equidade e inclusão|公平与包容|الإنصاف والشمول|निष्पक्षता और समावेशन',[],`
🤝|social inclusion|inclusione sociale|социальная инклюзия|inclusión social|inclusion sociale|soziale Inklusion|inclusão social|社会包容|الاندماج الاجتماعي|सामाजिक समावेशन
💬|How can communities become more inclusive?|Come possono le comunità diventare più inclusive?|Как сделать сообщества более инклюзивными?|¿Cómo pueden las comunidades ser más inclusivas?|Comment les communautés peuvent-elles devenir plus inclusives ?|Wie können Gemeinschaften inklusiver werden?|Como as comunidades podem se tornar mais inclusivas?|如何让社区更具包容性？|كيف يمكن للمجتمعات أن تصبح أكثر شمولًا؟|समुदाय अधिक समावेशी कैसे बन सकते हैं?
🌍|Different perspectives can strengthen a community.|Prospettive diverse possono rafforzare una comunità.|Разные точки зрения могут укрепить сообщество.|Distintas perspectivas pueden fortalecer una comunidad.|Des perspectives différentes peuvent renforcer une communauté.|Unterschiedliche Perspektiven können eine Gemeinschaft stärken.|Perspectivas diferentes podem fortalecer uma comunidade.|不同的观点可以增强社区的凝聚力。|يمكن لوجهات النظر المختلفة أن تقوي المجتمع.|अलग-अलग दृष्टिकोण समुदाय को मज़बूत बना सकते हैं।
💡|Fairness does not always mean treating everyone identically.|L’equità non significa sempre trattare tutti allo stesso modo.|Справедливость не всегда означает одинаковое отношение ко всем.|La equidad no siempre significa tratar a todos de forma idéntica.|L’équité ne signifie pas toujours traiter tout le monde de manière identique.|Fairness bedeutet nicht immer, alle gleich zu behandeln.|Equidade nem sempre significa tratar todos de forma idêntica.|公平并不总是意味着以完全相同的方式对待每个人。|الإنصاف لا يعني دائمًا معاملة الجميع بالطريقة نفسها.|निष्पक्षता का मतलब हमेशा सबके साथ एक जैसा व्यवहार करना नहीं है।
`);
addLesson('equality','poverty','Poverty and inequality|Povertà e disuguaglianza|Бедность и неравенство|Pobreza y desigualdad|Pauvreté et inégalités|Armut und Ungleichheit|Pobreza e desigualdade|贫困与不平等|الفقر وعدم المساواة|गरीबी और असमानता',[],`
🏠|affordable housing|alloggi a prezzi accessibili|доступное жильё|vivienda asequible|logement abordable|bezahlbarer Wohnraum|moradia acessível|可负担住房|سكن ميسور التكلفة|किफ़ायती आवास
📊|income inequality|disuguaglianza di reddito|неравенство доходов|desigualdad de ingresos|inégalité des revenus|Einkommensungleichheit|desigualdade de renda|收入不平等|عدم المساواة في الدخل|आय असमानता
💬|What can cities do to reduce poverty?|Che cosa possono fare le città per ridurre la povertà?|Что могут сделать города для сокращения бедности?|¿Qué pueden hacer las ciudades para reducir la pobreza?|Que peuvent faire les villes pour réduire la pauvreté ?|Was können Städte tun, um Armut zu verringern?|O que as cidades podem fazer para reduzir a pobreza?|城市可以采取什么措施减少贫困？|ماذا يمكن للمدن أن تفعل للحد من الفقر؟|शहर गरीबी कम करने के लिए क्या कर सकते हैं?
🤝|Long-term solutions require cooperation.|Le soluzioni a lungo termine richiedono collaborazione.|Долгосрочные решения требуют сотрудничества.|Las soluciones a largo plazo requieren cooperación.|Les solutions à long terme exigent une coopération.|Langfristige Lösungen erfordern Zusammenarbeit.|Soluções de longo prazo exigem cooperação.|长期解决方案需要合作。|تتطلب الحلول طويلة الأجل التعاون.|दीर्घकालीन समाधानों के लिए सहयोग ज़रूरी है।
`);
addLesson('equality','bias','Bias and prejudice|Pregiudizi e stereotipi|Предрассудки и стереотипы|Sesgos y prejuicios|Biais et préjugés|Vorurteile und Stereotype|Vieses e preconceitos|偏见与刻板印象|التحيز والأحكام المسبقة|पूर्वाग्रह और रूढ़ियाँ',[],`
🧠|unconscious bias|pregiudizio inconscio|неосознанное предубеждение|sesgo inconsciente|biais inconscient|unbewusste Voreingenommenheit|viés inconsciente|无意识偏见|تحيز غير واعٍ|अचेतन पूर्वाग्रह
💬|How can we challenge stereotypes?|Come possiamo mettere in discussione gli stereotipi?|Как мы можем бороться со стереотипами?|¿Cómo podemos cuestionar los estereotipos?|Comment pouvons-nous remettre en question les stéréotypes ?|Wie können wir Stereotype hinterfragen?|Como podemos questionar estereótipos?|我们如何挑战刻板印象？|كيف يمكننا مواجهة الصور النمطية؟|हम रूढ़ियों को कैसे चुनौती दे सकते हैं?
👂|Listening to lived experiences can change our assumptions.|Ascoltare esperienze vissute può cambiare le nostre supposizioni.|Чужой жизненный опыт может изменить наши представления.|Escuchar experiencias vividas puede cambiar nuestras suposiciones.|Écouter les expériences vécues peut changer nos perceptions.|Das Zuhören bei persönlichen Erfahrungen kann unsere Annahmen verändern.|Ouvir experiências vividas pode mudar nossas suposições.|倾听他人的亲身经历可以改变我们的假设。|يمكن للاستماع إلى التجارب الشخصية أن يغيّر افتراضاتنا.|लोगों के वास्तविक अनुभव सुनने से हमारी धारणाएँ बदल सकती हैं।
🤝|We should distinguish criticism from discrimination.|Dovremmo distinguere la critica dalla discriminazione.|Следует различать критику и дискриминацию.|Debemos distinguir la crítica de la discriminación.|Il faut distinguer la critique de la discrimination.|Wir sollten Kritik von Diskriminierung unterscheiden.|Devemos distinguir crítica de discriminação.|我们应该区分批评与歧视。|ينبغي التمييز بين النقد والتمييز.|हमें आलोचना और भेदभाव में अंतर करना चाहिए।
`);
addLesson('equality','change','Social change|Cambiamento sociale|Социальные изменения|Cambio social|Changement social|Sozialer Wandel|Mudança social|社会变革|التغيير الاجتماعي|सामाजिक परिवर्तन',[],`
🏛️|public policy|politica pubblica|государственная политика|política pública|politique publique|öffentliche Politik|política pública|公共政策|السياسة العامة|सार्वजनिक नीति
🌱|grassroots movement|movimento dal basso|общественное движение снизу|movimiento de base|mouvement citoyen|Basisbewegung|movimento de base|基层运动|حركة شعبية قاعدية|जन-आधारित आंदोलन
💬|What would you change in your community?|Che cosa cambieresti nella tua comunità?|Что бы ты изменил в своём сообществе?|¿Qué cambiarías en tu comunidad?|Que changeriez-vous dans votre communauté ?|Was würdest du in deiner Gemeinschaft ändern?|O que você mudaria na sua comunidade?|你想改变社区中的什么？|ماذا ستغيّر في مجتمعك؟|आप अपने समुदाय में क्या बदलेंगे?
🌍|Small actions can contribute to lasting change.|Piccole azioni possono contribuire a un cambiamento duraturo.|Маленькие действия могут привести к устойчивым изменениям.|Las pequeñas acciones pueden contribuir a un cambio duradero.|De petites actions peuvent contribuer à un changement durable.|Kleine Taten können zu nachhaltigem Wandel beitragen.|Pequenas ações podem contribuir para mudanças duradouras.|小小的行动也能促进持久的改变。|يمكن للأفعال الصغيرة أن تساهم في تغيير دائم.|छोटे कदम स्थायी बदलाव में योगदान दे सकते हैं।
`);
newAdvancedTopic('deepconversations','C1','🌌','Life & deep conversations|Vita e conversazioni profonde|Жизнь и глубокие разговоры|Vida y conversaciones profundas|La vie et les conversations profondes|Leben und tiefgründige Gespräche|Vida e conversas profundas|人生与深度对话|الحياة والحوارات العميقة|जीवन और गहरी बातचीत');
addLesson('deepconversations','meaning','Happiness and purpose|Felicità e senso della vita|Счастье и смысл жизни|Felicidad y sentido vital|Bonheur et sens de la vie|Glück und Lebenssinn|Felicidade e sentido da vida|幸福与人生意义|السعادة ومعنى الحياة|खुशी और जीवन का अर्थ',[],`
🌞|What makes life meaningful to you?|Che cosa dà senso alla tua vita?|Что придаёт смысл твоей жизни?|¿Qué da sentido a tu vida?|Qu’est-ce qui donne un sens à votre vie ?|Was verleiht deinem Leben Sinn?|O que dá sentido à sua vida?|什么让你觉得人生有意义？|ما الذي يمنح حياتك معنى؟|आपके जीवन को अर्थ क्या देता है?
💭|a sense of purpose|senso di scopo|чувство цели|sentido de propósito|sentiment d’avoir un but|Sinnhaftigkeit|senso de propósito|目标感|الإحساس بالهدف|उद्देश्य का बोध
🌱|Fulfilment is not necessarily tied to material success.|La realizzazione personale non è necessariamente legata al successo materiale.|Самореализация не обязательно связана с материальным успехом.|La realización personal no está necesariamente ligada al éxito material.|L’épanouissement n’est pas nécessairement lié à la réussite matérielle.|Erfüllung ist nicht zwangsläufig an materiellen Erfolg gebunden.|A realização pessoal não está necessariamente ligada ao sucesso material.|充实感并不一定与物质成功有关。|الرضا عن الذات ليس مرتبطًا بالضرورة بالنجاح المادي.|संतुष्टि ज़रूरी नहीं कि भौतिक सफलता से जुड़ी हो।
`);
addLesson('deepconversations','ambitions','Dreams and ambitions|Sogni e ambizioni|Мечты и амбиции|Sueños y ambiciones|Rêves et ambitions|Träume und Ambitionen|Sonhos e ambições|梦想与抱负|الأحلام والطموحات|सपने और महत्वाकांक्षाएँ',[],`
✨|What would you pursue if you were not afraid of failing?|Che cosa perseguiresti se non avessi paura di fallire?|К чему бы ты стремился, если бы не боялся неудачи?|¿Qué perseguirías si no tuvieras miedo a fracasar?|Que poursuivriez-vous si vous n’aviez pas peur d’échouer ?|Was würdest du verfolgen, wenn du keine Angst vor dem Scheitern hättest?|O que você buscaria se não tivesse medo de fracassar?|如果不害怕失败，你会追求什么？|ما الذي ستسعى إليه لو لم تخشَ الفشل؟|यदि असफलता का डर न हो तो आप क्या हासिल करना चाहेंगे?
🎯|to pursue a lifelong ambition|perseguire un’ambizione di tutta la vita|стремиться к мечте всей жизни|perseguir una ambición de toda la vida|poursuivre une ambition de toujours|einen Lebenstraum verfolgen|perseguir uma ambição de vida|追求毕生抱负|السعي وراء طموح العمر|जीवनभर की महत्वाकांक्षा का पीछा करना
🧭|Our priorities often evolve as we gain experience.|Le nostre priorità spesso evolvono con l’esperienza.|Наши приоритеты часто меняются с опытом.|Nuestras prioridades suelen evolucionar con la experiencia.|Nos priorités évoluent souvent avec l’expérience.|Unsere Prioritäten verändern sich oft mit zunehmender Erfahrung.|Nossas prioridades costumam evoluir com a experiência.|随着经验的积累，我们的优先事项往往会改变。|غالبًا ما تتطور أولوياتنا مع اكتساب الخبرة.|अनुभव बढ़ने के साथ हमारी प्राथमिकताएँ अक्सर बदलती हैं।
`);
addLesson('deepconversations','success','Success and setbacks|Successo e insuccessi|Успех и неудачи|Éxito y fracasos|Succès et échecs|Erfolg und Rückschläge|Sucesso e fracassos|成功与挫折|النجاح والإخفاقات|सफलता और असफलताएँ',[],`
🏆|How has a setback shaped the person you are today?|In che modo una battuta d’arresto ha plasmato la persona che sei oggi?|Как неудача повлияла на то, кем ты стал сегодня?|¿Cómo te ha moldeado un contratiempo hasta ser quien eres hoy?|Comment un revers a-t-il façonné la personne que vous êtes aujourd’hui ?|Wie hat ein Rückschlag dich zu dem Menschen gemacht, der du heute bist?|Como um revés moldou a pessoa que você é hoje?|一次挫折如何塑造了今天的你？|كيف شكّلتك نكسة لتصبح الشخص الذي أنت عليه اليوم؟|किस असफलता ने आपको आज का व्यक्ति बनने में मदद की?
🧗|resilience in the face of adversity|resilienza di fronte alle avversità|стойкость перед лицом трудностей|resiliencia ante la adversidad|résilience face à l’adversité|Widerstandsfähigkeit angesichts von Widrigkeiten|resiliência diante da adversidade|面对逆境的韧性|الصمود في مواجهة الشدائد|विपरीत परिस्थितियों में दृढ़ता
🌱|Failure can be a source of insight rather than a verdict.|Il fallimento può essere una fonte di comprensione, non un verdetto.|Неудача может стать источником понимания, а не приговором.|El fracaso puede ser una fuente de aprendizaje y no un veredicto.|L’échec peut être une source de compréhension plutôt qu’un verdict.|Scheitern kann eine Erkenntnisquelle statt eines Urteils sein.|O fracasso pode ser uma fonte de aprendizado, não um veredito.|失败可以带来启发，而不是最终定论。|قد يكون الفشل مصدرًا للبصيرة بدلًا من أن يكون حكمًا نهائيًا.|असफलता अंतिम फ़ैसला नहीं, बल्कि समझ का स्रोत हो सकती है।
`);
addLesson('deepconversations','regrets','Fears and regrets|Paure e rimpianti|Страхи и сожаления|Miedos y arrepentimientos|Peurs et regrets|Ängste und Bedauern|Medos e arrependimentos|恐惧与遗憾|المخاوف والندم|डर और पछतावा',[],`
💬|Is there a decision you would make differently today?|C’è una decisione che oggi prenderesti diversamente?|Есть ли решение, которое сегодня ты принял бы иначе?|¿Hay una decisión que tomarías de otra manera hoy?|Y a-t-il une décision que vous prendriez autrement aujourd’hui ?|Gibt es eine Entscheidung, die du heute anders treffen würdest?|Há alguma decisão que você tomaria de outra forma hoje?|有没有一个决定是你今天会用不同方式做出的？|هل هناك قرار كنت ستتخذه بشكل مختلف اليوم؟|क्या ऐसा कोई निर्णय है जिसे आप आज अलग तरह से लेंगे?
🕰️|to come to terms with the past|fare i conti con il passato|смириться с прошлым|aceptar el pasado|faire la paix avec le passé|sich mit der Vergangenheit abfinden|fazer as pazes com o passado|与过去和解|التصالح مع الماضي|अतीत को स्वीकार करना
💚|It is possible to regret a choice and still learn from it.|È possibile rimpiangere una scelta e imparare comunque da essa.|Можно сожалеть о выборе и всё же извлечь из него урок.|Es posible arrepentirse de una elección y aun así aprender de ella.|On peut regretter un choix et malgré tout en tirer des leçons.|Man kann eine Entscheidung bereuen und dennoch daraus lernen.|É possível se arrepender de uma escolha e ainda aprender com ela.|人可以为一个选择感到遗憾，同时从中学习。|يمكن أن تندم على اختيار ما وتتعلم منه في الوقت نفسه.|किसी चुनाव पर पछतावा होने पर भी उससे सीखा जा सकता है।
`);
addLesson('deepconversations','decisions','Difficult decisions|Decisioni difficili|Сложные жизненные решения|Decisiones difíciles|Décisions difficiles|Schwierige Entscheidungen|Decisões difíceis|艰难的决定|القرارات الصعبة|कठिन निर्णय',[],`
⚖️|How do you decide when two values conflict?|Come decidi quando due valori entrano in conflitto?|Как ты принимаешь решения, когда два принципа противоречат друг другу?|¿Cómo decides cuando dos valores entran en conflicto?|Comment décidez-vous lorsque deux valeurs s’opposent ?|Wie entscheidest du, wenn zwei Werte miteinander in Konflikt stehen?|Como você decide quando dois valores entram em conflito?|当两种价值观发生冲突时，你如何做决定？|كيف تتخذ قرارًا عندما تتعارض قيمتان؟|जब दो मूल्यों में टकराव हो तो आप निर्णय कैसे लेते हैं?
🧭|to weigh the consequences|soppesare le conseguenze|взвесить последствия|sopesar las consecuencias|peser les conséquences|die Folgen abwägen|ponderar as consequências|权衡后果|موازنة العواقب|परिणामों को तौलना
💡|Uncertainty does not eliminate the need to make a choice.|L’incertezza non elimina la necessità di scegliere.|Неопределённость не отменяет необходимости сделать выбор.|La incertidumbre no elimina la necesidad de elegir.|L’incertitude n’élimine pas la nécessité de choisir.|Unsicherheit beseitigt nicht die Notwendigkeit, sich zu entscheiden.|A incerteza não elimina a necessidade de escolher.|不确定性并不能消除作出选择的必要性。|عدم اليقين لا يلغي ضرورة الاختيار.|अनिश्चितता चुनाव करने की आवश्यकता समाप्त नहीं करती।
`);
addLesson('deepconversations','morality','Moral dilemmas|Dilemmi morali|Моральные дилеммы|Dilemas morales|Dilemmes moraux|Moralische Dilemmata|Dilemas morais|道德困境|المعضلات الأخلاقية|नैतिक दुविधाएँ',[],`
⚖️|Can a good intention justify a harmful outcome?|Una buona intenzione può giustificare un esito dannoso?|Может ли благое намерение оправдать вредный результат?|¿Puede una buena intención justificar un resultado perjudicial?|Une bonne intention peut-elle justifier un résultat nuisible ?|Kann eine gute Absicht ein schädliches Ergebnis rechtfertigen?|Uma boa intenção pode justificar um resultado prejudicial?|善意能否为有害的结果辩护？|هل يمكن لنية حسنة أن تبرر نتيجة ضارة؟|क्या अच्छा इरादा हानिकारक परिणाम को सही ठहरा सकता है?
🧠|ethical responsibility|responsabilità etica|этическая ответственность|responsabilidad ética|responsabilité éthique|ethische Verantwortung|responsabilidade ética|伦理责任|المسؤولية الأخلاقية|नैतिक ज़िम्मेदारी
🤝|We may disagree about what constitutes the right thing to do.|Possiamo non essere d’accordo su quale sia la cosa giusta da fare.|Мы можем расходиться во мнениях о том, как правильно поступить.|Podemos discrepar sobre qué es lo correcto.|Nous pouvons être en désaccord sur ce qu’il convient de faire.|Wir sind uns möglicherweise uneinig darüber, was richtiges Handeln ist.|Podemos discordar sobre o que é certo fazer.|我们可能对什么才是正确的做法有不同意见。|قد نختلف حول ما يُعدّ التصرف الصحيح.|सही काम क्या है, इस पर हमारी राय अलग हो सकती है।
`);
addLesson('deepconversations','humanity','The future of humanity|Il futuro dell’umanità|Будущее человечества|El futuro de la humanidad|L’avenir de l’humanité|Die Zukunft der Menschheit|O futuro da humanidade|人类的未来|مستقبل البشرية|मानवता का भविष्य',[],`
🌍|What kind of world should we leave to future generations?|Che tipo di mondo dovremmo lasciare alle generazioni future?|Какой мир мы должны оставить будущим поколениям?|¿Qué mundo deberíamos dejar a las generaciones futuras?|Quel monde devrions-nous laisser aux générations futures ?|Welche Welt sollten wir künftigen Generationen hinterlassen?|Que tipo de mundo devemos deixar para as gerações futuras?|我们应该给后代留下怎样的世界？|أي عالم ينبغي أن نتركه للأجيال القادمة؟|हमें आने वाली पीढ़ियों के लिए कैसी दुनिया छोड़नी चाहिए?
🔬|technological and ethical progress|progresso tecnologico ed etico|технологический и этический прогресс|progreso tecnológico y ético|progrès technologique et éthique|technologischer und ethischer Fortschritt|progresso tecnológico e ético|技术与伦理进步|التقدم التكنولوجي والأخلاقي|तकनीकी और नैतिक प्रगति
🌱|Our collective choices will shape the future of humanity.|Le nostre scelte collettive plasmeranno il futuro dell’umanità.|Наши коллективные решения определят будущее человечества.|Nuestras decisiones colectivas darán forma al futuro de la humanidad.|Nos choix collectifs façonneront l’avenir de l’humanité.|Unsere gemeinsamen Entscheidungen werden die Zukunft der Menschheit prägen.|Nossas escolhas coletivas moldarão o futuro da humanidade.|我们的集体选择将塑造人类的未来。|ستشكّل اختياراتنا الجماعية مستقبل البشرية.|हमारे सामूहिक चुनाव मानवता के भविष्य को आकार देंगे।
`);
