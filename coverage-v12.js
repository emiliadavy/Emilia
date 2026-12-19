/* Multilingual course expansion. For existing full courses, retain all cards.
   Other pairs use only individually translated cards, never placeholder translations.
   Aligned indices 0,1,2,7,9; original IDs and progress remain intact. */
const COVERAGE_INDEX=[0,1,2,7,9];
function addCoverage(id,titles,raw){
 const c=COURSE.find(x=>x.id===id);if(!c)throw Error('Missing course '+id);
 const codes=['es','de','pt','zh','ar','hi'],names=titles.split('|'),rows=raw.trim().split('\n').map(r=>r.split('|'));
 if(names.length!==6||rows.length!==6||rows.some(r=>r.length!==5||r.some(x=>!x.trim())))throw Error('Translation alignment '+id);
 c.names={...(c.names||{}),...Object.fromEntries(codes.map((k,j)=>[k,names[j]]))};
 for(let j=0;j<6;j++)for(let i=0;i<5;i++){const card=c.items[COVERAGE_INDEX[i]];if(!card)throw Error('Missing card '+id);card.text[codes[j]]=rows[j][i]}
 c.coverageExpanded=true;
}
addCoverage('breakfast','Desayuno|Frühstück|Café da manhã|早餐|الفطور|नाश्ता',`
huevo|mantequilla|mermelada|zumo|Bebo té por la mañana.
Ei|Butter|Marmelade|Saft|Ich trinke morgens Tee.
ovo|manteiga|geleia|suco|Tomo chá de manhã.
鸡蛋|黄油|果酱|果汁|我早上喝茶。
بيضة|زبدة|مربى|عصير|أشرب الشاي صباحًا.
अंडा|मक्खन|जैम|रस|मैं सुबह चाय पीता/पीती हूँ।
`);
addCoverage('directionsbasic','Indicaciones básicas|Einfache Wegbeschreibung|Direções simples|简单方向|الاتجاهات الأساسية|सरल दिशाएँ',`
izquierda|derecha|recto|dentro|Gira aquí a la derecha.
links|rechts|geradeaus|drinnen|Biege hier rechts ab.
esquerda|direita|em frente|dentro|Vire à direita aqui.
左边|右边|直走|里面|在这里右转。
يسار|يمين|مباشرةً|داخل|انعطف يمينًا هنا.
बाएँ|दाएँ|सीधे|अंदर|यहाँ दाएँ मुड़ें।
`);
addCoverage('shapes','Formas y tamaños|Formen und Größen|Formas e tamanhos|形状和大小|الأشكال والأحجام|आकार और माप',`
círculo|cuadrado|triángulo|largo|Este es un círculo pequeño.
Kreis|Quadrat|Dreieck|lang|Das ist ein kleiner Kreis.
círculo|quadrado|triângulo|comprido|Este é um círculo pequeno.
圆形|正方形|三角形|长|这是一个小圆。
دائرة|مربع|مثلث|طويل|هذه دائرة صغيرة.
वृत्त|वर्ग|त्रिभुज|लंबा|यह एक छोटा वृत्त है।
`);
addCoverage('countries','Países e idiomas|Länder und Sprachen|Países e idiomas|国家与语言|البلدان واللغات|देश और भाषाएँ',`
Italia|Inglaterra|Rusia|italiano|Soy de Francia.
Italien|England|Russland|Italienisch|Ich komme aus Frankreich.
Itália|Inglaterra|Rússia|italiano|Sou da França.
意大利|英格兰|俄罗斯|意大利语|我来自法国。
إيطاليا|إنجلترا|روسيا|الإيطالية|أنا من فرنسا.
इटली|इंग्लैंड|रूस|इतालवी|मैं फ़्रांस से हूँ।
`);
addCoverage('sports','Deportes|Sportarten|Esportes|体育运动|الرياضة|खेल',`
fútbol|tenis|baloncesto|boxeo|Juego al tenis.
Fußball|Tennis|Basketball|Boxen|Ich spiele Tennis.
futebol|tênis|basquete|boxe|Eu jogo tênis.
足球|网球|篮球|拳击|我打网球。
كرة القدم|التنس|كرة السلة|الملاكمة|ألعب التنس.
फ़ुटबॉल|टेनिस|बास्केटबॉल|मुक्केबाज़ी|मैं टेनिस खेलता/खेलती हूँ।
`);
addCoverage('postoffice','En correos|Auf der Post|Nos correios|在邮局|في مكتب البريد|डाकघर में',`
paquete|sobre|sello|¿Cuándo llegará?|Firme aquí, por favor.
Paket|Umschlag|Briefmarke|Wann kommt es an?|Bitte unterschreiben Sie hier.
encomenda|envelope|selo|Quando vai chegar?|Assine aqui, por favor.
包裹|信封|邮票|什么时候到达？|请在这里签字。
طرد|ظرف|طابع بريدي|متى سيصل؟|وقّع هنا من فضلك.
पार्सल|लिफ़ाफ़ा|डाक टिकट|यह कब पहुँचेगा?|कृपया यहाँ हस्ताक्षर करें।
`);
addCoverage('renting','Alquilar una vivienda|Eine Wohnung mieten|Alugar uma casa|租房|استئجار منزل|घर किराए पर लेना',`
alquiler|propietario|fianza|¿Están incluidos los gastos?|Busco un lugar tranquilo.
Miete|Vermieter|Kaution|Sind die Nebenkosten inbegriffen?|Ich suche einen ruhigen Ort.
aluguel|proprietário|depósito caução|As contas estão incluídas?|Estou procurando um lugar tranquilo.
租金|房东|押金|包含水电费吗？|我在找一个安静的地方。
إيجار|مالك العقار|مبلغ التأمين|هل الفواتير مشمولة؟|أبحث عن مكان هادئ.
किराया|मकान मालिक|जमा राशि|क्या बिल शामिल हैं?|मैं एक शांत जगह ढूँढ रहा/रही हूँ।
`);
addCoverage('housework','Tareas domésticas|Hausarbeit|Tarefas domésticas|家务|الأعمال المنزلية|घर के काम',`
lavar los platos|lavar la ropa|barrer el suelo|regar las plantas|Ya he lavado la ropa.
Geschirr spülen|Wäsche waschen|den Boden fegen|die Pflanzen gießen|Ich habe die Wäsche schon gewaschen.
lavar a louça|lavar a roupa|varrer o chão|regar as plantas|Já lavei a roupa.
洗碗|洗衣服|扫地|给植物浇水|我已经洗过衣服了。
غسل الأطباق|غسل الملابس|كنس الأرض|سقي النباتات|لقد غسلت الملابس بالفعل.
बर्तन धोना|कपड़े धोना|फ़र्श बुहारना|पौधों को पानी देना|मैं कपड़े पहले ही धो चुका/चुकी हूँ।
`);
addCoverage('cooking','Instrucciones de cocina|Kochanweisungen|Instruções de cozinha|烹饪步骤|تعليمات الطهي|खाना पकाने के निर्देश',`
cortar en rodajas|picar|hervir|pelar las patatas|Sírvelo caliente.
in Scheiben schneiden|hacken|kochen|die Kartoffeln schälen|Serviere es heiß.
fatiar|picar|ferver|descascar as batatas|Sirva quente.
切片|切碎|煮沸|给土豆去皮|趁热上桌。
تقطيع إلى شرائح|فرم|غلي|تقشير البطاطس|قدّمه ساخنًا.
पतले टुकड़े करना|बारीक काटना|उबालना|आलू छीलना|इसे गरम परोसें।
`);
addCoverage('weekend','Planes de fin de semana|Wochenendpläne|Planos para o fim de semana|周末计划|خطط عطلة نهاية الأسبوع|सप्ताहांत की योजनाएँ',`
hacer senderismo|visitar un museo|hacer un pícnic|¿Te gustaría venir?|Decidámoslo más tarde.
wandern gehen|ein Museum besuchen|ein Picknick machen|Möchtest du mitkommen?|Entscheiden wir später.
fazer uma trilha|visitar um museu|fazer um piquenique|Você gostaria de ir junto?|Vamos decidir depois.
去徒步|参观博物馆|去野餐|你想一起去吗？|我们晚点决定吧。
الذهاب للتنزه سيرًا|زيارة متحف|القيام بنزهة|هل ترغب في الانضمام؟|لنقرر لاحقًا.
पैदल यात्रा पर जाना|संग्रहालय जाना|पिकनिक करना|क्या आप साथ आना चाहेंगे?|चलो बाद में तय करते हैं।
`);
addCoverage('cinema','Cine y entretenimiento|Kino und Unterhaltung|Cinema e entretenimento|电影与娱乐|السينما والترفيه|सिनेमा और मनोरंजन',`
comedia|documental|pantalla|La película empieza a las nueve.|¿Te gustó la película?
Komödie|Dokumentarfilm|Leinwand|Der Film beginnt um neun.|Hat dir der Film gefallen?
comédia|documentário|tela|O filme começa às nove.|Você gostou do filme?
喜剧片|纪录片|银幕|电影九点开始。|你喜欢这部电影吗？
فيلم كوميدي|فيلم وثائقي|شاشة|يبدأ الفيلم في التاسعة.|هل أعجبك الفيلم؟
हास्य फ़िल्म|वृत्तचित्र|पर्दा|फ़िल्म नौ बजे शुरू होती है।|क्या आपको फ़िल्म पसंद आई?
`);
addCoverage('online','Usar internet|Das Internet nutzen|Usar a internet|使用互联网|استخدام الإنترنت|इंटरनेट का उपयोग',`
sitio web|buscador|descargar|La conexión es lenta.|He adjuntado el archivo.
Webseite|Suchmaschine|herunterladen|Die Verbindung ist langsam.|Ich habe die Datei angehängt.
site|mecanismo de busca|baixar|A conexão está lenta.|Anexei o arquivo.
网站|搜索引擎|下载|网络连接很慢。|我已经附上文件。
موقع إلكتروني|محرك بحث|تنزيل|الاتصال بطيء.|أرفقت الملف.
वेबसाइट|खोज इंजन|डाउनलोड करना|कनेक्शन धीमा है।|मैंने फ़ाइल संलग्न कर दी है।
`);
addCoverage('party','Celebraciones|Feiern|Comemorações|庆祝活动|الاحتفالات|उत्सव',`
cumpleaños|regalo|invitación|Gracias por invitarme.|Lo pasamos de maravilla.
Geburtstag|Geschenk|Einladung|Danke für die Einladung.|Wir hatten eine wunderbare Zeit.
aniversário|presente|convite|Obrigado pelo convite.|Nos divertimos muito.
生日|礼物|邀请|谢谢你邀请我。|我们过得很愉快。
عيد ميلاد|هدية|دعوة|شكرًا على دعوتي.|قضينا وقتًا رائعًا.
जन्मदिन|उपहार|निमंत्रण|मुझे बुलाने के लिए धन्यवाद।|हमने बहुत अच्छा समय बिताया।
`);
addCoverage('museum','Museos y cultura|Museen und Kultur|Museus e cultura|博物馆与文化|المتاحف والثقافة|संग्रहालय और संस्कृति',`
exposición|museo|cuadro|¿Ofrecen visitas guiadas?|Este cuadro es precioso.
Ausstellung|Museum|Gemälde|Bieten Sie Führungen an?|Dieses Gemälde ist wunderschön.
exposição|museu|pintura|Vocês oferecem visitas guiadas?|Esta pintura é linda.
展览|博物馆|画作|你们提供导览吗？|这幅画很美。
معرض|متحف|لوحة فنية|هل تقدمون جولات إرشادية؟|هذه اللوحة جميلة.
प्रदर्शनी|संग्रहालय|चित्र|क्या आप निर्देशित भ्रमण कराते हैं?|यह चित्र सुंदर है।
`);
addCoverage('emergency','Pedir ayuda|Um Hilfe bitten|Pedir ajuda|寻求帮助|طلب المساعدة|मदद माँगना',`
¡Socorro!|Necesito ayuda.|He perdido mi bolso.|¿Podría hablar más despacio?|Gracias por su ayuda.
Hilfe!|Ich brauche Hilfe.|Ich habe meine Tasche verloren.|Könnten Sie langsamer sprechen?|Danke für Ihre Hilfe.
Socorro!|Preciso de ajuda.|Perdi minha bolsa.|Poderia falar mais devagar?|Obrigado pela ajuda.
救命！|我需要帮助。|我的包丢了。|您能说慢一点吗？|谢谢您的帮助。
النجدة!|أحتاج إلى مساعدة.|فقدت حقيبتي.|هل يمكنك التحدث ببطء أكثر؟|شكرًا على مساعدتك.
बचाओ!|मुझे सहायता चाहिए।|मेरा बैग खो गया है।|क्या आप थोड़ा धीरे बोल सकते हैं?|आपकी मदद के लिए धन्यवाद।
`);
addCoverage('storytelling','Contar historias|Geschichten erzählen|Contar histórias|讲故事|سرد القصص|कहानी सुनाना',`
al principio|poco después|de repente|Me di cuenta de lo que había pasado.|Nunca lo olvidaré.
zunächst|etwas später|plötzlich|Mir wurde klar, was passiert war.|Ich werde es nie vergessen.
no início|um pouco depois|de repente|Percebi o que tinha acontecido.|Nunca vou esquecer isso.
起初|过了一会儿|突然|我意识到发生了什么。|我永远不会忘记这件事。
في البداية|بعد قليل|فجأة|أدركت ما حدث.|لن أنسى ذلك أبدًا.
शुरू में|थोड़ी देर बाद|अचानक|मुझे एहसास हुआ कि क्या हुआ था।|मैं इसे कभी नहीं भूलूँगा/भूलूँगी।
`);
addCoverage('learning','Estrategias de aprendizaje|Lernstrategien|Estratégias de aprendizagem|学习策略|استراتيجيات التعلم|सीखने की रणनीतियाँ',`
fijar una meta|tomar apuntes|cometer errores|He progresado de forma constante.|La práctica marca la diferencia.
ein Ziel setzen|Notizen machen|Fehler machen|Ich habe stetige Fortschritte gemacht.|Übung macht einen Unterschied.
definir uma meta|fazer anotações|cometer erros|Tenho feito progresso constante.|A prática faz a diferença.
设定目标|记笔记|犯错误|我一直在稳步进步。|练习很有成效。
تحديد هدف|تدوين الملاحظات|ارتكاب الأخطاء|حققت تقدمًا مطردًا.|الممارسة تُحدث فرقًا.
लक्ष्य तय करना|नोट्स लेना|गलतियाँ करना|मैंने लगातार प्रगति की है।|अभ्यास से फ़र्क पड़ता है।
`);
addCoverage('relationships','Relaciones|Beziehungen|Relacionamentos|人际关系|العلاقات|रिश्ते',`
confianza|respeto mutuo|llevarse bien|Deberíamos hablarlo con calma.|Respetemos nuestras diferencias.
Vertrauen|gegenseitiger Respekt|sich gut verstehen|Wir sollten das in Ruhe besprechen.|Respektieren wir unsere Unterschiede.
confiança|respeito mútuo|dar-se bem|Devemos conversar sobre isso.|Vamos respeitar nossas diferenças.
信任|相互尊重|相处融洽|我们应该好好谈谈。|让我们尊重彼此的差异。
ثقة|احترام متبادل|التفاهم مع الآخرين|علينا أن نناقش الأمر بهدوء.|لنحترم اختلافاتنا.
विश्वास|आपसी सम्मान|अच्छी तरह मिलना-जुलना|हमें इस पर बात करनी चाहिए।|आइए अपने मतभेदों का सम्मान करें।
`);
addCoverage('community','Vida comunitaria|Gemeinschaftsleben|Vida comunitária|社区生活|الحياة المجتمعية|सामुदायिक जीवन',`
barrio|comunidad local|voluntario|Todo el mundo es bienvenido.|Podemos cambiar las cosas.
Nachbarschaft|örtliche Gemeinschaft|Freiwilliger|Alle sind willkommen.|Wir können etwas bewirken.
bairro|comunidade local|voluntário|Todos são bem-vindos.|Podemos fazer a diferença.
街区|当地社区|志愿者|欢迎所有人。|我们可以带来改变。
حي|مجتمع محلي|متطوع|الجميع مرحب بهم.|يمكننا إحداث فرق.
पड़ोस|स्थानीय समुदाय|स्वयंसेवक|सभी का स्वागत है।|हम बदलाव ला सकते हैं।
`);
addCoverage('environment','Medio ambiente|Umwelt|Meio ambiente|环境|البيئة|पर्यावरण',`
energía renovable|reciclar residuos|reducir la contaminación|Cada pequeña acción cuenta.|Prefiero las bolsas reutilizables.
erneuerbare Energie|Abfälle recyceln|Umweltverschmutzung reduzieren|Jede kleine Handlung zählt.|Ich bevorzuge wiederverwendbare Taschen.
energia renovável|reciclar resíduos|reduzir a poluição|Cada pequena ação conta.|Prefiro sacolas reutilizáveis.
可再生能源|回收废物|减少污染|每一个小行动都很重要。|我更喜欢可重复使用的袋子。
طاقة متجددة|إعادة تدوير النفايات|الحد من التلوث|كل عمل صغير مهم.|أفضل الأكياس القابلة لإعادة الاستخدام.
नवीकरणीय ऊर्जा|कचरे का पुनर्चक्रण करना|प्रदूषण कम करना|हर छोटा कदम मायने रखता है।|मैं दोबारा इस्तेमाल होने वाले थैले पसंद करता/करती हूँ।
`);
addCoverage('technology','Tecnología cotidiana|Technik im Alltag|Tecnologia no dia a dia|日常科技|التكنولوجيا في الحياة اليومية|रोज़मर्रा की तकनीक',`
actualizar el software|herramientas digitales|ajustes de privacidad|Necesito restablecer mi contraseña.|Intento pasar menos tiempo conectado.
Software aktualisieren|digitale Werkzeuge|Datenschutzeinstellungen|Ich muss mein Passwort zurücksetzen.|Ich versuche, weniger Zeit online zu verbringen.
atualizar o software|ferramentas digitais|configurações de privacidade|Preciso redefinir minha senha.|Estou tentando passar menos tempo online.
更新软件|数字工具|隐私设置|我需要重置密码。|我在努力减少上网时间。
تحديث البرامج|أدوات رقمية|إعدادات الخصوصية|أحتاج إلى إعادة تعيين كلمة المرور.|أحاول قضاء وقت أقل على الإنترنت.
सॉफ़्टवेयर अपडेट करना|डिजिटल उपकरण|गोपनीयता सेटिंग्स|मुझे अपना पासवर्ड रीसेट करना है।|मैं ऑनलाइन कम समय बिताने की कोशिश कर रहा/रही हूँ।
`);
addCoverage('socialmedia','Redes sociales|Soziale Medien|Redes sociais|社交媒体|وسائل التواصل الاجتماعي|सोशल मीडिया',`
feed de redes sociales|seguidores|compartir una publicación|No todo lo que hay en internet es fiable.|La publicación se hizo viral.
Social-Media-Feed|Follower|einen Beitrag teilen|Nicht alles im Internet ist zuverlässig.|Der Beitrag ging viral.
feed de notícias|seguidores|compartilhar uma publicação|Nem tudo na internet é confiável.|A publicação viralizou.
社交动态|关注者|分享帖子|网上的信息并非都可靠。|这篇帖子走红了。
خلاصة المنشورات|متابعون|مشاركة منشور|ليس كل ما على الإنترنت موثوقًا.|انتشر المنشور على نطاق واسع.
सोशल मीडिया फ़ीड|फ़ॉलोअर|पोस्ट साझा करना|ऑनलाइन हर चीज़ विश्वसनीय नहीं है।|पोस्ट वायरल हो गई।
`);
addCoverage('shoppingonline','Compras por internet|Online-Einkaufen|Compras online|网购|التسوق عبر الإنترنت|ऑनलाइन ख़रीदारी',`
confirmación del pedido|dirección de entrega|política de devoluciones|El artículo llegó dañado.|La entrega llegó a tiempo.
Bestellbestätigung|Lieferadresse|Rückgabebedingungen|Der Artikel kam beschädigt an.|Die Lieferung war pünktlich.
confirmação do pedido|endereço de entrega|política de devolução|O item chegou danificado.|A entrega chegou no prazo.
订单确认|收货地址|退货政策|商品送到时已经损坏。|货物按时送达。
تأكيد الطلب|عنوان التسليم|سياسة الإرجاع|وصل المنتج تالفًا.|تم التسليم في الموعد المحدد.
ऑर्डर की पुष्टि|डिलीवरी का पता|वापसी की नीति|सामान क्षतिग्रस्त पहुँचा।|डिलीवरी समय पर हुई।
`);
addCoverage('housing','Vivir en un lugar nuevo|An einem neuen Ort leben|Morar em um lugar novo|在新的地方生活|العيش في مكان جديد|नई जगह पर रहना',`
adaptarse|mudarse|servicios locales|El barrio es tranquilo.|Me siento como en casa.
sich einleben|umziehen|örtliche Einrichtungen|Die Nachbarschaft ist ruhig.|Ich fühle mich hier zu Hause.
adaptar-se|mudar de casa|serviços locais|O bairro é tranquilo.|Sinto-me em casa aqui.
安顿下来|搬家|当地设施|这个街区很安静。|我在这里有家的感觉。
التأقلم|الانتقال إلى منزل آخر|المرافق المحلية|الحي هادئ.|أشعر هنا وكأنني في بيتي.
बस जाना|घर बदलना|स्थानीय सुविधाएँ|पड़ोस शांत है।|मुझे यहाँ घर जैसा महसूस होता है।
`);
addCoverage('complaints','Presentar una queja|Sich beschweren|Fazer uma reclamação|投诉|تقديم شكوى|शिकायत करना',`
inaceptable|molestia|resolver un problema|¿Podría investigar esto?|Gracias por resolver el problema.
inakzeptabel|Unannehmlichkeit|ein Problem lösen|Könnten Sie das überprüfen?|Vielen Dank für die Lösung des Problems.
inaceitável|transtorno|resolver um problema|Você poderia verificar isso?|Obrigado por resolver o problema.
不可接受|不便|解决问题|您能调查一下吗？|感谢您解决这个问题。
غير مقبول|إزعاج|حل مشكلة|هل يمكنك النظر في هذا الأمر؟|شكرًا على حل المشكلة.
अस्वीकार्य|असुविधा|समस्या सुलझाना|क्या आप इसकी जाँच कर सकते हैं?|समस्या सुलझाने के लिए धन्यवाद।
`);
addCoverage('news','Noticias y actualidad|Nachrichten und Aktuelles|Notícias e atualidades|新闻时事|الأخبار والشؤون الراهنة|समाचार और समसामयिक घटनाएँ',`
titular|reportaje|fuente fiable|Los hechos aún no están claros.|Distintos medios informan de detalles diferentes.
Schlagzeile|Nachrichtenbericht|zuverlässige Quelle|Die Fakten sind noch unklar.|Verschiedene Medien berichten unterschiedliche Details.
manchete|reportagem|fonte confiável|Os fatos ainda não estão claros.|Diferentes veículos relatam detalhes diferentes.
新闻标题|新闻报道|可靠来源|事实仍不清楚。|不同媒体报道的细节不同。
عنوان رئيسي|تقرير إخباري|مصدر موثوق|الحقائق لا تزال غير واضحة.|تنقل وسائل الإعلام المختلفة تفاصيل متباينة.
सुर्ख़ी|समाचार रिपोर्ट|विश्वसनीय स्रोत|तथ्य अभी स्पष्ट नहीं हैं।|अलग-अलग मीडिया अलग विवरण देते हैं।
`);
addCoverage('media','Medios y pódcast|Medien und Podcasts|Mídia e podcasts|媒体与播客|الإعلام والبودكاست|मीडिया और पॉडकास्ट',`
episodio|entrevista|presentador|Estoy suscrito a varios pódcast.|Te lo recomendaría.
Folge|Interview|Moderator|Ich habe mehrere Podcasts abonniert.|Ich würde es dir empfehlen.
episódio|entrevista|apresentador|Assino vários podcasts.|Eu recomendaria para você.
一集|访谈|主持人|我订阅了几个播客。|我会向你推荐它。
حلقة|مقابلة|مقدم|أشترك في عدة برامج بودكاست.|أنصحك به.
एपिसोड|साक्षात्कार|प्रस्तुतकर्ता|मैं कई पॉडकास्ट की सदस्यता लेता/लेती हूँ।|मैं आपको इसकी सलाह दूँगा/दूँगी।
`);
addCoverage('fitness','Forma física|Fitness und Sport|Condicionamento físico|健身与运动|اللياقة البدنية|फ़िटनेस और खेल',`
calentar|enfriar después del ejercicio|entrenamiento|Prefiero entrenar al aire libre.|La constancia es importante.
sich aufwärmen|sich abkühlen|Trainingseinheit|Ich trainiere lieber im Freien.|Regelmäßigkeit ist wichtig.
aquecer|desaquecer|treino|Prefiro treinar ao ar livre.|A constância é importante.
热身|放松运动|锻炼|我更喜欢在户外训练。|坚持很重要。
الإحماء|التهدئة بعد التمرين|تمرين رياضي|أفضل التدريب في الهواء الطلق.|الاستمرارية مهمة.
वार्म-अप करना|व्यायाम के बाद शरीर को शांत करना|कसरत|मैं बाहर प्रशिक्षण करना पसंद करता/करती हूँ।|नियमितता महत्वपूर्ण है।
`);
addCoverage('emotions','Gestionar emociones|Mit Gefühlen umgehen|Gerenciar emoções|管理情绪|إدارة المشاعر|भावनाओं को सँभालना',`
agobiado|aliviado|decepcionado|Está bien pedir ayuda.|Ahora me siento mucho mejor.
überfordert|erleichtert|enttäuscht|Es ist in Ordnung, um Hilfe zu bitten.|Jetzt fühle ich mich viel besser.
sobrecarregado|aliviado|decepcionado|Não há problema em pedir ajuda.|Agora me sinto muito melhor.
不堪重负|如释重负|失望|寻求帮助是可以的。|我现在感觉好多了。
مثقل بالأعباء|مرتاح|محبط|لا بأس بطلب المساعدة.|أشعر بتحسن كبير الآن.
अभिभूत|राहत महसूस करना|निराश|मदद माँगना ठीक है।|अब मुझे बहुत बेहतर लग रहा है।
`);
addCoverage('educationfuture','Planes de estudio|Bildungspläne|Planos de estudos|教育规划|خطط التعليم|शिक्षा की योजनाएँ',`
solicitar plaza en un curso|tasas de matrícula|estudios a tiempo parcial|El plazo termina el mes que viene.|Primero necesito mejorar mi inglés.
sich für einen Kurs bewerben|Studiengebühren|Teilzeitstudium|Die Frist endet nächsten Monat.|Ich muss zuerst mein Englisch verbessern.
candidatar-se a um curso|mensalidades|estudos em tempo parcial|O prazo termina no próximo mês.|Preciso melhorar meu inglês primeiro.
申请课程|学费|非全日制学习|截止日期是下个月。|我需要先提高英语水平。
التقدم لدورة|رسوم دراسية|دراسة بدوام جزئي|الموعد النهائي الشهر المقبل.|أحتاج إلى تحسين لغتي الإنجليزية أولًا.
पाठ्यक्रम के लिए आवेदन करना|शिक्षण शुल्क|अंशकालिक पढ़ाई|अंतिम तारीख अगले महीने है।|मुझे पहले अपनी अंग्रेज़ी सुधारनी है।
`);
addCoverage('cultural','Diferencias culturales|Kulturelle Unterschiede|Diferenças culturais|文化差异|الاختلافات الثقافية|सांस्कृतिक अंतर',`
costumbre|tradición|norma social|Fue una experiencia nueva para mí.|Podemos aprender unos de otros.
Brauch|Tradition|soziale Norm|Das war eine neue Erfahrung für mich.|Wir können voneinander lernen.
costume|tradição|norma social|Foi uma experiência nova para mim.|Podemos aprender uns com os outros.
习俗|传统|社会规范|这对我来说是一次新的体验。|我们可以互相学习。
عادة|تقليد|معيار اجتماعي|كانت تجربة جديدة بالنسبة لي.|يمكننا التعلم من بعضنا البعض.
रीति-रिवाज|परंपरा|सामाजिक मानदंड|यह मेरे लिए एक नया अनुभव था।|हम एक-दूसरे से सीख सकते हैं।
`);
addCoverage('travelproblems','Incidencias de viaje|Reiseprobleme|Contratempos de viagem|旅行中的问题|مشكلات السفر|यात्रा की समस्याएँ',`
vuelo cancelado|equipaje perdido|conexión perdida|¿Dónde puedo denunciar la pérdida de equipaje?|Tengo derecho a recibir información.
annullierter Flug|verlorenes Gepäck|verpasster Anschluss|Wo kann ich verlorenes Gepäck melden?|Ich habe Anspruch auf Informationen.
voo cancelado|bagagem extraviada|conexão perdida|Onde posso comunicar o extravio da bagagem?|Tenho direito à informação.
航班取消|行李丢失|错过转乘|我在哪里可以报失行李？|我有权获得信息。
رحلة ملغاة|أمتعة مفقودة|فوات رحلة الربط|أين يمكنني الإبلاغ عن فقدان الأمتعة؟|يحق لي الحصول على المعلومات.
रद्द उड़ान|खोया हुआ सामान|छूटी हुई कनेक्टिंग उड़ान|मैं खोए हुए सामान की रिपोर्ट कहाँ कर सकता/सकती हूँ?|मुझे जानकारी पाने का अधिकार है।
`);
addCoverage('foodculture','Cultura gastronómica|Esskultur|Cultura gastronômica|饮食文化|ثقافة الطعام|खान-पान की संस्कृति',`
especialidad local|receta tradicional|ingredientes de temporada|Sabe distinto de lo que esperaba.|Me gustaría aprender a prepararlo.
regionale Spezialität|traditionelles Rezept|saisonale Zutaten|Es schmeckt anders als erwartet.|Ich würde gern lernen, wie man es zubereitet.
especialidade local|receita tradicional|ingredientes da estação|O sabor é diferente do que eu esperava.|Gostaria de aprender a preparar isso.
当地特色菜|传统食谱|时令食材|味道与我预期的不同。|我想学习怎么做这道菜。
طبق محلي مميز|وصفة تقليدية|مكونات موسمية|طعمه مختلف عما توقعت.|أود أن أتعلم كيفية إعداده.
स्थानीय विशेष व्यंजन|पारंपरिक रेसिपी|मौसमी सामग्री|इसका स्वाद मेरी अपेक्षा से अलग है।|मैं इसे बनाना सीखना चाहता/चाहती हूँ।
`);
addCoverage('personalfinance','Presupuesto cotidiano|Alltagsbudget|Orçamento pessoal|日常预算|الميزانية اليومية|रोज़मर्रा का बजट',`
gastos mensuales|ingresos|presupuesto familiar|Necesito comparar precios.|Es importante leer las condiciones.
monatliche Ausgaben|Einkommen|Haushaltsbudget|Ich muss Preise vergleichen.|Es ist wichtig, die Bedingungen zu lesen.
despesas mensais|renda|orçamento doméstico|Preciso comparar preços.|É importante ler os termos.
每月开支|收入|家庭预算|我需要比较价格。|阅读条款很重要。
نفقات شهرية|دخل|ميزانية الأسرة|أحتاج إلى مقارنة الأسعار.|من المهم قراءة الشروط.
मासिक ख़र्च|आय|घरेलू बजट|मुझे कीमतों की तुलना करनी है।|शर्तें पढ़ना महत्वपूर्ण है।
`);
addCoverage('remote','Trabajo remoto|Remote-Arbeit|Trabalho remoto|远程办公|العمل عن بُعد|दूरस्थ कार्य',`
horario flexible|equipo multidisciplinar|espacio de trabajo virtual|documentar decisiones|equilibrar autonomía y apoyo
flexible Arbeitszeiten|funktionsübergreifendes Team|virtueller Arbeitsplatz|Entscheidungen dokumentieren|Autonomie und Unterstützung ausbalancieren
horário flexível|equipe multifuncional|espaço de trabalho virtual|documentar decisões|equilibrar autonomia e apoio
弹性工作时间|跨职能团队|虚拟工作空间|记录决策|平衡自主权与支持
جدول عمل مرن|فريق متعدد الوظائف|مساحة عمل افتراضية|توثيق القرارات|الموازنة بين الاستقلالية والدعم
लचीली कार्य-सारणी|बहु-विभागीय टीम|वर्चुअल कार्यस्थल|निर्णयों का दस्तावेज़ बनाना|स्वायत्तता और सहयोग में संतुलन रखना
`);
addCoverage('sustainability','Desarrollo sostenible|Nachhaltige Entwicklung|Desenvolvimento sustentável|可持续发展|التنمية المستدامة|सतत विकास',`
huella de carbono|economía circular|eficiencia de recursos|cumplir los objetivos de sostenibilidad|encontrar un equilibrio
CO₂-Fußabdruck|Kreislaufwirtschaft|Ressourceneffizienz|Nachhaltigkeitsziele erreichen|einen Ausgleich finden
pegada de carbono|economia circular|eficiência no uso de recursos|atingir metas de sustentabilidade|encontrar um equilíbrio
碳足迹|循环经济|资源效率|实现可持续发展目标|取得平衡
البصمة الكربونية|الاقتصاد الدائري|كفاءة استخدام الموارد|تحقيق أهداف الاستدامة|تحقيق التوازن
कार्बन पदचिह्न|चक्रीय अर्थव्यवस्था|संसाधन दक्षता|स्थिरता के लक्ष्य प्राप्त करना|संतुलन साधना
`);
addCoverage('digitalrights','Privacidad digital|Digitaler Datenschutz|Privacidade digital|数字隐私|الخصوصية الرقمية|डिजिटल गोपनीयता',`
datos personales|consentimiento informado|violación de datos|divulgar las prácticas de recopilación de datos|revocar el acceso
personenbezogene Daten|informierte Einwilligung|Datenschutzverletzung|Praktiken der Datenerhebung offenlegen|Zugriff widerrufen
dados pessoais|consentimento informado|vazamento de dados|divulgar práticas de coleta de dados|revogar o acesso
个人数据|知情同意|数据泄露|公开数据收集方式|撤销访问权限
بيانات شخصية|موافقة مستنيرة|خرق البيانات|الإفصاح عن ممارسات جمع البيانات|إلغاء صلاحية الوصول
व्यक्तिगत डेटा|सूचित सहमति|डेटा उल्लंघन|डेटा संग्रह की प्रक्रियाएँ बताना|पहुँच की अनुमति वापस लेना
`);
addCoverage('marketing','Marketing y marca|Marketing und Markenbildung|Marketing e marca|市场营销与品牌|التسويق والعلامة التجارية|विपणन और ब्रांडिंग',`
reconocimiento de marca|público objetivo|propuesta de valor|lanzar una campaña|fidelizar a los clientes existentes
Markenbekanntheit|Zielgruppe|Wertversprechen|eine Kampagne starten|bestehende Kunden halten
reconhecimento de marca|público-alvo|proposta de valor|lançar uma campanha|reter clientes existentes
品牌知名度|目标受众|价值主张|发起营销活动|留住现有客户
الوعي بالعلامة التجارية|الجمهور المستهدف|عرض القيمة|إطلاق حملة|الاحتفاظ بالعملاء الحاليين
ब्रांड जागरूकता|लक्षित दर्शक|मूल्य प्रस्ताव|अभियान शुरू करना|मौजूदा ग्राहकों को बनाए रखना
`);
addCoverage('logistics','Logística y cadenas de suministro|Logistik und Lieferketten|Logística e cadeias de suprimentos|物流与供应链|الخدمات اللوجستية وسلاسل التوريد|लॉजिस्टिक्स और आपूर्ति शृंखलाएँ',`
plazo de entrega|rotación de inventario|costes de transporte|reducir el exceso de existencias|supervisar el estado del envío
Lieferzeit|Lagerumschlag|Frachtkosten|übermäßige Lagerbestände reduzieren|Sendungsstatus überwachen
prazo de entrega|giro de estoque|custos de frete|reduzir o excesso de estoque|monitorar o status da remessa
交货周期|库存周转率|货运成本|减少过剩库存|跟踪货运状态
مهلة التسليم|دوران المخزون|تكاليف الشحن|تقليل المخزون الزائد|متابعة حالة الشحنة
लीड टाइम|इन्वेंटरी टर्नओवर|माल ढुलाई लागत|अतिरिक्त स्टॉक कम करना|शिपमेंट की स्थिति पर नज़र रखना
`);
addCoverage('conflict','Resolución de conflictos|Konfliktlösung|Resolução de conflitos|解决冲突|حل النزاعات|संघर्ष समाधान',`
reconocer las preocupaciones|buscar puntos en común|reducir la tensión|reformular el desacuerdo|restablecer la confianza
Bedenken anerkennen|Gemeinsamkeiten suchen|Spannungen abbauen|die Meinungsverschiedenheit neu einordnen|Vertrauen wiederherstellen
reconhecer preocupações|buscar pontos em comum|reduzir a tensão|reformular a divergência|restabelecer a confiança
认可对方的顾虑|寻找共同点|缓和紧张关系|重新界定分歧|重建信任
الإقرار بالمخاوف|البحث عن أرضية مشتركة|تهدئة التوتر|إعادة صياغة الخلاف|استعادة الثقة
चिंताओं को स्वीकार करना|साझा आधार तलाशना|तनाव कम करना|मतभेद को नए नज़रिये से प्रस्तुत करना|विश्वास बहाल करना
`);
addCoverage('publicspeaking','Hablar en público|Öffentliches Reden|Falar em público|公开演讲|التحدث أمام الجمهور|सार्वजनिक भाषण',`
expresar ideas con claridad|estructurar un argumento|mantener el contacto visual|responder espontáneamente|terminar con un mensaje claro
Gedanken klar ausdrücken|ein Argument strukturieren|Blickkontakt halten|spontan antworten|mit einer klaren Botschaft abschließen
expressar ideias com clareza|estruturar um argumento|manter contato visual|responder espontaneamente|terminar com uma mensagem clara
清晰地表达观点|组织论点|保持眼神交流|即兴回应|以明确的信息结束
التعبير عن الأفكار بوضوح|تنظيم الحجة|الحفاظ على التواصل البصري|الرد بعفوية|الاختتام برسالة واضحة
विचार स्पष्ट रूप से व्यक्त करना|तर्क को व्यवस्थित करना|नज़र मिलाए रखना|स्वतः उत्तर देना|स्पष्ट संदेश के साथ समाप्त करना
`);
addCoverage('innovation','Innovación|Innovation|Inovação|创新|الابتكار|नवाचार',`
abordar necesidades no satisfechas|poner a prueba supuestos|desarrollar un prototipo|evaluar la viabilidad|aprender del fracaso
ungedeckte Bedürfnisse angehen|Annahmen überprüfen|einen Prototyp entwickeln|Machbarkeit bewerten|aus Misserfolgen lernen
atender necessidades não satisfeitas|testar hipóteses|desenvolver um protótipo|avaliar a viabilidade|aprender com o fracasso
解决未满足的需求|检验假设|开发原型|评估可行性|从失败中学习
تلبية الاحتياجات غير الملباة|اختبار الافتراضات|تطوير نموذج أولي|تقييم الجدوى|التعلم من الفشل
अधूरी ज़रूरतों पर ध्यान देना|मान्यताओं की जाँच करना|प्रोटोटाइप विकसित करना|व्यवहार्यता का आकलन करना|असफलता से सीखना
`);
addCoverage('globalisation','Globalización|Globalisierung|Globalização|全球化|العولمة|वैश्वीकरण',`
comercio internacional|integración económica|cadenas mundiales de suministro|movilidad laboral|gestionar la interdependencia
internationaler Handel|wirtschaftliche Integration|globale Lieferketten|Arbeitskräftemobilität|wechselseitige Abhängigkeit steuern
comércio internacional|integração econômica|cadeias globais de suprimentos|mobilidade da mão de obra|gerenciar a interdependência
国际贸易|经济一体化|全球供应链|劳动力流动|管理相互依赖
التجارة الدولية|التكامل الاقتصادي|سلاسل التوريد العالمية|تنقل العمالة|إدارة الاعتماد المتبادل
अंतरराष्ट्रीय व्यापार|आर्थिक एकीकरण|वैश्विक आपूर्ति शृंखलाएँ|श्रम गतिशीलता|परस्पर निर्भरता का प्रबंधन करना
`);
addCoverage('educationpolicy','Sistemas educativos|Bildungssysteme|Sistemas educacionais|教育体系|أنظمة التعليم|शिक्षा प्रणालियाँ',`
desarrollo curricular|métodos de evaluación|igualdad de acceso|adaptar los métodos de enseñanza|fomentar el aprendizaje autónomo
Lehrplanentwicklung|Bewertungsmethoden|gleichberechtigter Zugang|Unterrichtsmethoden anpassen|selbstständiges Lernen fördern
desenvolvimento curricular|métodos de avaliação|igualdade de acesso|adaptar métodos de ensino|apoiar a aprendizagem independente
课程开发|评估方法|平等获得教育|调整教学方法|支持自主学习
تطوير المناهج|أساليب التقييم|تكافؤ فرص الوصول|تكييف أساليب التدريس|دعم التعلم المستقل
पाठ्यक्रम विकास|मूल्यांकन विधियाँ|समान पहुँच|शिक्षण पद्धतियों को अनुकूलित करना|स्वतंत्र सीखने का समर्थन करना
`);
addCoverage('science','Ciencia e investigación|Wissenschaft und Forschung|Ciência e pesquisa|科学与研究|العلم والبحث|विज्ञान और शोध',`
hipótesis de investigación|realizar un experimento|tamaño de la muestra|extraer una conclusión|evitar sesgos
Forschungshypothese|ein Experiment durchführen|Stichprobengröße|eine Schlussfolgerung ziehen|Verzerrungen vermeiden
hipótese de pesquisa|realizar um experimento|tamanho da amostra|tirar uma conclusão|evitar vieses
研究假设|进行实验|样本量|得出结论|避免偏差
فرضية بحثية|إجراء تجربة|حجم العينة|استخلاص نتيجة|تجنب التحيز
शोध परिकल्पना|प्रयोग करना|नमूने का आकार|निष्कर्ष निकालना|पक्षपात से बचना
`);
addCoverage('urban','Urbanismo|Stadtplanung|Planejamento urbano|城市规划|التخطيط الحضري|शहरी नियोजन',`
expansión urbana|vivienda asequible|infraestructura pública|reducir la dependencia del automóvil|promover el uso mixto del suelo
Zersiedelung|bezahlbarer Wohnraum|öffentliche Infrastruktur|Autoabhängigkeit verringern|gemischte Nutzung fördern
expansão urbana|moradia acessível|infraestrutura pública|reduzir a dependência do carro|promover usos mistos
城市蔓延|可负担住房|公共基础设施|减少对汽车的依赖|促进混合用途开发
الزحف العمراني|سكن ميسور التكلفة|البنية التحتية العامة|تقليل الاعتماد على السيارات|تشجيع التطوير متعدد الاستخدامات
शहरी फैलाव|किफ़ायती आवास|सार्वजनिक बुनियादी ढाँचा|कार पर निर्भरता घटाना|मिश्रित उपयोग वाले विकास को बढ़ावा देना
`);
addCoverage('media literacy','Alfabetización mediática|Medienkompetenz|Alfabetização midiática|媒介素养|التربية الإعلامية|मीडिया साक्षरता',`
información errónea|verificar una afirmación|sesgo editorial|consultar varias fuentes|evaluar la experiencia del autor
Fehlinformation|eine Behauptung überprüfen|redaktionelle Voreingenommenheit|mehrere Quellen konsultieren|die Fachkenntnis des Autors bewerten
informação falsa|verificar uma afirmação|viés editorial|consultar várias fontes|avaliar a experiência do autor
错误信息|核实说法|编辑偏见|查阅多个来源|评估作者的专业知识
معلومات مضللة|التحقق من ادعاء|تحيز تحريري|الرجوع إلى مصادر متعددة|تقييم خبرة المؤلف
गलत जानकारी|दावे की पुष्टि करना|संपादकीय पक्षपात|कई स्रोतों से जानकारी लेना|लेखक की विशेषज्ञता का मूल्यांकन करना
`);
addCoverage('careerchange','Transiciones profesionales|Berufliche Neuorientierung|Transições de carreira|职业转型|التحول المهني|करियर परिवर्तन',`
competencias transferibles|desarrollo profesional|progresión profesional|destacar logros|buscar una nueva oportunidad
übertragbare Kompetenzen|berufliche Weiterbildung|Karriereentwicklung|Erfolge hervorheben|eine neue Chance verfolgen
competências transferíveis|desenvolvimento profissional|progressão na carreira|destacar conquistas|buscar uma nova oportunidade
可迁移技能|职业发展|职业晋升|突出成就|寻求新的机会
مهارات قابلة للنقل|تطوير مهني|تقدم وظيفي|إبراز الإنجازات|السعي وراء فرصة جديدة
हस्तांतरणीय कौशल|पेशेवर विकास|करियर में प्रगति|उपलब्धियों को उजागर करना|नया अवसर तलाशना
`);
addCoverage('financebusiness','Rendimiento empresarial|Unternehmensleistung|Desempenho empresarial|企业绩效|أداء الأعمال|व्यावसायिक प्रदर्शन',`
crecimiento de ingresos|gastos operativos|margen de beneficio|comparar resultados reales y previstos|identificar los factores de coste
Umsatzwachstum|Betriebsausgaben|Gewinnmarge|Ist- und Prognoseergebnisse vergleichen|Kostentreiber identifizieren
crescimento da receita|despesas operacionais|margem de lucro|comparar resultados reais e previstos|identificar os fatores de custo
收入增长|运营费用|利润率|比较实际和预测结果|识别成本驱动因素
نمو الإيرادات|المصروفات التشغيلية|هامش الربح|مقارنة النتائج الفعلية والمتوقعة|تحديد محركات التكلفة
राजस्व वृद्धि|परिचालन व्यय|लाभ मार्जिन|वास्तविक और अनुमानित परिणामों की तुलना करना|लागत के कारकों की पहचान करना
`);
addCoverage('projectmanagement','Gestión de proyectos|Projektmanagement|Gestão de projetos|项目管理|إدارة المشاريع|परियोजना प्रबंधन',`
alcance del proyecto|hito|parte interesada|mitigar los riesgos del proyecto|evaluar los resultados del proyecto
Projektumfang|Meilenstein|Interessengruppe|Projektrisiken mindern|Projektergebnisse bewerten
escopo do projeto|marco|parte interessada|mitigar riscos do projeto|avaliar os resultados do projeto
项目范围|里程碑|利益相关者|降低项目风险|评估项目成果
نطاق المشروع|مرحلة رئيسية|صاحب مصلحة|الحد من مخاطر المشروع|تقييم نتائج المشروع
परियोजना का दायरा|मील का पत्थर|हितधारक|परियोजना के जोखिम कम करना|परियोजना परिणामों का मूल्यांकन करना
`);
addCoverage('humanresources','Recursos humanos|Personalwesen|Recursos humanos|人力资源|الموارد البشرية|मानव संसाधन',`
proceso de contratación|compromiso de los empleados|evaluación del desempeño|identificar necesidades de desarrollo|crear un entorno laboral inclusivo
Einstellungsverfahren|Mitarbeiterengagement|Leistungsbeurteilung|Entwicklungsbedarf ermitteln|einen inklusiven Arbeitsplatz schaffen
processo de recrutamento|engajamento dos funcionários|avaliação de desempenho|identificar necessidades de desenvolvimento|criar um ambiente de trabalho inclusivo
招聘流程|员工敬业度|绩效评估|识别发展需求|创建包容的工作环境
عملية التوظيف|اندماج الموظفين|تقييم الأداء|تحديد احتياجات التطوير|إنشاء بيئة عمل شاملة
भर्ती प्रक्रिया|कर्मचारी जुड़ाव|प्रदर्शन समीक्षा|विकास की आवश्यकताओं की पहचान करना|समावेशी कार्यस्थल बनाना
`);
addCoverage('artdesign','Arte y diseño|Kunst und Design|Arte e design|艺术与设计|الفن والتصميم|कला और डिज़ाइन',`
atractivo estético|identidad visual|principios de diseño|transmitir un mensaje visualmente|desarrollar un estilo propio
ästhetische Wirkung|visuelle Identität|Gestaltungsprinzipien|eine Botschaft visuell vermitteln|einen eigenen Stil entwickeln
apelo estético|identidade visual|princípios de design|transmitir uma mensagem visualmente|desenvolver um estilo distinto
审美吸引力|视觉识别|设计原则|通过视觉传达信息|形成独特风格
جاذبية جمالية|هوية بصرية|مبادئ التصميم|نقل رسالة بصريًا|تطوير أسلوب مميز
सौंदर्य आकर्षण|दृश्य पहचान|डिज़ाइन के सिद्धांत|दृश्य रूप से संदेश देना|विशिष्ट शैली विकसित करना
`);
addCoverage('literature','Análisis literario|Literaturanalyse|Análise literária|文学分析|التحليل الأدبي|साहित्यिक विश्लेषण',`
perspectiva narrativa|desarrollo de personajes|tema subyacente|identificar motivos recurrentes|fundamentar una interpretación
Erzählperspektive|Figurenentwicklung|zugrunde liegendes Thema|wiederkehrende Motive erkennen|eine Interpretation begründen
perspectiva narrativa|desenvolvimento de personagens|tema subjacente|identificar motivos recorrentes|fundamentar uma interpretação
叙事视角|人物发展|深层主题|识别反复出现的主题元素|为解读提供依据
منظور سردي|تطور الشخصيات|موضوع ضمني|تحديد العناصر المتكررة|دعم تفسير أدبي
कथात्मक दृष्टिकोण|पात्र विकास|अंतर्निहित विषय|बार-बार आने वाले रूपकों की पहचान करना|व्याख्या का समर्थन करना
`);
addCoverage('psychology','Psicología y comportamiento|Psychologie und Verhalten|Psicologia e comportamento|心理学与行为|علم النفس والسلوك|मनोविज्ञान और व्यवहार',`
sesgo cognitivo|toma de decisiones|influencia social|desarrollar la autoconciencia|reflexionar sobre experiencias pasadas
kognitive Verzerrung|Entscheidungsfindung|sozialer Einfluss|Selbstwahrnehmung entwickeln|über frühere Erfahrungen nachdenken
viés cognitivo|tomada de decisões|influência social|desenvolver a autoconsciência|refletir sobre experiências passadas
认知偏差|决策|社会影响|培养自我意识|反思过去的经历
تحيز معرفي|اتخاذ القرارات|تأثير اجتماعي|تنمية الوعي الذاتي|التأمل في التجارب السابقة
संज्ञानात्मक पक्षपात|निर्णय लेना|सामाजिक प्रभाव|आत्म-जागरूकता विकसित करना|पिछले अनुभवों पर विचार करना
`);
addCoverage('rhetoric','Retórica y persuasión|Rhetorik und Überzeugung|Retórica e persuasão|修辞与说服|البلاغة والإقناع|वाक्पटुता और मनाना',`
fundamentar una afirmación|anticipar contraargumentos|conceder un punto válido|articular una postura matizada|extraer una inferencia convincente
eine Behauptung untermauern|Gegenargumente antizipieren|einen berechtigten Einwand anerkennen|eine differenzierte Position formulieren|einen überzeugenden Schluss ziehen
fundamentar uma afirmação|antecipar contra-argumentos|reconhecer um argumento válido|articular uma posição matizada|extrair uma inferência convincente
为论断提供依据|预判反驳|承认合理的观点|表达有细微差别的立场|得出有说服力的推论
دعم تأكيد بالأدلة|توقع الحجج المضادة|الإقرار بنقطة وجيهة|صياغة موقف دقيق|استخلاص استنتاج مقنع
दावे को प्रमाणित करना|प्रतितर्कों का पूर्वानुमान लगाना|वैध तर्क स्वीकार करना|सूक्ष्म दृष्टिकोण व्यक्त करना|ठोस निष्कर्ष निकालना
`);
addCoverage('academicwriting','Escritura académica|Wissenschaftliches Schreiben|Escrita acadêmica|学术写作|الكتابة الأكاديمية|अकादमिक लेखन',`
formular una pregunta de investigación|sintetizar la bibliografía existente|identificar una laguna de conocimiento|evitar generalizaciones injustificadas|esbozar las implicaciones para futuras investigaciones
eine Forschungsfrage formulieren|vorhandene Literatur synthetisieren|eine Wissenslücke identifizieren|unbegründete Verallgemeinerungen vermeiden|Implikationen für künftige Forschung skizzieren
formular uma pergunta de pesquisa|sintetizar a literatura existente|identificar uma lacuna de conhecimento|evitar generalizações injustificadas|delinear implicações para pesquisas futuras
提出研究问题|综合现有文献|确定知识空白|避免无根据的泛化|概述对未来研究的启示
صياغة سؤال بحثي|توليف الأدبيات القائمة|تحديد فجوة معرفية|تجنب التعميمات غير المبررة|بيان الآثار المترتبة على البحوث المستقبلية
शोध प्रश्न तैयार करना|मौजूदा साहित्य का संश्लेषण करना|ज्ञान में अंतर की पहचान करना|अनुचित सामान्यीकरण से बचना|भविष्य के शोध के निहितार्थ बताना
`);
addCoverage('ethics','Dilemas éticos|Ethische Dilemmata|Dilemas éticos|伦理困境|المعضلات الأخلاقية|नैतिक दुविधाएँ',`
obligación moral|principios éticos contrapuestos|consecuencias imprevistas|examinar los supuestos morales|distinguir la legalidad de la moralidad
moralische Verpflichtung|konkurrierende ethische Grundsätze|unbeabsichtigte Folgen|moralische Annahmen kritisch prüfen|Legalität von Moral unterscheiden
obrigação moral|princípios éticos conflitantes|consequências não intencionais|examinar pressupostos morais|distinguir legalidade de moralidade
道德义务|相互冲突的伦理原则|意外后果|审视道德假设|区分合法性与道德性
التزام أخلاقي|مبادئ أخلاقية متعارضة|عواقب غير مقصودة|تمحيص الافتراضات الأخلاقية|التمييز بين القانونية والأخلاق
नैतिक दायित्व|परस्पर विरोधी नैतिक सिद्धांत|अनपेक्षित परिणाम|नैतिक मान्यताओं की गहन जाँच करना|वैधता और नैतिकता में अंतर करना
`);
addCoverage('diplomacy','Diplomacia|Diplomatie|Diplomacia|外交|الدبلوماسية|कूटनीति',`
negociaciones bilaterales|cooperación multilateral|canales diplomáticos|mantener un diálogo abierto|preservar las relaciones diplomáticas
bilaterale Verhandlungen|multilaterale Zusammenarbeit|diplomatische Kanäle|einen offenen Dialog aufrechterhalten|diplomatische Beziehungen bewahren
negociações bilaterais|cooperação multilateral|canais diplomáticos|manter o diálogo aberto|preservar as relações diplomáticas
双边谈判|多边合作|外交渠道|保持开放对话|维护外交关系
مفاوضات ثنائية|تعاون متعدد الأطراف|قنوات دبلوماسية|الحفاظ على حوار مفتوح|صون العلاقات الدبلوماسية
द्विपक्षीय वार्ता|बहुपक्षीय सहयोग|राजनयिक माध्यम|खुला संवाद बनाए रखना|राजनयिक संबंध बनाए रखना
`);
addCoverage('governance','Gobernanza e instituciones|Governance und Institutionen|Governança e instituições|治理与制度|الحوكمة والمؤسسات|शासन और संस्थाएँ',`
legitimidad institucional|controles y contrapesos|supervisión regulatoria|aumentar la transparencia|salvaguardar la independencia institucional
institutionelle Legitimität|Gewaltenteilung und Kontrolle|Regulierungsaufsicht|Transparenz erhöhen|institutionelle Unabhängigkeit schützen
legitimidade institucional|freios e contrapesos|supervisão regulatória|aumentar a transparência|salvaguardar a independência institucional
制度合法性|制衡机制|监管监督|提高透明度|维护制度独立性
شرعية مؤسسية|ضوابط وتوازنات|رقابة تنظيمية|تعزيز الشفافية|صون الاستقلال المؤسسي
संस्थागत वैधता|नियंत्रण और संतुलन|नियामक निरीक्षण|पारदर्शिता बढ़ाना|संस्थागत स्वतंत्रता की रक्षा करना
`);
addCoverage('economics','Análisis económico|Wirtschaftsanalyse|Análise econômica|经济分析|التحليل الاقتصادي|आर्थिक विश्लेषण',`
indicadores macroeconómicos|desempleo estructural|política fiscal|tener en cuenta perturbaciones externas|considerar las implicaciones a largo plazo
makroökonomische Indikatoren|strukturelle Arbeitslosigkeit|Fiskalpolitik|externe Schocks berücksichtigen|langfristige Auswirkungen berücksichtigen
indicadores macroeconômicos|desemprego estrutural|política fiscal|levar em conta choques externos|considerar as implicações de longo prazo
宏观经济指标|结构性失业|财政政策|考虑外部冲击|考虑长期影响
مؤشرات الاقتصاد الكلي|بطالة هيكلية|سياسة مالية|مراعاة الصدمات الخارجية|النظر في الآثار طويلة الأجل
व्यापक आर्थिक संकेतक|संरचनात्मक बेरोज़गारी|राजकोषीय नीति|बाहरी झटकों को ध्यान में रखना|दीर्घकालीन प्रभावों पर विचार करना
`);
addCoverage('audit','Auditoría y pruebas|Prüfung und Nachweise|Auditoria e evidências|审计与证据|التدقيق والأدلة|लेखा-परीक्षा और साक्ष्य',`
pista de auditoría|incorrección material|documentación justificativa|evaluar la suficiencia de los controles|evitar conclusiones prematuras
Prüfpfad|wesentliche falsche Darstellung|Belegdokumentation|die Angemessenheit der Kontrollen beurteilen|voreilige Schlussfolgerungen vermeiden
trilha de auditoria|distorção relevante|documentação comprobatória|avaliar a adequação dos controles|evitar conclusões prematuras
审计轨迹|重大错报|支持性文件|评估控制措施的充分性|避免过早下结论
مسار تدقيق|تحريف جوهري|وثائق داعمة|تقييم كفاية الضوابط|تجنب الاستنتاجات المتسرعة
ऑडिट ट्रेल|महत्वपूर्ण गलत विवरण|सहायक दस्तावेज़|नियंत्रणों की पर्याप्तता का आकलन करना|समय से पहले निष्कर्ष निकालने से बचना
`);
addCoverage('risk','Riesgo e incertidumbre|Risiko und Unsicherheit|Risco e incerteza|风险与不确定性|المخاطر وعدم اليقين|जोखिम और अनिश्चितता',`
exposición al riesgo|riesgo residual|planificación de contingencias|tener en cuenta la incertidumbre|recalibrar las evaluaciones de riesgo
Risikoexposition|Restrisiko|Notfallplanung|Unsicherheit berücksichtigen|Risikobewertungen neu kalibrieren
exposição ao risco|risco residual|planejamento de contingência|levar em conta a incerteza|recalibrar avaliações de risco
风险敞口|剩余风险|应急规划|考虑不确定性|重新校准风险评估
التعرض للمخاطر|مخاطر متبقية|التخطيط للطوارئ|مراعاة عدم اليقين|إعادة ضبط تقييمات المخاطر
जोखिम का सामना|अवशिष्ट जोखिम|आकस्मिक योजना|अनिश्चितता को ध्यान में रखना|जोखिम आकलनों को पुनः समायोजित करना
`);
addCoverage('lawlanguage','Lenguaje jurídico|Rechtssprache|Linguagem jurídica|法律语言|اللغة القانونية|कानूनी भाषा',`
obligación contractual|legislación aplicable|incumplimiento de contrato|cumplir los requisitos legales|distinguir obligaciones de recomendaciones
vertragliche Verpflichtung|geltendes Recht|Vertragsverletzung|gesetzliche Anforderungen erfüllen|Pflichten von Empfehlungen unterscheiden
obrigação contratual|legislação aplicável|violação de contrato|cumprir requisitos legais|distinguir obrigações de recomendações
合同义务|适用法律|违约|遵守法定要求|区分义务和建议
التزام تعاقدي|تشريعات نافذة|إخلال بالعقد|الامتثال للمتطلبات القانونية|التمييز بين الالتزامات والتوصيات
संविदात्मक दायित्व|लागू कानून|अनुबंध का उल्लंघन|वैधानिक आवश्यकताओं का पालन करना|दायित्वों और सिफ़ारिशों में अंतर करना
`);
addCoverage('philosophy','Indagación filosófica|Philosophische Untersuchung|Investigação filosófica|哲学探究|البحث الفلسفي|दार्शनिक चिंतन',`
distinción conceptual|cuestión epistemológica|perspectiva existencial|cuestionar supuestos establecidos|evaluar interpretaciones contrapuestas
begriffliche Unterscheidung|erkenntnistheoretische Frage|existenzielle Perspektive|etablierte Annahmen hinterfragen|konkurrierende Interpretationen bewerten
distinção conceitual|questão epistemológica|perspectiva existencial|questionar pressupostos estabelecidos|avaliar interpretações concorrentes
概念区分|认识论问题|存在主义视角|质疑既定假设|评估相互竞争的解释
تمييز مفاهيمي|سؤال معرفي|منظور وجودي|تحدي الافتراضات الراسخة|تقييم التفسيرات المتنافسة
वैचारिक भेद|ज्ञानमीमांसात्मक प्रश्न|अस्तित्ववादी दृष्टिकोण|स्थापित मान्यताओं पर प्रश्न उठाना|प्रतिस्पर्धी व्याख्याओं का मूल्यांकन करना
`);
addCoverage('literarycrit','Crítica literaria avanzada|Fortgeschrittene Literaturkritik|Crítica literária avançada|高级文学批评|النقد الأدبي المتقدم|उन्नत साहित्यिक आलोचना',`
referencia intertextual|narrador poco fiable|subtexto|dar protagonismo a voces marginadas|interpretar la ambigüedad deliberada
intertextueller Bezug|unzuverlässiger Erzähler|Subtext|marginalisierte Stimmen in den Vordergrund rücken|bewusste Mehrdeutigkeit interpretieren
referência intertextual|narrador não confiável|subtexto|dar destaque a vozes marginalizadas|interpretar a ambiguidade deliberada
互文性引用|不可靠叙述者|潜台词|突出边缘群体的声音|解读刻意的模糊性
إحالة تناصية|راوٍ غير موثوق|نص ضمني|إبراز أصوات المهمشين|تفسير الغموض المتعمد
अंतरपाठीय संदर्भ|अविश्वसनीय कथावाचक|अंतर्निहित अर्थ|हाशिए की आवाज़ों को प्रमुखता देना|जानबूझकर रखी अस्पष्टता की व्याख्या करना
`);
addCoverage('journalism','Periodismo de investigación|Investigativer Journalismus|Jornalismo investigativo|调查性新闻|الصحافة الاستقصائية|खोजी पत्रकारिता',`
verificación de fuentes|independencia editorial|interés público|examinar declaraciones oficiales|distinguir especulación de verificación
Quellenüberprüfung|redaktionelle Unabhängigkeit|öffentliches Interesse|offizielle Stellungnahmen kritisch prüfen|Spekulation von Überprüfung unterscheiden
verificação de fontes|independência editorial|interesse público|examinar declarações oficiais|distinguir especulação de verificação
来源核实|编辑独立性|公共利益|审查官方声明|区分推测和核实
التحقق من المصادر|استقلالية التحرير|المصلحة العامة|تمحيص التصريحات الرسمية|التمييز بين التكهن والتحقق
स्रोत सत्यापन|संपादकीय स्वतंत्रता|जनहित|आधिकारिक बयानों की गहन जाँच करना|अटकल और सत्यापन में अंतर करना
`);
addCoverage('climatescience','Clima y políticas|Klima und Politik|Clima e políticas|气候与政策|المناخ والسياسات|जलवायु और नीति',`
mitigación del cambio climático|estrategia de adaptación|neutralidad de carbono|tener en cuenta disparidades regionales|evaluar los obstáculos a la implementación
Klimaschutz|Anpassungsstrategie|Kohlenstoffneutralität|regionale Unterschiede berücksichtigen|Umsetzungshindernisse bewerten
mitigação climática|estratégia de adaptação|neutralidade de carbono|levar em conta disparidades regionais|avaliar barreiras à implementação
气候变化减缓|适应战略|碳中和|考虑地区差异|评估实施障碍
التخفيف من تغير المناخ|استراتيجية التكيف|الحياد الكربوني|مراعاة التفاوتات الإقليمية|تقييم عوائق التنفيذ
जलवायु परिवर्तन शमन|अनुकूलन रणनीति|कार्बन तटस्थता|क्षेत्रीय असमानताओं को ध्यान में रखना|कार्यान्वयन की बाधाओं का आकलन करना
`);
addCoverage('healthsystems','Sistemas de salud pública|Öffentliche Gesundheitssysteme|Sistemas de saúde pública|公共卫生体系|أنظمة الصحة العامة|सार्वजनिक स्वास्थ्य प्रणालियाँ',`
acceso a la atención sanitaria|atención sanitaria preventiva|vigilancia de salud pública|reforzar las medidas preventivas|reconocer las limitaciones de recursos
Zugang zur Gesundheitsversorgung|präventive Gesundheitsversorgung|Überwachung der öffentlichen Gesundheit|Präventionsmaßnahmen stärken|Ressourcenbeschränkungen anerkennen
acesso à saúde|cuidados preventivos|vigilância em saúde pública|fortalecer medidas preventivas|reconhecer limitações de recursos
医疗服务可及性|预防性医疗保健|公共卫生监测|加强预防措施|承认资源的局限性
الوصول إلى الرعاية الصحية|رعاية صحية وقائية|ترصد الصحة العامة|تعزيز التدابير الوقائية|الإقرار بمحدودية الموارد
स्वास्थ्य सेवाओं तक पहुँच|निवारक स्वास्थ्य देखभाल|सार्वजनिक स्वास्थ्य निगरानी|निवारक उपाय मज़बूत करना|संसाधनों की सीमाएँ स्वीकार करना
`);
addCoverage('economicpolicy','Evaluación de políticas públicas|Bewertung öffentlicher Politik|Avaliação de políticas públicas|公共政策评估|تقييم السياسات العامة|सार्वजनिक नीति मूल्यांकन',`
objetivo de política pública|brecha de implementación|carga regulatoria|evaluar la viabilidad de la implementación|revisar la política a la luz de la evidencia
politisches Ziel|Umsetzungslücke|Regulierungsbelastung|die Umsetzbarkeit bewerten|die Politik anhand von Evidenz überarbeiten
objetivo de política pública|lacuna de implementação|carga regulatória|avaliar a viabilidade da implementação|revisar a política à luz das evidências
政策目标|实施差距|监管负担|评估实施可行性|根据证据修订政策
هدف السياسة العامة|فجوة التنفيذ|عبء تنظيمي|تقييم جدوى التنفيذ|مراجعة السياسة في ضوء الأدلة
नीति का उद्देश्य|कार्यान्वयन का अंतर|नियामक बोझ|कार्यान्वयन की व्यवहार्यता का आकलन करना|साक्ष्यों के आधार पर नीति में संशोधन करना
`);
addCoverage('organisations','Cambio organizativo|Organisationswandel|Mudança organizacional|组织变革|التغيير التنظيمي|संगठनात्मक परिवर्तन',`
cultura organizativa|resistencia al cambio|gestión del cambio|alinear incentivos con objetivos|mantener el impulso durante las transiciones
Organisationskultur|Widerstand gegen Veränderungen|Veränderungsmanagement|Anreize an Zielen ausrichten|die Dynamik während Übergängen aufrechterhalten
cultura organizacional|resistência à mudança|gestão da mudança|alinhar incentivos aos objetivos|manter o impulso durante as transições
组织文化|变革阻力|变革管理|使激励机制与目标一致|在转型过程中保持动力
ثقافة تنظيمية|مقاومة التغيير|إدارة التغيير|مواءمة الحوافز مع الأهداف|الحفاظ على الزخم خلال التحولات
संगठनात्मक संस्कृति|परिवर्तन के प्रति प्रतिरोध|परिवर्तन प्रबंधन|प्रोत्साहनों को उद्देश्यों के अनुरूप बनाना|संक्रमण के दौरान गति बनाए रखना
`);
addCoverage('language','Matices del lenguaje|Sprachliche Nuancen|Nuances da língua|语言细微差别|الفروق اللغوية الدقيقة|भाषा की बारीकियाँ',`
implicación pragmática|registro lingüístico|expresión idiomática|transmitir distinciones sutiles|interpretar referencias culturalmente específicas
pragmatische Implikation|Sprachregister|idiomatischer Ausdruck|feine Unterschiede vermitteln|kulturspezifische Bezüge interpretieren
implicação pragmática|registro linguístico|expressão idiomática|transmitir distinções sutis|interpretar referências culturalmente específicas
语用含义|语域|习惯表达|传达细微区别|解读特定文化的引用
دلالة تداولية|سجل لغوي|تعبير اصطلاحي|نقل الفروق الدقيقة|تفسير الإشارات الخاصة بثقافة معينة
व्यावहारिक निहितार्थ|भाषिक रजिस्टर|मुहावरेदार अभिव्यक्ति|सूक्ष्म भेद व्यक्त करना|संस्कृति-विशिष्ट संदर्भों की व्याख्या करना
`);
addCoverage('negotiationadvanced','Negociación avanzada|Fortgeschrittene Verhandlung|Negociação avançada|高级谈判|التفاوض المتقدم|उन्नत बातचीत',`
posición negociadora|punto de reserva|resultado mutuamente beneficioso|hacer concesiones condicionales|formalizar el marco acordado
Verhandlungsposition|Reservationspunkt|beiderseits vorteilhaftes Ergebnis|bedingte Zugeständnisse machen|den vereinbarten Rahmen formalisieren
posição de negociação|ponto de reserva|resultado mutuamente benéfico|fazer concessões condicionais|formalizar o quadro acordado
谈判立场|保留点|互利结果|作出有条件的让步|正式确定商定的框架
موقف تفاوضي|نقطة التحفظ|نتيجة مفيدة للطرفين|تقديم تنازلات مشروطة|إضفاء الطابع الرسمي على الإطار المتفق عليه
वार्ता की स्थिति|आरक्षण बिंदु|परस्पर लाभकारी परिणाम|सशर्त रियायतें देना|सहमत ढाँचे को औपचारिक बनाना
`);
addCoverage('designthinking','Pensamiento de diseño|Design Thinking|Design thinking|设计思维|التفكير التصميمي|डिज़ाइन थिंकिंग',`
diseño centrado en las personas|planteamiento del problema|pensamiento divergente|sintetizar hallazgos cualitativos|equilibrar deseabilidad y viabilidad
menschenzentriertes Design|Problemdefinition|divergentes Denken|qualitative Erkenntnisse synthetisieren|Wünschbarkeit und Machbarkeit ausbalancieren
design centrado nas pessoas|formulação do problema|pensamento divergente|sintetizar descobertas qualitativas|equilibrar desejo e viabilidade
以人为本的设计|问题界定|发散思维|综合定性洞察|平衡期望与可行性
تصميم محوره الإنسان|صياغة المشكلة|تفكير تباعدي|توليف الرؤى النوعية|الموازنة بين المرغوبية والجدوى
मानव-केंद्रित डिज़ाइन|समस्या की रूपरेखा|अपसारी सोच|गुणात्मक अंतर्दृष्टियों का संश्लेषण करना|वांछनीयता और व्यवहार्यता में संतुलन रखना
`);
addCoverage('cyberpolicy','Gobernanza tecnológica|Technologie-Governance|Governança tecnológica|技术治理|حوكمة التكنولوجيا|प्रौद्योगिकी शासन',`
soberanía de datos|responsabilidad algorítmica|cumplimiento normativo|garantizar una supervisión efectiva|adaptar la regulación a tecnologías emergentes
Datensouveränität|algorithmische Rechenschaftspflicht|Einhaltung regulatorischer Anforderungen|wirksame Aufsicht sicherstellen|Regulierung an neue Technologien anpassen
soberania de dados|responsabilização algorítmica|conformidade regulatória|garantir supervisão efetiva|adaptar a regulamentação a tecnologias emergentes
数据主权|算法问责|监管合规|确保有效监督|使监管适应新兴技术
سيادة البيانات|المساءلة الخوارزمية|الامتثال التنظيمي|ضمان رقابة فعالة|تكييف التنظيم مع التقنيات الناشئة
डेटा संप्रभुता|एल्गोरिद्मिक जवाबदेही|नियामक अनुपालन|सार्थक निगरानी सुनिश्चित करना|उभरती तकनीकों के अनुरूप विनियमन करना
`);
