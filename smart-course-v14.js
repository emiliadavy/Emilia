/* GoEasy 14: fully aligned multilingual micro-modules. No fallback translations.
   New modules form practical pathways within each CEFR band. */
const V14_NEW=[];
function module14(id,level,icon,names,raw){
 const title=names.split('|'),rows=raw.trim().split('\n').map(s=>s.split('|').map(v=>v.trim()));
 if(title.length!==10||rows.length<6||rows.some(r=>r.length!==11||r.some(v=>!v)))throw Error('v14 alignment: '+id);
 const c={id:'v14-'+id,level,icon,title:title.slice(0,3),names:Object.fromEntries(LANGS.map((a,j)=>[a[0],title[j]])),description:[],grammar:[],extended:true,items:rows.map((r,j)=>({id:'v14-'+id+'-'+j,icon:r[0],text:Object.fromEntries(LANGS.map((a,k)=>[a[0],r[k+1]])),v14:true}))};
 COURSE.push(c);V14_NEW.push(c);
}
module14('classroom-request','A1','🎒','Classroom requests|Richieste in classe|Просьбы в классе|Peticiones en clase|Demandes en classe|Bitten im Unterricht|Pedidos na sala de aula|课堂请求|طلبات الصف|कक्षा में अनुरोध',`
📖|Open your book, please.|Apri il libro, per favore.|Открой книгу, пожалуйста.|Abre el libro, por favor.|Ouvre ton livre, s’il te plaît.|Öffne bitte dein Buch.|Abra o livro, por favor.|请打开书。|افتح كتابك من فضلك.|कृपया अपनी किताब खोलो।
✏️|Write your name here.|Scrivi qui il tuo nome.|Напиши здесь своё имя.|Escribe aquí tu nombre.|Écris ton prénom ici.|Schreib hier deinen Namen.|Escreva seu nome aqui.|请在这里写下你的名字。|اكتب اسمك هنا.|यहाँ अपना नाम लिखो।
👂|Listen carefully.|Ascolta attentamente.|Слушай внимательно.|Escucha con atención.|Écoute attentivement.|Hör gut zu.|Escute com atenção.|认真听。|استمع جيدًا.|ध्यान से सुनो।
🗣️|Please say it again.|Ripetilo, per favore.|Повтори, пожалуйста.|Repítelo, por favor.|Répète, s’il te plaît.|Sag es bitte noch einmal.|Diga de novo, por favor.|请再说一遍。|قل ذلك مرة أخرى من فضلك.|कृपया फिर से कहो।
❓|Can I ask a question?|Posso fare una domanda?|Можно задать вопрос?|¿Puedo hacer una pregunta?|Puis-je poser une question ?|Darf ich eine Frage stellen?|Posso fazer uma pergunta?|我可以问个问题吗？|هل يمكنني طرح سؤال؟|क्या मैं एक सवाल पूछ सकता हूँ?
🚻|Can I go to the bathroom?|Posso andare in bagno?|Можно выйти в туалет?|¿Puedo ir al baño?|Puis-je aller aux toilettes ?|Darf ich auf die Toilette gehen?|Posso ir ao banheiro?|我可以去洗手间吗？|هل يمكنني الذهاب إلى الحمام؟|क्या मैं शौचालय जा सकता हूँ?
`);
module14('personal-details','A1','🪪','Personal details|Dati personali|Личные данные|Datos personales|Coordonnées personnelles|Persönliche Angaben|Dados pessoais|个人信息|البيانات الشخصية|व्यक्तिगत जानकारी',`
🪪|My first name is Anna.|Il mio nome è Anna.|Меня зовут Анна.|Mi nombre es Ana.|Mon prénom est Anna.|Mein Vorname ist Anna.|Meu primeiro nome é Ana.|我的名字叫安娜。|اسمي الأول آنا.|मेरा पहला नाम अन्ना है।
🪪|My surname is Rossi.|Il mio cognome è Rossi.|Моя фамилия Росси.|Mi apellido es Rossi.|Mon nom de famille est Rossi.|Mein Nachname ist Rossi.|Meu sobrenome é Rossi.|我姓罗西。|اسم عائلتي روسي.|मेरा उपनाम रोस्सी है।
🎂|I am twelve years old.|Ho dodici anni.|Мне двенадцать лет.|Tengo doce años.|J’ai douze ans.|Ich bin zwölf Jahre alt.|Tenho doze anos.|我十二岁。|عمري اثنا عشر عامًا.|मेरी उम्र बारह साल है।
🏠|I live at number 25.|Abito al numero 25.|Я живу в доме номер 25.|Vivo en el número 25.|J’habite au numéro 25.|Ich wohne in Hausnummer 25.|Moro no número 25.|我住在25号。|أسكن في المنزل رقم 25.|मैं मकान नंबर 25 में रहता हूँ।
❓|What is your surname?|Qual è il tuo cognome?|Какая у тебя фамилия?|¿Cuál es tu apellido?|Quel est ton nom de famille ?|Wie ist dein Nachname?|Qual é o seu sobrenome?|你姓什么？|ما اسم عائلتك؟|तुम्हारा उपनाम क्या है?
🎂|How old are you?|Quanti anni hai?|Сколько тебе лет?|¿Cuántos años tienes?|Quel âge as-tu ?|Wie alt bist du?|Quantos anos você tem?|你多大了？|كم عمرك؟|तुम्हारी उम्र कितनी है?
`);
module14('schoolbag','A1','🎒','My schoolbag|Il mio zaino|Мой школьный рюкзак|Mi mochila escolar|Mon cartable|Meine Schultasche|Minha mochila escolar|我的书包|حقيبتي المدرسية|मेरा स्कूल बैग',`
📏|a ruler|un righello|линейка|una regla|une règle|ein Lineal|uma régua|一把尺子|مسطرة|एक पैमाना
🖍️|a crayon|un pastello|цветной мелок|una cera|un crayon de cire|ein Wachsmalstift|um giz de cera|一支蜡笔|قلم شمعي|एक मोम रंग
📝|an eraser|una gomma|ластик|una goma|une gomme|ein Radiergummi|uma borracha|一块橡皮|ممحاة|एक रबड़
✂️|scissors|le forbici|ножницы|unas tijeras|des ciseaux|eine Schere|uma tesoura|一把剪刀|مقص|कैंची
🎒|My ruler is in my bag.|Il righello è nel mio zaino.|Моя линейка в рюкзаке.|Mi regla está en la mochila.|Ma règle est dans mon cartable.|Mein Lineal ist in meiner Tasche.|Minha régua está na mochila.|我的尺子在书包里。|مسطرتي في حقيبتي.|मेरा पैमाना बैग में है।
✂️|I need scissors.|Mi servono le forbici.|Мне нужны ножницы.|Necesito unas tijeras.|J’ai besoin de ciseaux.|Ich brauche eine Schere.|Preciso de uma tesoura.|我需要一把剪刀。|أحتاج إلى مقص.|मुझे कैंची चाहिए।
`);
module14('playground','A1','🛝','At the playground|Al parco giochi|На детской площадке|En el parque infantil|À l’aire de jeux|Auf dem Spielplatz|No parquinho|在游乐场|في الملعب|खेल के मैदान में',`
🛝|a slide|uno scivolo|горка|un tobogán|un toboggan|eine Rutsche|um escorregador|滑梯|زحليقة|फिसलपट्टी
🎠|a swing|un’altalena|качели|un columpio|une balançoire|eine Schaukel|um balanço|秋千|أرجوحة|झूला
⚽|a ball|una palla|мяч|una pelota|un ballon|ein Ball|uma bola|球|كرة|गेंद
🪁|a kite|un aquilone|воздушный змей|una cometa|un cerf-volant|ein Drachen|uma pipa|风筝|طائرة ورقية|पतंग
⚽|Let’s play with the ball.|Giochiamo con la palla.|Давай поиграем в мяч.|Juguemos con la pelota.|Jouons au ballon.|Spielen wir mit dem Ball.|Vamos brincar com a bola.|我们一起玩球吧。|لنلعب بالكرة.|चलो गेंद से खेलें।
🎠|It is your turn.|Tocca a te.|Твоя очередь.|Te toca a ti.|C’est ton tour.|Du bist dran.|É a sua vez.|轮到你了。|حان دورك.|अब तुम्हारी बारी है।
`);
module14('snacks','A1','🥪','Snacks and drinks|Spuntini e bevande|Перекусы и напитки|Meriendas y bebidas|Goûters et boissons|Snacks und Getränke|Lanches e bebidas|零食和饮料|وجبات خفيفة ومشروبات|नाश्ता और पेय',`
🥪|a sandwich|un panino|бутерброд|un bocadillo|un sandwich|ein Sandwich|um sanduíche|一个三明治|شطيرة|सैंडविच
🍪|a biscuit|un biscotto|печенье|una galleta|un biscuit|ein Keks|um biscoito|一块饼干|بسكويتة|बिस्कुट
🥛|a glass of milk|un bicchiere di latte|стакан молока|un vaso de leche|un verre de lait|ein Glas Milch|um copo de leite|一杯牛奶|كوب حليب|एक गिलास दूध
💧|a bottle of water|una bottiglia d’acqua|бутылка воды|una botella de agua|une bouteille d’eau|eine Flasche Wasser|uma garrafa de água|一瓶水|زجاجة ماء|पानी की बोतल
🥪|I would like a sandwich.|Vorrei un panino.|Я хотел бы бутерброд.|Quisiera un bocadillo.|Je voudrais un sandwich.|Ich möchte ein Sandwich.|Eu gostaria de um sanduíche.|我想要一个三明治。|أود شطيرة.|मुझे एक सैंडविच चाहिए।
💧|I would like some water.|Vorrei dell’acqua.|Я хотел бы воды.|Quisiera un poco de agua.|Je voudrais de l’eau.|Ich möchte etwas Wasser.|Eu gostaria de água.|我想喝点水。|أود بعض الماء.|मुझे थोड़ा पानी चाहिए।
`);
module14('clothes-weather','A1','🧥','Dressing for the weather|Vestirsi secondo il tempo|Одежда по погоде|Ropa según el tiempo|S’habiller selon la météo|Kleidung und Wetter|Roupa para o clima|按天气穿衣|الملابس والطقس|मौसम के अनुसार कपड़े',`
🧤|gloves|i guanti|перчатки|los guantes|les gants|die Handschuhe|as luvas|手套|قفازات|दस्ताने
🥾|boots|gli stivali|сапоги|las botas|les bottes|die Stiefel|as botas|靴子|أحذية طويلة|जूते
🧢|a cap|un cappellino|кепка|una gorra|une casquette|eine Kappe|um boné|帽子|قبعة|टोपी
☔|an umbrella|un ombrello|зонт|un paraguas|un parapluie|ein Regenschirm|um guarda-chuva|雨伞|مظلة|छाता
🧥|It is cold. Put on your coat.|Fa freddo. Mettiti il cappotto.|Холодно. Надень пальто.|Hace frío. Ponte el abrigo.|Il fait froid. Mets ton manteau.|Es ist kalt. Zieh deinen Mantel an.|Está frio. Vista o casaco.|天气冷。穿上外套。|الجو بارد. ارتد معطفك.|ठंड है। अपना कोट पहन लो।
☔|It is raining. Take an umbrella.|Piove. Prendi un ombrello.|Идёт дождь. Возьми зонт.|Llueve. Lleva un paraguas.|Il pleut. Prends un parapluie.|Es regnet. Nimm einen Regenschirm mit.|Está chovendo. Leve um guarda-chuva.|下雨了。带把伞。|تمطر. خذ مظلة.|बारिश हो रही है। छाता ले लो।
`);
module14('room-position','A1','🧸','Where are my things?|Dove sono le mie cose?|Где мои вещи?|¿Dónde están mis cosas?|Où sont mes affaires ?|Wo sind meine Sachen?|Onde estão minhas coisas?|我的东西在哪里？|أين أشيائي؟|मेरी चीज़ें कहाँ हैं?',`
📦|in the box|nella scatola|в коробке|en la caja|dans la boîte|in der Schachtel|na caixa|在盒子里|في الصندوق|डिब्बे में
🪑|under the chair|sotto la sedia|под стулом|debajo de la silla|sous la chaise|unter dem Stuhl|debaixo da cadeira|在椅子下面|تحت الكرسي|कुर्सी के नीचे
🛏️|next to the bed|accanto al letto|рядом с кроватью|junto a la cama|à côté du lit|neben dem Bett|ao lado da cama|在床旁边|بجانب السرير|बिस्तर के बगल में
📚|on the shelf|sullo scaffale|на полке|en el estante|sur l’étagère|im Regal|na prateleira|在架子上|على الرف|शेल्फ़ पर
🧸|The toy is in the box.|Il giocattolo è nella scatola.|Игрушка в коробке.|El juguete está en la caja.|Le jouet est dans la boîte.|Das Spielzeug ist in der Schachtel.|O brinquedo está na caixa.|玩具在盒子里。|اللعبة في الصندوق.|खिलौना डिब्बे में है।
🎒|The bag is under the chair.|Lo zaino è sotto la sedia.|Рюкзак под стулом.|La mochila está debajo de la silla.|Le sac est sous la chaise.|Die Tasche ist unter dem Stuhl.|A mochila está debaixo da cadeira.|书包在椅子下面。|الحقيبة تحت الكرسي.|बैग कुर्सी के नीचे है।
`);
module14('clock-daily','A1','⏰','My day by the clock|La mia giornata e gli orari|Мой день по часам|Mi día y las horas|Ma journée et les heures|Mein Tag nach der Uhr|Meu dia e os horários|我的一天与时间|يومي والوقت|मेरी दिनचर्या और समय',`
🌅|at seven o’clock|alle sette|в семь часов|a las siete|à sept heures|um sieben Uhr|às sete horas|在七点|الساعة السابعة|सात बजे
🍴|at half past twelve|alle dodici e mezza|в половине первого|a las doce y media|à midi et demi|um halb eins|às doze e meia|在十二点半|الساعة الثانية عشرة والنصف|साढ़े बारह बजे
🏫|at a quarter past eight|alle otto e un quarto|в восемь пятнадцать|a las ocho y cuarto|à huit heures et quart|um Viertel nach acht|às oito e quinze|在八点一刻|الساعة الثامنة والربع|सवा आठ बजे
🌙|at nine in the evening|alle nove di sera|в девять вечера|a las nueve de la noche|à neuf heures du soir|um neun Uhr abends|às nove da noite|晚上九点|التاسعة مساءً|रात नौ बजे
⏰|I get up at seven.|Mi alzo alle sette.|Я встаю в семь.|Me levanto a las siete.|Je me lève à sept heures.|Ich stehe um sieben auf.|Eu me levanto às sete.|我七点起床。|أستيقظ في السابعة.|मैं सात बजे उठता हूँ।
🌙|I go to bed at nine.|Vado a letto alle nove.|Я ложусь спать в девять.|Me acuesto a las nueve.|Je me couche à neuf heures.|Ich gehe um neun ins Bett.|Vou dormir às nove.|我九点睡觉。|أنام في التاسعة.|मैं नौ बजे सोने जाता हूँ।
`);
module14('school-subjects','A1','📚','School subjects|Materie scolastiche|Школьные предметы|Asignaturas escolares|Matières scolaires|Schulfächer|Matérias escolares|学校科目|المواد الدراسية|स्कूली विषय',`
➗|mathematics|matematica|математика|matemáticas|mathématiques|Mathematik|matemática|数学|الرياضيات|गणित
🌍|geography|geografia|география|geografía|géographie|Geografie|geografia|地理|الجغرافيا|भूगोल
🎨|art|arte|изобразительное искусство|arte|arts plastiques|Kunst|arte|美术|الفنون|कला
🎵|music|musica|музыка|música|musique|Musik|música|音乐|الموسيقى|संगीत
➗|I like mathematics.|Mi piace la matematica.|Мне нравится математика.|Me gustan las matemáticas.|J’aime les mathématiques.|Ich mag Mathematik.|Gosto de matemática.|我喜欢数学。|أحب الرياضيات.|मुझे गणित पसंद है।
🎨|Today we have art.|Oggi abbiamo arte.|Сегодня у нас рисование.|Hoy tenemos arte.|Aujourd’hui, nous avons arts plastiques.|Heute haben wir Kunst.|Hoje temos aula de arte.|今天我们有美术课。|لدينا اليوم حصة فن.|आज हमारी कला की कक्षा है।
`);
module14('describing-people','A1','🧑','Describing people|Descrivere le persone|Внешность людей|Describir personas|Décrire les personnes|Personen beschreiben|Descrever pessoas|描述人物|وصف الأشخاص|लोगों का वर्णन',`
👨|tall|alto|высокий|alto|grand|groß|alto|高|طويل|लंबा
🧒|short|basso|невысокий|bajo|petit|klein|baixo|矮|قصير|नाटा
💇|long hair|capelli lunghi|длинные волосы|pelo largo|cheveux longs|lange Haare|cabelo comprido|长头发|شعر طويل|लंबे बाल
👀|brown eyes|occhi marroni|карие глаза|ojos marrones|yeux marron|braune Augen|olhos castanhos|棕色眼睛|عينان بنيتان|भूरी आँखें
👩|She has long hair.|Ha i capelli lunghi.|У неё длинные волосы.|Tiene el pelo largo.|Elle a les cheveux longs.|Sie hat lange Haare.|Ela tem cabelo comprido.|她有长头发。|لديها شعر طويل.|उसके बाल लंबे हैं।
👦|He has brown eyes.|Ha gli occhi marroni.|У него карие глаза.|Tiene los ojos marrones.|Il a les yeux marron.|Er hat braune Augen.|Ele tem olhos castanhos.|他有棕色眼睛。|لديه عينان بنيتان.|उसकी आँखें भूरी हैं।
`);
module14('birthdays','A1','🎂','Birthdays|Compleanni|Дни рождения|Cumpleaños|Anniversaires|Geburtstage|Aniversários|生日|أعياد الميلاد|जन्मदिन',`
🎁|a present|un regalo|подарок|un regalo|un cadeau|ein Geschenk|um presente|礼物|هدية|उपहार
🎂|a birthday cake|una torta di compleanno|торт на день рождения|una tarta de cumpleaños|un gâteau d’anniversaire|eine Geburtstagstorte|um bolo de aniversário|生日蛋糕|كعكة عيد ميلاد|जन्मदिन का केक
🕯️|a candle|una candela|свечка|una vela|une bougie|eine Kerze|uma vela|蜡烛|شمعة|मोमबत्ती
🎈|a balloon|un palloncino|воздушный шар|un globo|un ballon|ein Luftballon|um balão|气球|بالون|गुब्बारा
🎂|Happy birthday!|Buon compleanno!|С днём рождения!|¡Feliz cumpleaños!|Joyeux anniversaire !|Alles Gute zum Geburtstag!|Feliz aniversário!|生日快乐！|عيد ميلاد سعيد!|जन्मदिन मुबारक!
🎁|This present is for you.|Questo regalo è per te.|Этот подарок для тебя.|Este regalo es para ti.|Ce cadeau est pour toi.|Dieses Geschenk ist für dich.|Este presente é para você.|这份礼物是给你的。|هذه الهدية لك.|यह उपहार तुम्हारे लिए है।
`);
module14('train-station','A2','🚉','At the railway station|Alla stazione|На железнодорожном вокзале|En la estación de tren|À la gare|Am Bahnhof|Na estação de trem|在火车站|في محطة القطار|रेलवे स्टेशन पर',`
🎫|a return ticket|un biglietto di andata e ritorno|билет туда и обратно|un billete de ida y vuelta|un billet aller-retour|eine Hin- und Rückfahrkarte|uma passagem de ida e volta|往返票|تذكرة ذهاب وإياب|आने-जाने का टिकट
🚉|a platform|un binario|платформа|un andén|un quai|ein Bahnsteig|uma plataforma|站台|رصيف المحطة|प्लेटफ़ॉर्म
🕑|a timetable|un orario|расписание|un horario|un horaire|ein Fahrplan|um horário|时刻表|جدول المواعيد|समय सारणी
🔄|a connection|una coincidenza|пересадка|un enlace|une correspondance|ein Anschluss|uma conexão|换乘|قطار متصل|अगली ट्रेन का संपर्क
🚉|Which platform does the train leave from?|Da quale binario parte il treno?|С какой платформы отправляется поезд?|¿De qué andén sale el tren?|De quel quai part le train ?|Von welchem Gleis fährt der Zug ab?|De qual plataforma sai o trem?|火车从哪个站台出发？|من أي رصيف ينطلق القطار؟|ट्रेन किस प्लेटफ़ॉर्म से जाती है?
🎫|I need to change trains in Milan.|Devo cambiare treno a Milano.|Мне нужно пересесть в Милане.|Tengo que cambiar de tren en Milán.|Je dois changer de train à Milan.|Ich muss in Mailand umsteigen.|Preciso trocar de trem em Milão.|我需要在米兰换乘。|يجب أن أغير القطار في ميلانو.|मुझे मिलान में ट्रेन बदलनी है।
`);
module14('cafe-order','A2','☕','Ordering at a café|Ordinare al bar|Заказ в кафе|Pedir en una cafetería|Commander au café|Im Café bestellen|Pedir no café|在咖啡馆点单|الطلب في المقهى|कैफ़े में ऑर्डर',`
☕|a cup of coffee|una tazza di caffè|чашка кофе|una taza de café|une tasse de café|eine Tasse Kaffee|uma xícara de café|一杯咖啡|فنجان قهوة|एक कप कॉफ़ी
🍵|a cup of tea|una tazza di tè|чашка чая|una taza de té|une tasse de thé|eine Tasse Tee|uma xícara de chá|一杯茶|كوب شاي|एक कप चाय
🥐|a croissant|un cornetto|круассан|un cruasán|un croissant|ein Croissant|um croissant|一个羊角面包|كرواسون|क्रोइसां
🍰|a slice of cake|una fetta di torta|кусочек торта|una porción de tarta|une part de gâteau|ein Stück Kuchen|uma fatia de bolo|一块蛋糕|قطعة كعك|केक का एक टुकड़ा
☕|Could I have coffee without sugar?|Potrei avere un caffè senza zucchero?|Можно мне кофе без сахара?|¿Me pone un café sin azúcar?|Puis-je avoir un café sans sucre ?|Kann ich einen Kaffee ohne Zucker haben?|Posso pedir um café sem açúcar?|可以给我一杯不加糖的咖啡吗？|هل يمكنني الحصول على قهوة دون سكر؟|क्या मुझे बिना चीनी की कॉफ़ी मिल सकती है?
💳|Could we have the bill, please?|Possiamo avere il conto, per favore?|Можно счёт, пожалуйста?|¿Nos trae la cuenta, por favor?|L’addition, s’il vous plaît.|Könnten wir bitte die Rechnung haben?|Pode trazer a conta, por favor?|请给我们账单。|هل يمكننا الحصول على الحساب من فضلك؟|कृपया बिल दे दीजिए।
`);
module14('market','A2','🧺','At the market|Al mercato|На рынке|En el mercado|Au marché|Auf dem Markt|Na feira|在市场|في السوق|बाज़ार में',`
⚖️|half a kilo|mezzo chilo|полкилограмма|medio kilo|un demi-kilo|ein halbes Kilo|meio quilo|半公斤|نصف كيلو|आधा किलो
🍅|a kilo of tomatoes|un chilo di pomodori|килограмм помидоров|un kilo de tomates|un kilo de tomates|ein Kilo Tomaten|um quilo de tomates|一公斤西红柿|كيلو طماطم|एक किलो टमाटर
🍎|two kilos of apples|due chili di mele|два килограмма яблок|dos kilos de manzanas|deux kilos de pommes|zwei Kilo Äpfel|dois quilos de maçãs|两公斤苹果|كيلوان من التفاح|दो किलो सेब
🪙|change|il resto|сдача|el cambio|la monnaie|das Wechselgeld|o troco|找零|الباقي|बचे हुए पैसे
⚖️|How much is a kilo?|Quanto costa un chilo?|Сколько стоит килограмм?|¿Cuánto cuesta un kilo?|Combien coûte un kilo ?|Was kostet ein Kilo?|Quanto custa um quilo?|一公斤多少钱？|كم سعر الكيلو؟|एक किलो की कीमत क्या है?
🍎|I’ll take two kilos, please.|Ne prendo due chili, per favore.|Мне два килограмма, пожалуйста.|Me llevo dos kilos, por favor.|Je vais en prendre deux kilos.|Ich nehme bitte zwei Kilo.|Vou levar dois quilos, por favor.|请给我两公斤。|سآخذ كيلوين من فضلك.|कृपया मुझे दो किलो दीजिए।
`);
module14('appointments','A2','📅','Booking an appointment|Prendere un appuntamento|Запись на приём|Pedir una cita|Prendre rendez-vous|Einen Termin vereinbaren|Marcar um horário|预约|حجز موعد|मुलाकात का समय तय करना',`
📅|an appointment|un appuntamento|приём по записи|una cita|un rendez-vous|ein Termin|um horário marcado|预约|موعد|मुलाकात का समय
⏰|an available time|un orario disponibile|свободное время для записи|una hora disponible|un créneau disponible|ein freier Termin|um horário disponível|空闲时间段|وقت متاح|उपलब्ध समय
📆|next Tuesday|martedì prossimo|в следующий вторник|el próximo martes|mardi prochain|nächsten Dienstag|na próxima terça-feira|下周二|الثلاثاء المقبل|अगले मंगलवार
🔄|to reschedule|spostare un appuntamento|перенести запись|cambiar una cita|reporter un rendez-vous|einen Termin verschieben|remarcar|改期|تغيير الموعد|समय बदलना
📅|Do you have any appointments on Tuesday?|Avete disponibilità martedì?|Есть свободное время во вторник?|¿Tienen alguna cita disponible el martes?|Avez-vous un créneau mardi ?|Haben Sie am Dienstag einen Termin frei?|Vocês têm horário na terça-feira?|周二有空位吗？|هل لديكم موعد متاح يوم الثلاثاء؟|क्या मंगलवार को कोई समय खाली है?
🔄|I need to change my appointment.|Devo spostare il mio appuntamento.|Мне нужно перенести запись.|Necesito cambiar mi cita.|Je dois déplacer mon rendez-vous.|Ich muss meinen Termin verschieben.|Preciso remarcar meu horário.|我需要更改预约时间。|أحتاج إلى تغيير موعدي.|मुझे अपनी मुलाकात का समय बदलना है।
`);
module14('delivery','A2','📦','Receiving a delivery|Ricevere una consegna|Получение доставки|Recibir una entrega|Recevoir une livraison|Eine Lieferung erhalten|Receber uma entrega|接收快递|استلام شحنة|डिलीवरी प्राप्त करना',`
📦|a parcel|un pacco|посылка|un paquete|un colis|ein Paket|um pacote|包裹|طرد|पार्सल
🏠|a delivery address|un indirizzo di consegna|адрес доставки|una dirección de entrega|une adresse de livraison|eine Lieferadresse|um endereço de entrega|送货地址|عنوان التسليم|डिलीवरी का पता
✍️|a signature|una firma|подпись|una firma|une signature|eine Unterschrift|uma assinatura|签名|توقيع|हस्ताक्षर
📮|a tracking number|un numero di tracciamento|номер отслеживания|un número de seguimiento|un numéro de suivi|eine Sendungsnummer|um código de rastreamento|快递单号|رقم التتبع|ट्रैकिंग नंबर
📦|When will my parcel arrive?|Quando arriverà il mio pacco?|Когда придёт моя посылка?|¿Cuándo llegará mi paquete?|Quand arrivera mon colis ?|Wann kommt mein Paket an?|Quando meu pacote vai chegar?|我的包裹什么时候到？|متى سيصل طردي؟|मेरा पार्सल कब आएगा?
✍️|Where should I sign?|Dove devo firmare?|Где мне расписаться?|¿Dónde debo firmar?|Où dois-je signer ?|Wo soll ich unterschreiben?|Onde devo assinar?|我应该在哪里签字？|أين يجب أن أوقع؟|मुझे कहाँ हस्ताक्षर करना चाहिए?
`);
module14('library','A2','📚','At the library|In biblioteca|В библиотеке|En la biblioteca|À la bibliothèque|In der Bibliothek|Na biblioteca|在图书馆|في المكتبة|पुस्तकालय में',`
📚|a library card|una tessera della biblioteca|читательский билет|un carné de biblioteca|une carte de bibliothèque|ein Bibliotheksausweis|uma carteirinha da biblioteca|借书证|بطاقة مكتبة|पुस्तकालय कार्ड
📖|to borrow a book|prendere un libro in prestito|взять книгу на время|tomar un libro prestado|emprunter un livre|ein Buch ausleihen|pegar um livro emprestado|借书|استعارة كتاب|किताब उधार लेना
📕|to return a book|restituire un libro|вернуть книгу|devolver un libro|rendre un livre|ein Buch zurückgeben|devolver um livro|还书|إرجاع كتاب|किताब लौटाना
🔍|to look for a book|cercare un libro|искать книгу|buscar un libro|chercher un livre|ein Buch suchen|procurar um livro|找一本书|البحث عن كتاب|किताब ढूँढना
📖|May I borrow this book?|Posso prendere in prestito questo libro?|Можно взять эту книгу?|¿Puedo tomar prestado este libro?|Puis-je emprunter ce livre ?|Darf ich dieses Buch ausleihen?|Posso pegar este livro emprestado?|我可以借这本书吗？|هل يمكنني استعارة هذا الكتاب؟|क्या मैं यह किताब उधार ले सकता हूँ?
📅|When do I have to return it?|Quando devo restituirlo?|Когда мне её вернуть?|¿Cuándo tengo que devolverlo?|Quand dois-je le rendre ?|Wann muss ich es zurückgeben?|Quando preciso devolvê-lo?|我必须什么时候还书？|متى يجب أن أعيده؟|मुझे इसे कब लौटाना है?
`);
module14('hairdresser','A2','💇','At the hairdresser’s|Dal parrucchiere|В парикмахерской|En la peluquería|Chez le coiffeur|Beim Friseur|No cabeleireiro|在理发店|عند مصفف الشعر|हेयर सैलून में',`
✂️|a haircut|un taglio di capelli|стрижка|un corte de pelo|une coupe de cheveux|ein Haarschnitt|um corte de cabelo|理发|قص الشعر|बाल कटवाना
💇|shorter|più corti|короче|más corto|plus court|kürzer|mais curto|更短|أقصر|और छोटे
💇|a little longer|un po’ più lunghi|немного длиннее|un poco más largo|un peu plus long|etwas länger|um pouco mais comprido|稍长一点|أطول قليلًا|थोड़े लंबे
💧|to wash the hair|lavare i capelli|мыть волосы|lavar el pelo|laver les cheveux|die Haare waschen|lavar o cabelo|洗头发|غسل الشعر|बाल धोना
✂️|I’d like just a trim.|Vorrei solo una spuntatina.|Я хочу только подровнять кончики.|Solo quiero cortar las puntas.|Je voudrais juste couper les pointes.|Ich möchte nur die Spitzen schneiden lassen.|Quero só aparar as pontas.|我只想修剪一下发梢。|أود قص الأطراف فقط.|मुझे सिर्फ़ सिरों को थोड़ा कटवाना है।
💇|Please leave it a little longer.|Lasci i capelli un po’ più lunghi, per favore.|Оставьте волосы немного длиннее, пожалуйста.|Déjeme el pelo un poco más largo, por favor.|Laissez les cheveux un peu plus longs, s’il vous plaît.|Lassen Sie die Haare bitte etwas länger.|Deixe o cabelo um pouco mais comprido, por favor.|请留长一点。|اترك الشعر أطول قليلًا من فضلك.|कृपया बाल थोड़े लंबे रखें।
`);
module14('lost-found','A2','🔑','Lost and found|Oggetti smarriti|Бюро находок|Objetos perdidos|Objets trouvés|Fundbüro|Achados e perdidos|失物招领|المفقودات|खोया-पाया',`
🔑|a lost key|una chiave smarrita|потерянный ключ|una llave perdida|une clé perdue|ein verlorener Schlüssel|uma chave perdida|丢失的钥匙|مفتاح مفقود|खोई हुई चाबी
👛|a black wallet|un portafoglio nero|чёрный кошелёк|una cartera negra|un portefeuille noir|eine schwarze Geldbörse|uma carteira preta|黑色钱包|محفظة سوداء|काला बटुआ
🎒|a blue backpack|uno zaino blu|синий рюкзак|una mochila azul|un sac à dos bleu|ein blauer Rucksack|uma mochila azul|蓝色背包|حقيبة ظهر زرقاء|नीला बैग
📱|a mobile phone|un cellulare|мобильный телефон|un móvil|un téléphone portable|ein Handy|um celular|手机|هاتف محمول|मोबाइल फ़ोन
🔍|I think I left my bag on the bus.|Penso di aver lasciato la borsa sull’autobus.|Кажется, я оставил сумку в автобусе.|Creo que dejé mi bolso en el autobús.|Je crois avoir laissé mon sac dans le bus.|Ich glaube, ich habe meine Tasche im Bus vergessen.|Acho que deixei minha bolsa no ônibus.|我想我把包落在公交车上了。|أظن أنني تركت حقيبتي في الحافلة.|मुझे लगता है कि मेरा बैग बस में छूट गया।
👛|Has anyone found a black wallet?|Qualcuno ha trovato un portafoglio nero?|Кто-нибудь нашёл чёрный кошелёк?|¿Alguien ha encontrado una cartera negra?|Quelqu’un a-t-il trouvé un portefeuille noir ?|Hat jemand eine schwarze Geldbörse gefunden?|Alguém encontrou uma carteira preta?|有人捡到黑色钱包吗？|هل وجد أحد محفظة سوداء؟|क्या किसी को काला बटुआ मिला है?
`);
module14('tickets-events','A2','🎟️','Tickets and events|Biglietti ed eventi|Билеты и мероприятия|Entradas y eventos|Billets et événements|Eintrittskarten und Veranstaltungen|Ingressos e eventos|门票和活动|التذاكر والفعاليات|टिकट और कार्यक्रम',`
🎟️|an adult ticket|un biglietto per adulti|взрослый билет|una entrada para adultos|un billet adulte|eine Eintrittskarte für Erwachsene|um ingresso para adulto|成人票|تذكرة للبالغين|वयस्क टिकट
🎫|a child ticket|un biglietto per bambini|детский билет|una entrada infantil|un billet enfant|eine Kinderkarte|um ingresso infantil|儿童票|تذكرة للأطفال|बच्चों का टिकट
💺|a reserved seat|un posto prenotato|забронированное место|un asiento reservado|une place réservée|ein reservierter Platz|um lugar reservado|预订座位|مقعد محجوز|आरक्षित सीट
🎭|sold out|tutto esaurito|все билеты проданы|agotado|complet|ausverkauft|esgotado|售罄|نفدت التذاكر|सभी टिकट बिक गए
🎫|Two adult tickets and one child ticket, please.|Due biglietti per adulti e uno per bambini, per favore.|Два взрослых и один детский билет, пожалуйста.|Dos entradas para adultos y una infantil, por favor.|Deux billets adultes et un billet enfant, s’il vous plaît.|Zwei Erwachsenenkarten und eine Kinderkarte, bitte.|Dois ingressos para adultos e um infantil, por favor.|请给我两张成人票和一张儿童票。|تذكرتان للبالغين وتذكرة طفل من فضلك.|कृपया दो वयस्क टिकट और एक बच्चों का टिकट।
💺|Are there any seats left?|Ci sono ancora posti disponibili?|Остались свободные места?|¿Quedan asientos libres?|Reste-t-il des places ?|Sind noch Plätze frei?|Ainda há lugares disponíveis?|还有空座位吗？|هل بقيت مقاعد شاغرة؟|क्या अभी कोई सीट खाली है?
`);
module14('in-the-kitchen','A2','🥣','Preparing a simple meal|Preparare un pasto semplice|Готовим простое блюдо|Preparar una comida sencilla|Préparer un repas simple|Eine einfache Mahlzeit zubereiten|Preparar uma refeição simples|准备简单的一餐|تحضير وجبة بسيطة|सरल खाना बनाना',`
🥣|a bowl|una ciotola|миска|un cuenco|un bol|eine Schüssel|uma tigela|碗|وعاء|कटोरा
🍳|a frying pan|una padella|сковорода|una sartén|une poêle|eine Pfanne|uma frigideira|平底锅|مقلاة|कड़ाही
🥄|a tablespoon|un cucchiaio|столовая ложка|una cucharada|une cuillère à soupe|ein Esslöffel|uma colher de sopa|一汤匙|ملعقة كبيرة|बड़ा चम्मच
🔪|a chopping board|un tagliere|разделочная доска|una tabla de cortar|une planche à découper|ein Schneidebrett|uma tábua de cortar|砧板|لوح تقطيع|काटने का बोर्ड
🥣|Mix the ingredients in a bowl.|Mescola gli ingredienti in una ciotola.|Смешай ингредиенты в миске.|Mezcla los ingredientes en un cuenco.|Mélange les ingrédients dans un bol.|Mische die Zutaten in einer Schüssel.|Misture os ingredientes em uma tigela.|在碗里混合食材。|اخلط المكونات في وعاء.|सामग्री को कटोरे में मिलाओ।
🍳|Heat the oil in the pan.|Scalda l’olio nella padella.|Разогрей масло на сковороде.|Calienta el aceite en la sartén.|Fais chauffer l’huile dans la poêle.|Erhitze das Öl in der Pfanne.|Aqueça o óleo na frigideira.|在锅里加热油。|سخن الزيت في المقلاة.|कड़ाही में तेल गरम करो।
`);
module14('neighbours','B1','🏘️','Getting along with neighbours|Rapporti con i vicini|Отношения с соседями|Convivir con los vecinos|Relations de voisinage|Nachbarschaft|Convivência com vizinhos|邻里相处|العلاقات مع الجيران|पड़ोसियों से संबंध',`
🔇|to keep the noise down|fare meno rumore|вести себя потише|bajar el ruido|faire moins de bruit|weniger Lärm machen|fazer menos barulho|降低噪音|خفض الضوضاء|शोर कम करना
🤝|to reach an agreement|raggiungere un accordo|достичь соглашения|llegar a un acuerdo|parvenir à un accord|eine Einigung erzielen|chegar a um acordo|达成协议|التوصل إلى اتفاق|समझौते पर पहुँचना
🏠|shared spaces|spazi comuni|общие помещения|espacios comunes|espaces communs|Gemeinschaftsräume|espaços compartilhados|公共空间|مساحات مشتركة|साझा स्थान
📝|house rules|regole condominiali|правила проживания|normas de convivencia|règlement de l’immeuble|Hausordnung|regras de convivência|住户守则|قواعد المبنى|भवन के नियम
🔇|Would you mind keeping the noise down after ten?|Ti dispiacerebbe fare meno rumore dopo le dieci?|Не мог бы ты вести себя потише после десяти?|¿Te importaría bajar el ruido después de las diez?|Pourrais-tu faire moins de bruit après dix heures ?|Könntest du nach zehn etwas leiser sein?|Você poderia fazer menos barulho depois das dez?|十点以后能小声一点吗？|هل يمكنك خفض الضوضاء بعد العاشرة؟|क्या तुम दस बजे के बाद थोड़ा कम शोर करोगे?
🤝|I’m sure we can find a solution together.|Sono sicuro che possiamo trovare una soluzione insieme.|Уверен, что мы вместе найдём решение.|Seguro que podemos encontrar una solución juntos.|Je suis sûr que nous pouvons trouver une solution ensemble.|Ich bin sicher, dass wir gemeinsam eine Lösung finden können.|Tenho certeza de que podemos encontrar uma solução juntos.|我相信我们能一起找到解决办法。|أنا متأكد من أننا نستطيع إيجاد حل معًا.|मुझे यकीन है कि हम मिलकर समाधान ढूँढ सकते हैं।
`);
module14('onboarding','B1','🏢','Starting a new job|Iniziare un nuovo lavoro|Первый день на работе|Empezar un nuevo trabajo|Commencer un nouveau travail|Neue Stelle antreten|Começar um novo emprego|开始新工作|بدء عمل جديد|नई नौकरी शुरू करना',`
📋|a job description|una descrizione del ruolo|должностная инструкция|una descripción del puesto|une fiche de poste|eine Stellenbeschreibung|uma descrição do cargo|职位描述|وصف وظيفي|पद का विवरण
🧑‍🏫|a training session|una sessione di formazione|обучающее занятие|una sesión de formación|une séance de formation|eine Schulung|uma sessão de treinamento|培训课程|جلسة تدريبية|प्रशिक्षण सत्र
🗓️|a trial period|un periodo di prova|испытательный срок|un período de prueba|une période d’essai|eine Probezeit|um período de experiência|试用期|فترة تجريبية|परीक्षण अवधि
👥|a team member|un membro del team|член команды|un miembro del equipo|un membre de l’équipe|ein Teammitglied|um membro da equipe|团队成员|عضو في الفريق|टीम का सदस्य
📋|Could you explain what my main responsibilities are?|Potresti spiegarmi quali sono le mie responsabilità principali?|Не мог бы ты объяснить мои основные обязанности?|¿Podrías explicarme cuáles son mis principales responsabilidades?|Pourrais-tu m’expliquer mes principales responsabilités ?|Könntest du mir meine Hauptaufgaben erklären?|Você poderia explicar minhas principais responsabilidades?|你能解释一下我的主要职责吗？|هل يمكنك توضيح مسؤولياتي الأساسية؟|क्या तुम मेरी मुख्य ज़िम्मेदारियाँ समझा सकते हो?
🧑‍🏫|I’ll attend the training before starting the task.|Parteciperò alla formazione prima di iniziare il compito.|Я пройду обучение, прежде чем начать задание.|Asistiré a la formación antes de empezar la tarea.|Je suivrai la formation avant de commencer la tâche.|Ich nehme an der Schulung teil, bevor ich mit der Aufgabe beginne.|Vou participar do treinamento antes de começar a tarefa.|开始任务前我会参加培训。|سأحضر التدريب قبل بدء المهمة.|काम शुरू करने से पहले मैं प्रशिक्षण लूँगा।
`);
module14('work-feedback','B1','💬','Giving and receiving feedback|Dare e ricevere feedback|Обратная связь на работе|Dar y recibir comentarios|Donner et recevoir des retours|Feedback geben und annehmen|Dar e receber feedback|给予和接受反馈|تقديم الملاحظات وتلقيها|प्रतिक्रिया देना और लेना',`
✅|a strength|un punto di forza|сильная сторона|un punto fuerte|un point fort|eine Stärke|um ponto forte|优势|نقطة قوة|मज़बूती
📈|an area for improvement|un’area da migliorare|область для улучшения|un aspecto por mejorar|un axe d’amélioration|ein Verbesserungsbereich|uma área a melhorar|有待改进的方面|مجال للتحسين|सुधार का क्षेत्र
📝|constructive feedback|feedback costruttivo|конструктивная обратная связь|comentarios constructivos|un retour constructif|konstruktives Feedback|feedback construtivo|建设性反馈|ملاحظات بناءة|रचनात्मक प्रतिक्रिया
🎯|specific goals|obiettivi specifici|конкретные цели|objetivos específicos|objectifs précis|konkrete Ziele|metas específicas|具体目标|أهداف محددة|विशिष्ट लक्ष्य
💬|Your presentation was clear, but the introduction could be shorter.|La tua presentazione era chiara, ma l’introduzione potrebbe essere più breve.|Твоя презентация была понятной, но вступление можно сократить.|Tu presentación fue clara, pero la introducción podría ser más breve.|Ta présentation était claire, mais l’introduction pourrait être plus courte.|Deine Präsentation war klar, aber die Einleitung könnte kürzer sein.|Sua apresentação foi clara, mas a introdução poderia ser mais curta.|你的演示很清楚，但开场可以更简短。|كان عرضك واضحًا لكن المقدمة يمكن أن تكون أقصر.|तुम्हारी प्रस्तुति स्पष्ट थी, लेकिन भूमिका छोटी हो सकती थी।
🎯|Could you give me a specific example?|Potresti farmi un esempio concreto?|Не мог бы ты привести конкретный пример?|¿Podrías darme un ejemplo concreto?|Pourrais-tu me donner un exemple précis ?|Könntest du mir ein konkretes Beispiel geben?|Você poderia me dar um exemplo específico?|你能给我一个具体的例子吗？|هل يمكنك إعطائي مثالًا محددًا؟|क्या तुम एक ठोस उदाहरण दे सकते हो?
`);
module14('course-choice','B1','🎓','Choosing a course|Scegliere un corso|Выбор учебного курса|Elegir un curso|Choisir une formation|Einen Kurs auswählen|Escolher um curso|选择课程|اختيار دورة|पाठ्यक्रम चुनना',`
📚|entry requirements|requisiti di ammissione|вступительные требования|requisitos de admisión|conditions d’admission|Zulassungsvoraussetzungen|requisitos de admissão|入学要求|شروط القبول|प्रवेश की शर्तें
🧾|tuition fees|rette scolastiche|плата за обучение|tasas de matrícula|frais de scolarité|Kursgebühren|mensalidades|学费|رسوم الدراسة|शिक्षण शुल्क
🕐|a flexible schedule|un orario flessibile|гибкий график|un horario flexible|un emploi du temps flexible|ein flexibler Zeitplan|um horário flexível|灵活的时间安排|جدول مرن|लचीला समय
🎓|a recognised qualification|una qualifica riconosciuta|признанная квалификация|una titulación reconocida|une qualification reconnue|ein anerkannter Abschluss|uma qualificação reconhecida|受认可的资格|مؤهل معترف به|मान्यता प्राप्त योग्यता
📚|I’m comparing the entry requirements of two courses.|Sto confrontando i requisiti di ammissione di due corsi.|Я сравниваю вступительные требования двух курсов.|Estoy comparando los requisitos de admisión de dos cursos.|Je compare les conditions d’admission de deux formations.|Ich vergleiche die Zulassungsvoraussetzungen zweier Kurse.|Estou comparando os requisitos de admissão de dois cursos.|我正在比较两门课程的入学要求。|أقارن شروط القبول في دورتين.|मैं दो पाठ्यक्रमों की प्रवेश शर्तों की तुलना कर रहा हूँ।
🕐|I need a course that fits around my job.|Mi serve un corso compatibile con il mio lavoro.|Мне нужен курс, который можно совмещать с работой.|Necesito un curso compatible con mi trabajo.|Il me faut une formation compatible avec mon travail.|Ich brauche einen Kurs, der sich mit meiner Arbeit vereinbaren lässt.|Preciso de um curso compatível com meu trabalho.|我需要一门能兼顾工作的课程。|أحتاج إلى دورة تناسب عملي.|मुझे ऐसा कोर्स चाहिए जो नौकरी के साथ चल सके।
`);
module14('moving-abroad','B1','🧳','Preparing to move abroad|Prepararsi a trasferirsi all’estero|Подготовка к переезду за границу|Preparar una mudanza al extranjero|Préparer un déménagement à l’étranger|Umzug ins Ausland vorbereiten|Preparar uma mudança ao exterior|准备移居国外|الاستعداد للانتقال إلى الخارج|विदेश जाने की तैयारी',`
📄|residence documents|documenti di residenza|документы на проживание|documentos de residencia|documents de séjour|Aufenthaltsdokumente|documentos de residência|居留文件|وثائق الإقامة|निवास दस्तावेज़
🏠|temporary accommodation|alloggio temporaneo|временное жильё|alojamiento temporal|logement temporaire|eine vorübergehende Unterkunft|moradia temporária|临时住所|سكن مؤقت|अस्थायी आवास
🧳|moving expenses|spese di trasloco|расходы на переезд|gastos de mudanza|frais de déménagement|Umzugskosten|despesas de mudança|搬家费用|تكاليف الانتقال|स्थानांतरण का खर्च
📦|personal belongings|effetti personali|личные вещи|pertenencias personales|effets personnels|persönliche Sachen|pertences pessoais|个人物品|متعلقات شخصية|निजी सामान
🏠|We have arranged temporary accommodation for the first month.|Abbiamo organizzato un alloggio temporaneo per il primo mese.|Мы нашли временное жильё на первый месяц.|Hemos organizado alojamiento temporal para el primer mes.|Nous avons prévu un logement temporaire pour le premier mois.|Wir haben für den ersten Monat eine vorübergehende Unterkunft organisiert.|Organizamos moradia temporária para o primeiro mês.|我们已安排好第一个月的临时住所。|رتبنا سكنًا مؤقتًا للشهر الأول.|हमने पहले महीने के लिए अस्थायी आवास की व्यवस्था की है।
📄|I need to find out which documents are required.|Devo scoprire quali documenti sono necessari.|Мне нужно выяснить, какие документы требуются.|Necesito averiguar qué documentos se requieren.|Je dois me renseigner sur les documents nécessaires.|Ich muss herausfinden, welche Unterlagen erforderlich sind.|Preciso descobrir quais documentos são exigidos.|我需要了解需要哪些文件。|علي أن أعرف الوثائق المطلوبة.|मुझे पता करना है कि कौन से दस्तावेज़ ज़रूरी हैं।
`);
module14('repair-service','B1','🛠️','Arranging a repair|Organizzare una riparazione|Организация ремонта|Organizar una reparación|Organiser une réparation|Eine Reparatur organisieren|Organizar um conserto|安排维修|ترتيب إصلاح|मरम्मत की व्यवस्था',`
🔧|a fault|un guasto|неисправность|una avería|une panne|ein Defekt|um defeito|故障|عطل|खराबी
🧾|an estimate|un preventivo|смета|un presupuesto|un devis|ein Kostenvoranschlag|um orçamento|报价|تقدير التكلفة|लागत का अनुमान
🛡️|a warranty|una garanzia|гарантия|una garantía|une garantie|eine Garantie|uma garantia|保修|ضمان|वारंटी
🧰|a spare part|un pezzo di ricambio|запасная деталь|una pieza de repuesto|une pièce de rechange|ein Ersatzteil|uma peça de reposição|备件|قطعة غيار|अतिरिक्त पुर्जा
🔧|The washing machine stopped working yesterday.|La lavatrice ha smesso di funzionare ieri.|Стиральная машина вчера перестала работать.|La lavadora dejó de funcionar ayer.|La machine à laver est tombée en panne hier.|Die Waschmaschine ist gestern kaputtgegangen.|A máquina de lavar parou de funcionar ontem.|洗衣机昨天坏了。|توقفت الغسالة عن العمل أمس.|वॉशिंग मशीन कल काम करना बंद कर गई।
🧾|Could you send me an estimate before you start?|Potrebbe inviarmi un preventivo prima di iniziare?|Не могли бы вы прислать смету до начала работ?|¿Podría enviarme un presupuesto antes de empezar?|Pourriez-vous m’envoyer un devis avant de commencer ?|Könnten Sie mir vor Beginn einen Kostenvoranschlag schicken?|Poderia me enviar um orçamento antes de começar?|开始前能给我发一份报价吗？|هل يمكنك إرسال تقدير للتكلفة قبل البدء؟|क्या आप शुरू करने से पहले लागत का अनुमान भेज सकते हैं?
`);
module14('volunteer','B1','🤲','Volunteering locally|Volontariato locale|Местное волонтёрство|Voluntariado local|Bénévolat local|Ehrenamt vor Ort|Voluntariado local|社区志愿服务|التطوع المحلي|स्थानीय स्वयंसेवा',`
🤝|a volunteer|un volontario|волонтёр|un voluntario|un bénévole|ein Freiwilliger|um voluntário|志愿者|متطوع|स्वयंसेवक
📦|a donation|una donazione|пожертвование|una donación|un don|eine Spende|uma doação|捐赠|تبرع|दान
🏘️|a local community|una comunità locale|местное сообщество|una comunidad local|une communauté locale|eine örtliche Gemeinschaft|uma comunidade local|当地社区|مجتمع محلي|स्थानीय समुदाय
👐|to offer support|offrire sostegno|предлагать поддержку|ofrecer apoyo|offrir du soutien|Unterstützung anbieten|oferecer apoio|提供支持|تقديم الدعم|सहायता देना
🤝|I volunteer at a community centre twice a month.|Faccio volontariato in un centro di quartiere due volte al mese.|Я работаю волонтёром в общественном центре дважды в месяц.|Soy voluntario en un centro comunitario dos veces al mes.|Je fais du bénévolat dans un centre de quartier deux fois par mois.|Ich engagiere mich zweimal im Monat ehrenamtlich in einem Gemeindezentrum.|Faço trabalho voluntário em um centro comunitário duas vezes por mês.|我每月在社区中心做两次志愿服务。|أتطوع في مركز مجتمعي مرتين شهريًا.|मैं महीने में दो बार सामुदायिक केंद्र में स्वयंसेवा करता हूँ।
👐|How can I help with the next event?|Come posso aiutare con il prossimo evento?|Как я могу помочь со следующим мероприятием?|¿Cómo puedo ayudar con el próximo evento?|Comment puis-je aider lors du prochain événement ?|Wie kann ich bei der nächsten Veranstaltung helfen?|Como posso ajudar no próximo evento?|下次活动我能帮什么忙？|كيف يمكنني المساعدة في الفعالية المقبلة؟|मैं अगले कार्यक्रम में कैसे मदद कर सकता हूँ?
`);
module14('healthy-routine','B1','🌿','Balancing everyday responsibilities|Conciliare gli impegni quotidiani|Баланс повседневных обязанностей|Equilibrar las responsabilidades diarias|Équilibrer ses responsabilités|Alltägliche Aufgaben ausbalancieren|Equilibrar as responsabilidades diárias|平衡日常责任|الموازنة بين المسؤوليات اليومية|दैनिक ज़िम्मेदारियों में संतुलन',`
🕰️|a daily schedule|un programma giornaliero|распорядок дня|un horario diario|un emploi du temps quotidien|ein Tagesplan|uma rotina diária|日程安排|جدول يومي|दैनिक कार्यक्रम
🎯|a priority|una priorità|приоритет|una prioridad|une priorité|eine Priorität|uma prioridade|优先事项|أولوية|प्राथमिकता
☕|a short break|una breve pausa|короткий перерыв|una pausa breve|une courte pause|eine kurze Pause|uma pausa curta|短暂休息|استراحة قصيرة|छोटा विराम
📋|a realistic plan|un piano realistico|реалистичный план|un plan realista|un plan réaliste|ein realistischer Plan|um plano realista|切实可行的计划|خطة واقعية|यथार्थवादी योजना
🎯|I try to finish my most important tasks first.|Cerco di finire prima i compiti più importanti.|Стараюсь сначала выполнять самые важные задачи.|Intento terminar primero las tareas más importantes.|J’essaie de terminer d’abord mes tâches les plus importantes.|Ich versuche, zuerst meine wichtigsten Aufgaben zu erledigen.|Tento terminar primeiro as tarefas mais importantes.|我尽量先完成最重要的任务。|أحاول إنهاء أهم مهامي أولًا.|मैं पहले सबसे ज़रूरी काम पूरे करने की कोशिश करता हूँ।
☕|Taking a short break helps me concentrate.|Fare una breve pausa mi aiuta a concentrarmi.|Короткий перерыв помогает мне сосредоточиться.|Hacer una pausa breve me ayuda a concentrarme.|Faire une courte pause m’aide à me concentrer.|Eine kurze Pause hilft mir, mich zu konzentrieren.|Fazer uma pausa curta me ajuda a concentrar.|短暂休息有助于我集中注意力。|تساعدني الاستراحة القصيرة على التركيز.|छोटा विराम मुझे ध्यान केंद्रित करने में मदद करता है।
`);
module14('product-review','B1','⭐','Writing a useful review|Scrivere una recensione utile|Полезный отзыв о товаре|Escribir una reseña útil|Rédiger un avis utile|Eine hilfreiche Bewertung schreiben|Escrever uma avaliação útil|撰写实用评论|كتابة مراجعة مفيدة|उपयोगी समीक्षा लिखना',`
⭐|a rating|una valutazione|оценка товара|una valoración|une note|eine Bewertung|uma avaliação|评分|تقييم|रेटिंग
📦|product quality|qualità del prodotto|качество товара|calidad del producto|qualité du produit|Produktqualität|qualidade do produto|产品质量|جودة المنتج|उत्पाद की गुणवत्ता
💶|value for money|rapporto qualità-prezzo|соотношение цены и качества|relación calidad-precio|rapport qualité-prix|Preis-Leistungs-Verhältnis|custo-benefício|性价比|القيمة مقابل السعر|पैसे के हिसाब से गुणवत्ता
📝|an honest review|una recensione sincera|честный отзыв|una reseña sincera|un avis honnête|eine ehrliche Rezension|uma avaliação honesta|真实评价|مراجعة صادقة|ईमानदार समीक्षा
📦|The product looks exactly like the photos.|Il prodotto è esattamente come nelle foto.|Товар выглядит точно как на фотографиях.|El producto es exactamente como en las fotos.|Le produit ressemble exactement aux photos.|Das Produkt sieht genauso aus wie auf den Fotos.|O produto é exatamente como nas fotos.|产品和照片完全一致。|المنتج مطابق للصور تمامًا.|उत्पाद तस्वीरों जैसा ही है।
💶|It is good value for money, although delivery was slow.|Ha un buon rapporto qualità-prezzo, anche se la consegna è stata lenta.|Хорошее соотношение цены и качества, хотя доставка была медленной.|Tiene buena relación calidad-precio, aunque la entrega fue lenta.|Le rapport qualité-prix est bon, même si la livraison a été lente.|Das Preis-Leistungs-Verhältnis ist gut, obwohl die Lieferung langsam war.|Tem bom custo-benefício, embora a entrega tenha sido lenta.|性价比不错，尽管配送有些慢。|قيمته جيدة مقابل السعر رغم بطء التوصيل.|पैसे के हिसाब से अच्छा है, हालांकि डिलीवरी धीमी थी।
`);
module14('digital-safety','B1','🔒','Safe online habits|Abitudini sicure online|Безопасные привычки в интернете|Hábitos seguros en internet|Bonnes pratiques en ligne|Sichere Online-Gewohnheiten|Hábitos seguros online|安全上网习惯|عادات آمنة على الإنترنت|सुरक्षित ऑनलाइन आदतें',`
🔑|a strong password|una password sicura|надёжный пароль|una contraseña segura|un mot de passe solide|ein sicheres Passwort|uma senha forte|强密码|كلمة مرور قوية|मज़बूत पासवर्ड
🔗|a suspicious link|un link sospetto|подозрительная ссылка|un enlace sospechoso|un lien suspect|ein verdächtiger Link|um link suspeito|可疑链接|رابط مشبوه|संदिग्ध लिंक
📲|two-step verification|verifica in due passaggi|двухэтапная проверка|verificación en dos pasos|vérification en deux étapes|Zwei-Schritt-Verifizierung|verificação em duas etapas|两步验证|التحقق بخطوتين|दो-चरणीय सत्यापन
💾|a backup copy|una copia di sicurezza|резервная копия|una copia de seguridad|une copie de sauvegarde|eine Sicherungskopie|uma cópia de segurança|备份|نسخة احتياطية|बैकअप कॉपी
🔗|Never open a link if you do not trust the sender.|Non aprire mai un link se non ti fidi del mittente.|Не открывай ссылку, если не доверяешь отправителю.|Nunca abras un enlace si no confías en el remitente.|N’ouvre jamais un lien si tu ne fais pas confiance à l’expéditeur.|Öffne niemals einen Link, wenn du dem Absender nicht vertraust.|Nunca abra um link se não confiar no remetente.|如果不信任发件人，就不要打开链接。|لا تفتح رابطًا إذا لم تثق بالمرسل.|अगर भेजने वाले पर भरोसा न हो तो लिंक मत खोलो।
💾|I make regular backups of important files.|Faccio regolarmente copie di sicurezza dei file importanti.|Я регулярно делаю резервные копии важных файлов.|Hago copias de seguridad regulares de los archivos importantes.|Je sauvegarde régulièrement mes fichiers importants.|Ich erstelle regelmäßig Sicherungskopien wichtiger Dateien.|Faço backups regulares de arquivos importantes.|我定期备份重要文件。|أحتفظ بنسخ احتياطية منتظمة للملفات المهمة.|मैं ज़रूरी फ़ाइलों का नियमित बैकअप बनाता हूँ।
`);
module14('sales-discovery','B2','🤝','Sales discovery and needs|Analisi delle esigenze commerciali|Выявление потребностей клиента|Descubrimiento comercial|Découverte des besoins clients|Bedarfsanalyse im Vertrieb|Descoberta de necessidades|销售需求分析|اكتشاف احتياجات العميل|ग्राहक की ज़रूरतों की पहचान',`
🎯|business objectives|obiettivi aziendali|бизнес-цели|objetivos empresariales|objectifs commerciaux|Geschäftsziele|objetivos empresariais|业务目标|أهداف العمل|व्यावसायिक लक्ष्य
👥|decision-makers|decisori|лица, принимающие решения|responsables de la decisión|décideurs|Entscheidungsträger|tomadores de decisão|决策者|صناع القرار|निर्णय लेने वाले
⏳|implementation timeline|tempistiche di implementazione|сроки внедрения|plazo de implementación|calendrier de mise en œuvre|Implementierungszeitplan|cronograma de implementação|实施时间表|الجدول الزمني للتنفيذ|कार्यान्वयन की समयसीमा
🧩|pain points|criticità del cliente|проблемы клиента|puntos de dolor|points de friction|Schmerzpunkte|pontos de dificuldade|痛点|نقاط المعاناة|ग्राहक की समस्याएँ
🎯|Which business objectives are driving this project?|Quali obiettivi aziendali motivano questo progetto?|Какие бизнес-цели определяют этот проект?|¿Qué objetivos empresariales impulsan este proyecto?|Quels objectifs commerciaux motivent ce projet ?|Welche Geschäftsziele treiben dieses Projekt voran?|Quais objetivos empresariais motivam este projeto?|哪些业务目标推动这个项目？|ما أهداف العمل التي تدفع هذا المشروع؟|कौन से व्यावसायिक लक्ष्य इस परियोजना को प्रेरित कर रहे हैं?
👥|Who else will be involved in the decision?|Chi altro sarà coinvolto nella decisione?|Кто ещё будет участвовать в принятии решения?|¿Quién más participará en la decisión?|Qui d’autre participera à la décision ?|Wer wird noch an der Entscheidung beteiligt sein?|Quem mais participará da decisão?|还有谁会参与决策？|من سيشارك أيضًا في اتخاذ القرار؟|निर्णय में और कौन शामिल होगा?
`);
module14('customer-retention','B2','📈','Customer retention|Fidelizzazione dei clienti|Удержание клиентов|Retención de clientes|Fidélisation des clients|Kundenbindung|Retenção de clientes|客户留存|الاحتفاظ بالعملاء|ग्राहक प्रतिधारण',`
📉|customer churn|abbandono dei clienti|отток клиентов|pérdida de clientes|attrition client|Kundenabwanderung|perda de clientes|客户流失|فقدان العملاء|ग्राहक छोड़ने की दर
🔄|contract renewal|rinnovo del contratto|продление договора|renovación del contrato|renouvellement du contrat|Vertragsverlängerung|renovação do contrato|合同续签|تجديد العقد|अनुबंध का नवीनीकरण
📊|usage data|dati di utilizzo|данные об использовании|datos de uso|données d’utilisation|Nutzungsdaten|dados de uso|使用数据|بيانات الاستخدام|उपयोग डेटा
🎯|customer satisfaction|soddisfazione del cliente|удовлетворённость клиента|satisfacción del cliente|satisfaction client|Kundenzufriedenheit|satisfação do cliente|客户满意度|رضا العملاء|ग्राहक संतुष्टि
📉|A decline in usage may indicate a risk of churn.|Un calo dell’utilizzo può indicare un rischio di abbandono.|Снижение активности может указывать на риск оттока.|Una caída del uso puede indicar un riesgo de pérdida de clientes.|Une baisse d’utilisation peut indiquer un risque de départ.|Ein Rückgang der Nutzung kann auf ein Abwanderungsrisiko hindeuten.|Uma queda no uso pode indicar risco de perda de clientes.|使用量下降可能意味着客户流失风险。|قد يشير انخفاض الاستخدام إلى خطر فقدان العميل.|उपयोग में कमी ग्राहक के छोड़ने का संकेत हो सकती है।
🔄|We should review the customer’s goals before renewal.|Dovremmo rivedere gli obiettivi del cliente prima del rinnovo.|До продления стоит обсудить цели клиента.|Debemos revisar los objetivos del cliente antes de renovar.|Nous devrions revoir les objectifs du client avant le renouvellement.|Wir sollten die Kundenziele vor der Verlängerung überprüfen.|Devemos revisar os objetivos do cliente antes da renovação.|续签前我们应重新审视客户目标。|ينبغي مراجعة أهداف العميل قبل التجديد.|नवीनीकरण से पहले ग्राहक के लक्ष्यों की समीक्षा करनी चाहिए।
`);
module14('supplier-selection','B2','🚚','Supplier selection|Selezione dei fornitori|Выбор поставщика|Selección de proveedores|Sélection des fournisseurs|Lieferantenauswahl|Seleção de fornecedores|供应商选择|اختيار الموردين|आपूर्तिकर्ता का चयन',`
📋|selection criteria|criteri di selezione|критерии отбора|criterios de selección|critères de sélection|Auswahlkriterien|critérios de seleção|选择标准|معايير الاختيار|चयन मानदंड
⏳|lead time|tempo di approvvigionamento|срок поставки|plazo de entrega|délai d’approvisionnement|Lieferzeit|prazo de entrega|交货周期|مهلة التوريد|आपूर्ति समय
💶|total cost of ownership|costo totale di proprietà|совокупная стоимость владения|coste total de propiedad|coût total de possession|Gesamtbetriebskosten|custo total de propriedade|总拥有成本|التكلفة الإجمالية للملكية|स्वामित्व की कुल लागत
✅|quality assurance|garanzia della qualità|обеспечение качества|aseguramiento de la calidad|assurance qualité|Qualitätssicherung|garantia da qualidade|质量保证|ضمان الجودة|गुणवत्ता आश्वासन
📋|Price alone should not determine supplier selection.|Il prezzo da solo non dovrebbe determinare la scelta del fornitore.|Цена не должна быть единственным критерием выбора поставщика.|El precio por sí solo no debería determinar la selección del proveedor.|Le prix seul ne devrait pas déterminer le choix du fournisseur.|Der Preis allein sollte die Lieferantenauswahl nicht bestimmen.|O preço por si só não deve determinar a seleção do fornecedor.|不应仅凭价格选择供应商。|لا ينبغي أن يحدد السعر وحده اختيار المورد.|सिर्फ़ कीमत से आपूर्तिकर्ता का चयन नहीं होना चाहिए।
⏳|We need to assess both reliability and delivery times.|Dobbiamo valutare sia l’affidabilità sia i tempi di consegna.|Нужно оценить и надёжность, и сроки поставки.|Debemos evaluar tanto la fiabilidad como los plazos de entrega.|Nous devons évaluer la fiabilité et les délais de livraison.|Wir müssen sowohl Zuverlässigkeit als auch Lieferzeiten bewerten.|Precisamos avaliar a confiabilidade e os prazos de entrega.|我们需要评估可靠性和交货时间。|علينا تقييم الموثوقية ومواعيد التسليم.|हमें विश्वसनीयता और डिलीवरी समय दोनों का आकलन करना है।
`);
module14('performance-review','B2','📊','Performance conversations|Colloqui di valutazione|Обсуждение результатов работы|Conversaciones de desempeño|Entretiens de performance|Leistungsgespräche|Conversas de desempenho|绩效沟通|مناقشات الأداء|प्रदर्शन पर बातचीत',`
📊|measurable outcomes|risultati misurabili|измеримые результаты|resultados medibles|résultats mesurables|messbare Ergebnisse|resultados mensuráveis|可衡量的成果|نتائج قابلة للقياس|मापने योग्य परिणाम
🎯|performance indicators|indicatori di prestazione|показатели эффективности|indicadores de rendimiento|indicateurs de performance|Leistungskennzahlen|indicadores de desempenho|绩效指标|مؤشرات الأداء|प्रदर्शन संकेतक
📈|professional development|sviluppo professionale|профессиональное развитие|desarrollo profesional|développement professionnel|berufliche Weiterentwicklung|desenvolvimento profissional|职业发展|التطوير المهني|व्यावसायिक विकास
📝|an action plan|un piano d’azione|план действий|un plan de acción|un plan d’action|ein Maßnahmenplan|um plano de ação|行动计划|خطة عمل|कार्ययोजना
🎯|Let’s agree on measurable objectives for the next quarter.|Concordiamo obiettivi misurabili per il prossimo trimestre.|Давайте согласуем измеримые цели на следующий квартал.|Acordemos objetivos medibles para el próximo trimestre.|Convenons d’objectifs mesurables pour le prochain trimestre.|Lassen Sie uns messbare Ziele für das nächste Quartal vereinbaren.|Vamos definir metas mensuráveis para o próximo trimestre.|我们为下个季度商定可衡量的目标吧。|لنتفق على أهداف قابلة للقياس للربع المقبل.|अगली तिमाही के लिए मापने योग्य लक्ष्य तय करें।
📈|What support would help you reach those objectives?|Quale supporto ti aiuterebbe a raggiungere quegli obiettivi?|Какая поддержка помогла бы тебе достигнуть этих целей?|¿Qué apoyo te ayudaría a alcanzar esos objetivos?|Quel soutien t’aiderait à atteindre ces objectifs ?|Welche Unterstützung würde dir helfen, diese Ziele zu erreichen?|Que apoio ajudaria você a atingir essas metas?|什么支持能帮助你实现这些目标？|ما الدعم الذي سيساعدك على تحقيق تلك الأهداف؟|कौन सी सहायता तुम्हें इन लक्ष्यों तक पहुँचने में मदद करेगी?
`);
module14('intercultural-team','B2','🌍','Working across cultures|Lavorare tra culture diverse|Межкультурная работа|Trabajar entre culturas|Travailler entre cultures|Interkulturelle Zusammenarbeit|Trabalhar entre culturas|跨文化协作|العمل عبر الثقافات|अंतरसांस्कृतिक सहयोग',`
🗣️|communication styles|stili comunicativi|стили общения|estilos de comunicación|styles de communication|Kommunikationsstile|estilos de comunicação|沟通方式|أساليب التواصل|संचार शैलियाँ
🧭|cultural awareness|consapevolezza culturale|межкультурная осведомлённость|conciencia cultural|sensibilité culturelle|kulturelles Bewusstsein|consciência cultural|文化意识|الوعي الثقافي|सांस्कृतिक जागरूकता
🤝|mutual understanding|comprensione reciproca|взаимопонимание|comprensión mutua|compréhension mutuelle|gegenseitiges Verständnis|compreensão mútua|相互理解|التفاهم المتبادل|आपसी समझ
🧩|unspoken expectations|aspettative implicite|негласные ожидания|expectativas implícitas|attentes implicites|unausgesprochene Erwartungen|expectativas implícitas|未明说的期待|توقعات ضمنية|अनकही अपेक्षाएँ
🗣️|Direct communication can be perceived differently across cultures.|La comunicazione diretta può essere percepita diversamente nelle varie culture.|Прямое общение может восприниматься по-разному в разных культурах.|La comunicación directa puede percibirse de manera distinta según la cultura.|La communication directe peut être perçue différemment selon les cultures.|Direkte Kommunikation kann je nach Kultur unterschiedlich wahrgenommen werden.|A comunicação direta pode ser percebida de formas diferentes entre culturas.|不同文化对直接沟通的理解可能不同。|قد يُفهم التواصل المباشر بشكل مختلف بين الثقافات.|अलग संस्कृतियों में सीधे संवाद को अलग तरह से समझा जा सकता है।
🤝|Clarifying expectations early can prevent misunderstandings.|Chiarire le aspettative fin dall’inizio può prevenire malintesi.|Раннее уточнение ожиданий помогает избежать недопонимания.|Aclarar las expectativas desde el principio puede evitar malentendidos.|Clarifier les attentes dès le départ peut éviter des malentendus.|Frühzeitiges Klären von Erwartungen kann Missverständnisse vermeiden.|Esclarecer expectativas desde o início pode evitar mal-entendidos.|尽早明确期待可以防止误解。|توضيح التوقعات مبكرًا قد يمنع سوء الفهم.|अपेक्षाएँ पहले स्पष्ट करने से गलतफहमियाँ रोकी जा सकती हैं।
`);
module14('service-design','B2','🧩','Designing better services|Progettare servizi migliori|Проектирование удобных сервисов|Diseñar mejores servicios|Concevoir de meilleurs services|Bessere Dienstleistungen gestalten|Projetar serviços melhores|设计更好的服务|تصميم خدمات أفضل|बेहतर सेवाओं की रूपरेखा',`
👤|user needs|esigenze degli utenti|потребности пользователей|necesidades de los usuarios|besoins des utilisateurs|Nutzerbedürfnisse|necessidades dos usuários|用户需求|احتياجات المستخدمين|उपयोगकर्ता की ज़रूरतें
🧭|customer journey|percorso del cliente|путь клиента|recorrido del cliente|parcours client|Kundenreise|jornada do cliente|客户旅程|رحلة العميل|ग्राहक यात्रा
🚧|a point of friction|un punto di attrito|точка затруднения|un punto de fricción|un point de friction|ein Reibungspunkt|um ponto de atrito|阻碍点|نقطة احتكاك|बाधा का बिंदु
🧪|usability testing|test di usabilità|тестирование удобства|pruebas de usabilidad|tests d’utilisabilité|Usability-Tests|testes de usabilidade|可用性测试|اختبار سهولة الاستخدام|उपयोगिता परीक्षण
👤|We observed how users actually complete the task.|Abbiamo osservato come gli utenti svolgono realmente il compito.|Мы наблюдали, как пользователи на самом деле выполняют задачу.|Observamos cómo los usuarios realizan realmente la tarea.|Nous avons observé comment les utilisateurs accomplissent réellement la tâche.|Wir haben beobachtet, wie Nutzer die Aufgabe tatsächlich erledigen.|Observamos como os usuários realmente realizam a tarefa.|我们观察了用户实际完成任务的方式。|لاحظنا كيف ينفذ المستخدمون المهمة فعليًا.|हमने देखा कि उपयोगकर्ता वास्तव में काम कैसे पूरा करते हैं।
🚧|Simplifying the process could reduce friction.|Semplificare il processo potrebbe ridurre gli attriti.|Упрощение процесса может уменьшить затруднения.|Simplificar el proceso podría reducir la fricción.|Simplifier le processus pourrait réduire les frictions.|Eine Vereinfachung des Prozesses könnte Reibung reduzieren.|Simplificar o processo pode reduzir o atrito.|简化流程可能减少阻碍。|تبسيط العملية قد يقلل الاحتكاك.|प्रक्रिया को सरल करने से बाधाएँ कम हो सकती हैं।
`);
module14('circular-economy','B2','♻️','The circular economy|Economia circolare|Циркулярная экономика|Economía circular|Économie circulaire|Kreislaufwirtschaft|Economia circular|循环经济|الاقتصاد الدائري|चक्रीय अर्थव्यवस्था',`
♻️|reuse|riutilizzo|повторное использование|reutilización|réemploi|Wiederverwendung|reutilização|再利用|إعادة الاستخدام|पुनः उपयोग
🛠️|repairability|riparabilità|ремонтопригодность|reparabilidad|réparabilité|Reparierbarkeit|reparabilidade|可维修性|قابلية الإصلاح|मरम्मत की क्षमता
📦|product life cycle|ciclo di vita del prodotto|жизненный цикл продукта|ciclo de vida del producto|cycle de vie du produit|Produktlebenszyklus|ciclo de vida do produto|产品生命周期|دورة حياة المنتج|उत्पाद जीवन चक्र
🗑️|waste reduction|riduzione dei rifiuti|сокращение отходов|reducción de residuos|réduction des déchets|Abfallvermeidung|redução de resíduos|减少废弃物|الحد من النفايات|कचरे में कमी
🛠️|Products designed for repair can last longer.|I prodotti progettati per essere riparati possono durare più a lungo.|Изделия, рассчитанные на ремонт, могут служить дольше.|Los productos diseñados para repararse pueden durar más.|Les produits conçus pour être réparés peuvent durer plus longtemps.|Reparaturfreundliche Produkte können länger halten.|Produtos projetados para reparo podem durar mais.|便于维修的产品使用寿命可能更长。|قد تدوم المنتجات المصممة للإصلاح فترة أطول.|मरम्मत योग्य उत्पाद ज़्यादा समय चल सकते हैं।
♻️|Reuse is different from recycling materials.|Il riutilizzo è diverso dal riciclo dei materiali.|Повторное использование отличается от переработки материалов.|Reutilizar no es lo mismo que reciclar materiales.|Le réemploi diffère du recyclage des matériaux.|Wiederverwendung unterscheidet sich vom Recycling von Materialien.|Reutilizar é diferente de reciclar materiais.|再利用不同于材料回收。|إعادة الاستخدام تختلف عن إعادة تدوير المواد.|पुनः उपयोग सामग्री के पुनर्चक्रण से अलग है।
`);
module14('energy-transition','B2','⚡','Energy transition|Transizione energetica|Энергетический переход|Transición energética|Transition énergétique|Energiewende|Transição energética|能源转型|التحول الطاقي|ऊर्जा परिवर्तन',`
☀️|renewable energy|energia rinnovabile|возобновляемая энергия|energía renovable|énergie renouvelable|erneuerbare Energie|energia renovável|可再生能源|الطاقة المتجددة|नवीकरणीय ऊर्जा
🔋|energy storage|accumulo di energia|накопление энергии|almacenamiento de energía|stockage d’énergie|Energiespeicherung|armazenamento de energia|储能|تخزين الطاقة|ऊर्जा भंडारण
⚡|power demand|domanda di elettricità|спрос на электроэнергию|demanda eléctrica|demande d’électricité|Stromnachfrage|demanda de eletricidade|电力需求|الطلب على الكهرباء|बिजली की माँग
🏭|energy efficiency|efficienza energetica|энергоэффективность|eficiencia energética|efficacité énergétique|Energieeffizienz|eficiência energética|能源效率|كفاءة الطاقة|ऊर्जा दक्षता
🔋|Energy storage can help balance supply and demand.|L’accumulo di energia può aiutare a bilanciare domanda e offerta.|Накопление энергии помогает сбалансировать спрос и предложение.|El almacenamiento de energía puede ayudar a equilibrar oferta y demanda.|Le stockage d’énergie peut aider à équilibrer l’offre et la demande.|Energiespeicher können helfen, Angebot und Nachfrage auszugleichen.|O armazenamento de energia pode ajudar a equilibrar oferta e demanda.|储能有助于平衡供需。|يمكن أن يساعد تخزين الطاقة في موازنة العرض والطلب.|ऊर्जा भंडारण आपूर्ति और माँग को संतुलित करने में मदद कर सकता है।
🏭|Improving efficiency can reduce overall consumption.|Migliorare l’efficienza può ridurre il consumo complessivo.|Повышение эффективности может сократить общее потребление.|Mejorar la eficiencia puede reducir el consumo total.|Améliorer l’efficacité peut réduire la consommation globale.|Eine höhere Effizienz kann den Gesamtverbrauch senken.|Melhorar a eficiência pode reduzir o consumo total.|提高效率可以降低总能耗。|تحسين الكفاءة قد يخفض الاستهلاك الإجمالي.|दक्षता बढ़ाने से कुल खपत कम हो सकती है।
`);
module14('research-literacy','B2','🔬','Understanding research findings|Comprendere i risultati della ricerca|Понимание результатов исследований|Comprender resultados de investigación|Comprendre les résultats de recherche|Forschungsergebnisse verstehen|Entender resultados de pesquisa|理解研究结果|فهم نتائج البحث|शोध के निष्कर्ष समझना',`
🔬|a research finding|un risultato di ricerca|результат исследования|un hallazgo de investigación|un résultat de recherche|ein Forschungsergebnis|um achado de pesquisa|研究发现|نتيجة بحثية|शोध निष्कर्ष
👥|sample size|dimensione del campione|размер выборки|tamaño de la muestra|taille de l’échantillon|Stichprobengröße|tamanho da amostra|样本量|حجم العينة|नमूने का आकार
📊|a correlation|una correlazione|корреляция|una correlación|une corrélation|eine Korrelation|uma correlação|相关性|ارتباط|सहसंबंध
⚖️|a limitation|una limitazione|ограничение исследования|una limitación|une limite|eine Einschränkung|uma limitação|局限性|قيد|सीमा
📊|A correlation does not necessarily establish causation.|Una correlazione non dimostra necessariamente un nesso causale.|Корреляция не обязательно доказывает причинную связь.|Una correlación no demuestra necesariamente causalidad.|Une corrélation n’établit pas nécessairement un lien causal.|Eine Korrelation belegt nicht unbedingt einen Kausalzusammenhang.|Uma correlação não estabelece necessariamente causalidade.|相关性不一定证明因果关系。|الارتباط لا يثبت بالضرورة العلاقة السببية.|सहसंबंध ज़रूरी नहीं कि कारण सिद्ध करे।
⚖️|The findings should be interpreted in light of the study’s limitations.|I risultati vanno interpretati tenendo conto dei limiti dello studio.|Результаты нужно интерпретировать с учётом ограничений исследования.|Los resultados deben interpretarse teniendo en cuenta las limitaciones del estudio.|Les résultats doivent être interprétés à la lumière des limites de l’étude.|Die Ergebnisse sollten unter Berücksichtigung der Studiengrenzen interpretiert werden.|Os resultados devem ser interpretados à luz das limitações do estudo.|解读结果时应考虑研究的局限性。|ينبغي تفسير النتائج في ضوء قيود الدراسة.|निष्कर्षों की व्याख्या अध्ययन की सीमाओं को ध्यान में रखकर करनी चाहिए।
`);
module14('accessibility','B2','♿','Accessibility and inclusion|Accessibilità e inclusione|Доступность и инклюзия|Accesibilidad e inclusión|Accessibilité et inclusion|Barrierefreiheit und Inklusion|Acessibilidade e inclusão|无障碍与包容|إمكانية الوصول والشمول|सुगम्यता और समावेशन',`
♿|accessible facilities|strutture accessibili|доступная инфраструктура|instalaciones accesibles|installations accessibles|barrierefreie Einrichtungen|instalações acessíveis|无障碍设施|مرافق ميسرة|सुगम सुविधाएँ
💬|inclusive language|linguaggio inclusivo|инклюзивный язык|lenguaje inclusivo|langage inclusif|inklusive Sprache|linguagem inclusiva|包容性语言|لغة شاملة|समावेशी भाषा
🔠|readable text|testo leggibile|удобочитаемый текст|texto legible|texte lisible|gut lesbarer Text|texto legível|易读文本|نص مقروء|पठनीय पाठ
🧏|captions and subtitles|didascalie e sottotitoli|титры и субтитры|leyendas y subtítulos|légendes et sous-titres|Bildunterschriften und Untertitel|legendas e subtítulos|说明文字和字幕|التسميات التوضيحية والترجمة|कैप्शन और उपशीर्षक
🔠|Readable text benefits a wide range of users.|Un testo leggibile avvantaggia molti tipi di utenti.|Удобочитаемый текст полезен самым разным пользователям.|Un texto legible beneficia a una gran variedad de usuarios.|Un texte lisible profite à un large éventail d’utilisateurs.|Gut lesbarer Text kommt vielen unterschiedlichen Nutzern zugute.|Um texto legível beneficia uma ampla variedade de usuários.|易读的文字有利于各种用户。|يفيد النص المقروء مجموعة واسعة من المستخدمين.|पठनीय पाठ अनेक प्रकार के उपयोगकर्ताओं को लाभ देता है।
♿|Accessibility should be considered from the beginning of a project.|L’accessibilità dovrebbe essere considerata fin dall’inizio di un progetto.|Доступность нужно учитывать с самого начала проекта.|La accesibilidad debe considerarse desde el inicio de un proyecto.|L’accessibilité devrait être prise en compte dès le début du projet.|Barrierefreiheit sollte von Projektbeginn an berücksichtigt werden.|A acessibilidade deve ser considerada desde o início do projeto.|应从项目开始就考虑无障碍。|ينبغي مراعاة إمكانية الوصول منذ بداية المشروع.|परियोजना की शुरुआत से ही सुगम्यता पर विचार करना चाहिए।
`);
module14('argument-quality','C1','⚖️','Evaluating arguments|Valutare le argomentazioni|Оценка аргументации|Evaluar argumentos|Évaluer les arguments|Argumente bewerten|Avaliar argumentos|评估论证|تقييم الحجج|तर्कों का मूल्यांकन',`
🧩|an underlying assumption|un presupposto implicito|исходное допущение|un supuesto subyacente|une hypothèse sous-jacente|eine zugrunde liegende Annahme|uma suposição subjacente|潜在假设|افتراض ضمني|अंतर्निहित मान्यता
⚖️|a counterargument|una controargomentazione|контраргумент|un contraargumento|un contre-argument|ein Gegenargument|um contra-argumento|反驳论点|حجة مضادة|प्रतितर्क
🔍|a logical fallacy|una fallacia logica|логическая ошибка|una falacia lógica|un sophisme|ein logischer Fehlschluss|uma falácia lógica|逻辑谬误|مغالطة منطقية|तार्किक दोष
📚|supporting evidence|prove a sostegno|подтверждающие доказательства|pruebas de apoyo|éléments de preuve à l’appui|stützende Belege|evidências de apoio|支持性证据|أدلة داعمة|समर्थनकारी साक्ष्य
🧩|The conclusion depends on an assumption that has not been justified.|La conclusione dipende da un presupposto che non è stato giustificato.|Вывод зависит от необоснованного допущения.|La conclusión depende de un supuesto que no se ha justificado.|La conclusion repose sur une hypothèse qui n’a pas été justifiée.|Die Schlussfolgerung beruht auf einer Annahme, die nicht begründet wurde.|A conclusão depende de uma suposição não justificada.|结论依赖于一个尚未得到论证的假设。|تعتمد النتيجة على افتراض لم يُبرر.|निष्कर्ष ऐसी मान्यता पर निर्भर है जिसका औचित्य सिद्ध नहीं किया गया।
⚖️|A compelling argument should engage with credible counterarguments.|Un’argomentazione convincente dovrebbe confrontarsi con controargomentazioni credibili.|Убедительный аргумент должен учитывать обоснованные контраргументы.|Un argumento convincente debe abordar contraargumentos creíbles.|Un argument convaincant doit prendre en compte les contre-arguments crédibles.|Ein überzeugendes Argument sollte sich mit glaubwürdigen Gegenargumenten auseinandersetzen.|Um argumento convincente deve considerar contra-argumentos plausíveis.|有说服力的论证应回应可信的反驳。|ينبغي للحجة المقنعة أن تتناول الحجج المضادة المعقولة.|प्रभावी तर्क को विश्वसनीय प्रतितर्कों पर विचार करना चाहिए।
`);
module14('evidence-uncertainty','C1','📊','Communicating uncertainty|Comunicare l’incertezza|Как говорить о неопределённости|Comunicar la incertidumbre|Communiquer l’incertitude|Unsicherheit kommunizieren|Comunicar incerteza|表达不确定性|التعبير عن عدم اليقين|अनिश्चितता व्यक्त करना',`
📊|a confidence interval|un intervallo di confidenza|доверительный интервал|un intervalo de confianza|un intervalle de confiance|ein Konfidenzintervall|um intervalo de confiança|置信区间|فترة ثقة|विश्वास अंतराल
🧪|preliminary evidence|prove preliminari|предварительные данные|evidencia preliminar|données préliminaires|vorläufige Belege|evidências preliminares|初步证据|أدلة أولية|प्रारंभिक साक्ष्य
⚖️|an inconclusive result|un risultato non conclusivo|неоднозначный результат|un resultado no concluyente|un résultat non concluant|ein nicht eindeutiges Ergebnis|um resultado inconclusivo|无定论的结果|نتيجة غير حاسمة|अनिर्णायक परिणाम
🔍|an alternative explanation|una spiegazione alternativa|альтернативное объяснение|una explicación alternativa|une autre explication|eine alternative Erklärung|uma explicação alternativa|另一种解释|تفسير بديل|वैकल्पिक व्याख्या
🧪|The evidence is suggestive rather than conclusive.|Le prove sono indicative piuttosto che conclusive.|Данные скорее указывают на возможность, чем окончательно доказывают её.|La evidencia es indicativa más que concluyente.|Les données sont suggestives plutôt que concluantes.|Die Belege liefern Hinweise, sind aber nicht schlüssig.|As evidências são sugestivas, mas não conclusivas.|证据具有提示性，但尚不足以下定论。|الأدلة توحي بالنتيجة لكنها لا تحسمها.|साक्ष्य संकेत देते हैं, लेकिन निर्णायक नहीं हैं।
🔍|We cannot rule out alternative explanations at this stage.|In questa fase non possiamo escludere spiegazioni alternative.|На данном этапе нельзя исключить альтернативные объяснения.|En esta fase no podemos descartar explicaciones alternativas.|À ce stade, nous ne pouvons pas écarter d’autres explications.|In diesem Stadium können wir alternative Erklärungen nicht ausschließen.|Nesta fase, não podemos descartar explicações alternativas.|现阶段我们不能排除其他解释。|لا يمكننا استبعاد التفسيرات البديلة في هذه المرحلة.|इस चरण में वैकल्पिक व्याख्याओं को खारिज नहीं कर सकते।
`);
module14('institutional-trust','C1','🏛️','Institutional trust|Fiducia nelle istituzioni|Доверие к институтам|Confianza institucional|Confiance institutionnelle|Institutionelles Vertrauen|Confiança institucional|制度信任|الثقة المؤسسية|संस्थागत विश्वास',`
🏛️|institutional legitimacy|legittimità istituzionale|институциональная легитимность|legitimidad institucional|légitimité institutionnelle|institutionelle Legitimität|legitimidade institucional|制度合法性|الشرعية المؤسسية|संस्थागत वैधता
🔍|transparency|trasparenza|прозрачность|transparencia|transparence|Transparenz|transparência|透明度|الشفافية|पारदर्शिता
⚖️|accountability|responsabilità pubblica|подотчётность|rendición de cuentas|responsabilité et reddition de comptes|Rechenschaftspflicht|prestação de contas|问责制|المساءلة|जवाबदेही
👥|public confidence|fiducia dei cittadini|общественное доверие|confianza pública|confiance du public|öffentliches Vertrauen|confiança pública|公众信任|ثقة الجمهور|जनविश्वास
⚖️|Accountability requires more than the publication of information.|La responsabilità pubblica richiede più della semplice pubblicazione di informazioni.|Подотчётность требует большего, чем публикация информации.|La rendición de cuentas exige más que publicar información.|La reddition de comptes exige plus que la publication d’informations.|Rechenschaftspflicht erfordert mehr als die Veröffentlichung von Informationen.|A prestação de contas exige mais do que publicar informações.|问责制不仅要求公开信息。|تتطلب المساءلة أكثر من مجرد نشر المعلومات.|जवाबदेही के लिए केवल जानकारी प्रकाशित करना पर्याप्त नहीं है।
🏛️|Trust may erode when institutions fail to explain their decisions.|La fiducia può diminuire quando le istituzioni non spiegano le proprie decisioni.|Доверие может снижаться, когда институты не объясняют свои решения.|La confianza puede erosionarse cuando las instituciones no explican sus decisiones.|La confiance peut s’éroder lorsque les institutions n’expliquent pas leurs décisions.|Vertrauen kann schwinden, wenn Institutionen ihre Entscheidungen nicht erklären.|A confiança pode se desgastar quando as instituições não explicam suas decisões.|当机构不解释其决定时，信任可能下降。|قد تتآكل الثقة عندما لا تشرح المؤسسات قراراتها.|जब संस्थाएँ अपने निर्णय नहीं समझातीं तो विश्वास घट सकता है।
`);
module14('ethical-innovation','C1','🧪','Ethics of innovation|Etica dell’innovazione|Этика инноваций|Ética de la innovación|Éthique de l’innovation|Ethik der Innovation|Ética da inovação|创新伦理|أخلاقيات الابتكار|नवाचार की नैतिकता',`
⚖️|ethical oversight|supervisione etica|этический надзор|supervisión ética|contrôle éthique|ethische Aufsicht|supervisão ética|伦理监督|الرقابة الأخلاقية|नैतिक निगरानी
🧩|unintended consequences|conseguenze indesiderate|непредвиденные последствия|consecuencias no deseadas|conséquences imprévues|unbeabsichtigte Folgen|consequências não intencionais|意外后果|عواقب غير مقصودة|अनपेक्षित परिणाम
🛡️|the precautionary principle|principio di precauzione|принцип предосторожности|principio de precaución|principe de précaution|Vorsorgeprinzip|princípio da precaução|预防原则|مبدأ الاحتياط|एहतियात का सिद्धांत
👥|stakeholder consultation|consultazione delle parti interessate|консультации с заинтересованными сторонами|consulta de partes interesadas|consultation des parties prenantes|Konsultation von Interessengruppen|consulta às partes interessadas|利益相关者协商|التشاور مع أصحاب المصلحة|हितधारकों से परामर्श
🧩|Innovation can generate unintended consequences even when intentions are positive.|L’innovazione può produrre conseguenze indesiderate anche quando le intenzioni sono positive.|Инновации могут порождать непредвиденные последствия даже при благих намерениях.|La innovación puede generar consecuencias no deseadas incluso con buenas intenciones.|L’innovation peut avoir des conséquences imprévues même si les intentions sont positives.|Innovation kann selbst bei guten Absichten unbeabsichtigte Folgen haben.|A inovação pode gerar consequências não intencionais mesmo com boas intenções.|即使出于善意，创新也可能产生意外后果。|قد يؤدي الابتكار إلى عواقب غير مقصودة حتى مع حسن النوايا.|अच्छे इरादों के बावजूद नवाचार के अनपेक्षित परिणाम हो सकते हैं।
⚖️|Ethical oversight should evolve alongside technological capabilities.|La supervisione etica dovrebbe evolversi insieme alle capacità tecnologiche.|Этический надзор должен развиваться вместе с технологическими возможностями.|La supervisión ética debe evolucionar junto con las capacidades tecnológicas.|Le contrôle éthique devrait évoluer avec les capacités technologiques.|Ethische Aufsicht sollte sich parallel zu technologischen Möglichkeiten entwickeln.|A supervisão ética deve evoluir junto com as capacidades tecnológicas.|伦理监督应与技术能力同步发展。|ينبغي أن تتطور الرقابة الأخلاقية مع القدرات التقنية.|नैतिक निगरानी को तकनीकी क्षमताओं के साथ विकसित होना चाहिए।
`);
module14('strategic-tradeoffs','C1','🎯','Strategic trade-offs|Compromessi strategici|Стратегические компромиссы|Disyuntivas estratégicas|Arbitrages stratégiques|Strategische Zielkonflikte|Compensações estratégicas|战略取舍|المفاضلات الاستراتيجية|रणनीतिक समझौते',`
⚖️|an opportunity cost|un costo opportunità|альтернативная стоимость|un coste de oportunidad|un coût d’opportunité|Opportunitätskosten|um custo de oportunidade|机会成本|تكلفة الفرصة البديلة|अवसर लागत
🧭|a strategic priority|una priorità strategica|стратегический приоритет|una prioridad estratégica|une priorité stratégique|eine strategische Priorität|uma prioridade estratégica|战略优先事项|أولوية استراتيجية|रणनीतिक प्राथमिकता
📉|resource constraints|vincoli di risorse|ограниченность ресурсов|limitaciones de recursos|contraintes de ressources|Ressourcenbeschränkungen|restrições de recursos|资源限制|قيود الموارد|संसाधनों की सीमाएँ
🔄|competing objectives|obiettivi in conflitto|конфликтующие цели|objetivos contrapuestos|objectifs concurrents|konkurrierende Ziele|objetivos concorrentes|相互冲突的目标|أهداف متعارضة|परस्पर विरोधी लक्ष्य
⚖️|Every strategic choice entails an opportunity cost.|Ogni scelta strategica comporta un costo opportunità.|Каждый стратегический выбор имеет альтернативную стоимость.|Toda decisión estratégica implica un coste de oportunidad.|Tout choix stratégique comporte un coût d’opportunité.|Jede strategische Entscheidung verursacht Opportunitätskosten.|Toda escolha estratégica implica um custo de oportunidade.|每项战略选择都意味着机会成本。|ينطوي كل خيار استراتيجي على تكلفة فرصة بديلة.|हर रणनीतिक विकल्प में अवसर लागत शामिल होती है।
🔄|The challenge is to balance competing objectives without losing sight of the long-term goal.|La sfida è bilanciare obiettivi in conflitto senza perdere di vista l’obiettivo a lungo termine.|Задача — уравновесить конфликтующие цели, не упуская долгосрочную цель.|El reto es equilibrar objetivos contrapuestos sin perder de vista la meta a largo plazo.|Le défi consiste à concilier des objectifs concurrents sans perdre de vue le but à long terme.|Die Herausforderung besteht darin, konkurrierende Ziele auszubalancieren, ohne das langfristige Ziel aus den Augen zu verlieren.|O desafio é equilibrar objetivos concorrentes sem perder de vista a meta de longo prazo.|挑战在于平衡冲突目标，同时不忘长期目标。|يكمن التحدي في موازنة الأهداف المتعارضة دون إغفال الهدف البعيد.|चुनौती है विरोधी लक्ष्यों में संतुलन रखते हुए दीर्घकालिक लक्ष्य न भूलना।
`);
module14('policy-implementation','C1','📜','Policy implementation|Attuazione delle politiche|Реализация государственной политики|Implementación de políticas|Mise en œuvre des politiques|Politikumsetzung|Implementação de políticas|政策实施|تنفيذ السياسات|नीति का कार्यान्वयन',`
📜|a regulatory framework|un quadro normativo|нормативная база|un marco regulatorio|un cadre réglementaire|ein Rechtsrahmen|um marco regulatório|监管框架|إطار تنظيمي|नियामक ढाँचा
🧭|implementation capacity|capacità di attuazione|способность к реализации|capacidad de implementación|capacité de mise en œuvre|Umsetzungskapazität|capacidade de implementação|实施能力|قدرة التنفيذ|कार्यान्वयन क्षमता
📊|an evaluation mechanism|un meccanismo di valutazione|механизм оценки|un mecanismo de evaluación|un mécanisme d’évaluation|ein Bewertungsmechanismus|um mecanismo de avaliação|评估机制|آلية تقييم|मूल्यांकन तंत्र
🚧|institutional barriers|ostacoli istituzionali|институциональные барьеры|barreras institucionales|obstacles institutionnels|institutionelle Hindernisse|barreiras institucionais|制度障碍|عوائق مؤسسية|संस्थागत बाधाएँ
🚧|Even well-designed policies can fail because of institutional barriers.|Anche politiche ben progettate possono fallire a causa di ostacoli istituzionali.|Даже хорошо разработанная политика может потерпеть неудачу из-за институциональных барьеров.|Incluso las políticas bien diseñadas pueden fracasar por barreras institucionales.|Même des politiques bien conçues peuvent échouer en raison d’obstacles institutionnels.|Selbst gut konzipierte Maßnahmen können an institutionellen Hindernissen scheitern.|Mesmo políticas bem elaboradas podem fracassar devido a barreiras institucionais.|即使设计良好的政策也可能因制度障碍而失败。|قد تفشل حتى السياسات المصممة جيدًا بسبب عوائق مؤسسية.|अच्छी तरह बनाई गई नीतियाँ भी संस्थागत बाधाओं के कारण विफल हो सकती हैं।
📊|Evaluation should inform subsequent policy adjustments.|La valutazione dovrebbe orientare le successive modifiche delle politiche.|Оценка должна служить основой последующей корректировки политики.|La evaluación debe orientar los ajustes posteriores de las políticas.|L’évaluation devrait orienter les ajustements ultérieurs des politiques.|Die Bewertung sollte Grundlage späterer politischer Anpassungen sein.|A avaliação deve orientar os ajustes posteriores das políticas.|评估应为后续政策调整提供依据。|ينبغي أن يسترشد تعديل السياسات لاحقًا بنتائج التقييم.|मूल्यांकन को बाद के नीतिगत बदलावों का मार्गदर्शन करना चाहिए।
`);
module14('linguistic-register','C1','✍️','Register and nuance|Registro e sfumature|Регистр речи и оттенки смысла|Registro y matices|Registre et nuances|Sprachregister und Nuancen|Registro e nuances|语体与细微差别|مستويات اللغة والفروق الدقيقة|भाषा का स्तर और सूक्ष्म अर्थ',`
🗣️|formal register|registro formale|официальный регистр|registro formal|registre soutenu|formelles Register|registro formal|正式语体|أسلوب رسمي|औपचारिक भाषा
💬|colloquial expression|espressione colloquiale|разговорное выражение|expresión coloquial|expression familière|umgangssprachlicher Ausdruck|expressão coloquial|口语表达|تعبير عامي|बोलचाल की अभिव्यक्ति
🌫️|implicit meaning|significato implicito|подразумеваемый смысл|significado implícito|sens implicite|implizite Bedeutung|significado implícito|隐含意义|معنى ضمني|निहित अर्थ
🎭|a connotation|una connotazione|коннотация|una connotación|une connotation|eine Konnotation|uma conotação|内涵意义|إيحاء دلالي|भावार्थ
🗣️|The appropriate register depends on the audience and purpose.|Il registro appropriato dipende dal pubblico e dallo scopo.|Подходящий речевой регистр зависит от аудитории и цели.|El registro adecuado depende del público y del propósito.|Le registre approprié dépend du public et de l’objectif.|Das angemessene Register hängt vom Publikum und vom Zweck ab.|O registro adequado depende do público e da finalidade.|恰当的语体取决于受众和目的。|يعتمد الأسلوب المناسب على الجمهور والهدف.|उपयुक्त भाषा का स्तर श्रोता और उद्देश्य पर निर्भर है।
🎭|Two near-synonyms may have quite different connotations.|Due quasi sinonimi possono avere connotazioni molto diverse.|Два близких синонима могут иметь совершенно разные коннотации.|Dos cuasisinónimos pueden tener connotaciones muy distintas.|Deux quasi-synonymes peuvent avoir des connotations très différentes.|Zwei annähernde Synonyme können sehr unterschiedliche Konnotationen haben.|Dois quase sinônimos podem ter conotações bastante diferentes.|两个近义词可能具有截然不同的内涵。|قد تحمل كلمتان شبه مترادفتين إيحاءات مختلفة جدًا.|दो निकट पर्यायवाची शब्दों के भावार्थ बिल्कुल अलग हो सकते हैं।
`);
module14('narrative-identity','C1','📖','Memory and personal identity|Memoria e identità personale|Память и личная идентичность|Memoria e identidad personal|Mémoire et identité personnelle|Erinnerung und persönliche Identität|Memória e identidade pessoal|记忆与个人身份|الذاكرة والهوية الشخصية|स्मृति और व्यक्तिगत पहचान',`
📖|autobiographical memory|memoria autobiografica|автобиографическая память|memoria autobiográfica|mémoire autobiographique|autobiografisches Gedächtnis|memória autobiográfica|自传体记忆|ذاكرة السيرة الذاتية|आत्मकथात्मक स्मृति
🧩|a sense of self|senso di sé|ощущение собственного «я»|sentido del yo|sentiment de soi|Selbstgefühl|senso de si|自我感|الإحساس بالذات|स्व की अनुभूति
⏳|a turning point|un punto di svolta|переломный момент|un punto de inflexión|un tournant|ein Wendepunkt|um ponto de virada|转折点|نقطة تحول|निर्णायक मोड़
💭|a retrospective interpretation|un’interpretazione retrospettiva|ретроспективная интерпретация|una interpretación retrospectiva|une interprétation rétrospective|eine rückblickende Deutung|uma interpretação retrospectiva|回顾性解读|تفسير بأثر رجعي|पश्चदृष्टि से व्याख्या
📖|We often reinterpret past experiences in light of our present circumstances.|Spesso reinterpretiamo le esperienze passate alla luce delle circostanze presenti.|Мы часто переосмысливаем прошлый опыт в свете нынешних обстоятельств.|A menudo reinterpretamos las experiencias pasadas a la luz de nuestras circunstancias actuales.|Nous réinterprétons souvent nos expériences passées à la lumière du présent.|Wir deuten vergangene Erfahrungen oft im Licht unserer heutigen Umstände neu.|Frequentemente reinterpretamos experiências passadas à luz das circunstâncias atuais.|我们常根据当前处境重新解读过去的经历。|كثيرًا ما نعيد تفسير التجارب الماضية في ضوء ظروفنا الحالية.|हम अक्सर वर्तमान परिस्थितियों के आधार पर पिछले अनुभवों की नई व्याख्या करते हैं।
🧩|To what extent does memory shape our sense of self?|In che misura la memoria plasma il senso di sé?|В какой мере память формирует наше ощущение собственного «я»?|¿Hasta qué punto la memoria moldea nuestro sentido del yo?|Dans quelle mesure la mémoire façonne-t-elle notre sentiment de soi ?|Inwieweit prägt das Gedächtnis unser Selbstgefühl?|Até que ponto a memória molda nosso senso de identidade?|记忆在多大程度上塑造自我认同？|إلى أي مدى تشكل الذاكرة إحساسنا بذواتنا؟|स्मृति किस हद तक हमारी आत्म-छवि बनाती है?
`);
module14('intergenerational','C1','🌱','Intergenerational responsibility|Responsabilità intergenerazionale|Ответственность перед поколениями|Responsabilidad intergeneracional|Responsabilité intergénérationnelle|Generationengerechtigkeit|Responsabilidade intergeracional|代际责任|المسؤولية بين الأجيال|पीढ़ियों के प्रति ज़िम्मेदारी',`
🌱|future generations|generazioni future|будущие поколения|generaciones futuras|générations futures|zukünftige Generationen|gerações futuras|后代|الأجيال القادمة|भावी पीढ़ियाँ
⚖️|intergenerational equity|equità intergenerazionale|справедливость между поколениями|equidad intergeneracional|équité intergénérationnelle|Generationengerechtigkeit|equidade intergeracional|代际公平|الإنصاف بين الأجيال|अंतरपीढ़ीगत समानता
⏳|long-term consequences|conseguenze a lungo termine|долгосрочные последствия|consecuencias a largo plazo|conséquences à long terme|langfristige Folgen|consequências de longo prazo|长期后果|عواقب طويلة الأمد|दीर्घकालिक परिणाम
🏛️|collective responsibility|responsabilità collettiva|коллективная ответственность|responsabilidad colectiva|responsabilité collective|kollektive Verantwortung|responsabilidade coletiva|集体责任|مسؤولية جماعية|सामूहिक ज़िम्मेदारी
⚖️|Policies that benefit the present may impose costs on future generations.|Le politiche vantaggiose oggi possono imporre costi alle generazioni future.|Политика, выгодная сегодня, может возложить издержки на будущие поколения.|Las políticas que benefician al presente pueden imponer costes a las generaciones futuras.|Les politiques qui profitent au présent peuvent imposer des coûts aux générations futures.|Maßnahmen, die der Gegenwart nützen, können zukünftigen Generationen Kosten aufbürden.|Políticas que beneficiam o presente podem impor custos às gerações futuras.|惠及当下的政策可能让后代承担成本。|قد تفرض السياسات التي تفيد الحاضر تكاليف على الأجيال القادمة.|आज लाभ देने वाली नीतियाँ भावी पीढ़ियों पर लागत डाल सकती हैं।
🌱|How should we weigh present needs against long-term obligations?|Come dovremmo bilanciare le esigenze attuali con gli obblighi a lungo termine?|Как следует соотносить нынешние потребности с долгосрочными обязательствами?|¿Cómo debemos sopesar las necesidades presentes frente a las obligaciones a largo plazo?|Comment devons-nous arbitrer entre les besoins actuels et les obligations à long terme ?|Wie sollten wir gegenwärtige Bedürfnisse gegen langfristige Verpflichtungen abwägen?|Como devemos equilibrar necessidades atuais e obrigações de longo prazo?|我们应如何权衡当前需求与长期义务？|كيف نوازن بين الاحتياجات الحالية والالتزامات طويلة الأمد؟|वर्तमान आवश्यकताओं और दीर्घकालिक दायित्वों का संतुलन कैसे करें?
`);
module14('pluralism','C1','🕊️','Disagreement and pluralism|Disaccordo e pluralismo|Разногласия и плюрализм|Desacuerdo y pluralismo|Désaccord et pluralisme|Meinungsverschiedenheit und Pluralismus|Discordância e pluralismo|分歧与多元主义|الخلاف والتعددية|असहमति और बहुलवाद',`
🗣️|legitimate disagreement|disaccordo legittimo|обоснованное разногласие|desacuerdo legítimo|désaccord légitime|legitime Meinungsverschiedenheit|discordância legítima|合理分歧|خلاف مشروع|वैध असहमति
🧭|divergent values|valori divergenti|расходящиеся ценности|valores divergentes|valeurs divergentes|unterschiedliche Werte|valores divergentes|不同的价值观|قيم متباينة|भिन्न मूल्य
🤝|common ground|terreno comune|точки соприкосновения|terreno común|terrain d’entente|gemeinsame Grundlage|pontos em comum|共同点|أرضية مشتركة|साझा आधार
⚖️|intellectual humility|umiltà intellettuale|интеллектуальная скромность|humildad intelectual|humilité intellectuelle|intellektuelle Bescheidenheit|humildade intelectual|智识谦逊|التواضع الفكري|बौद्धिक विनम्रता
🗣️|Disagreement need not undermine mutual respect.|Il disaccordo non deve necessariamente compromettere il rispetto reciproco.|Разногласия не обязательно подрывают взаимное уважение.|El desacuerdo no tiene por qué socavar el respeto mutuo.|Le désaccord ne doit pas nécessairement compromettre le respect mutuel.|Meinungsverschiedenheiten müssen gegenseitigen Respekt nicht untergraben.|Discordâncias não precisam comprometer o respeito mútuo.|分歧不一定损害相互尊重。|لا ينبغي أن يقوض الخلاف الاحترام المتبادل بالضرورة.|असहमति से आपसी सम्मान कम होना ज़रूरी नहीं है।
🤝|Finding common ground does not require abandoning deeply held convictions.|Trovare un terreno comune non richiede di abbandonare convinzioni profonde.|Поиск точек соприкосновения не требует отказа от глубоких убеждений.|Encontrar un terreno común no exige abandonar convicciones profundas.|Trouver un terrain d’entente n’exige pas de renoncer à des convictions profondes.|Eine gemeinsame Grundlage zu finden erfordert nicht, tief verwurzelte Überzeugungen aufzugeben.|Encontrar pontos em comum não exige abandonar convicções profundas.|找到共同点并不要求放弃根深蒂固的信念。|إيجاد أرضية مشتركة لا يتطلب التخلي عن القناعات الراسخة.|साझा आधार ढूँढने के लिए गहरी मान्यताएँ छोड़ना ज़रूरी नहीं है।
`);

