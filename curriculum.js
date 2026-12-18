/* GoEasy course content. Each row is a picture cue and ten aligned translations.
   English | Italian | Russian | Spanish | French | German | Portuguese | Mandarin | Arabic | Hindi */
const LANGS=[
['en','English','🇬🇧','en-GB'],['it','Italiano','🇮🇹','it-IT'],['ru','Русский','🇷🇺','ru-RU'],['es','Español','🇪🇸','es-ES'],['fr','Français','🇫🇷','fr-FR'],['de','Deutsch','🇩🇪','de-DE'],['pt','Português','🇧🇷','pt-BR'],['zh','中文','🇨🇳','zh-CN'],['ar','العربية','🇸🇦','ar-SA'],['hi','हिन्दी','🇮🇳','hi-IN']];
const LEVELS=[['A1','Beginner','Principiante','Начальный'],['A2','Pre-intermediate','Elementare','Базовый'],['B1','Intermediate','Intermedio','Средний'],['B2','Upper-intermediate','Intermedio avanzato','Выше среднего'],['C1','Advanced','Avanzato','Продвинутый']];
const COURSE=[];
function topic(id,level,icon,title,description,raw,grammar=''){
 const rows=raw.trim().split('\n').map(l=>l.trim().split('|').map(s=>s.trim()));
 for(const row of rows)if(row.length!==11)throw Error(id+' invalid row: '+row.join('|'));
 COURSE.push({id,level,icon,title:title.split('|'),description:description.split('|'),items:rows.map((r,i)=>({id:id+'-'+i,icon:r[0],text:Object.fromEntries(LANGS.map((l,j)=>[l[0],r[j+1]]))})),grammar:grammar.split('|')});
}
topic('greetings','A1','👋','Greetings|Saluti|Приветствия','Say hello, goodbye and be polite.|Saluta e usa formule di cortesia.|Поздоровайся и используй вежливые фразы.',`
👋|Hello!|Ciao!|Привет!|¡Hola!|Salut !|Hallo!|Olá!|你好！|مرحبًا!|नमस्ते!
🌅|Good morning!|Buongiorno!|Доброе утро!|¡Buenos días!|Bonjour !|Guten Morgen!|Bom dia!|早上好！|صباح الخير!|सुप्रभात!
🌇|Good evening!|Buonasera!|Добрый вечер!|¡Buenas tardes!|Bonsoir !|Guten Abend!|Boa noite!|晚上好！|مساء الخير!|शुभ संध्या!
🌙|Good night!|Buonanotte!|Спокойной ночи!|¡Buenas noches!|Bonne nuit !|Gute Nacht!|Boa noite!|晚安！|تصبح على خير!|शुभ रात्रि!
😊|How are you?|Come stai?|Как дела?|¿Cómo estás?|Comment vas-tu ?|Wie geht es dir?|Como você está?|你好吗？|كيف حالك؟|आप कैसे हैं?
👍|I am fine, thank you.|Sto bene, grazie.|Хорошо, спасибо.|Estoy bien, gracias.|Je vais bien, merci.|Mir geht es gut, danke.|Estou bem, obrigado.|我很好，谢谢。|أنا بخير، شكرًا.|मैं ठीक हूँ, धन्यवाद।
🙏|Please.|Per favore.|Пожалуйста.|Por favor.|S’il vous plaît.|Bitte.|Por favor.|请。|من فضلك.|कृपया।
💚|Thank you very much.|Grazie mille.|Большое спасибо.|Muchas gracias.|Merci beaucoup.|Vielen Dank.|Muito obrigado.|非常感谢。|شكرًا جزيلًا.|बहुत धन्यवाद।
😅|Excuse me.|Mi scusi.|Извините.|Disculpe.|Excusez-moi.|Entschuldigung.|Com licença.|打扰一下。|عذرًا.|माफ़ कीजिए।
👋|See you tomorrow!|A domani!|До завтра!|¡Hasta mañana!|À demain !|Bis morgen!|Até amanhã!|明天见！|أراك غدًا!|कल मिलते हैं!
`,'Use “you” to address someone. “I am” describes how you feel.|Usa you per rivolgerti a qualcuno e I am per dire come stai.|You — обращение к собеседнику, I am — описание самочувствия.');
topic('introductions','A1','🤝','Introductions|Presentazioni|Знакомство','Introduce yourself and ask simple questions.|Presentati e fai domande semplici.|Представься и задай простые вопросы.',`
🙋|My name is Anna.|Mi chiamo Anna.|Меня зовут Анна.|Me llamo Ana.|Je m’appelle Anna.|Ich heiße Anna.|Meu nome é Ana.|我叫安娜。|اسمي آنا.|मेरा नाम अन्ना है।
🤝|Nice to meet you.|Piacere di conoscerti.|Приятно познакомиться.|Mucho gusto.|Enchanté(e).|Freut mich, dich kennenzulernen.|Prazer em conhecer você.|很高兴认识你。|تشرفت بلقائك.|आपसे मिलकर खुशी हुई।
❓|What is your name?|Come ti chiami?|Как тебя зовут?|¿Cómo te llamas?|Comment tu t’appelles ?|Wie heißt du?|Qual é o seu nome?|你叫什么名字？|ما اسمك؟|आपका नाम क्या है?
🌍|Where are you from?|Di dove sei?|Откуда ты?|¿De dónde eres?|D’où viens-tu ?|Woher kommst du?|De onde você é?|你来自哪里？|من أين أنت؟|आप कहाँ से हैं?
🇮🇹|I am from Italy.|Vengo dall’Italia.|Я из Италии.|Soy de Italia.|Je viens d’Italie.|Ich komme aus Italien.|Sou da Itália.|我来自意大利。|أنا من إيطاليا.|मैं इटली से हूँ।
🏠|I live in Rome.|Vivo a Roma.|Я живу в Риме.|Vivo en Roma.|J’habite à Rome.|Ich wohne in Rom.|Moro em Roma.|我住在罗马。|أعيش في روما.|मैं रोम में रहता हूँ।
🗣️|I speak English.|Parlo inglese.|Я говорю по-английски.|Hablo inglés.|Je parle anglais.|Ich spreche Englisch.|Eu falo inglês.|我说英语。|أتحدث الإنجليزية.|मैं अंग्रेज़ी बोलता हूँ।
📚|I am learning a language.|Sto imparando una lingua.|Я учу язык.|Estoy aprendiendo un idioma.|J’apprends une langue.|Ich lerne eine Sprache.|Estou aprendendo um idioma.|我正在学习一门语言。|أتعلم لغة.|मैं एक भाषा सीख रहा हूँ।
`);
topic('numbers','A1','🔢','Numbers|Numeri|Числа','Count, understand prices and say your age.|Conta e riconosci i prezzi.|Научись считать и понимать цены.',`
1️⃣|one|uno|один|uno|un|eins|um|一|واحد|एक
2️⃣|two|due|два|dos|deux|zwei|dois|二|اثنان|दो
3️⃣|three|tre|три|tres|trois|drei|três|三|ثلاثة|तीन
4️⃣|four|quattro|четыре|cuatro|quatre|vier|quatro|四|أربعة|चार
5️⃣|five|cinque|пять|cinco|cinq|fünf|cinco|五|خمسة|पाँच
6️⃣|six|sei|шесть|seis|six|sechs|seis|六|ستة|छह
7️⃣|seven|sette|семь|siete|sept|sieben|sete|七|سبعة|सात
8️⃣|eight|otto|восемь|ocho|huit|acht|oito|八|ثمانية|आठ
9️⃣|nine|nove|девять|nueve|neuf|neun|nove|九|تسعة|नौ
🔟|ten|dieci|десять|diez|dix|zehn|dez|十|عشرة|दस
💶|It costs ten euros.|Costa dieci euro.|Это стоит десять евро.|Cuesta diez euros.|Ça coûte dix euros.|Es kostet zehn Euro.|Custa dez euros.|它要十欧元。|سعره عشرة يورو.|इसकी कीमत दस यूरो है।
`);
topic('family','A1','👨‍👩‍👧','Family|Famiglia|Семья','Describe the people in your family.|Descrivi la tua famiglia.|Расскажи о своей семье.',`
👩|mother|madre|мама|madre|mère|Mutter|mãe|妈妈|أم|माँ
👨|father|padre|папа|padre|père|Vater|pai|爸爸|أب|पिता
👧|sister|sorella|сестра|hermana|sœur|Schwester|irmã|姐妹|أخت|बहन
👦|brother|fratello|брат|hermano|frère|Bruder|irmão|兄弟|أخ|भाई
👵|grandmother|nonna|бабушка|abuela|grand-mère|Großmutter|avó|奶奶|جدة|दादी
👴|grandfather|nonno|дедушка|abuelo|grand-père|Großvater|avô|爷爷|جد|दादा
👶|child|bambino|ребёнок|niño|enfant|Kind|criança|孩子|طفل|बच्चा
👪|I have a big family.|Ho una famiglia numerosa.|У меня большая семья.|Tengo una familia numerosa.|J’ai une grande famille.|Ich habe eine große Familie.|Tenho uma família grande.|我有一个大家庭。|لدي عائلة كبيرة.|मेरा परिवार बड़ा है।
`);
topic('animals','A1','🐾','Animals & pets|Animali e animali domestici|Животные и питомцы','Name animals and talk about pets.|Nomina gli animali e parla dei tuoi amici a quattro zampe.|Назови животных и расскажи о питомцах.',`
🐶|dog|cane|собака|perro|chien|Hund|cão|狗|كلب|कुत्ता
🐱|cat|gatto|кошка|gato|chat|Katze|gato|猫|قطة|बिल्ली
🐰|rabbit|coniglio|кролик|conejo|lapin|Kaninchen|coelho|兔子|أرنب|खरगोश
🐦|bird|uccello|птица|pájaro|oiseau|Vogel|pássaro|鸟|طائر|पक्षी
🐟|fish|pesce|рыба|pez|poisson|Fisch|peixe|鱼|سمكة|मछली
🐴|horse|cavallo|лошадь|caballo|cheval|Pferd|cavalo|马|حصان|घोड़ा
🐘|elephant|elefante|слон|elefante|éléphant|Elefant|elefante|大象|فيل|हाथी
🐕|I have a dog.|Ho un cane.|У меня есть собака.|Tengo un perro.|J’ai un chien.|Ich habe einen Hund.|Tenho um cachorro.|我养了一只狗。|لدي كلب.|मेरे पास एक कुत्ता है।
`);
topic('food','A1','🍎','Food & drinks|Cibo e bevande|Еда и напитки','Name food and order simple items.|Ordina cibo e bevande.|Назови продукты и закажи еду.',`
🍎|apple|mela|яблоко|manzana|pomme|Apfel|maçã|苹果|تفاحة|सेब
🍌|banana|banana|банан|plátano|banane|Banane|banana|香蕉|موزة|केला
🍞|bread|pane|хлеб|pan|pain|Brot|pão|面包|خبز|रोटी
🧀|cheese|formaggio|сыр|queso|fromage|Käse|queijo|奶酪|جبن|पनीर
🥛|milk|latte|молоко|leche|lait|Milch|leite|牛奶|حليب|दूध
☕|coffee|caffè|кофе|café|café|Kaffee|café|咖啡|قهوة|कॉफ़ी
💧|water|acqua|вода|agua|eau|Wasser|água|水|ماء|पानी
🍽️|I would like some water.|Vorrei dell’acqua.|Я хотел бы воды.|Quisiera un poco de agua.|Je voudrais de l’eau.|Ich hätte gern etwas Wasser.|Gostaria de um pouco de água.|我想喝点水。|أود بعض الماء.|मुझे थोड़ा पानी चाहिए।
`);
topic('colors','A1','🎨','Colours & clothes|Colori e vestiti|Цвета и одежда','Recognise colours and common clothes.|Riconosci colori e vestiti.|Узнай цвета и одежду.',`
🔴|red|rosso|красный|rojo|rouge|rot|vermelho|红色|أحمر|लाल
🔵|blue|blu|синий|azul|bleu|blau|azul|蓝色|أزرق|नीला
🟢|green|verde|зелёный|verde|vert|grün|verde|绿色|أخضر|हरा
⚫|black|nero|чёрный|negro|noir|schwarz|preto|黑色|أسود|काला
👕|shirt|camicia|рубашка|camisa|chemise|Hemd|camisa|衬衫|قميص|कमीज़
👖|trousers|pantaloni|брюки|pantalones|pantalon|Hose|calças|裤子|سروال|पतलून
👟|shoes|scarpe|обувь|zapatos|chaussures|Schuhe|sapatos|鞋子|حذاء|जूते
🧥|I need a jacket.|Mi serve una giacca.|Мне нужна куртка.|Necesito una chaqueta.|J’ai besoin d’une veste.|Ich brauche eine Jacke.|Preciso de uma jaqueta.|我需要一件夹克。|أحتاج إلى سترة.|मुझे एक जैकेट चाहिए।
`);
topic('home','A1','🏡','At home|A casa|Дома','Find things and rooms at home.|Riconosci le stanze e gli oggetti.|Назови комнаты и предметы дома.',`
🏠|house|casa|дом|casa|maison|Haus|casa|房子|منزل|घर
🛏️|bed|letto|кровать|cama|lit|Bett|cama|床|سرير|बिस्तर
🪑|chair|sedia|стул|silla|chaise|Stuhl|cadeira|椅子|كرسي|कुर्सी
🚪|door|porta|дверь|puerta|porte|Tür|porta|门|باب|दरवाज़ा
🪟|window|finestra|окно|ventana|fenêtre|Fenster|janela|窗户|نافذة|खिड़की
🍳|kitchen|cucina|кухня|cocina|cuisine|Küche|cozinha|厨房|مطبخ|रसोई
🛁|bathroom|bagno|ванная|baño|salle de bain|Badezimmer|banheiro|浴室|حمام|स्नानघर
🔑|Where are my keys?|Dove sono le mie chiavi?|Где мои ключи?|¿Dónde están mis llaves?|Où sont mes clés ?|Wo sind meine Schlüssel?|Onde estão minhas chaves?|我的钥匙在哪里？|أين مفاتيحي؟|मेरी चाबियाँ कहाँ हैं?
`);
topic('hobbies','A1','🎸','Hobbies & free time|Hobby e tempo libero|Хобби и досуг','Say what you enjoy doing.|Parla di ciò che ti piace fare.|Расскажи, чем любишь заниматься.',`
📖|read a book|leggere un libro|читать книгу|leer un libro|lire un livre|ein Buch lesen|ler um livro|读书|قراءة كتاب|किताब पढ़ना
🎵|listen to music|ascoltare musica|слушать музыку|escuchar música|écouter de la musique|Musik hören|ouvir música|听音乐|الاستماع إلى الموسيقى|संगीत सुनना
⚽|play football|giocare a calcio|играть в футбол|jugar al fútbol|jouer au football|Fußball spielen|jogar futebol|踢足球|لعب كرة القدم|फ़ुटबॉल खेलना
🏊|swim|nuotare|плавать|nadar|nager|schwimmen|nadar|游泳|السباحة|तैरना
💃|dance|ballare|танцевать|bailar|danser|tanzen|dançar|跳舞|الرقص|नाचना
🎨|paint|dipingere|рисовать красками|pintar|peindre|malen|pintar|画画|الرسم|चित्र बनाना
🎬|watch a film|guardare un film|смотреть фильм|ver una película|regarder un film|einen Film ansehen|assistir a um filme|看电影|مشاهدة فيلم|फ़िल्म देखना
🚴|I like cycling.|Mi piace andare in bicicletta.|Я люблю кататься на велосипеде.|Me gusta montar en bicicleta.|J’aime faire du vélo.|Ich fahre gern Fahrrad.|Gosto de andar de bicicleta.|我喜欢骑自行车。|أحب ركوب الدراجة.|मुझे साइकिल चलाना पसंद है।
`);
topic('outdoors','A1','🌲','Outdoor life|Vita all’aperto|На природе','Describe weather, nature and places.|Descrivi il tempo e la natura.|Опиши погоду и природу.',`
☀️|sun|sole|солнце|sol|soleil|Sonne|sol|太阳|شمس|सूरज
🌧️|rain|pioggia|дождь|lluvia|pluie|Regen|chuva|雨|مطر|बारिश
🌳|tree|albero|дерево|árbol|arbre|Baum|árvore|树|شجرة|पेड़
🌷|flower|fiore|цветок|flor|fleur|Blume|flor|花|زهرة|फूल
🏔️|mountain|montagna|гора|montaña|montagne|Berg|montanha|山|جبل|पहाड़
🌊|sea|mare|море|mar|mer|Meer|mar|海|بحر|समुद्र
🏞️|park|parco|парк|parque|parc|Park|parque|公园|حديقة|पार्क
🥾|Let’s go for a walk.|Andiamo a fare una passeggiata.|Давай прогуляемся.|Vamos a dar un paseo.|Allons nous promener.|Gehen wir spazieren.|Vamos dar uma caminhada.|我们去散步吧。|لنذهب في نزهة.|चलो टहलने चलते हैं।
`);
topic('time','A1','⏰','Days & time|Giorni e orari|Дни и время','Talk about your daily schedule.|Parla dei tuoi orari.|Расскажи о своём расписании.',`
📅|today|oggi|сегодня|hoy|aujourd’hui|heute|hoje|今天|اليوم|आज
🌄|tomorrow|domani|завтра|mañana|demain|morgen|amanhã|明天|غدًا|कल
🌇|yesterday|ieri|вчера|ayer|hier|gestern|ontem|昨天|أمس|बीता कल
🌅|morning|mattina|утро|mañana|matin|Morgen|manhã|早晨|صباح|सुबह
🌃|evening|sera|вечер|tarde|soir|Abend|noite|晚上|مساء|शाम
🗓️|Monday|lunedì|понедельник|lunes|lundi|Montag|segunda-feira|星期一|الاثنين|सोमवार
🎉|weekend|fine settimana|выходные|fin de semana|week-end|Wochenende|fim de semana|周末|عطلة نهاية الأسبوع|सप्ताहांत
⌚|What time is it?|Che ore sono?|Который час?|¿Qué hora es?|Quelle heure est-il ?|Wie spät ist es?|Que horas são?|现在几点？|كم الساعة؟|कितने बजे हैं?
`);
topic('airport','A2','✈️','Airport & flying|Aeroporto e voli|Аэропорт и перелёт','Navigate check-in and departures.|Fai il check-in e trova il tuo volo.|Разберись с регистрацией и вылетом.',`
🛂|passport|passaporto|паспорт|pasaporte|passeport|Reisepass|passaporte|护照|جواز سفر|पासपोर्ट
🎟️|boarding pass|carta d’imbarco|посадочный талон|tarjeta de embarque|carte d’embarquement|Bordkarte|cartão de embarque|登机牌|بطاقة صعود|बोर्डिंग पास
🧳|luggage|bagaglio|багаж|equipaje|bagages|Gepäck|bagagem|行李|أمتعة|सामान
🚪|departure gate|gate d’imbarco|выход на посадку|puerta de embarque|porte d’embarquement|Abfluggate|portão de embarque|登机口|بوابة المغادرة|प्रस्थान द्वार
🕐|My flight is delayed.|Il mio volo è in ritardo.|Мой рейс задерживается.|Mi vuelo está retrasado.|Mon vol est retardé.|Mein Flug hat Verspätung.|Meu voo está atrasado.|我的航班延误了。|رحلتي متأخرة.|मेरी उड़ान में देरी है।
🧭|Where is the check-in desk?|Dov’è il banco del check-in?|Где стойка регистрации?|¿Dónde está el mostrador de facturación?|Où est le comptoir d’enregistrement ?|Wo ist der Check-in-Schalter?|Onde fica o balcão de check-in?|值机柜台在哪里？|أين مكتب تسجيل الوصول؟|चेक-इन काउंटर कहाँ है?
💺|May I have a window seat?|Posso avere un posto vicino al finestrino?|Можно мне место у окна?|¿Puedo tener un asiento junto a la ventana?|Puis-je avoir un siège côté fenêtre ?|Kann ich einen Fensterplatz bekommen?|Posso ter um assento na janela?|我可以坐靠窗的位置吗？|هل يمكنني الحصول على مقعد بجانب النافذة؟|क्या मुझे खिड़की वाली सीट मिल सकती है?
🛬|When does the plane land?|Quando atterra l’aereo?|Когда самолёт приземлится?|¿Cuándo aterriza el avión?|Quand l’avion atterrit-il ?|Wann landet das Flugzeug?|Quando o avião pousa?|飞机什么时候降落？|متى تهبط الطائرة؟|विमान कब उतरेगा?
`);
topic('travel','A2','🧭','Around town|In città|В городе','Ask directions and buy tickets.|Chiedi indicazioni e compra biglietti.|Спроси дорогу и купи билеты.',`
🚉|train station|stazione ferroviaria|железнодорожный вокзал|estación de tren|gare|Bahnhof|estação de trem|火车站|محطة القطار|रेलवे स्टेशन
🚌|bus stop|fermata dell’autobus|автобусная остановка|parada de autobús|arrêt de bus|Bushaltestelle|ponto de ônibus|公交车站|موقف الحافلات|बस स्टॉप
🗺️|map|mappa|карта|mapa|carte|Karte|mapa|地图|خريطة|नक्शा
⬅️|Turn left at the corner.|Gira a sinistra all’angolo.|Поверни налево на углу.|Gira a la izquierda en la esquina.|Tourne à gauche au coin.|Biege an der Ecke links ab.|Vire à esquerda na esquina.|在拐角处左转。|انعطف يسارًا عند الزاوية.|कोने पर बाएँ मुड़ें।
➡️|Go straight ahead.|Vai sempre dritto.|Иди прямо.|Sigue recto.|Va tout droit.|Geh geradeaus.|Siga em frente.|一直往前走。|اذهب مباشرة.|सीधे आगे जाएँ।
🎫|I need a return ticket.|Mi serve un biglietto di andata e ritorno.|Мне нужен билет туда и обратно.|Necesito un billete de ida y vuelta.|J’ai besoin d’un billet aller-retour.|Ich brauche eine Hin- und Rückfahrkarte.|Preciso de uma passagem de ida e volta.|我需要一张往返票。|أحتاج إلى تذكرة ذهاب وإياب.|मुझे आने-जाने का टिकट चाहिए।
🚕|How far is the hotel?|Quanto dista l’hotel?|Как далеко отель?|¿A qué distancia está el hotel?|À quelle distance est l’hôtel ?|Wie weit ist das Hotel entfernt?|A que distância fica o hotel?|酒店有多远？|كم يبعد الفندق؟|होटल कितनी दूर है?
❓|Could you show me on the map?|Potrebbe indicarmelo sulla mappa?|Не могли бы вы показать на карте?|¿Podría mostrármelo en el mapa?|Pourriez-vous me le montrer sur la carte ?|Könnten Sie es mir auf der Karte zeigen?|Poderia me mostrar no mapa?|您能在地图上指给我看吗？|هل يمكنك أن تريني على الخريطة؟|क्या आप मुझे नक्शे पर दिखा सकते हैं?
`);
topic('restaurant','A2','🍝','At a restaurant|Al ristorante|В ресторане','Order a meal, ask questions and pay.|Ordina, chiedi informazioni e paga.|Закажи еду, спроси и оплати.',`
📖|menu|menù|меню|menú|menu|Speisekarte|cardápio|菜单|قائمة الطعام|मेनू
🥗|starter|antipasto|закуска|entrante|entrée|Vorspeise|entrada|前菜|مقبلات|स्टार्टर
🍰|dessert|dolce|десерт|postre|dessert|Nachtisch|sobremesa|甜点|حلوى|मिठाई
🍴|May we see the menu, please?|Possiamo vedere il menù, per favore?|Можно нам меню, пожалуйста?|¿Podemos ver el menú, por favor?|Pourrions-nous voir le menu, s’il vous plaît ?|Dürfen wir bitte die Speisekarte sehen?|Podemos ver o cardápio, por favor?|请给我们看看菜单好吗？|هل يمكننا رؤية قائمة الطعام من فضلك؟|क्या हम मेनू देख सकते हैं?
🌱|Is this dish vegetarian?|Questo piatto è vegetariano?|Это блюдо вегетарианское?|¿Este plato es vegetariano?|Ce plat est-il végétarien ?|Ist dieses Gericht vegetarisch?|Este prato é vegetariano?|这道菜是素食吗？|هل هذا الطبق نباتي؟|क्या यह व्यंजन शाकाहारी है?
😋|Everything was delicious.|Era tutto buonissimo.|Всё было очень вкусно.|Todo estaba delicioso.|Tout était délicieux.|Alles war köstlich.|Estava tudo delicioso.|所有的菜都很美味。|كان كل شيء لذيذًا.|सब कुछ स्वादिष्ट था।
🧾|Could we have the bill?|Possiamo avere il conto?|Можно нам счёт?|¿Nos trae la cuenta?|Pourrions-nous avoir l’addition ?|Könnten wir die Rechnung bekommen?|Pode trazer a conta?|可以给我们账单吗？|هل يمكننا الحصول على الفاتورة؟|क्या हमें बिल मिल सकता है?
💳|I would like to pay by card.|Vorrei pagare con la carta.|Я хотел бы оплатить картой.|Quisiera pagar con tarjeta.|Je voudrais payer par carte.|Ich möchte mit Karte bezahlen.|Gostaria de pagar com cartão.|我想刷卡付款。|أود الدفع بالبطاقة.|मैं कार्ड से भुगतान करना चाहता हूँ।
`);
topic('shopping','A2','🛍️','Shopping|Fare acquisti|Покупки','Compare prices and choose what you need.|Confronta prezzi e scegli cosa comprare.|Сравни цены и выбери покупку.',`
🏷️|price|prezzo|цена|precio|prix|Preis|preço|价格|سعر|कीमत
💸|discount|sconto|скидка|descuento|réduction|Rabatt|desconto|折扣|خصم|छूट
📏|size|taglia|размер одежды|talla|taille|Größe|tamanho|尺码|مقاس|आकार
👗|Can I try this on?|Posso provarlo?|Можно это примерить?|¿Puedo probármelo?|Puis-je essayer ceci ?|Kann ich das anprobieren?|Posso experimentar?|我可以试穿吗？|هل يمكنني تجربة هذا؟|क्या मैं इसे पहनकर देख सकता हूँ?
💶|How much does this cost?|Quanto costa questo?|Сколько это стоит?|¿Cuánto cuesta esto?|Combien ça coûte ?|Wie viel kostet das?|Quanto custa isto?|这个多少钱？|كم سعر هذا؟|इसकी कीमत कितनी है?
📦|Do you have a larger size?|Avete una taglia più grande?|У вас есть размер побольше?|¿Tiene una talla más grande?|Avez-vous une taille plus grande ?|Haben Sie eine größere Größe?|Você tem um tamanho maior?|有大一点的尺码吗？|هل لديك مقاس أكبر؟|क्या आपके पास बड़ा आकार है?
🤔|I am just looking, thank you.|Sto solo dando un’occhiata, grazie.|Я просто смотрю, спасибо.|Solo estoy mirando, gracias.|Je regarde seulement, merci.|Ich schaue mich nur um, danke.|Estou só olhando, obrigado.|我只是看看，谢谢。|أنا أنظر فقط، شكرًا.|मैं बस देख रहा हूँ, धन्यवाद।
🧾|Can I return this item?|Posso restituire questo articolo?|Могу я вернуть этот товар?|¿Puedo devolver este artículo?|Puis-je retourner cet article ?|Kann ich diesen Artikel zurückgeben?|Posso devolver este produto?|我可以退货吗？|هل يمكنني إرجاع هذا المنتج؟|क्या मैं यह सामान वापस कर सकता हूँ?
`);
topic('routine','A2','☕','Daily routine|Routine quotidiana|Распорядок дня','Describe habits and plans.|Descrivi abitudini e programmi.|Расскажи о привычках и планах.',`
⏰|I usually wake up at seven.|Di solito mi sveglio alle sette.|Обычно я просыпаюсь в семь.|Normalmente me despierto a las siete.|Je me réveille généralement à sept heures.|Normalerweise wache ich um sieben auf.|Geralmente acordo às sete.|我通常七点起床。|عادة أستيقظ في السابعة.|मैं आमतौर पर सात बजे उठता हूँ।
☕|I have breakfast before work.|Faccio colazione prima del lavoro.|Я завтракаю перед работой.|Desayuno antes del trabajo.|Je prends mon petit-déjeuner avant le travail.|Ich frühstücke vor der Arbeit.|Tomo café da manhã antes do trabalho.|我上班前吃早餐。|أتناول الإفطار قبل العمل.|मैं काम से पहले नाश्ता करता हूँ।
🚆|I take the train to work.|Vado al lavoro in treno.|Я езжу на работу на поезде.|Voy al trabajo en tren.|Je prends le train pour aller au travail.|Ich fahre mit dem Zug zur Arbeit.|Vou de trem para o trabalho.|我坐火车上班。|أذهب إلى العمل بالقطار.|मैं ट्रेन से काम पर जाता हूँ।
🏃|I exercise twice a week.|Faccio attività fisica due volte alla settimana.|Я тренируюсь дважды в неделю.|Hago ejercicio dos veces por semana.|Je fais du sport deux fois par semaine.|Ich treibe zweimal pro Woche Sport.|Faço exercício duas vezes por semana.|我每周锻炼两次。|أمارس الرياضة مرتين في الأسبوع.|मैं सप्ताह में दो बार व्यायाम करता हूँ।
🎬|Yesterday I watched a film.|Ieri ho guardato un film.|Вчера я посмотрел фильм.|Ayer vi una película.|Hier, j’ai regardé un film.|Gestern habe ich einen Film gesehen.|Ontem assisti a um filme.|昨天我看了一部电影。|شاهدت فيلمًا أمس.|कल मैंने एक फ़िल्म देखी।
📅|Tomorrow I am meeting a friend.|Domani incontro un amico.|Завтра я встречаюсь с другом.|Mañana me reúno con un amigo.|Demain, je vois un ami.|Morgen treffe ich einen Freund.|Amanhã vou encontrar um amigo.|明天我要见一位朋友。|غدًا سألتقي بصديق.|कल मैं एक दोस्त से मिल रहा हूँ।
`);
topic('hotel','A2','🏨','At the hotel|In albergo|В гостинице','Book a room and request help.|Prenota una camera e chiedi aiuto.|Забронируй номер и попроси помощи.',`
🛎️|I have a reservation.|Ho una prenotazione.|У меня есть бронь.|Tengo una reserva.|J’ai une réservation.|Ich habe eine Reservierung.|Tenho uma reserva.|我有预订。|لدي حجز.|मेरे पास आरक्षण है।
🛏️|I would like a double room.|Vorrei una camera doppia.|Я хотел бы двухместный номер.|Quisiera una habitación doble.|Je voudrais une chambre double.|Ich hätte gern ein Doppelzimmer.|Gostaria de um quarto duplo.|我想要一间双人房。|أود غرفة مزدوجة.|मुझे एक डबल कमरा चाहिए।
🍳|Is breakfast included?|La colazione è inclusa?|Завтрак включён?|¿Está incluido el desayuno?|Le petit-déjeuner est-il compris ?|Ist das Frühstück inbegriffen?|O café da manhã está incluído?|包含早餐吗？|هل الإفطار مشمول؟|क्या नाश्ता शामिल है?
📶|What is the Wi-Fi password?|Qual è la password del Wi-Fi?|Какой пароль от Wi-Fi?|¿Cuál es la contraseña del wifi?|Quel est le mot de passe du Wi-Fi ?|Wie lautet das WLAN-Passwort?|Qual é a senha do Wi-Fi?|无线网络密码是什么？|ما كلمة مرور الواي فاي؟|वाई-फ़ाई का पासवर्ड क्या है?
🔧|The air conditioning is not working.|L’aria condizionata non funziona.|Кондиционер не работает.|El aire acondicionado no funciona.|La climatisation ne fonctionne pas.|Die Klimaanlage funktioniert nicht.|O ar-condicionado não funciona.|空调坏了。|مكيف الهواء لا يعمل.|एयर कंडीशनिंग काम नहीं कर रही है।
🧳|What time is check-out?|A che ora è il check-out?|Во сколько нужно выехать?|¿A qué hora es la salida?|À quelle heure faut-il libérer la chambre ?|Wann muss ich auschecken?|Qual é o horário do check-out?|几点退房？|متى موعد تسجيل المغادرة؟|चेक-आउट कितने बजे है?
`);
topic('experiences','B1','🌎','Life experiences|Esperienze di vita|Жизненный опыт','Tell a story and describe experiences.|Racconta una storia e le tue esperienze.|Расскажи историю и поделись опытом.',`
🗺️|I have always wanted to visit Japan.|Ho sempre voluto visitare il Giappone.|Я всегда хотел посетить Японию.|Siempre he querido visitar Japón.|J’ai toujours voulu visiter le Japon.|Ich wollte schon immer Japan besuchen.|Sempre quis visitar o Japão.|我一直想去日本。|لطالما أردت زيارة اليابان.|मैं हमेशा जापान जाना चाहता था।
🧳|Last year I travelled abroad for the first time.|L’anno scorso ho viaggiato all’estero per la prima volta.|В прошлом году я впервые поехал за границу.|El año pasado viajé al extranjero por primera vez.|L’an dernier, j’ai voyagé à l’étranger pour la première fois.|Letztes Jahr war ich zum ersten Mal im Ausland.|No ano passado viajei ao exterior pela primeira vez.|去年我第一次出国旅行。|سافرت إلى الخارج لأول مرة العام الماضي.|पिछले साल मैंने पहली बार विदेश यात्रा की।
😬|At first I felt a little nervous.|All’inizio ero un po’ nervoso.|Поначалу я немного нервничал.|Al principio me sentí un poco nervioso.|Au début, j’étais un peu nerveux.|Am Anfang war ich etwas nervös.|No início fiquei um pouco nervoso.|起初我有点紧张。|في البداية شعرت ببعض التوتر.|शुरू में मैं थोड़ा घबराया हुआ था।
🤝|However, I met some very friendly people.|Tuttavia, ho incontrato persone molto gentili.|Однако я встретил очень дружелюбных людей.|Sin embargo, conocí a gente muy amable.|Cependant, j’ai rencontré des gens très sympathiques.|Ich habe jedoch sehr freundliche Menschen kennengelernt.|No entanto, conheci pessoas muito simpáticas.|不过，我遇到了一些非常友好的人。|ومع ذلك، التقيت بأشخاص ودودين جدًا.|हालाँकि, मैं बहुत मिलनसार लोगों से मिला।
💡|The experience taught me to be more independent.|L’esperienza mi ha insegnato a essere più indipendente.|Этот опыт научил меня быть самостоятельнее.|La experiencia me enseñó a ser más independiente.|Cette expérience m’a appris à être plus indépendant.|Die Erfahrung hat mich gelehrt, selbstständiger zu sein.|A experiência me ensinou a ser mais independente.|这次经历让我学会了更加独立。|علمتني التجربة أن أكون أكثر استقلالية.|इस अनुभव ने मुझे अधिक आत्मनिर्भर होना सिखाया।
🔁|I would love to do it again.|Mi piacerebbe rifarlo.|Я бы с удовольствием повторил это.|Me encantaría hacerlo otra vez.|J’aimerais beaucoup le refaire.|Ich würde das sehr gern wiederholen.|Adoraria fazer isso novamente.|我很想再体验一次。|أود أن أفعل ذلك مرة أخرى.|मैं इसे फिर से करना चाहूँगा।
`,'Present perfect links past experiences to now. Use past simple with a finished time: last year.|Il present perfect collega il passato al presente. Con last year usa il past simple.|Present perfect связывает опыт с настоящим; с last year нужен past simple.');
topic('work','B1','💼','Work & careers|Lavoro e carriera|Работа и карьера','Describe your experience and duties.|Descrivi le competenze e responsabilità.|Опиши опыт и обязанности.',`
👤|I am responsible for customer support.|Sono responsabile dell’assistenza clienti.|Я отвечаю за поддержку клиентов.|Soy responsable de la atención al cliente.|Je suis responsable du service clientèle.|Ich bin für den Kundendienst zuständig.|Sou responsável pelo atendimento ao cliente.|我负责客户支持。|أنا مسؤول عن دعم العملاء.|मैं ग्राहक सहायता के लिए ज़िम्मेदार हूँ।
📊|I have three years of experience.|Ho tre anni di esperienza.|У меня три года опыта.|Tengo tres años de experiencia.|J’ai trois ans d’expérience.|Ich habe drei Jahre Berufserfahrung.|Tenho três anos de experiência.|我有三年工作经验。|لدي ثلاث سنوات من الخبرة.|मेरे पास तीन साल का अनुभव है।
🗓️|I usually work to tight deadlines.|Di solito lavoro con scadenze strette.|Обычно я работаю в сжатые сроки.|Suelo trabajar con plazos ajustados.|Je travaille généralement dans des délais serrés.|Ich arbeite oft unter Zeitdruck.|Geralmente trabalho com prazos apertados.|我通常在紧迫的期限内工作。|أعمل عادة ضمن مواعيد نهائية ضيقة.|मैं आमतौर पर कम समय सीमा में काम करता हूँ।
🤝|I enjoy working as part of a team.|Mi piace lavorare in squadra.|Мне нравится работать в команде.|Me gusta trabajar en equipo.|J’aime travailler en équipe.|Ich arbeite gern im Team.|Gosto de trabalhar em equipe.|我喜欢团队合作。|أستمتع بالعمل ضمن فريق.|मुझे टीम में काम करना पसंद है।
📝|Could we arrange a meeting?|Potremmo organizzare una riunione?|Можем ли мы организовать встречу?|¿Podríamos organizar una reunión?|Pourrions-nous organiser une réunion ?|Könnten wir ein Treffen vereinbaren?|Poderíamos marcar uma reunião?|我们可以安排一次会议吗？|هل يمكننا ترتيب اجتماع؟|क्या हम एक बैठक तय कर सकते हैं?
🚀|I am looking for new opportunities.|Cerco nuove opportunità.|Я ищу новые возможности.|Busco nuevas oportunidades.|Je recherche de nouvelles opportunités.|Ich suche nach neuen Möglichkeiten.|Estou procurando novas oportunidades.|我正在寻找新的机会。|أبحث عن فرص جديدة.|मैं नए अवसर तलाश रहा हूँ।
`);
topic('health','B1','🌿','Wellbeing & habits|Benessere e abitudini|Самочувствие и привычки','Discuss lifestyle and explain how you feel.|Parla di abitudini e di come ti senti.|Обсуди привычки и самочувствие.',`
😴|I have been feeling tired recently.|Ultimamente mi sento stanco.|В последнее время я чувствую усталость.|Últimamente me he sentido cansado.|Je me sens fatigué ces derniers temps.|In letzter Zeit fühle ich mich müde.|Tenho me sentido cansado ultimamente.|最近我一直觉得很累。|أشعر بالتعب مؤخرًا.|हाल ही में मैं थका हुआ महसूस कर रहा हूँ।
🌿|Taking a break helps me relax.|Fare una pausa mi aiuta a rilassarmi.|Перерыв помогает мне расслабиться.|Tomar un descanso me ayuda a relajarme.|Faire une pause m’aide à me détendre.|Eine Pause hilft mir, mich zu entspannen.|Fazer uma pausa me ajuda a relaxar.|休息一下能让我放松。|أخذ استراحة يساعدني على الاسترخاء.|थोड़ा आराम करने से मुझे सुकून मिलता है।
🗓️|I am trying to change my routine.|Sto cercando di cambiare la mia routine.|Я стараюсь изменить распорядок дня.|Estoy intentando cambiar mi rutina.|J’essaie de changer ma routine.|Ich versuche, meinen Tagesablauf zu ändern.|Estou tentando mudar minha rotina.|我正在尝试改变我的作息。|أحاول تغيير روتيني.|मैं अपनी दिनचर्या बदलने की कोशिश कर रहा हूँ।
🏞️|I feel better when I spend time outside.|Mi sento meglio quando passo del tempo all’aperto.|Мне лучше, когда я бываю на свежем воздухе.|Me siento mejor cuando paso tiempo al aire libre.|Je me sens mieux quand je passe du temps dehors.|Ich fühle mich besser, wenn ich draußen Zeit verbringe.|Me sinto melhor quando passo tempo ao ar livre.|在户外待一会儿我感觉更好。|أشعر بتحسن عندما أقضي وقتًا في الخارج.|बाहर समय बिताने पर मुझे बेहतर महसूस होता है।
💬|I find it helpful to talk about my worries.|Trovo utile parlare delle mie preoccupazioni.|Мне помогает разговор о моих переживаниях.|Me resulta útil hablar de mis preocupaciones.|Je trouve utile de parler de mes soucis.|Ich finde es hilfreich, über meine Sorgen zu sprechen.|Acho útil falar sobre minhas preocupações.|谈论我的烦恼对我有帮助。|أجد أنه من المفيد التحدث عن مخاوفي.|मुझे अपनी चिंताओं के बारे में बात करना मददगार लगता है।
📅|I would like to make an appointment.|Vorrei fissare un appuntamento.|Я хотел бы записаться на приём.|Quisiera concertar una cita.|Je voudrais prendre rendez-vous.|Ich möchte einen Termin vereinbaren.|Gostaria de marcar uma consulta.|我想预约。|أود حجز موعد.|मैं एक अपॉइंटमेंट लेना चाहता हूँ।
`);
topic('opinions','B2','💬','Opinions & debate|Opinioni e dibattito|Мнения и дискуссия','Express and qualify an argument.|Esprimi e argomenta un’opinione.|Аргументируй и уточняй мнение.',`
💭|From my perspective, the benefits outweigh the drawbacks.|Dal mio punto di vista, i vantaggi superano gli svantaggi.|На мой взгляд, преимущества перевешивают недостатки.|Desde mi perspectiva, las ventajas superan los inconvenientes.|De mon point de vue, les avantages l’emportent sur les inconvénients.|Aus meiner Sicht überwiegen die Vorteile die Nachteile.|Da minha perspectiva, as vantagens superam as desvantagens.|在我看来，利大于弊。|من وجهة نظري، المزايا تفوق العيوب.|मेरे दृष्टिकोण से, लाभ कमियों से अधिक हैं।
⚖️|On the other hand, the costs cannot be ignored.|D’altra parte, i costi non possono essere ignorati.|С другой стороны, затраты нельзя игнорировать.|Por otro lado, no se pueden ignorar los costes.|En revanche, les coûts ne peuvent pas être ignorés.|Andererseits dürfen die Kosten nicht ignoriert werden.|Por outro lado, os custos não podem ser ignorados.|另一方面，成本也不容忽视。|من ناحية أخرى، لا يمكن تجاهل التكاليف.|दूसरी ओर, लागत को नज़रअंदाज़ नहीं किया जा सकता।
🤔|I see your point, but I have a different view.|Capisco il tuo punto di vista, ma la penso diversamente.|Я понимаю твою точку зрения, но считаю иначе.|Entiendo tu punto, pero tengo una opinión diferente.|Je comprends ton point de vue, mais j’ai un avis différent.|Ich verstehe deinen Standpunkt, sehe es aber anders.|Entendo seu ponto, mas tenho uma visão diferente.|我理解你的观点，但我有不同看法。|أفهم وجهة نظرك، لكن لدي رأي مختلف.|मैं आपकी बात समझता हूँ, लेकिन मेरा दृष्टिकोण अलग है।
🔎|There is not enough evidence to support that claim.|Non ci sono prove sufficienti a sostegno di tale affermazione.|Недостаточно доказательств, чтобы подтвердить это утверждение.|No hay suficientes pruebas para respaldar esa afirmación.|Il n’y a pas assez de preuves pour étayer cette affirmation.|Es gibt nicht genügend Belege für diese Behauptung.|Não há evidências suficientes para sustentar essa afirmação.|没有足够的证据支持这一说法。|لا توجد أدلة كافية لدعم هذا الادعاء.|उस दावे का समर्थन करने के लिए पर्याप्त प्रमाण नहीं हैं।
🧩|The issue is more complex than it first appears.|La questione è più complessa di quanto sembri.|Проблема сложнее, чем кажется на первый взгляд.|La cuestión es más compleja de lo que parece a primera vista.|La question est plus complexe qu’elle ne paraît au premier abord.|Das Problem ist komplexer, als es zunächst scheint.|A questão é mais complexa do que parece à primeira vista.|这个问题比最初看起来更复杂。|القضية أكثر تعقيدًا مما تبدو للوهلة الأولى.|मुद्दा पहली नज़र में दिखने से अधिक जटिल है।
🤝|We should try to find common ground.|Dovremmo cercare un punto d’incontro.|Нам стоит попробовать найти общий язык.|Deberíamos intentar encontrar puntos en común.|Nous devrions essayer de trouver un terrain d’entente.|Wir sollten versuchen, eine gemeinsame Basis zu finden.|Devemos tentar encontrar um ponto em comum.|我们应该努力寻找共同点。|ينبغي أن نحاول إيجاد أرضية مشتركة.|हमें साझा आधार ढूँढ़ने की कोशिश करनी चाहिए।
`);
topic('negotiation','B2','🤝','Negotiation|Negoziazione|Переговоры','Make proposals, discuss terms and compromise.|Formula proposte e trova compromessi.|Предлагай условия и находи компромисс.',`
📋|Let us clarify our priorities before proceeding.|Chiariamo le nostre priorità prima di procedere.|Давайте уточним приоритеты, прежде чем продолжать.|Aclaremos nuestras prioridades antes de continuar.|Clarifions nos priorités avant de poursuivre.|Klären wir unsere Prioritäten, bevor wir fortfahren.|Vamos esclarecer nossas prioridades antes de prosseguir.|在继续之前，我们先明确优先事项。|دعونا نوضح أولوياتنا قبل المتابعة.|आगे बढ़ने से पहले अपनी प्राथमिकताएँ स्पष्ट करें।
💶|We are willing to consider an alternative proposal.|Siamo disposti a valutare una proposta alternativa.|Мы готовы рассмотреть альтернативное предложение.|Estamos dispuestos a considerar una propuesta alternativa.|Nous sommes disposés à examiner une autre proposition.|Wir sind bereit, einen Alternativvorschlag zu prüfen.|Estamos dispostos a considerar uma proposta alternativa.|我们愿意考虑另一项提议。|نحن مستعدون للنظر في اقتراح بديل.|हम वैकल्पिक प्रस्ताव पर विचार करने को तैयार हैं।
⌛|Would it be possible to extend the deadline?|Sarebbe possibile prorogare la scadenza?|Можно ли продлить срок?|¿Sería posible ampliar el plazo?|Serait-il possible de prolonger le délai ?|Wäre es möglich, die Frist zu verlängern?|Seria possível estender o prazo?|是否可以延长期限？|هل يمكن تمديد الموعد النهائي؟|क्या समय सीमा बढ़ाना संभव होगा?
🛡️|We need to minimise the risks involved.|Dobbiamo ridurre al minimo i rischi connessi.|Нам необходимо минимизировать связанные риски.|Necesitamos minimizar los riesgos que implica.|Nous devons réduire au minimum les risques associés.|Wir müssen die damit verbundenen Risiken minimieren.|Precisamos minimizar os riscos envolvidos.|我们需要尽量降低相关风险。|علينا تقليل المخاطر المرتبطة بالأمر.|हमें संबंधित जोखिमों को कम करना होगा।
⚖️|That seems like a reasonable compromise.|Mi sembra un compromesso ragionevole.|Это кажется разумным компромиссом.|Parece un compromiso razonable.|Cela semble être un compromis raisonnable.|Das scheint ein vernünftiger Kompromiss zu sein.|Isso parece um compromisso razoável.|这似乎是一个合理的折中方案。|يبدو ذلك حلًا وسطًا معقولًا.|यह एक उचित समझौता लगता है।
📨|Please confirm the agreed terms in writing.|Confermate per iscritto i termini concordati.|Пожалуйста, подтвердите согласованные условия письменно.|Confirmen por escrito los términos acordados.|Veuillez confirmer par écrit les conditions convenues.|Bitte bestätigen Sie die vereinbarten Bedingungen schriftlich.|Por favor, confirme por escrito os termos acordados.|请书面确认已经达成一致的条款。|يرجى تأكيد الشروط المتفق عليها كتابةً.|कृपया सहमत शर्तों की लिखित पुष्टि करें।
`);
topic('critical','C1','🧠','Critical thinking|Pensiero critico|Критическое мышление','Evaluate evidence and distinguish claims from conclusions.|Valuta le prove e distingue affermazioni e conclusioni.|Оцени доказательства и различай утверждения и выводы.',`
🔬|The findings should be interpreted with considerable caution.|I risultati vanno interpretati con notevole cautela.|Результаты следует интерпретировать с большой осторожностью.|Los resultados deben interpretarse con considerable cautela.|Les résultats doivent être interprétés avec une grande prudence.|Die Ergebnisse sollten mit erheblicher Vorsicht interpretiert werden.|Os resultados devem ser interpretados com bastante cautela.|应当相当谨慎地解读这些研究结果。|ينبغي تفسير النتائج بقدر كبير من الحذر.|निष्कर्षों की व्याख्या काफी सावधानी से की जानी चाहिए।
🔗|Correlation does not necessarily imply causation.|La correlazione non implica necessariamente causalità.|Корреляция не обязательно означает причинную связь.|La correlación no implica necesariamente causalidad.|Une corrélation n’implique pas nécessairement un lien de causalité.|Korrelation bedeutet nicht zwangsläufig Kausalität.|Correlação não implica necessariamente causalidade.|相关性并不必然意味着因果关系。|الارتباط لا يعني بالضرورة السببية.|सहसंबंध का अर्थ आवश्यक रूप से कारणता नहीं है।
📊|The available evidence is insufficient to draw a definitive conclusion.|Le prove disponibili sono insufficienti per trarre una conclusione definitiva.|Имеющихся доказательств недостаточно для окончательного вывода.|Las pruebas disponibles son insuficientes para extraer una conclusión definitiva.|Les éléments disponibles ne suffisent pas à tirer une conclusion définitive.|Die vorliegenden Belege reichen nicht für eine endgültige Schlussfolgerung aus.|As evidências disponíveis são insuficientes para tirar uma conclusão definitiva.|现有证据不足以得出确定的结论。|الأدلة المتاحة غير كافية لاستخلاص نتيجة نهائية.|उपलब्ध प्रमाण निर्णायक निष्कर्ष निकालने के लिए अपर्याप्त हैं।
💡|An alternative explanation deserves further investigation.|Una spiegazione alternativa merita ulteriori indagini.|Альтернативное объяснение заслуживает дальнейшего изучения.|Una explicación alternativa merece ser investigada más a fondo.|Une autre explication mérite d’être approfondie.|Eine alternative Erklärung verdient eine genauere Untersuchung.|Uma explicação alternativa merece investigação adicional.|另一种解释值得进一步研究。|يستحق تفسير بديل مزيدًا من البحث.|वैकल्पिक व्याख्या पर आगे जाँच होनी चाहिए।
⚖️|It is essential to acknowledge the limitations of the analysis.|È essenziale riconoscere i limiti dell’analisi.|Важно признать ограничения анализа.|Es esencial reconocer las limitaciones del análisis.|Il est essentiel de reconnaître les limites de l’analyse.|Es ist wichtig, die Grenzen der Analyse anzuerkennen.|É essencial reconhecer as limitações da análise.|必须承认分析的局限性。|من الضروري الاعتراف بحدود التحليل.|विश्लेषण की सीमाओं को स्वीकार करना आवश्यक है।
📝|The conclusion must be revised in light of new evidence.|La conclusione va rivista alla luce di nuove prove.|Вывод следует пересмотреть в свете новых доказательств.|La conclusión debe revisarse a la luz de nuevas pruebas.|La conclusion doit être révisée à la lumière de nouvelles preuves.|Die Schlussfolgerung muss angesichts neuer Erkenntnisse überarbeitet werden.|A conclusão deve ser revista à luz de novas evidências.|必须根据新证据修正结论。|يجب مراجعة الاستنتاج في ضوء الأدلة الجديدة.|नए प्रमाणों के आलोक में निष्कर्ष को संशोधित करना चाहिए।
`);
topic('formal','C1','✉️','Formal communication|Comunicazione formale|Деловая коммуникация','Use precise, diplomatic professional language.|Usa un linguaggio professionale preciso e diplomatico.|Используй точный и дипломатичный деловой язык.',`
✉️|I am writing to enquire about the proposed arrangements.|Le scrivo per avere informazioni sugli accordi proposti.|Пишу, чтобы уточнить предложенные договорённости.|Le escribo para consultar sobre los acuerdos propuestos.|Je vous écris afin de me renseigner sur les dispositions proposées.|Ich schreibe Ihnen, um mich nach den vorgeschlagenen Vereinbarungen zu erkundigen.|Escrevo para solicitar informações sobre as disposições propostas.|我写信是想询问拟议的安排。|أكتب للاستفسار عن الترتيبات المقترحة.|मैं प्रस्तावित व्यवस्थाओं के बारे में जानकारी के लिए लिख रहा हूँ।
🔍|We would appreciate further clarification on this matter.|Gradiremmo ulteriori chiarimenti in merito.|Будем признательны за дальнейшие разъяснения по этому вопросу.|Agradeceríamos una aclaración adicional al respecto.|Nous apprécierions des éclaircissements supplémentaires à ce sujet.|Wir wären Ihnen für eine weitere Klarstellung in dieser Angelegenheit dankbar.|Agradeceríamos esclarecimentos adicionais sobre o assunto.|我们希望对此事得到进一步澄清。|سنقدر الحصول على مزيد من التوضيح بشأن هذه المسألة.|हम इस मामले में और स्पष्टीकरण की सराहना करेंगे।
🕊️|While we understand your concerns, we are unable to accommodate this request.|Pur comprendendo le Sue preoccupazioni, non possiamo accogliere la richiesta.|Понимая ваши опасения, мы не можем удовлетворить эту просьбу.|Aunque entendemos sus inquietudes, no podemos atender esta solicitud.|Bien que nous comprenions vos préoccupations, nous ne pouvons pas accéder à cette demande.|Obwohl wir Ihre Bedenken verstehen, können wir dieser Bitte nicht nachkommen.|Embora compreendamos suas preocupações, não podemos atender a este pedido.|尽管我们理解您的顾虑，但无法满足这一请求。|مع أننا نتفهم مخاوفكم، لا يمكننا تلبية هذا الطلب.|हालाँकि हम आपकी चिंताओं को समझते हैं, हम इस अनुरोध को पूरा नहीं कर सकते।
📅|We anticipate receiving your response at your earliest convenience.|Attendiamo un Suo riscontro non appena possibile.|Рассчитываем получить ваш ответ при первой возможности.|Esperamos recibir su respuesta lo antes posible.|Nous espérons recevoir votre réponse dans les meilleurs délais.|Wir freuen uns auf Ihre baldige Rückmeldung.|Esperamos receber sua resposta assim que possível.|期待您在方便时尽早回复。|نتطلع إلى تلقي ردكم في أقرب وقت يناسبكم.|हम आपकी सुविधानुसार शीघ्र उत्तर की अपेक्षा करते हैं।
📎|Please find attached the revised documentation for your review.|In allegato trova la documentazione aggiornata da esaminare.|Прилагаем обновлённую документацию для ознакомления.|Adjuntamos la documentación revisada para su examen.|Veuillez trouver ci-joint la documentation révisée pour examen.|Anbei finden Sie die überarbeiteten Unterlagen zur Prüfung.|Segue em anexo a documentação revisada para sua análise.|随信附上修订后的文件供您审阅。|يرجى الاطلاع على الوثائق المعدلة المرفقة.|कृपया समीक्षा हेतु संलग्न संशोधित दस्तावेज़ देखें।
🤝|I look forward to the opportunity to collaborate further.|Resto in attesa di ulteriori opportunità di collaborazione.|Буду рад возможности дальнейшего сотрудничества.|Espero tener la oportunidad de seguir colaborando.|Je me réjouis à l’idée de poursuivre notre collaboration.|Ich freue mich auf die Gelegenheit zur weiteren Zusammenarbeit.|Aguardo com interesse a oportunidade de continuar a colaborar.|期待进一步合作的机会。|أتطلع إلى فرصة لمواصلة التعاون.|मैं आगे सहयोग करने के अवसर की प्रतीक्षा कर रहा हूँ।
`);
const ALPHABETS={
 en:['A B C D E F G H I J K L M N O P Q R S T U V W X Y Z','A B C D E F G H I J K L M N O P Q R S T U V W X Y Z'],
 it:['A B C D E F G H I L M N O P Q R S T U V Z','a bi ci di e effe gi acca i elle emme enne o pi cu erre esse ti u vi zeta'],
 ru:['А Б В Г Д Е Ё Ж З И Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ъ Ы Ь Э Ю Я','а бэ вэ гэ дэ е ё жэ зэ и и-краткое ка эль эм эн о пэ эр эс тэ у эф ха цэ че ша ща твёрдый-знак ы мягкий-знак э ю я'],
 es:['A B C D E F G H I J K L M N Ñ O P Q R S T U V W X Y Z','a be ce de e efe ge hache i jota ka ele eme ene eñe o pe cu erre ese te u uve doble-uve equis ye zeta'],
 fr:['A B C D E F G H I J K L M N O P Q R S T U V W X Y Z','a bé cé dé e effe gé ache i ji ka elle emme enne o pé qu erre esse té u vé double-vé ix i-grec zède'],
 de:['A B C D E F G H I J K L M N O P Q R S T U V W X Y Z Ä Ö Ü ß','a be ce de e ef ge ha i jot ka el em en o pe ku er es te u fau we ix ypsilon zett ä ö ü eszett'],
 pt:['A B C D E F G H I J K L M N O P Q R S T U V W X Y Z','a bê cê dê e efe gê agá i jota cá ele eme ene o pê quê erre esse tê u vê dáblio xis ípsilon zê'],
 zh:['你 好 我 是 人 中 国 学 习 一 二 三','nǐ hǎo wǒ shì rén zhōng guó xué xí yī èr sān'],
 ar:['ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي','ألف باء تاء ثاء جيم حاء خاء دال ذال راء زاي سين شين صاد ضاد طاء ظاء عين غين فاء قاف كاف لام ميم نون هاء واو ياء'],
 hi:['अ आ इ ई उ ऊ ए ऐ ओ औ क ख ग घ च छ ज झ ट ठ ड ढ त थ द ध न प फ ब भ म य र ल व श स ह','अ आ इ ई उ ऊ ए ऐ ओ औ क ख ग घ च छ ज झ ट ठ ड ढ त थ द ध न प फ ब भ म य र ल व श स ह']
};
const miniText={};
function mini(id,raw){const row=raw.split('|');if(row.length!==10)throw Error('mini '+id);miniText[id]=Object.fromEntries(LANGS.map((a,i)=>[a[0],row[i]]))}
mini('greetings','Good morning! How are you? I am fine, thank you. See you tomorrow!|Buongiorno! Come stai? Sto bene, grazie. A domani!|Доброе утро! Как дела? Хорошо, спасибо. До завтра!|¡Buenos días! ¿Cómo estás? Estoy bien, gracias. ¡Hasta mañana!|Bonjour ! Comment vas-tu ? Je vais bien, merci. À demain !|Guten Morgen! Wie geht es dir? Mir geht es gut, danke. Bis morgen!|Bom dia! Como você está? Estou bem, obrigado. Até amanhã!|早上好！你好吗？我很好，谢谢。明天见！|صباح الخير! كيف حالك؟ أنا بخير، شكرًا. أراك غدًا!|सुप्रभात! आप कैसे हैं? मैं ठीक हूँ, धन्यवाद। कल मिलते हैं!');
mini('introductions','My name is Anna. I am from Italy. I live in Rome. I am learning a language.|Mi chiamo Anna. Vengo dall’Italia. Vivo a Roma. Sto imparando una lingua.|Меня зовут Анна. Я из Италии. Я живу в Риме. Я учу язык.|Me llamo Ana. Soy de Italia. Vivo en Roma. Estoy aprendiendo un idioma.|Je m’appelle Anna. Je viens d’Italie. J’habite à Rome. J’apprends une langue.|Ich heiße Anna. Ich komme aus Italien. Ich wohne in Rom. Ich lerne eine Sprache.|Meu nome é Ana. Sou da Itália. Moro em Roma. Estou aprendendo um idioma.|我叫安娜。我来自意大利。我住在罗马。我正在学习一门语言。|اسمي آنا. أنا من إيطاليا. أعيش في روما. أتعلم لغة.|मेरा नाम अन्ना है। मैं इटली से हूँ। मैं रोम में रहती हूँ। मैं एक भाषा सीख रही हूँ।');
mini('numbers','I have two apples and three bananas. The basket costs ten euros.|Ho due mele e tre banane. Il cestino costa dieci euro.|У меня два яблока и три банана. Корзина стоит десять евро.|Tengo dos manzanas y tres plátanos. La cesta cuesta diez euros.|J’ai deux pommes et trois bananes. Le panier coûte dix euros.|Ich habe zwei Äpfel und drei Bananen. Der Korb kostet zehn Euro.|Tenho duas maçãs e três bananas. A cesta custa dez euros.|我有两个苹果和三根香蕉。这个篮子要十欧元。|لدي تفاحتان وثلاث موزات. سعر السلة عشرة يورو.|मेरे पास दो सेब और तीन केले हैं। टोकरी की कीमत दस यूरो है।');
mini('family','I have a big family. My mother and father live with my brother. My sister lives nearby.|Ho una famiglia numerosa. Mia madre e mio padre vivono con mio fratello. Mia sorella vive qui vicino.|У меня большая семья. Мама и папа живут с братом. Сестра живёт рядом.|Tengo una familia numerosa. Mi madre y mi padre viven con mi hermano. Mi hermana vive cerca.|J’ai une grande famille. Ma mère et mon père vivent avec mon frère. Ma sœur habite près d’ici.|Ich habe eine große Familie. Meine Mutter und mein Vater wohnen mit meinem Bruder. Meine Schwester wohnt in der Nähe.|Tenho uma família grande. Minha mãe e meu pai moram com meu irmão. Minha irmã mora perto.|我有一个大家庭。我妈妈和爸爸与我哥哥住在一起。我姐姐住在附近。|لدي عائلة كبيرة. تعيش أمي وأبي مع أخي. تعيش أختي بالقرب منا.|मेरा परिवार बड़ा है। मेरी माँ और पिता मेरे भाई के साथ रहते हैं। मेरी बहन पास में रहती है।');
mini('animals','I have a dog. My friend has a cat and a rabbit. We love animals.|Ho un cane. Il mio amico ha un gatto e un coniglio. Amiamo gli animali.|У меня есть собака. У моего друга есть кошка и кролик. Мы любим животных.|Tengo un perro. Mi amigo tiene un gato y un conejo. Nos encantan los animales.|J’ai un chien. Mon ami a un chat et un lapin. Nous aimons les animaux.|Ich habe einen Hund. Mein Freund hat eine Katze und ein Kaninchen. Wir lieben Tiere.|Tenho um cachorro. Meu amigo tem um gato e um coelho. Adoramos animais.|我养了一只狗。我的朋友养了一只猫和一只兔子。我们喜欢动物。|لدي كلب. لدى صديقي قطة وأرنب. نحن نحب الحيوانات.|मेरे पास एक कुत्ता है। मेरे दोस्त के पास एक बिल्ली और एक खरगोश है। हमें जानवर पसंद हैं।');
mini('food','For breakfast I have bread, cheese and an apple. I drink coffee. I would like some water.|A colazione mangio pane, formaggio e una mela. Bevo caffè. Vorrei dell’acqua.|На завтрак я ем хлеб, сыр и яблоко. Я пью кофе. Я хотел бы воды.|Para desayunar tomo pan, queso y una manzana. Bebo café. Quisiera un poco de agua.|Au petit-déjeuner, je mange du pain, du fromage et une pomme. Je bois du café. Je voudrais de l’eau.|Zum Frühstück esse ich Brot, Käse und einen Apfel. Ich trinke Kaffee. Ich hätte gern etwas Wasser.|No café da manhã como pão, queijo e uma maçã. Bebo café. Gostaria de um pouco de água.|早餐我吃面包、奶酪和一个苹果。我喝咖啡。我想喝点水。|أتناول الخبز والجبن وتفاحة في الإفطار. أشرب القهوة. أود بعض الماء.|नाश्ते में मैं रोटी, पनीर और एक सेब खाता हूँ। मैं कॉफ़ी पीता हूँ। मुझे थोड़ा पानी चाहिए।');
mini('colors','My shirt is blue and my shoes are black. I need a jacket.|La mia camicia è blu e le mie scarpe sono nere. Mi serve una giacca.|Моя рубашка синяя, а обувь чёрная. Мне нужна куртка.|Mi camisa es azul y mis zapatos son negros. Necesito una chaqueta.|Ma chemise est bleue et mes chaussures sont noires. J’ai besoin d’une veste.|Mein Hemd ist blau und meine Schuhe sind schwarz. Ich brauche eine Jacke.|Minha camisa é azul e meus sapatos são pretos. Preciso de uma jaqueta.|我的衬衫是蓝色的，鞋子是黑色的。我需要一件夹克。|قميصي أزرق وحذائي أسود. أحتاج إلى سترة.|मेरी कमीज़ नीली है और मेरे जूते काले हैं। मुझे एक जैकेट चाहिए।');
mini('home','There is a chair by the window. My keys are in the kitchen. Where are my keys?|C’è una sedia vicino alla finestra. Le mie chiavi sono in cucina. Dove sono le mie chiavi?|У окна стоит стул. Мои ключи на кухне. Где мои ключи?|Hay una silla junto a la ventana. Mis llaves están en la cocina. ¿Dónde están mis llaves?|Il y a une chaise près de la fenêtre. Mes clés sont dans la cuisine. Où sont mes clés ?|Neben dem Fenster steht ein Stuhl. Meine Schlüssel sind in der Küche. Wo sind meine Schlüssel?|Há uma cadeira perto da janela. Minhas chaves estão na cozinha. Onde estão minhas chaves?|窗边有一把椅子。我的钥匙在厨房里。我的钥匙在哪里？|يوجد كرسي بجانب النافذة. مفاتيحي في المطبخ. أين مفاتيحي؟|खिड़की के पास एक कुर्सी है। मेरी चाबियाँ रसोई में हैं। मेरी चाबियाँ कहाँ हैं?');
mini('hobbies','On Saturday I like to read a book and listen to music. I like cycling.|Il sabato mi piace leggere un libro e ascoltare musica. Mi piace andare in bicicletta.|В субботу я люблю читать книгу и слушать музыку. Я люблю кататься на велосипеде.|El sábado me gusta leer un libro y escuchar música. Me gusta montar en bicicleta.|Le samedi, j’aime lire un livre et écouter de la musique. J’aime faire du vélo.|Am Samstag lese ich gern ein Buch und höre Musik. Ich fahre gern Fahrrad.|No sábado gosto de ler um livro e ouvir música. Gosto de andar de bicicleta.|星期六我喜欢读书和听音乐。我喜欢骑自行车。|يوم السبت أحب قراءة كتاب والاستماع إلى الموسيقى. أحب ركوب الدراجة.|शनिवार को मुझे किताब पढ़ना और संगीत सुनना पसंद है। मुझे साइकिल चलाना पसंद है।');
mini('outdoors','The sun is shining. There are trees and flowers in the park. Let’s go for a walk.|Splende il sole. Ci sono alberi e fiori nel parco. Andiamo a fare una passeggiata.|Светит солнце. В парке есть деревья и цветы. Давай прогуляемся.|Hace sol. Hay árboles y flores en el parque. Vamos a dar un paseo.|Le soleil brille. Il y a des arbres et des fleurs dans le parc. Allons nous promener.|Die Sonne scheint. Im Park gibt es Bäume und Blumen. Gehen wir spazieren.|O sol está brilhando. Há árvores e flores no parque. Vamos dar uma caminhada.|阳光明媚。公园里有树和花。我们去散步吧。|الشمس مشرقة. توجد أشجار وزهور في الحديقة. لنذهب في نزهة.|सूरज चमक रहा है। पार्क में पेड़ और फूल हैं। चलो टहलने चलते हैं।');
mini('time','Today is Monday. Tomorrow is Tuesday. I want to meet my friend at the weekend. What time is it?|Oggi è lunedì. Domani è martedì. Voglio vedere un amico nel fine settimana. Che ore sono?|Сегодня понедельник. Завтра вторник. Я хочу встретиться с другом на выходных. Который час?|Hoy es lunes. Mañana es martes. Quiero ver a mi amigo el fin de semana. ¿Qué hora es?|Aujourd’hui, c’est lundi. Demain, c’est mardi. Je veux voir mon ami le week-end. Quelle heure est-il ?|Heute ist Montag. Morgen ist Dienstag. Ich möchte am Wochenende meinen Freund treffen. Wie spät ist es?|Hoje é segunda-feira. Amanhã é terça-feira. Quero encontrar meu amigo no fim de semana. Que horas são?|今天是星期一。明天是星期二。我想周末见我的朋友。现在几点？|اليوم الاثنين. غدًا الثلاثاء. أريد لقاء صديقي في عطلة نهاية الأسبوع. كم الساعة؟|आज सोमवार है। कल मंगलवार है। मैं सप्ताहांत में अपने दोस्त से मिलना चाहता हूँ। कितने बजे हैं?');
