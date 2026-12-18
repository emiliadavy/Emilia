/* Aligned translations for existing lessons, six previously underrepresented languages.
   Each block: topic ID, then ES, DE, PT-BR, ZH, AR, HI; ten entries per row.
   Existing IDs are preserved so progress is not lost. */
function universal(id,titles,raw){
 const c=COURSE.find(c=>c.id===id);if(!c)throw Error('Missing '+id);
 const codes=['es','de','pt','zh','ar','hi'];
 const rows=raw.trim().split('\n').map(s=>s.split('|'));
 if(rows.length!==codes.length||rows.some(r=>r.length!==c.items.length||r.some(v=>!v.trim())))throw Error('Alignment: '+id+' '+rows.map(r=>r.length));
 codes.forEach((code,j)=>c.items.forEach((i,k)=>i.text[code]=rows[j][k]));
 c.names=Object.fromEntries(codes.map((code,j)=>[code,titles.split('|')[j]]));
}
universal('school','Escuela y aula|Schule und Klassenzimmer|Escola e sala de aula|学校与教室|المدرسة والفصل|स्कूल और कक्षा',`
profesor|alumno|libro|cuaderno|bolígrafo|lápiz|pupitre|pizarra|abre el libro|Tengo una pregunta.
Lehrer|Schüler|Buch|Heft|Kugelschreiber|Bleistift|Schreibtisch|Tafel|Öffne das Buch.|Ich habe eine Frage.
professor|aluno|livro|caderno|caneta|lápis|carteira escolar|quadro|abra o livro|Tenho uma pergunta.
老师|学生|书|笔记本|圆珠笔|铅笔|课桌|黑板|打开书|我有一个问题。
معلّم|طالب|كتاب|دفتر|قلم حبر|قلم رصاص|مقعد دراسي|سبّورة|افتح الكتاب|لدي سؤال.
शिक्षक|विद्यार्थी|किताब|कॉपी|कलम|पेंसिल|मेज़|श्यामपट्ट|किताब खोलो|मेरा एक सवाल है।
`);
universal('body','Partes del cuerpo|Körperteile|Partes do corpo|身体部位|أجزاء الجسم|शरीर के अंग',`
cabeza|ojo|oreja|nariz|boca|mano|brazo|pierna|pie|Tócate la nariz.
Kopf|Auge|Ohr|Nase|Mund|Hand|Arm|Bein|Fuß|Berühre deine Nase.
cabeça|olho|orelha|nariz|boca|mão|braço|perna|pé|Toque no nariz.
头|眼睛|耳朵|鼻子|嘴|手|手臂|腿|脚|摸摸你的鼻子。
رأس|عين|أذن|أنف|فم|يد|ذراع|ساق|قدم|المس أنفك.
सिर|आँख|कान|नाक|मुँह|हाथ|बाँह|टाँग|पैर|अपनी नाक छुओ।
`);
universal('jobs','Profesiones|Berufe|Profissões|职业|المهن|पेशे',`
médico|profesor|cocinero|conductor|enfermero|ingeniero|artista|agricultor|Trabajo en una tienda.|¿A qué te dedicas?
Arzt|Lehrer|Koch|Fahrer|Krankenpfleger|Ingenieur|Künstler|Landwirt|Ich arbeite in einem Geschäft.|Was machst du beruflich?
médico|professor|cozinheiro|motorista|enfermeiro|engenheiro|artista|agricultor|Trabalho em uma loja.|O que você faz?
医生|老师|厨师|司机|护士|工程师|艺术家|农民|我在一家商店工作。|你做什么工作？
طبيب|معلّم|طاهٍ|سائق|ممرّض|مهندس|فنّان|مزارع|أعمل في متجر.|ما عملك؟
डॉक्टर|शिक्षक|रसोइया|चालक|नर्स|इंजीनियर|कलाकार|किसान|मैं एक दुकान में काम करता हूँ।|आप क्या काम करते हैं?
`);
universal('fruit','Frutas y verduras|Obst und Gemüse|Frutas e verduras|水果与蔬菜|الفواكه والخضروات|फल और सब्ज़ियाँ',`
fresa|naranja|uva|pera|limón|zanahoria|tomate|patata|cebolla|Me gustan las fresas.
Erdbeere|Orange|Traube|Birne|Zitrone|Karotte|Tomate|Kartoffel|Zwiebel|Ich mag Erdbeeren.
morango|laranja|uva|pera|limão|cenoura|tomate|batata|cebola|Gosto de morangos.
草莓|橙子|葡萄|梨|柠檬|胡萝卜|西红柿|土豆|洋葱|我喜欢草莓。
فراولة|برتقالة|عنب|كمثرى|ليمون|جزر|طماطم|بطاطا|بصل|أحب الفراولة.
स्ट्रॉबेरी|संतरा|अंगूर|नाशपाती|नींबू|गाजर|टमाटर|आलू|प्याज़|मुझे स्ट्रॉबेरी पसंद हैं।
`);
universal('weather','Tiempo y estaciones|Wetter und Jahreszeiten|Clima e estações|天气与季节|الطقس والفصول|मौसम और ऋतुएँ',`
primavera|verano|otoño|invierno|nieve|viento|nube|caliente|frío|Está lloviendo.
Frühling|Sommer|Herbst|Winter|Schnee|Wind|Wolke|heiß|kalt|Es regnet.
primavera|verão|outono|inverno|neve|vento|nuvem|quente|frio|Está chovendo.
春天|夏天|秋天|冬天|雪|风|云|热|冷|正在下雨。
ربيع|صيف|خريف|شتاء|ثلج|ريح|سحابة|حار|بارد|إنها تمطر.
वसंत|गर्मी|पतझड़|सर्दी|बर्फ़|हवा|बादल|गर्म|ठंडा|बारिश हो रही है।
`);
universal('transport','Transporte|Verkehrsmittel|Transporte|交通工具|وسائل النقل|यातायात',`
coche|autobús|tren|avión|bicicleta|barco|taxi|motocicleta|billete|Voy en autobús.
Auto|Bus|Zug|Flugzeug|Fahrrad|Boot|Taxi|Motorrad|Fahrkarte|Ich fahre mit dem Bus.
carro|ônibus|trem|avião|bicicleta|barco|táxi|motocicleta|passagem|Vou de ônibus.
汽车|公交车|火车|飞机|自行车|船|出租车|摩托车|车票|我坐公交车去。
سيارة|حافلة|قطار|طائرة|دراجة|قارب|سيارة أجرة|دراجة نارية|تذكرة|أذهب بالحافلة.
कार|बस|ट्रेन|विमान|साइकिल|नाव|टैक्सी|मोटरसाइकिल|टिकट|मैं बस से जाता हूँ।
`);
universal('town','Lugares de la ciudad|Orte in der Stadt|Lugares na cidade|城市地点|أماكن في المدينة|शहर के स्थान',`
tienda|banco|hospital|escuela|biblioteca|farmacia|cine|mercado|oficina de correos|¿Dónde está el banco?
Geschäft|Bank|Krankenhaus|Schule|Bibliothek|Apotheke|Kino|Markt|Postamt|Wo ist die Bank?
loja|banco|hospital|escola|biblioteca|farmácia|cinema|mercado|correio|Onde fica o banco?
商店|银行|医院|学校|图书馆|药店|电影院|市场|邮局|银行在哪里？
متجر|بنك|مستشفى|مدرسة|مكتبة|صيدلية|سينما|سوق|مكتب البريد|أين البنك؟
दुकान|बैंक|अस्पताल|स्कूल|पुस्तकालय|दवा की दुकान|सिनेमा|बाज़ार|डाकघर|बैंक कहाँ है?
`);
universal('actions','Acciones cotidianas|Alltägliche Tätigkeiten|Ações cotidianas|日常动作|أفعال يومية|रोज़ के काम',`
comer|beber|dormir|caminar|correr|leer|escribir|escuchar|hablar|Leo todos los días.
essen|trinken|schlafen|gehen|laufen|lesen|schreiben|zuhören|sprechen|Ich lese jeden Tag.
comer|beber|dormir|andar|correr|ler|escrever|escutar|falar|Leio todos os dias.
吃|喝|睡觉|走路|跑步|阅读|写|听|说|我每天都读书。
يأكل|يشرب|ينام|يمشي|يركض|يقرأ|يكتب|يستمع|يتحدث|أقرأ كل يوم.
खाना|पीना|सोना|चलना|दौड़ना|पढ़ना|लिखना|सुनना|बोलना|मैं हर दिन पढ़ता हूँ।
`);
universal('feelings','Emociones|Gefühle|Sentimentos|情绪|المشاعر|भावनाएँ',`
feliz|triste|cansado|enfadado|hambriento|sediento|preocupado|sorprendido|asustado|Me siento genial.
glücklich|traurig|müde|wütend|hungrig|durstig|besorgt|überrascht|ängstlich|Ich fühle mich großartig.
feliz|triste|cansado|irritado|com fome|com sede|preocupado|surpreso|com medo|Estou me sentindo ótimo.
开心|伤心|累|生气|饿|渴|担心|惊讶|害怕|我感觉很好。
سعيد|حزين|متعب|غاضب|جائع|عطشان|قلق|متفاجئ|خائف|أشعر بأنني رائع.
खुश|उदास|थका हुआ|गुस्से में|भूखा|प्यासा|चिंतित|हैरान|डरा हुआ|मुझे बहुत अच्छा लग रहा है।
`);
universal('furniture','Muebles|Möbel|Móveis|家具|الأثاث|फ़र्नीचर',`
sofá|mesa|lámpara|armario|estante|espejo|alfombra|escritorio|reloj|La lámpara está sobre la mesa.
Sofa|Tisch|Lampe|Kleiderschrank|Regal|Spiegel|Teppich|Schreibtisch|Uhr|Die Lampe steht auf dem Tisch.
sofá|mesa|luminária|guarda-roupa|prateleira|espelho|tapete|escrivaninha|relógio|A luminária está sobre a mesa.
沙发|桌子|台灯|衣柜|架子|镜子|地毯|书桌|钟|台灯在桌子上。
أريكة|طاولة|مصباح|خزانة ملابس|رفّ|مرآة|سجادة|مكتب|ساعة|المصباح على الطاولة.
सोफ़ा|मेज़|लैंप|अलमारी|शेल्फ़|आईना|कालीन|लिखने की मेज़|घड़ी|लैंप मेज़ पर है।
`);
universal('schedules','Hacer planes|Verabredungen|Marcar compromissos|安排见面|ترتيب المواعيد|मुलाक़ात तय करना',`
¿Estás libre mañana?|¿Qué hora te viene bien?|Quedemos a las seis.|Voy con retraso.|¿Podemos aplazarlo?|Nos vemos allí.|Tengo otros planes.|Me viene bien.|¿Reservamos una mesa?|Te avisaré.
Hast du morgen Zeit?|Welche Uhrzeit passt dir?|Treffen wir uns um sechs.|Ich verspäte mich.|Können wir es verschieben?|Bis dann dort.|Ich habe andere Pläne.|Das passt mir.|Sollen wir einen Tisch reservieren?|Ich gebe dir Bescheid.
Você está livre amanhã?|Que horário é bom para você?|Vamos nos encontrar às seis.|Estou atrasado.|Podemos adiar?|Nos vemos lá.|Tenho outros planos.|Para mim está ótimo.|Vamos reservar uma mesa?|Eu te aviso.
你明天有空吗？|你几点方便？|我们六点见吧。|我快迟到了。|我们能推迟吗？|到时候见。|我有别的安排。|我方便。|我们订张桌子吧？|我会告诉你的。
هل أنت متفرغ غدًا؟|أي وقت يناسبك؟|لنلتقِ في السادسة.|سأتأخر قليلًا.|هل يمكننا تأجيله؟|أراك هناك.|لدي خطط أخرى.|هذا يناسبني.|هل نحجز طاولة؟|سأخبرك.
क्या आप कल खाली हैं?|आपको कौन-सा समय ठीक लगेगा?|चलो छह बजे मिलते हैं।|मुझे देर हो रही है।|क्या इसे टाल सकते हैं?|वहीं मिलते हैं।|मेरी दूसरी योजनाएँ हैं।|यह मेरे लिए ठीक है।|क्या हम मेज़ बुक करें?|मैं आपको बता दूँगा।
`);
universal('directions','Orientarse|Nach dem Weg fragen|Encontrar o caminho|问路|معرفة الطريق|रास्ता पूछना',`
Pasa el banco.|Cruza la calle.|En el semáforo.|En el lado opuesto.|Está a la vuelta de la esquina.|Gira en la segunda a la izquierda.|¿Cuánto se tarda?|Creo que me he perdido.|¿Se puede ir andando?|¿Me puedes indicar la dirección?
Geh an der Bank vorbei.|Überquere die Straße.|An der Ampel.|Auf der gegenüberliegenden Seite.|Es ist gleich um die Ecke.|Nimm die zweite Straße links.|Wie lange dauert es?|Ich glaube, ich habe mich verlaufen.|Ist es zu Fuß erreichbar?|Kannst du mir den richtigen Weg zeigen?
Passe pelo banco.|Atravesse a rua.|No semáforo.|Do lado oposto.|É logo na esquina.|Vire na segunda à esquerda.|Quanto tempo leva?|Acho que me perdi.|Dá para ir a pé?|Pode me indicar o caminho?
走过银行。|过马路。|在红绿灯那里。|在对面。|就在拐角处。|在第二个路口左转。|需要多长时间？|我好像迷路了。|走路能到吗？|你能给我指路吗？
مرّ بجانب البنك.|اعبر الطريق.|عند إشارة المرور.|على الجانب المقابل.|إنه عند الزاوية.|انعطف في الشارع الثاني يسارًا.|كم يستغرق من الوقت؟|أظن أنني ضللت الطريق.|هل يمكن الوصول إليه سيرًا؟|هل يمكنك إرشادي إلى الطريق الصحيح؟
बैंक के आगे से जाएँ।|सड़क पार करें।|ट्रैफ़िक लाइट पर।|सामने वाली ओर।|यह बस मोड़ के पास है।|दूसरा बायाँ मोड़ लें।|कितना समय लगता है?|लगता है मैं रास्ता भूल गया हूँ।|क्या पैदल जा सकते हैं?|क्या आप सही रास्ता बता सकते हैं?
`);
universal('doctor','En el médico|Beim Arzt|No médico|看医生|عند الطبيب|डॉक्टर के पास',`
cita|dolor de cabeza|dolor de garganta|fiebre|tos|No me encuentro bien.|Empezó ayer.|Me duele la cabeza.|¿Dónde te duele?|Necesito ver a un médico.
Termin|Kopfschmerzen|Halsschmerzen|Fieber|Husten|Ich fühle mich nicht wohl.|Es hat gestern angefangen.|Ich habe Kopfschmerzen.|Wo tut es weh?|Ich muss zum Arzt.
consulta|dor de cabeça|dor de garganta|febre|tosse|Não estou me sentindo bem.|Começou ontem.|Estou com dor de cabeça.|Onde dói?|Preciso consultar um médico.
预约|头痛|喉咙痛|发烧|咳嗽|我感觉不舒服。|昨天开始的。|我头疼。|哪里疼？|我需要看医生。
موعد|صداع|ألم في الحلق|حمّى|سعال|لا أشعر بأنني بخير.|بدأ الأمر أمس.|أعاني من صداع.|أين يؤلمك؟|أحتاج إلى زيارة طبيب.
अपॉइंटमेंट|सिरदर्द|गले में दर्द|बुखार|खाँसी|मेरी तबीयत ठीक नहीं है।|यह कल शुरू हुआ।|मेरे सिर में दर्द है।|कहाँ दर्द है?|मुझे डॉक्टर से मिलना है।
`);
universal('pharmacy','En la farmacia|In der Apotheke|Na farmácia|在药店|في الصيدلية|दवा की दुकान पर',`
receta|medicamento|venda|termómetro|alergia|¿Está disponible sin receta?|¿Tiene un termómetro?|Soy alérgico a esto.|¿Podría explicarme las instrucciones?|Le preguntaré a mi médico.
Rezept|Medikament|Verband|Thermometer|Allergie|Ist es rezeptfrei erhältlich?|Haben Sie ein Thermometer?|Ich bin dagegen allergisch.|Könnten Sie mir die Anweisungen erklären?|Ich werde meinen Arzt fragen.
receita médica|medicamento|curativo|termômetro|alergia|Está disponível sem receita?|Tem um termômetro?|Tenho alergia a isso.|Poderia explicar as instruções?|Vou perguntar ao meu médico.
处方|药品|绷带|温度计|过敏|不用处方可以买到吗？|有体温计吗？|我对这个过敏。|能解释一下说明吗？|我会问我的医生。
وصفة طبية|دواء|ضمادة|ميزان حرارة|حساسية|هل يتوفر دون وصفة طبية؟|هل لديكم ميزان حرارة؟|لدي حساسية من هذا.|هل يمكنك شرح التعليمات؟|سأسأل طبيبي.
नुस्खा|दवा|पट्टी|थर्मामीटर|एलर्जी|क्या यह बिना नुस्खे के मिलता है?|क्या आपके पास थर्मामीटर है?|मुझे इससे एलर्जी है।|क्या आप निर्देश समझा सकते हैं?|मैं अपने डॉक्टर से पूछूँगा।
`);
universal('banking','En el banco|Bei der Bank|No banco|在银行|في البنك|बैंक में',`
cuenta bancaria|cajero automático|efectivo|recibo|transferencia|Necesito sacar efectivo.|¿Hay un banco cerca?|¿Puedo pagar con tarjeta?|¿Cuánto es la comisión?|He perdido mi tarjeta.
Bankkonto|Geldautomat|Bargeld|Quittung|Überweisung|Ich muss Bargeld abheben.|Gibt es eine Bank in der Nähe?|Kann ich mit Karte bezahlen?|Wie hoch ist die Gebühr?|Ich habe meine Karte verloren.
conta bancária|caixa eletrônico|dinheiro em espécie|recibo|transferência|Preciso sacar dinheiro.|Há um banco por perto?|Posso pagar com cartão?|Qual é a tarifa?|Perdi meu cartão.
银行账户|自动取款机|现金|收据|转账|我需要取现金。|附近有银行吗？|可以刷卡吗？|手续费是多少？|我的银行卡丢了。
حساب مصرفي|صراف آلي|نقد|إيصال|تحويل|أحتاج إلى سحب النقود.|هل يوجد بنك قريب؟|هل يمكنني الدفع بالبطاقة؟|كم تبلغ الرسوم؟|فقدت بطاقتي.
बैंक खाता|एटीएम|नकद|रसीद|हस्तांतरण|मुझे नकद निकालना है।|क्या पास में कोई बैंक है?|क्या मैं कार्ड से भुगतान कर सकता हूँ?|शुल्क कितना है?|मेरा कार्ड खो गया है।
`);
universal('supermarket','En el supermercado|Im Supermarkt|No supermercado|在超市|في السوبر ماركت|सुपरमार्केट में',`
cesta de la compra|carrito de la compra|caja|productos lácteos|alimentos congelados|¿Dónde está el arroz?|¿Está de oferta?|Quisiera un kilo de manzanas.|¿Necesita una bolsa?|Guarda el recibo.
Einkaufskorb|Einkaufswagen|Kasse|Milchprodukte|Tiefkühlkost|Wo finde ich den Reis?|Ist das im Angebot?|Ich hätte gern ein Kilo Äpfel.|Brauchen Sie eine Tüte?|Bewahren Sie die Quittung auf.
cesta de compras|carrinho de compras|caixa|laticínios|alimentos congelados|Onde encontro o arroz?|Está em promoção?|Quero um quilo de maçãs.|Precisa de uma sacola?|Guarde o recibo.
购物篮|购物车|收银台|乳制品|冷冻食品|在哪里可以买到米？|这个有优惠吗？|我要一公斤苹果。|需要袋子吗？|请保留收据。
سلّة تسوق|عربة تسوق|صندوق الدفع|منتجات الألبان|أطعمة مجمّدة|أين أجد الأرز؟|هل عليه تخفيض؟|أريد كيلوغرامًا من التفاح.|هل تحتاج إلى كيس؟|احتفظ بالإيصال.
खरीदारी की टोकरी|खरीदारी की ट्रॉली|कैश काउंटर|दुग्ध उत्पाद|जमे हुए खाद्य पदार्थ|चावल कहाँ मिलेंगे?|क्या इस पर छूट है?|मुझे एक किलो सेब चाहिए।|क्या आपको थैली चाहिए?|रसीद संभालकर रखें।
`);
universal('clothing','Ropa y tallas|Kleidung und Anprobe|Roupas e tamanhos|服装与试穿|الملابس والقياس|कपड़े और नाप',`
probador|manga|cinturón|bufanda|vestido|Me queda demasiado ajustado.|Es demasiado largo.|¿Lo hay en negro?|Me queda perfecto.|Me lo llevo.
Umkleidekabine|Ärmel|Gürtel|Schal|Kleid|Es ist zu eng.|Es ist zu lang.|Gibt es das in Schwarz?|Es passt perfekt.|Ich nehme es.
provador|manga|cinto|cachecol|vestido|Está apertado demais.|Está comprido demais.|Tem em preto?|Ficou perfeito.|Vou levar.
试衣间|袖子|皮带|围巾|连衣裙|太紧了。|太长了。|有黑色的吗？|非常合身。|我买了。
غرفة القياس|كُمّ|حزام|وشاح|فستان|إنه ضيّق جدًا.|إنه طويل جدًا.|هل يتوفر باللون الأسود؟|إنه يناسبني تمامًا.|سآخذه.
ट्रायल रूम|आस्तीन|बेल्ट|स्कार्फ़|पोशाक|यह बहुत तंग है।|यह बहुत लंबा है।|क्या यह काले रंग में मिलता है?|यह बिल्कुल ठीक बैठता है।|मैं इसे लेता हूँ।
`);
universal('publictransport','Transporte público|Öffentliche Verkehrsmittel|Transporte público|公共交通|النقل العام|सार्वजनिक परिवहन',`
andén|horario|billete de ida|abono|retraso|¿De qué andén sale?|¿Este autobús para en el centro?|Tengo que cambiar de tren.|El próximo tren sale en diez minutos.|Me pasé de parada.
Bahnsteig|Fahrplan|Einzelfahrkarte|Zeitkarte|Verspätung|Von welchem Gleis fährt er ab?|Hält dieser Bus im Zentrum?|Ich muss umsteigen.|Der nächste Zug kommt in zehn Minuten.|Ich habe meine Haltestelle verpasst.
plataforma|horário|passagem só de ida|passe mensal|atraso|De qual plataforma sai?|Este ônibus para no centro?|Preciso trocar de trem.|O próximo trem é em dez minutos.|Passei do meu ponto.
站台|时刻表|单程票|定期票|延误|从哪个站台出发？|这辆公交车在市中心停吗？|我需要换乘火车。|下一趟火车十分钟后到。|我坐过站了。
رصيف|جدول المواعيد|تذكرة ذهاب|اشتراك مواصلات|تأخير|من أي رصيف ينطلق؟|هل تتوقف هذه الحافلة في وسط المدينة؟|يجب أن أبدّل القطار.|القطار القادم بعد عشر دقائق.|فاتتني محطتي.
प्लेटफ़ॉर्म|समय-सारणी|एकतरफ़ा टिकट|सीज़न पास|देरी|यह किस प्लेटफ़ॉर्म से छूटती है?|क्या यह बस शहर के केंद्र में रुकती है?|मुझे ट्रेन बदलनी है।|अगली ट्रेन दस मिनट में है।|मेरा स्टॉप छूट गया।
`);
universal('education','Estudios y clases|Lernen und Unterricht|Estudos e aulas|学习与课堂|الدراسة والدروس|पढ़ाई और कक्षाएँ',`
deberes|examen|nota|apuntes|asignatura|Me estoy preparando para un examen.|Las matemáticas me resultan difíciles.|¿Puedes explicarlo otra vez?|Necesito practicar más.|Aprobé el examen.
Hausaufgaben|Prüfung|Note|Notizen|Fach|Ich bereite mich auf eine Prüfung vor.|Mathe fällt mir schwer.|Kannst du das noch einmal erklären?|Ich brauche mehr Übung.|Ich habe die Prüfung bestanden.
lição de casa|prova|nota|anotações|matéria|Estou me preparando para uma prova.|Acho matemática difícil.|Pode explicar isso de novo?|Preciso praticar mais.|Passei na prova.
家庭作业|考试|成绩|笔记|科目|我正在准备考试。|我觉得数学很难。|你能再解释一遍吗？|我需要多练习。|我通过了考试。
واجب منزلي|امتحان|درجة|ملاحظات|مادة دراسية|أستعد لامتحان.|أجد الرياضيات صعبة.|هل يمكنك شرح هذا مجددًا؟|أحتاج إلى مزيد من التدريب.|نجحت في الاختبار.
गृहकार्य|परीक्षा|अंक|नोट्स|विषय|मैं परीक्षा की तैयारी कर रहा हूँ।|मुझे गणित मुश्किल लगता है।|क्या आप इसे फिर समझा सकते हैं?|मुझे और अभ्यास चाहिए।|मैं परीक्षा में पास हो गया।
`);
universal('jobinterview','Entrevista de trabajo|Vorstellungsgespräch|Entrevista de emprego|求职面试|مقابلة عمل|नौकरी का साक्षात्कार',`
puntos fuertes|puesto anterior|cualificaciones|experiencia pertinente|objetivo profesional|Tengo ganas de aprender.|Trabajo bien bajo presión.|Atendía consultas de clientes.|Puedo empezar de inmediato.|¿Podría describir el puesto?
Stärken|vorherige Position|Qualifikationen|einschlägige Erfahrung|Karriereziel|Ich bin lernbereit.|Ich arbeite gut unter Druck.|Ich bearbeitete Kundenanfragen.|Ich kann sofort anfangen.|Könnten Sie die Stelle beschreiben?
pontos fortes|cargo anterior|qualificações|experiência relevante|objetivo profissional|Tenho vontade de aprender.|Trabalho bem sob pressão.|Atendia consultas de clientes.|Posso começar imediatamente.|Poderia descrever a função?
优势|上一份工作|资历|相关经验|职业目标|我很愿意学习。|我能在压力下很好地工作。|我处理过客户咨询。|我可以立即开始工作。|您能介绍一下这个职位吗？
نقاط القوة|الوظيفة السابقة|المؤهلات|الخبرة ذات الصلة|الهدف المهني|أنا حريص على التعلّم.|أعمل جيدًا تحت الضغط.|كنت أتعامل مع استفسارات العملاء.|يمكنني البدء فورًا.|هل يمكنك وصف الوظيفة؟
खूबियाँ|पिछली भूमिका|योग्यताएँ|प्रासंगिक अनुभव|करियर का लक्ष्य|मैं सीखने के लिए उत्सुक हूँ।|मैं दबाव में अच्छा काम करता हूँ।|मैंने ग्राहकों की पूछताछ संभाली।|मैं तुरंत काम शुरू कर सकता हूँ।|क्या आप भूमिका के बारे में बता सकते हैं?
`);
universal('workmeeting','Reuniones de equipo|Teambesprechungen|Reuniões de equipe|团队会议|اجتماعات الفريق|टीम की बैठकें',`
orden del día|tarea pendiente|plazo|redactar el acta|hacer seguimiento|¿Empezamos?|Centrémonos en el asunto principal.|Estoy de acuerdo con tu propuesta.|Tenemos que tomar una decisión.|Enviaré un resumen más tarde.
Tagesordnung|Aufgabe|Frist|Protokoll führen|nachfassen|Fangen wir an?|Konzentrieren wir uns auf das Hauptproblem.|Ich stimme deinem Vorschlag zu.|Wir müssen eine Entscheidung treffen.|Ich schicke später eine Zusammenfassung.
pauta|tarefa a realizar|prazo|fazer a ata|acompanhar|Vamos começar?|Vamos focar na questão principal.|Concordo com sua sugestão.|Precisamos tomar uma decisão.|Envio um resumo mais tarde.
议程|行动事项|截止日期|做会议记录|跟进|我们开始吧？|我们集中讨论主要问题。|我同意你的建议。|我们需要做决定。|我稍后发一份总结。
جدول الأعمال|مهمة تنفيذية|موعد نهائي|تدوين المحضر|المتابعة|هل نبدأ؟|لنركّز على القضية الرئيسية.|أوافق على اقتراحك.|علينا اتخاذ قرار.|سأرسل ملخصًا لاحقًا.
कार्यसूची|कार्रवाई का बिंदु|समय-सीमा|बैठक का विवरण लिखना|अनुवर्ती कार्रवाई करना|क्या हम शुरू करें?|मुख्य मुद्दे पर ध्यान दें।|मैं आपके सुझाव से सहमत हूँ।|हमें निर्णय लेना है।|मैं बाद में सारांश भेजूँगा।
`);
universal('customer','Atención al cliente|Kundenservice|Atendimento ao cliente|客户服务|خدمة العملاء|ग्राहक सेवा',`
consulta de un cliente|satisfacción del cliente|resolución de reclamaciones|tiempo de respuesta|llamada de seguimiento|¿En qué puedo ayudarle hoy?|Entiendo su preocupación.|Permítame comprobar los detalles.|Me pondré en contacto con usted en breve.|Gracias por su paciencia.
Kundenanfrage|Kundenzufriedenheit|Beschwerdelösung|Reaktionszeit|Rückruf zur Nachverfolgung|Wie kann ich Ihnen heute helfen?|Ich verstehe Ihr Anliegen.|Lassen Sie mich die Details prüfen.|Ich melde mich in Kürze bei Ihnen.|Vielen Dank für Ihre Geduld.
consulta do cliente|satisfação do cliente|resolução de reclamações|tempo de resposta|ligação de acompanhamento|Como posso ajudar você hoje?|Entendo sua preocupação.|Deixe-me verificar os detalhes.|Retorno em breve.|Agradeço sua paciência.
客户咨询|客户满意度|投诉解决|响应时间|跟进电话|今天我能为您做些什么？|我理解您的顾虑。|让我核对一下详情。|我会尽快回复您。|感谢您的耐心。
استفسار عميل|رضا العملاء|حل الشكاوى|زمن الاستجابة|مكالمة متابعة|كيف يمكنني مساعدتك اليوم؟|أتفهم قلقك.|دعني أتحقق من التفاصيل.|سأتواصل معك قريبًا.|شكرًا على صبرك.
ग्राहक की पूछताछ|ग्राहक संतुष्टि|शिकायत का समाधान|प्रतिक्रिया का समय|फ़ॉलो-अप कॉल|आज मैं आपकी कैसे मदद कर सकता हूँ?|मैं आपकी चिंता समझता हूँ।|मुझे विवरण जाँचने दें।|मैं जल्द आपसे संपर्क करूँगा।|आपके धैर्य के लिए धन्यवाद।
`);
universal('leadership','Liderazgo|Führung|Liderança|领导力|القيادة|नेतृत्व',`
delegar responsabilidades|establecer expectativas claras|empoderar al equipo|dar comentarios constructivos|liderar con el ejemplo|resolver desacuerdos|fomentar la colaboración|construir confianza mutua|asumir la responsabilidad|reconocer los logros
Verantwortlichkeiten delegieren|klare Erwartungen formulieren|das Team befähigen|konstruktives Feedback geben|mit gutem Beispiel vorangehen|Meinungsverschiedenheiten lösen|Zusammenarbeit fördern|gegenseitiges Vertrauen aufbauen|Verantwortung übernehmen|Leistungen anerkennen
delegar responsabilidades|estabelecer expectativas claras|dar autonomia à equipe|dar feedback construtivo|liderar pelo exemplo|resolver divergências|promover a colaboração|construir confiança mútua|assumir a responsabilidade|reconhecer conquistas
分派职责|明确期望|赋能团队|提供建设性反馈|以身作则|解决分歧|促进合作|建立相互信任|承担责任|认可成就
تفويض المسؤوليات|تحديد توقعات واضحة|تمكين الفريق|تقديم ملاحظات بنّاءة|القيادة بالقدوة|حل الخلافات|تعزيز التعاون|بناء الثقة المتبادلة|تحمّل المسؤولية|تقدير الإنجازات
ज़िम्मेदारियाँ सौंपना|स्पष्ट अपेक्षाएँ तय करना|टीम को सशक्त बनाना|रचनात्मक प्रतिक्रिया देना|उदाहरण से नेतृत्व करना|मतभेद सुलझाना|सहयोग बढ़ाना|आपसी विश्वास बनाना|जवाबदेही लेना|उपलब्धियों को मान्यता देना
`);
universal('presentations','Presentaciones|Präsentationen|Apresentações|演示与汇报|العروض التقديمية|प्रस्तुतियाँ',`
exponer los objetivos|destacar los resultados clave|aportar contexto|involucrar al público|ilustrar con ejemplos|abordar posibles inquietudes|enfatizar el punto principal|presentar un argumento convincente|invitar a formular preguntas|resumir las conclusiones
die Ziele skizzieren|wichtige Erkenntnisse hervorheben|Kontext liefern|das Publikum einbeziehen|mit Beispielen veranschaulichen|mögliche Bedenken ansprechen|den Hauptpunkt betonen|überzeugend argumentieren|zu Fragen einladen|die Kernaussagen zusammenfassen
apresentar os objetivos|destacar as principais conclusões|fornecer contexto|envolver o público|ilustrar com exemplos|abordar possíveis preocupações|enfatizar o ponto principal|apresentar um argumento convincente|convidar a fazer perguntas|resumir os pontos principais
概述目标|突出主要发现|提供背景|吸引听众参与|用例子说明|回应潜在顾虑|强调重点|提出有说服力的论证|邀请提问|总结要点
عرض الأهداف|إبراز النتائج الرئيسية|تقديم السياق|إشراك الجمهور|التوضيح بالأمثلة|معالجة المخاوف المحتملة|التأكيد على النقطة الرئيسية|طرح حجة مقنعة|دعوة الجمهور لطرح الأسئلة|تلخيص أهم النقاط
उद्देश्यों की रूपरेखा देना|प्रमुख निष्कर्षों पर प्रकाश डालना|संदर्भ देना|श्रोताओं को शामिल करना|उदाहरणों से समझाना|संभावित चिंताओं का समाधान करना|मुख्य बिंदु पर ज़ोर देना|प्रभावशाली तर्क रखना|प्रश्न आमंत्रित करना|मुख्य निष्कर्षों का सार देना
`);
universal('strategy','Pensamiento estratégico|Strategisches Denken|Pensamento estratégico|战略思维|التفكير الاستراتيجي|रणनीतिक सोच',`
ventaja competitiva|alineación estratégica|coste de oportunidad|planificación de escenarios|limitaciones de recursos|evaluar las disyuntivas estratégicas|aprovechar oportunidades emergentes|anticipar cambios en el mercado|alinear los objetivos a largo plazo|reevaluar las prioridades estratégicas
Wettbewerbsvorteil|strategische Ausrichtung|Opportunitätskosten|Szenarioplanung|Ressourcenbeschränkungen|strategische Zielkonflikte abwägen|aufkommende Chancen nutzen|Marktveränderungen antizipieren|langfristige Ziele abstimmen|strategische Prioritäten neu bewerten
vantagem competitiva|alinhamento estratégico|custo de oportunidade|planejamento de cenários|restrições de recursos|avaliar escolhas estratégicas e seus custos|aproveitar oportunidades emergentes|antecipar mudanças de mercado|alinhar objetivos de longo prazo|reavaliar prioridades estratégicas
竞争优势|战略协同|机会成本|情景规划|资源约束|评估战略取舍|利用新兴机遇|预判市场变化|协调长期目标|重新评估战略重点
ميزة تنافسية|مواءمة استراتيجية|تكلفة الفرصة البديلة|تخطيط السيناريوهات|قيود الموارد|تقييم المفاضلات الاستراتيجية|استغلال الفرص الناشئة|توقع تحولات السوق|مواءمة الأهداف طويلة الأجل|إعادة تقييم الأولويات الاستراتيجية
प्रतिस्पर्धात्मक लाभ|रणनीतिक संरेखण|अवसर लागत|परिदृश्य नियोजन|संसाधनों की सीमाएँ|रणनीतिक समझौतों का आकलन करना|उभरते अवसरों का लाभ उठाना|बाज़ार के बदलावों का अनुमान लगाना|दीर्घकालीन लक्ष्यों में तालमेल बैठाना|रणनीतिक प्राथमिकताओं का पुनर्मूल्यांकन करना
`);
universal('evidence','Interpretación de datos|Dateninterpretation|Interpretação de dados|数据解读|تفسير البيانات|डेटा की व्याख्या',`
significación estadística|intervalo de confianza|sesgo de selección|variable de confusión|error de medición|tener en cuenta las variables de confusión|evitar confundir correlación con causalidad|interpretar adecuadamente la incertidumbre|evaluar la solidez de los resultados|distinguir la señal del ruido
statistische Signifikanz|Konfidenzintervall|Selektionsverzerrung|Störvariable|Messfehler|Störvariablen berücksichtigen|Korrelation nicht mit Kausalität verwechseln|Unsicherheit angemessen interpretieren|die Robustheit der Ergebnisse bewerten|Signal von Rauschen unterscheiden
significância estatística|intervalo de confiança|viés de seleção|variável de confusão|erro de medição|considerar fatores de confusão|evitar confundir correlação com causalidade|interpretar a incerteza adequadamente|avaliar a robustez dos resultados|distinguir sinal de ruído
统计显著性|置信区间|选择偏倚|混杂变量|测量误差|考虑混杂因素|避免混淆相关性和因果关系|恰当地解读不确定性|评估研究结果的稳健性|区分信号与噪声
الدلالة الإحصائية|فاصل الثقة|تحيّز الاختيار|متغير مربك|خطأ القياس|مراعاة العوامل المربكة|تجنب الخلط بين الارتباط والسببية|تفسير عدم اليقين بصورة مناسبة|تقييم متانة النتائج|تمييز الإشارة عن الضوضاء
सांख्यिकीय सार्थकता|विश्वास अंतराल|चयन पूर्वाग्रह|भ्रमकारी चर|मापन त्रुटि|भ्रमकारी कारकों को ध्यान में रखना|सहसंबंध को कारण-कार्य संबंध न समझना|अनिश्चितता की उचित व्याख्या करना|निष्कर्षों की मज़बूती का आकलन करना|संकेत को शोर से अलग करना
`);