/* Add each micro-module immediately after the related existing curriculum topic. */
const V14_ANCHORS={
 'classroom-request':'school','personal-details':'introductions','schoolbag':'school','playground':'outdoors','snacks':'food','clothes-weather':'weather','room-position':'home','clock-daily':'time','school-subjects':'school','describing-people':'body','birthdays':'calendar',
 'train-station':'publictransport','cafe-order':'restaurant','market':'supermarket','appointments':'schedules','delivery':'postoffice','library':'education','hairdresser':'clothing','lost-found':'travel','tickets-events':'cinema','in-the-kitchen':'cooking',
 'neighbours':'housing','onboarding':'work','work-feedback':'workmeeting','course-choice':'educationfuture','moving-abroad':'housing','repair-service':'housing','volunteer':'community','healthy-routine':'health','product-review':'shoppingonline','digital-safety':'technology',
 'sales-discovery':'negotiation','customer-retention':'consumer','supplier-selection':'logistics','performance-review':'humanresources','intercultural-team':'leadership','service-design':'artdesign','circular-economy':'sustainability','energy-transition':'sustainability','research-literacy':'science','accessibility':'equality',
 'argument-quality':'critical','evidence-uncertainty':'evidence','institutional-trust':'governance','ethical-innovation':'ethics','strategic-tradeoffs':'strategy','policy-implementation':'economicpolicy','linguistic-register':'language','narrative-identity':'deepconversations','intergenerational':'climatescience','pluralism':'philosophy'
};
for(const [level] of LEVELS){
 const sequence=COURSE_SEQUENCE[level].split(' ');
 const entries=V14_NEW.filter(c=>c.level===level);
 COURSE_SEQUENCE[level]=sequence.flatMap(anchor=>[anchor,...entries.filter(c=>V14_ANCHORS[c.id.slice(4)]===anchor).map(c=>c.id)]).concat(entries.filter(c=>!sequence.includes(V14_ANCHORS[c.id.slice(4)])).map(c=>c.id)).join(' ');
}
for(const k of Object.keys(deCourseCache))delete deCourseCache[k];
const groupsBefore14=pathGroups;
const v14Names=s=>Object.fromEntries(LANGS.map((a,j)=>[a[0],s.split('|')[j]]));
const vocab14=v14Names('Key expressions|Espressioni chiave|Ключевые выражения|Expresiones clave|Expressions clés|Wichtige Ausdrücke|Expressões-chave|核心表达|عبارات أساسية|मुख्य अभिव्यक्तियाँ');
const context14=v14Names('In context|Nel contesto|В контексте|En contexto|En contexte|Im Kontext|No contexto|在情境中|في السياق|संदर्भ में');
pathGroups=function(c){
 if(!c.id.startsWith('v14-'))return groupsBefore14(c);
 const pivot=c.items.length-2;
 return [{id:'key-expressions',type:'content',names:vocab14,items:c.items.slice(0,pivot)},{id:'in-context',type:'content',names:context14,items:c.items.slice(pivot)},
 {id:'listen',type:'listening',items:c.items},{id:'speak',type:'speaking',items:c.items},{id:'master',type:'mastery',items:c.items}];
};

/* Context-aware alternatives. English is used only as semantic metadata, never
   displayed instead of missing translations. Restrict candidates by speech act,
   prefer the same lesson, then linked topics at the same difficulty. */
const v14Indexes=new Map();
function index14(){
 const k=state.base+':'+state.target;
 if(!v14Indexes.has(k)){
  const byId=new Map(),byTopic=new Map(),byLevel=new Map();
  for(const c of availableCourse()){byTopic.set(c.id,c);const bag=byLevel.get(c.level)||[];for(const i of c.items){byId.set(i.id,c);bag.push(i)}byLevel.set(c.level,bag)}
  v14Indexes.set(k,{byId,byTopic,byLevel});
 }
 return v14Indexes.get(k);
}
function form14(i,owner){
 const e=(i.text.en||'').trim();
 if(owner?.id==='numbers'||/^\d[\d., ]*$/.test(e))return 'number';
 if(/[?？]$/.test(e))return 'question';
 if(/^(please |let['’]s |open |write |listen |repeat |say |take |put |touch |turn |go |mix |heat |never |don['’]t |do not |keep |show |give |read |look |wait |stop )/i.test(e)&&/[.!！。]$/.test(e))return 'instruction';
 if(/[.!！。]$/.test(e)||/^(I |we |you |he |she |they |it is |there is |there are )/i.test(e))return 'statement';
 if(/^to /i.test(e))return 'infinitive';
 if(/^(in |on |under |next to |at |behind |between |above |near |opposite |before |after |beside )/i.test(e))return 'location-time';
 if(/^(a |an |the )/i.test(e))return 'noun';
 return 'term';
}
function words14(s){return (String(s||'').toLowerCase().match(/[\p{L}\p{N}]+/gu)||[])}
function similarity14(a,b){const x=new Set(words14(a)),y=new Set(words14(b));let overlap=0;for(const w of x)if(y.has(w))overlap++;return overlap/Math.max(1,x.size+y.size-overlap)}
function meaning14(s){const x=norm(String(s||''));if(/^(hello|hi|hi there|hey|hey there|hello there)$/.test(x))return 'greeting';if(/^(thanks|thank you|thanks a lot|thank you very much|many thanks)$/.test(x))return 'gratitude';if(/^(youre welcome|you are welcome|no problem|not at all|dont mention it)$/.test(x))return 'welcome';if(/^(goodbye|bye|bye bye|see you|see you later)$/.test(x))return 'farewell';return x}
function family14(id){return V14_ANCHORS[id?.replace(/^v14-/,'')]||id}
const legacyChoices14=choices;
choices=function(items,i,code){
 const answer=t(i,code),idx=index14(),owner=idx.byId.get(i.id),form=form14(i,owner);
 const given=new Set(items.map(x=>x.id)),topicItems=owner?.items||[],related=owner?(idx.byLevel.get(owner.level)||[]):[];
 const en=i.text.en||'',len=words14(en).length;
 const candidates=new Map(),used=new Set([norm(answer)]),seenIds=new Set([i.id]);
 const other=code===state.target?state.base:state.target,sourceKey=norm(t(i,other));
 const aliases=x=>equivalents230(x,code,t(x,code)).map(v=>canonical225(v,code,true)).filter(Boolean);
 const blocked=new Set(aliases(i)),opts=[];
 // Prefer the lesson itself. Expand only if it cannot supply three independent alternatives.
 for(const pool of [topicItems,items,related]){
 candidates.clear();
 for(const x of pool){
  if(seenIds.has(x.id))continue;seenIds.add(x.id);
  const xOwner=idx.byId.get(x.id),xForm=form14(x,xOwner),txt=t(x,code),source=t(x,code===state.target?state.base:state.target);
  if(!txt||!source||!norm(txt)||used.has(norm(txt))||norm(source)===sourceKey)continue;
  // Noun labels and bare terms may coexist (e.g. apple / a pear); never mix a
  // question with a statement, a bare number, or unrelated single-word label.
  const comparable=xForm===form||(['noun','term'].includes(form)&&['noun','term'].includes(xForm));
  if(!comparable)continue;
  const same=owner&&xOwner?.id===owner.id,linked=owner&&xOwner&&family14(owner.id)===family14(xOwner.id);
  const similarity=similarity14(en,x.text.en||''),size=Math.abs(len-words14(x.text.en||'').length);
  // Reject identical English wording and very close long paraphrases.
  if(meaning14(en)===meaning14(x.text.en)||similarity>.92||
 conflict225(en,x.text.en,'en')||conflict225(answer,txt,code))continue;
  if(!same&&!linked&&!given.has(x.id)&&similarity===0&&size>Math.max(1,Math.ceil(len*.4)))continue;
  const rank=(same?100:linked?75:given.has(x.id)?50:0)+(xForm===form?25:0)+similarity*25-Math.min(size,10)*3+Math.random();
  const key=norm(txt),old=candidates.get(key);
  if(!old||rank>old.rank)candidates.set(key,{rank,txt,x});
 }
 for(const {txt,x} of [...candidates.values()].sort((a,b)=>b.rank-a.rank)){
  const forms=aliases(x);
  if(forms.some(v=>blocked.has(v))||opts.some(v=>conflict225(v,txt,code)))continue;
  opts.push(txt);used.add(norm(txt));forms.forEach(v=>blocked.add(v));
  if(opts.length===3)break;
 }
 if(opts.length===3)break;
 }
 // If the topic is exceptionally sparse, prefer fewer coherent choices to
 // meaningless filler. The UI also supports two-option questions.
 return shuffle([answer,...opts]);
};

/* Safer cloze: look for an alternative in a parallel grammatical slot.
   If a slot cannot be made meaningful, use dictation or translation instead. */
const questionsBefore14=questionSet;
function contextualCloze14(q,items){
 const i=q.item,phrase=t(i),tokens=wordsOf(phrase,state.target);
 if(tokens.length<=2)return q; // existing spelling / missing-letter exercise
 const blank=tokens.indexOf(q.answer),occurrences=tokens.filter(x=>x===q.answer).length;
 if(blank<0||occurrences!==1)return null;
 const idx=index14(),owner=idx.byId.get(i.id),pool=[...items,...(owner?.items||[])],options=new Set();
 const before=tokens[blank-1]?.toLowerCase(),after=tokens[blank+1]?.toLowerCase();
 for(const x of pool){
  if(x.id===i.id)continue;const other=wordsOf(t(x),state.target);
  if(other.length!==tokens.length)continue;
  const w=other[blank];if(!w||norm(w)===norm(q.answer))continue;
  const left=blank>0&&other[blank-1]?.toLowerCase()===before,right=blank<tokens.length-1&&other[blank+1]?.toLowerCase()===after;
  const pos=other.filter((v,j)=>j!==blank&&norm(v)===norm(tokens[j])).length;
  if((left||right)&&pos===tokens.length-1)options.add(w);
 }
 if(options.size<1)return null;
 if(phrase.split(q.answer).length!==2)return null;return {...q,mask:phrase.replace(q.answer,'_____'),opts:shuffle([q.answer,...shuffle([...options]).slice(0,3)])};
}
questionSet=function(items){
 const bank=questionsBefore14(items),out=[];
 for(const q of bank){
  if(q.kind==='cloze'){const clean=contextualCloze14(q,items);if(clean)out.push(clean);else if(wordsOf(t(q.item),state.target).length>2&&t(q.item).split(q.answer).length===2)out.push({...q,kind:'type',mask:t(q.item).replace(q.answer,'_____'),fillBlank:true,opts:undefined});continue;}
  if(['translate','reverse','listen','definition','picture'].includes(q.kind)&&(!q.opts||q.opts.length<2)){
   if(q.kind==='listen')out.push({kind:'dictation',item:q.item,answer:t(q.item)});
   else if(q.kind==='reverse')out.push({kind:'type',item:q.item,answer:t(q.item)});
   continue;
  }
  out.push(q);
 }
 // Every card must remain playable even when the original pool is small.
 for(const i of items)if(!out.some(q=>q.item===i))out.push({kind:'type',item:i,answer:t(i)});
 return out;
};

/* Role-play: context in the learner's base language makes the answer
   unambiguous. Distractors are genuine responses to the same question. */
const SCENARIOS14={};
function scenario14(topic,prompt,answer,context,alternatives){
 const c=COURSE.find(c=>c.id===topic),p=c?.items.find(i=>i.text.en===prompt),a=c?.items.find(i=>i.text.en===answer);
 const clue=v14Names(context),options=alternatives.trim().split('\n').map(s=>s.split('|'));
 if(!p||!a||Object.keys(clue).length!==10||Object.values(clue).some(x=>!x)||options.some(r=>r.length!==10||r.some(x=>!x)))throw Error('Scenario '+topic+' '+prompt);
 (SCENARIOS14[topic]??=[]).push({p,a,clue,options:options.map(r=>Object.fromEntries(LANGS.map((l,j)=>[l[0],r[j]])))});
}
scenario14('introductions','What is your name?','My name is Anna.','Your first name: Anna.|Il tuo nome: Anna.|Твоё имя: Анна.|Tu nombre: Ana.|Ton prénom : Anna.|Dein Vorname: Anna.|Seu nome: Ana.|你的名字：安娜。|اسمك: آنا.|तुम्हारा पहला नाम: अन्ना।',`
My name is Maria.|Mi chiamo Maria.|Меня зовут Мария.|Me llamo María.|Je m’appelle Maria.|Ich heiße Maria.|Meu nome é Maria.|我叫玛丽亚。|اسمي ماريا.|मेरा नाम मारिया है।
My name is Sofia.|Mi chiamo Sofia.|Меня зовут София.|Me llamo Sofía.|Je m’appelle Sofia.|Ich heiße Sofia.|Meu nome é Sofia.|我叫索菲娅。|اسمي صوفيا.|मेरा नाम सोफ़िया है।
My name is Laura.|Mi chiamo Laura.|Меня зовут Лаура.|Me llamo Laura.|Je m’appelle Laura.|Ich heiße Laura.|Meu nome é Laura.|我叫劳拉。|اسمي لورا.|मेरा नाम लौरा है।
`);
scenario14('introductions','Where are you from?','I am from Italy.','Your home country: Italy.|Il tuo paese: Italia.|Твоя родная страна: Италия.|Tu país: Italia.|Ton pays : Italie.|Dein Herkunftsland: Italien.|Seu país: Itália.|你的祖国：意大利。|بلدك: إيطاليا.|तुम्हारा देश: इटली।',`
I am from Spain.|Vengo dalla Spagna.|Я из Испании.|Soy de España.|Je viens d’Espagne.|Ich komme aus Spanien.|Sou da Espanha.|我来自西班牙。|أنا من إسبانيا.|मैं स्पेन से हूँ।
I am from Germany.|Vengo dalla Germania.|Я из Германии.|Soy de Alemania.|Je viens d’Allemagne.|Ich komme aus Deutschland.|Sou da Alemanha.|我来自德国。|أنا من ألمانيا.|मैं जर्मनी से हूँ।
I am from France.|Vengo dalla Francia.|Я из Франции.|Soy de Francia.|Je viens de France.|Ich komme aus Frankreich.|Sou da França.|我来自法国。|أنا من فرنسا.|मैं फ़्रांस से हूँ।
`);
scenario14('introductions','What languages do you speak?','I speak English.','Your language: English.|La tua lingua: inglese.|Твой язык: английский.|Tu idioma: inglés.|Ta langue : anglais.|Deine Sprache: Englisch.|Seu idioma: inglês.|你的语言：英语。|لغتك: الإنجليزية.|तुम्हारी भाषा: अंग्रेज़ी।',`
I speak French.|Parlo francese.|Я говорю по-французски.|Hablo francés.|Je parle français.|Ich spreche Französisch.|Eu falo francês.|我说法语。|أتحدث الفرنسية.|मैं फ़्रांसीसी बोलता हूँ।
I speak German.|Parlo tedesco.|Я говорю по-немецки.|Hablo alemán.|Je parle allemand.|Ich spreche Deutsch.|Eu falo alemão.|我说德语。|أتحدث الألمانية.|मैं जर्मन बोलता हूँ।
I speak Spanish.|Parlo spagnolo.|Я говорю по-испански.|Hablo español.|Je parle espagnol.|Ich spreche Spanisch.|Eu falo espanhol.|我说西班牙语。|أتحدث الإسبانية.|मैं स्पेनी बोलता हूँ।
`);
scenario14('introductions','What do you enjoy doing?','I enjoy listening to music.','Your favourite activity: listening to music.|La tua attività preferita: ascoltare musica.|Любимое занятие: слушать музыку.|Tu actividad favorita: escuchar música.|Ton activité préférée : écouter de la musique.|Deine Lieblingsbeschäftigung: Musik hören.|Sua atividade favorita: ouvir música.|你最喜欢的活动：听音乐。|نشاطك المفضل: الاستماع إلى الموسيقى.|तुम्हारा पसंदीदा काम: संगीत सुनना।',`
I enjoy reading books.|Mi piace leggere libri.|Мне нравится читать книги.|Me gusta leer libros.|J’aime lire des livres.|Ich lese gerne Bücher.|Gosto de ler livros.|我喜欢看书。|أحب قراءة الكتب.|मुझे किताबें पढ़ना पसंद है।
I enjoy playing football.|Mi piace giocare a calcio.|Мне нравится играть в футбол.|Me gusta jugar al fútbol.|J’aime jouer au football.|Ich spiele gerne Fußball.|Gosto de jogar futebol.|我喜欢踢足球。|أحب لعب كرة القدم.|मुझे फ़ुटबॉल खेलना पसंद है।
I enjoy drawing.|Mi piace disegnare.|Мне нравится рисовать.|Me gusta dibujar.|J’aime dessiner.|Ich zeichne gerne.|Gosto de desenhar.|我喜欢画画。|أحب الرسم.|मुझे चित्र बनाना पसंद है।
`);
scenario14('greetings','How are you?','I am fine, thank you.','You feel well today.|Oggi stai bene.|Сегодня ты хорошо себя чувствуешь.|Hoy te encuentras bien.|Tu te sens bien aujourd’hui.|Dir geht es heute gut.|Hoje você está bem.|你今天感觉很好。|تشعر أنك بخير اليوم.|आज तुम ठीक महसूस कर रहे हो।',`
I feel tired.|Sono stanco.|Я устал.|Estoy cansado.|Je suis fatigué.|Ich bin müde.|Estou cansado.|我很累。|أنا متعب.|मैं थका हुआ हूँ।
I feel unwell.|Non mi sento bene.|Я плохо себя чувствую.|No me siento bien.|Je ne me sens pas bien.|Mir geht es nicht gut.|Não me sinto bem.|我感觉不舒服。|لا أشعر بخير.|मैं ठीक महसूस नहीं कर रहा हूँ।
I feel worried.|Sono preoccupato.|Я волнуюсь.|Estoy preocupado.|Je suis inquiet.|Ich bin besorgt.|Estou preocupado.|我很担心。|أنا قلق.|मैं चिंतित हूँ।
`);
scenario14('travel','How far is the hotel?', "It's a five-minute walk.",'The hotel is 5 minutes away on foot.|L’hotel è a 5 minuti a piedi.|Отель в пяти минутах ходьбы.|El hotel está a 5 minutos a pie.|L’hôtel est à 5 minutes à pied.|Das Hotel ist 5 Minuten zu Fuß entfernt.|O hotel fica a 5 minutos a pé.|酒店步行5分钟就到。|الفندق على بعد 5 دقائق سيرًا.|होटल पैदल 5 मिनट दूर है।',`
It’s a ten-minute walk.|Sono dieci minuti a piedi.|Это десять минут пешком.|Son diez minutos a pie.|C’est à dix minutes à pied.|Es sind zehn Minuten zu Fuß.|São dez minutos a pé.|步行十分钟。|يبعد عشر دقائق سيرًا.|यह दस मिनट की पैदल दूरी है।
It’s a twenty-minute walk.|Sono venti minuti a piedi.|Это двадцать минут пешком.|Son veinte minutos a pie.|C’est à vingt minutes à pied.|Es sind zwanzig Minuten zu Fuß.|São vinte minutos a pé.|步行二十分钟。|يبعد عشرين دقيقة سيرًا.|यह बीस मिनट की पैदल दूरी है।
It’s a thirty-minute walk.|Sono trenta minuti a piedi.|Это тридцать минут пешком.|Son treinta minutos a pie.|C’est à trente minutes à pied.|Es sind dreißig Minuten zu Fuß.|São trinta minutos a pé.|步行三十分钟。|يبعد ثلاثين دقيقة سيرًا.|यह तीस मिनट की पैदल दूरी है।
`);
scenario14('travel','Could you show me on the map?','Turn right at the traffic lights.','The route turns RIGHT at the lights.|Il percorso gira a DESTRA al semaforo.|Путь: НАПРАВО у светофора.|La ruta gira a la DERECHA en el semáforo.|Le trajet tourne à DROITE au feu.|Der Weg führt an der Ampel nach RECHTS.|A rota vira à DIREITA no semáforo.|路线在红绿灯处右转。|المسار ينعطف يمينًا عند الإشارة.|रास्ता ट्रैफ़िक लाइट पर दाएँ मुड़ता है।',`
Turn left at the traffic lights.|Gira a sinistra al semaforo.|Поверни налево у светофора.|Gira a la izquierda en el semáforo.|Tourne à gauche au feu.|Biege an der Ampel links ab.|Vire à esquerda no semáforo.|在红绿灯处左转。|انعطف يسارًا عند الإشارة.|ट्रैफ़िक लाइट पर बाएँ मुड़ो।
Go straight at the traffic lights.|Prosegui dritto al semaforo.|У светофора иди прямо.|Sigue recto en el semáforo.|Continue tout droit au feu.|Geh an der Ampel geradeaus.|Siga em frente no semáforo.|在红绿灯处直行。|تابع السير مستقيمًا عند الإشارة.|ट्रैफ़िक लाइट पर सीधे जाओ।
Turn right at the roundabout.|Gira a destra alla rotonda.|Поверни направо на круговом перекрёстке.|Gira a la derecha en la rotonda.|Tourne à droite au rond-point.|Biege am Kreisverkehr rechts ab.|Vire à direita na rotatória.|在环岛处右转。|انعطف يمينًا عند الدوار.|गोल चक्कर पर दाएँ मुड़ो।
`);
scenario14('workmeeting','Are we all agreed?','I agree with your suggestion.','You fully support the proposal.|Sostieni pienamente la proposta.|Ты полностью поддерживаешь предложение.|Apoyas plenamente la propuesta.|Tu soutiens entièrement la proposition.|Du unterstützt den Vorschlag vollständig.|Você apoia totalmente a proposta.|你完全支持这项提议。|تؤيد الاقتراح بالكامل.|तुम प्रस्ताव से पूरी तरह सहमत हो।',`
I disagree with your suggestion.|Non sono d’accordo con la tua proposta.|Я не согласен с предложением.|No estoy de acuerdo con tu propuesta.|Je ne suis pas d’accord avec ta proposition.|Ich bin mit deinem Vorschlag nicht einverstanden.|Não concordo com sua proposta.|我不同意你的建议。|لا أوافق على اقتراحك.|मैं तुम्हारे सुझाव से सहमत नहीं हूँ।
I need more time to decide.|Ho bisogno di più tempo per decidere.|Мне нужно больше времени для решения.|Necesito más tiempo para decidir.|J’ai besoin de plus de temps pour décider.|Ich brauche mehr Zeit für die Entscheidung.|Preciso de mais tempo para decidir.|我需要更多时间决定。|أحتاج إلى وقت أطول لاتخاذ القرار.|मुझे निर्णय लेने के लिए और समय चाहिए।
I have concerns about the cost.|Ho dei dubbi sui costi.|Меня беспокоит стоимость.|Me preocupa el coste.|J’ai des inquiétudes concernant le coût.|Ich habe Bedenken wegen der Kosten.|Tenho preocupações quanto ao custo.|我担心成本。|لدي مخاوف بشأن التكلفة.|मुझे लागत को लेकर चिंता है।
`);
scenario14('v14-personal-details','What is your surname?','My surname is Rossi.','Your surname: Rossi.|Il tuo cognome: Rossi.|Твоя фамилия: Росси.|Tu apellido: Rossi.|Ton nom de famille : Rossi.|Dein Nachname: Rossi.|Seu sobrenome: Rossi.|你的姓氏：罗西。|اسم عائلتك: روسي.|तुम्हारा उपनाम: रोस्सी।',`
My surname is Bianchi.|Il mio cognome è Bianchi.|Моя фамилия Бьянки.|Mi apellido es Bianchi.|Mon nom de famille est Bianchi.|Mein Nachname ist Bianchi.|Meu sobrenome é Bianchi.|我姓比安基。|اسم عائلتي بيانكي.|मेरा उपनाम बियांकी है।
My surname is Verdi.|Il mio cognome è Verdi.|Моя фамилия Верди.|Mi apellido es Verdi.|Mon nom de famille est Verdi.|Mein Nachname ist Verdi.|Meu sobrenome é Verdi.|我姓威尔迪。|اسم عائلتي فيردي.|मेरा उपनाम वर्दी है।
My surname is Costa.|Il mio cognome è Costa.|Моя фамилия Коста.|Mi apellido es Costa.|Mon nom de famille est Costa.|Mein Nachname ist Costa.|Meu sobrenome é Costa.|我姓科斯塔。|اسم عائلتي كوستا.|मेरा उपनाम कोस्ता है।
`);
scenario14('v14-personal-details','How old are you?','I am twelve years old.','Your age: 12.|La tua età: 12 anni.|Твой возраст: 12 лет.|Tu edad: 12 años.|Ton âge : 12 ans.|Dein Alter: 12 Jahre.|Sua idade: 12 anos.|你的年龄：12岁。|عمرك: 12 عامًا.|तुम्हारी उम्र: 12 साल।',`
I am thirteen years old.|Ho tredici anni.|Мне тринадцать лет.|Tengo trece años.|J’ai treize ans.|Ich bin dreizehn Jahre alt.|Tenho treze anos.|我十三岁。|عمري ثلاثة عشر عامًا.|मेरी उम्र तेरह साल है।
I am eleven years old.|Ho undici anni.|Мне одиннадцать лет.|Tengo once años.|J’ai onze ans.|Ich bin elf Jahre alt.|Tenho onze anos.|我十一岁。|عمري أحد عشر عامًا.|मेरी उम्र ग्यारह साल है।
I am twenty years old.|Ho vent’anni.|Мне двадцать лет.|Tengo veinte años.|J’ai vingt ans.|Ich bin zwanzig Jahre alt.|Tenho vinte anos.|我二十岁。|عمري عشرون عامًا.|मेरी उम्र बीस साल है।
`);
const previousDialogue14=startDialogue;
const previousGroups14=pathGroups;
for(const id of Object.keys(SCENARIOS14)){
 // The existing topic UI reads DIALOGUES[id].length; keep the count aligned.
 const scenarioPrompts=new Set(SCENARIOS14[id].map(s=>s.p.text.en));
 DIALOGUES[id]=[...(DIALOGUES[id]||[]).filter(row=>!scenarioPrompts.has(row[0])),...SCENARIOS14[id].map(s=>[s.p.text.en,s.a.text.en,[]])];
}
pathGroups=function(c){
 const groups=previousGroups14(c);
 if(c.id.startsWith('v14-')&&SCENARIOS14[c.id])groups.splice(groups.length-2,0,{id:'dialogue',type:'dialogue',items:c.items});
 return groups;
};
startDialogue=function(c){
 if(!SCENARIOS14[c.id])return previousDialogue14(c);
 const scenarios=SCENARIOS14[c.id],prompts=new Set(scenarios.map(s=>s.p.text.en));
 const get=s=>c.items.find(i=>i.text.en===s);
 const original=DIALOGUES[c.id].filter(row=>!prompts.has(row[0])).map(([p,a,ds])=>{
  const prompt=get(p),item=get(a),alternatives=ds.map(get).filter(Boolean);
  if(!prompt||!item||!alternatives.length)return null;
  return {kind:'dialogue',item,prompt,opts:shuffle([...new Set([item,...alternatives].map(i=>t(i)))]),answer:t(item)};
 }).filter(Boolean);
 const authored=scenarios.map(s=>({kind:'dialogue',item:s.a,prompt:s.p,context:s.clue[state.base],opts:shuffle([t(s.a),...s.options.map(v=>v[state.target])]),answer:t(s.a)}));
 questions=[...authored,...original];practiceMode='pathdialogue';qi=score=0;showQuestion();
};
const beforeShowQuestion14=showQuestion;
showQuestion=function(){
 beforeShowQuestion14();
 const q=questions[qi];if(q?.fillBlank&&app.querySelector){const card=app.querySelector('.card .phrase');if(card){card.textContent=q.mask;const hint=document.createElement('p');hint.className='translation';hint.dir='auto';hint.textContent=native(q.item);card.after(hint);const h=card.parentElement.querySelector('h2');if(h)h.textContent=l('cloze')}}if(q?.context&&app.querySelector){const bubble=app.querySelector('.dialogue-bubble');if(bubble){const p=document.createElement('p');p.className='translation';p.dir='auto';p.style.margin='0 0 8px';p.textContent=q.context;bubble.prepend(p)}}
};
