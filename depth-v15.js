/* Extended, aligned teaching material. Every row is explicitly translated.
   Related-topic material is a recap, not a claim of globally new vocabulary. */
const BANK15={};
function bank15(id,raw){
 const rows=raw.trim().split('\n').map(s=>s.split('|').map(v=>v.trim()));
 if(rows.some(r=>r.length!==11||r.some(v=>!v)))throw Error('Bank alignment: '+id+' '+JSON.stringify(rows.find(r=>r.length!==11||r.some(v=>!v))));
 BANK15[id]=rows.map((r,j)=>({icon:r[0],text:Object.fromEntries(LANGS.map((a,k)=>[a[0],r[k+1]])),bank15:id,source15:j}));
}
bank15('family',`
👶|a baby|un neonato|младенец|un bebé|un bébé|ein Baby|um bebê|婴儿|رضيع|शिशु
👩|a daughter|una figlia|дочь|una hija|une fille|eine Tochter|uma filha|女儿|ابنة|बेटी
👨|a son|un figlio|сын|un hijo|un fils|ein Sohn|um filho|儿子|ابن|बेटा
👪|parents|i genitori|родители|los padres|les parents|die Eltern|os pais|父母|الوالدان|माता-पिता
👩‍❤️‍👨|a husband|un marito|муж|un marido|un mari|ein Ehemann|um marido|丈夫|زوج|पति
👩‍❤️‍👨|a wife|una moglie|жена|una esposa|une épouse|eine Ehefrau|uma esposa|妻子|زوجة|पत्नी
👴|grandparents|i nonni|бабушка и дедушка|los abuelos|les grands-parents|die Großeltern|os avós|祖父母|الأجداد|दादा-दादी और नाना-नानी
👴|maternal grandfather|il nonno materno|дедушка по маме|el abuelo materno|le grand-père maternel|der Großvater mütterlicherseits|o avô materno|外公|الجد من جهة الأم|नाना
👵|maternal grandmother|la nonna materna|бабушка по маме|la abuela materna|la grand-mère maternelle|die Großmutter mütterlicherseits|a avó materna|外婆|الجدة من جهة الأم|नानी
👨|uncle (mother’s brother)|lo zio materno|дядя (брат мамы)|el tío materno|l’oncle maternel|der Onkel mütterlicherseits|o tio materno|舅舅|خال|मामा
👨|uncle (father’s older brother)|lo zio (fratello maggiore del padre)|дядя (старший брат папы)|el tío (hermano mayor del padre)|l’oncle (frère aîné du père)|der Onkel (älterer Bruder des Vaters)|o tio (irmão mais velho do pai)|伯伯|عم (أخو الأب الأكبر)|ताऊ
👩|aunt (mother’s sister)|la zia materna|тётя (сестра мамы)|la tía materna|la tante maternelle|die Tante mütterlicherseits|a tia materna|姨妈|خالة|मौसी
👩|aunt (father’s sister)|la zia paterna|тётя (сестра папы)|la tía paterna|la tante paternelle|die Tante väterlicherseits|a tia paterna|姑姑|عمة|बुआ
👦|nephew (brother’s son)|il nipote (figlio del fratello)|племянник (сын брата)|el sobrino (hijo del hermano)|le neveu (fils du frère)|der Neffe (Sohn des Bruders)|o sobrinho (filho do irmão)|侄子|ابن الأخ|भतीजा
👧|niece (brother’s daughter)|la nipote (figlia del fratello)|племянница (дочь брата)|la sobrina (hija del hermano)|la nièce (fille du frère)|die Nichte (Tochter des Bruders)|a sobrinha (filha do irmão)|侄女|ابنة الأخ|भतीजी
👦|nephew (sister’s son)|il nipote (figlio della sorella)|племянник (сын сестры)|el sobrino (hijo de la hermana)|le neveu (fils de la sœur)|der Neffe (Sohn der Schwester)|o sobrinho (filho da irmã)|外甥|ابن الأخت|भांजा
👧|niece (sister’s daughter)|la nipote (figlia della sorella)|племянница (дочь сестры)|la sobrina (hija de la hermana)|la nièce (fille de la sœur)|die Nichte (Tochter der Schwester)|a sobrinha (filha da irmã)|外甥女|ابنة الأخت|भांजी
👦|male cousin (mother’s sister’s son)|il cugino (figlio della zia materna)|двоюродный брат (сын сестры мамы)|el primo (hijo de la tía materna)|le cousin (fils de la tante maternelle)|der Cousin (Sohn der Schwester der Mutter)|o primo (filho da tia materna)|表兄弟|ابن الخالة|मौसेरा भाई
👧|female cousin (mother’s sister’s daughter)|la cugina (figlia della zia materna)|двоюродная сестра (дочь сестры мамы)|la prima (hija de la tía materna)|la cousine (fille de la tante maternelle)|die Cousine (Tochter der Schwester der Mutter)|a prima (filha da tia materna)|表姐妹|ابنة الخالة|मौसेरी बहन
👦|grandson (son’s son)|il nipote (figlio del figlio)|внук (сын сына)|el nieto (hijo del hijo)|le petit-fils (fils du fils)|der Enkel (Sohn des Sohnes)|o neto (filho do filho)|孙子|حفيد (ابن الابن)|पोता
👧|granddaughter (son’s daughter)|la nipote (figlia del figlio)|внучка (дочь сына)|la nieta (hija del hijo)|la petite-fille (fille du fils)|die Enkelin (Tochter des Sohnes)|a neta (filha do filho)|孙女|حفيدة (ابنة الابن)|पोती
👦|grandson (daughter’s son)|il nipote (figlio della figlia)|внук (сын дочери)|el nieto (hijo de la hija)|le petit-fils (fils de la fille)|der Enkel (Sohn der Tochter)|o neto (filho da filha)|外孙|حفيد (ابن البنت)|नाती
👧|granddaughter (daughter’s daughter)|la nipote (figlia della figlia)|внучка (дочь дочери)|la nieta (hija de la hija)|la petite-fille (fille de la fille)|die Enkelin (Tochter der Tochter)|a neta (filha da filha)|外孙女|حفيدة (ابنة البنت)|नातिन
👨|a stepfather|un patrigno|отчим|un padrastro|un beau-père (mari de la mère)|ein Stiefvater|um padrasto|继父|زوج الأم|सौतेले पिता
👩|a stepmother|una matrigna|мачеха|una madrastra|une belle-mère (épouse du père)|eine Stiefmutter|uma madrasta|继母|زوجة الأب|सौतेली माँ
👦|a stepbrother (no shared parent)|un fratellastro (senza genitori in comune)|сводный брат (без общих родителей)|un hermanastro (sin padres en común)|un frère par alliance (sans parent commun)|ein Stiefbruder (ohne gemeinsames Elternteil)|um irmão por afinidade (sem pais em comum)|继兄弟（无共同父母）|أخ من زواج أحد الوالدين دون قرابة دم|सौतेला भाई (कोई साझा माता-पिता नहीं)
👧|a stepsister (no shared parent)|una sorellastra (senza genitori in comune)|сводная сестра (без общих родителей)|una hermanastra (sin padres en común)|une sœur par alliance (sans parent commun)|eine Stiefschwester (ohne gemeinsames Elternteil)|uma irmã por afinidade (sem pais em comum)|继姐妹（无共同父母）|أخت من زواج أحد الوالدين دون قرابة دم|सौतेली बहन (कोई साझा माता-पिता नहीं)
👦|half-brother (same father)|un fratello da parte di padre|единокровный брат|un medio hermano por parte de padre|un demi-frère du côté paternel|ein Halbbruder väterlicherseits|um meio-irmão por parte de pai|同父异母的兄弟|أخ لأب|पिता की ओर से सौतेला भाई
👧|half-sister (same mother)|una sorella da parte di madre|единоутробная сестра|una media hermana por parte de madre|une demi-sœur du côté maternel|eine Halbschwester mütterlicherseits|uma meia-irmã por parte de mãe|同母异父的姐妹|أخت لأم|माँ की ओर से सौतेली बहन
👴|great-grandfather|il bisnonno|прадедушка|el bisabuelo|l’arrière-grand-père|der Urgroßvater|o bisavô|曾祖父|الجد الأكبر|परदादा
👵|great-grandmother|la bisnonna|прабабушка|la bisabuela|l’arrière-grand-mère|die Urgroßmutter|a bisavó|曾祖母|الجدة الكبرى|परदादी
👫|twins|i gemelli|близнецы|los gemelos|les jumeaux|die Zwillinge|os gêmeos|双胞胎|توأمان|जुड़वाँ
👫|relatives|i parenti|родственники|los parientes|les proches parents|die Verwandten|os parentes|亲戚|أقارب|रिश्तेदार
👨‍👩‍👧‍👦|a family tree|un albero genealogico|семейное древо|un árbol genealógico|un arbre généalogique|ein Stammbaum|uma árvore genealógica|家谱|شجرة العائلة|वंश वृक्ष
👩|an older sister|una sorella maggiore|старшая сестра|una hermana mayor|une sœur aînée|eine ältere Schwester|uma irmã mais velha|姐姐|أخت كبرى|बड़ी बहन
👦|a younger brother|un fratello minore|младший брат|un hermano menor|un frère cadet|ein jüngerer Bruder|um irmão mais novo|弟弟|أخ أصغر|छोटा भाई
👨‍👩‍👧|I have two cousins.|Ho due cugini.|У меня два двоюродных брата.|Tengo dos primos.|J’ai deux cousins.|Ich habe zwei Cousins.|Tenho dois primos.|我有两个表兄弟。|لدي ابنا خالة.|मेरे दो मौसेरे भाई हैं।
👧|My cousin is ten years old.|Mia cugina ha dieci anni.|Моей двоюродной сестре десять лет.|Mi prima tiene diez años.|Ma cousine a dix ans.|Meine Cousine ist zehn Jahre alt.|Minha prima tem dez anos.|我表姐十岁。|ابنة خالتي عمرها عشر سنوات.|मेरी मौसेरी बहन दस साल की है।
👦|My nephew is at school.|Mio nipote è a scuola.|Мой племянник в школе.|Mi sobrino está en la escuela.|Mon neveu est à l’école.|Mein Neffe ist in der Schule.|Meu sobrinho está na escola.|我侄子在学校。|ابن أخي في المدرسة.|मेरा भतीजा स्कूल में है।
👧|My niece lives in Rome.|Mia nipote (figlia di mia sorella) vive a Roma.|Моя племянница живёт в Риме.|Mi sobrina vive en Roma.|Ma nièce habite à Rome.|Meine Nichte wohnt in Rom.|Minha sobrinha mora em Roma.|我外甥女住在罗马。|ابنة أختي تعيش في روما.|मेरी भांजी रोम में रहती है।
👵|My grandmother has three grandchildren.|Mia nonna ha tre nipoti.|У моей бабушки трое внуков.|Mi abuela tiene tres nietos.|Ma grand-mère a trois petits-enfants.|Meine Großmutter hat drei Enkelkinder.|Minha avó tem três netos.|我奶奶有三个孙辈。|لجدتي ثلاثة أحفاد.|मेरी दादी के तीन पोते-पोतियाँ हैं।
👨|This is my mother's brother.|Questo è il fratello di mia madre.|Это брат моей мамы.|Este es el hermano de mi madre.|C’est le frère de ma mère.|Das ist der Bruder meiner Mutter.|Este é o irmão da minha mãe.|这是我妈妈的哥哥或弟弟。|هذا أخ أمي.|ये मेरी माँ के भाई हैं।
👩|That is my father's sister.|Quella è la sorella di mio padre.|Это сестра моего папы.|Esa es la hermana de mi padre.|C’est la sœur de mon père.|Das ist die Schwester meines Vaters.|Aquela é a irmã do meu pai.|那是我爸爸的姐妹。|تلك أخت أبي.|वे मेरे पिता की बहन हैं।
👦|My brother has a son.|Mio fratello ha un figlio.|У моего брата есть сын.|Mi hermano tiene un hijo.|Mon frère a un fils.|Mein Bruder hat einen Sohn.|Meu irmão tem um filho.|我哥哥有一个儿子。|لأخي ابن.|मेरे भाई का एक बेटा है।
👧|My sister has a daughter.|Mia sorella ha una figlia.|У моей сестры есть дочь.|Mi hermana tiene una hija.|Ma sœur a une fille.|Meine Schwester hat eine Tochter.|Minha irmã tem uma filha.|我姐姐有一个女儿。|لأختي ابنة.|मेरी बहन की एक बेटी है।
👪|Do you have any brothers or sisters?|Hai fratelli o sorelle?|У тебя есть братья или сёстры?|¿Tienes hermanos o hermanas?|As-tu des frères ou des sœurs ?|Hast du Brüder oder Schwestern?|Você tem irmãos ou irmãs?|你有兄弟姐妹吗？|هل لديك إخوة أو أخوات؟|क्या तुम्हारे भाई या बहन हैं?
👩|I have an older sister.|Ho una sorella maggiore.|У меня есть старшая сестра.|Tengo una hermana mayor.|J’ai une sœur aînée.|Ich habe eine ältere Schwester.|Tenho uma irmã mais velha.|我有一个姐姐。|لدي أخت كبرى.|मेरी एक बड़ी बहन है।
👦|I have a younger brother.|Ho un fratello minore.|У меня есть младший брат.|Tengo un hermano menor.|J’ai un frère cadet.|Ich habe einen jüngeren Bruder.|Tenho um irmão mais novo.|我有一个弟弟。|لدي أخ أصغر.|मेरा एक छोटा भाई है।
🏠|My parents live nearby.|I miei genitori abitano qui vicino.|Мои родители живут рядом.|Mis padres viven cerca.|Mes parents habitent près d’ici.|Meine Eltern wohnen in der Nähe.|Meus pais moram perto.|我的父母住在附近。|يعيش والداي بالقرب من هنا.|मेरे माता-पिता पास में रहते हैं।
👴|My grandparents live in the village.|I miei nonni vivono in paese.|Мои бабушка и дедушка живут в деревне.|Mis abuelos viven en el pueblo.|Mes grands-parents vivent au village.|Meine Großeltern leben im Dorf.|Meus avós moram no vilarejo.|我的爷爷奶奶住在村子里。|يعيش جدي وجدتي في القرية.|मेरे दादा-दादी गाँव में रहते हैं।
👨|I live with my stepfather.|Vivo con il mio patrigno.|Я живу с отчимом.|Vivo con mi padrastro.|Je vis avec mon beau-père.|Ich wohne bei meinem Stiefvater.|Moro com meu padrasto.|我和继父住在一起。|أعيش مع زوج أمي.|मैं अपने सौतेले पिता के साथ रहता हूँ।
👧|We have the same mother but different fathers.|Abbiamo la stessa madre ma padri diversi.|У нас одна мама, но разные отцы.|Tenemos la misma madre pero padres distintos.|Nous avons la même mère mais des pères différents.|Wir haben dieselbe Mutter, aber verschiedene Väter.|Temos a mesma mãe, mas pais diferentes.|我们同母异父。|لنا الأم نفسها لكن أبوان مختلفان.|हमारी माँ एक है लेकिन पिता अलग हैं।
👪|We visit our relatives on Sunday.|Domenica andiamo a trovare i nostri parenti.|В воскресенье мы навещаем родственников.|El domingo visitamos a nuestros parientes.|Nous rendons visite à nos proches dimanche.|Am Sonntag besuchen wir unsere Verwandten.|Visitamos nossos parentes no domingo.|我们周日去看亲戚。|نزور أقاربنا يوم الأحد.|हम रविवार को रिश्तेदारों से मिलने जाते हैं।
🖼️|This is a photo of my family.|Questa è una foto della mia famiglia.|Это фотография моей семьи.|Esta es una foto de mi familia.|C’est une photo de ma famille.|Das ist ein Foto meiner Familie.|Esta é uma foto da minha família.|这是我家的照片。|هذه صورة عائلتي.|यह मेरे परिवार की तस्वीर है।
👴|How many grandchildren do you have?|Quanti nipoti hai (figli dei tuoi figli)?|Сколько у тебя внуков?|¿Cuántos nietos tienes?|Combien de petits-enfants as-tu ?|Wie viele Enkelkinder hast du?|Quantos netos você tem?|你有几个孙辈？|كم حفيدًا لديك؟|तुम्हारे कितने पोते-पोतियाँ या नाती-नातिन हैं?
👪|Who is this in the photo?|Chi è questa persona nella foto?|Кто это на фотографии?|¿Quién es esta persona en la foto?|Qui est cette personne sur la photo ?|Wer ist das auf dem Foto?|Quem é esta pessoa na foto?|照片里的这个人是谁？|من هذا الشخص في الصورة؟|तस्वीर में यह कौन है?
`);
bank15('animals',`
🦊|fox|volpe|лиса|zorro|renard|Fuchs|raposa|狐狸|ثعلب|लोमड़ी
🐻|bear|orso|медведь|oso|ours|Bär|urso|熊|دب|भालू
🐺|wolf|lupo|волк|lobo|loup|Wolf|lobo|狼|ذئب|भेड़िया
🐘|elephant|elefante|слон|elefante|éléphant|Elefant|elefante|大象|فيل|हाथी
🦒|giraffe|giraffa|жираф|jirafa|girafe|Giraffe|girafa|长颈鹿|زرافة|जिराफ़
🐢|turtle|tartaruga|черепаха|tortuga|tortue|Schildkröte|tartaruga|乌龟|سلحفاة|कछुआ
🐹|hamster|criceto|хомяк|hámster|hamster|Hamster|hamster|仓鼠|هامستر|हैम्स्टर
🐭|mouse|topo|мышь|ratón|souris|Maus|camundongo|老鼠|فأر|चूहा
🐑|sheep|pecora|овца|oveja|mouton|Schaf|ovelha|绵羊|خروف|भेड़
🐐|goat|capra|коза|cabra|chèvre|Ziege|cabra|山羊|ماعز|बकरी
🦆|duck|anatra|утка|pato|canard|Ente|pato|鸭子|بطة|बतख
🐝|bee|ape|пчела|abeja|abeille|Biene|abelha|蜜蜂|نحلة|मधुमक्खी
🦋|butterfly|farfalla|бабочка|mariposa|papillon|Schmetterling|borboleta|蝴蝶|فراشة|तितली
🐾|a paw|una zampa|лапа|una pata|une patte|eine Pfote|uma pata|爪子|قدم الحيوان|पंजा
🐕|a leash|un guinzaglio|поводок|una correa|une laisse|eine Leine|uma coleira|牵引绳|مقود|पट्टा
🐕|The dog has four legs.|Il cane ha quattro zampe.|У собаки четыре лапы.|El perro tiene cuatro patas.|Le chien a quatre pattes.|Der Hund hat vier Beine.|O cachorro tem quatro patas.|狗有四条腿。|للكلب أربع قوائم.|कुत्ते के चार पैर हैं।
🐈|The cat is sleeping.|Il gatto sta dormendo.|Кошка спит.|El gato está durmiendo.|Le chat dort.|Die Katze schläft.|O gato está dormindo.|猫在睡觉。|القطة نائمة.|बिल्ली सो रही है।
🐢|The turtle moves slowly.|La tartaruga si muove lentamente.|Черепаха движется медленно.|La tortuga se mueve despacio.|La tortue avance lentement.|Die Schildkröte bewegt sich langsam.|A tartaruga se move devagar.|乌龟走得很慢。|تتحرك السلحفاة ببطء.|कछुआ धीरे चलता है।
🐦|Birds can fly.|Gli uccelli possono volare.|Птицы умеют летать.|Los pájaros pueden volar.|Les oiseaux peuvent voler.|Vögel können fliegen.|Os pássaros podem voar.|鸟会飞。|تستطيع الطيور الطيران.|पक्षी उड़ सकते हैं।
🐟|The fish swims in the water.|Il pesce nuota nell'acqua.|Рыба плавает в воде.|El pez nada en el agua.|Le poisson nage dans l'eau.|Der Fisch schwimmt im Wasser.|O peixe nada na água.|鱼在水里游。|تسبح السمكة في الماء.|मछली पानी में तैरती है।
🐶|I walk my dog in the morning.|Porto a spasso il cane la mattina.|Я гуляю с собакой утром.|Paseo a mi perro por la mañana.|Je promène mon chien le matin.|Ich gehe morgens mit meinem Hund spazieren.|Passeio com meu cachorro de manhã.|我早上遛狗。|أتمشى مع كلبي صباحًا.|मैं सुबह अपने कुत्ते को घुमाता हूँ।
🐱|Please give the cat some water.|Dai un po' d'acqua al gatto, per favore.|Дай кошке воды, пожалуйста.|Dale agua al gato, por favor.|Donne de l'eau au chat, s'il te plaît.|Gib der Katze bitte etwas Wasser.|Dê um pouco de água ao gato, por favor.|请给猫一点水。|أعط القطة بعض الماء من فضلك.|कृपया बिल्ली को थोड़ा पानी दो।
🐹|Do you have a pet?|Hai un animale domestico?|У тебя есть питомец?|¿Tienes una mascota?|As-tu un animal de compagnie ?|Hast du ein Haustier?|Você tem um animal de estimação?|你养宠物吗？|هل لديك حيوان أليف؟|क्या तुम्हारे पास पालतू जानवर है?
`);
bank15('food',`
🍚|rice|riso|рис|arroz|riz|Reis|arroz|米饭|أرز|चावल
🍝|pasta|pasta|макароны|pasta|pâtes|Nudeln|macarrão|意大利面|معكرونة|पास्ता
🥣|soup|zuppa|суп|sopa|soupe|Suppe|sopa|汤|شوربة|सूप
🥗|salad|insalata|салат|ensalada|salade|Salat|salada|沙拉|سلطة|सलाद
🧀|cheese|formaggio|сыр|queso|fromage|Käse|queijo|奶酪|جبن|चीज़
🥛|yogurt|yogurt|йогурт|yogur|yaourt|Joghurt|iogurte|酸奶|لبن رائب|दही
🥩|meat|carne|мясо|carne|viande|Fleisch|carne|肉|لحم|मांस
🐟|fish (food)|pesce|рыба (еда)|pescado|poisson|Fisch|peixe|鱼肉|سمك|मछली
🍞|toast|pane tostato|тост|tostada|pain grillé|Toast|torrada|烤面包|خبز محمص|टोस्ट
🧈|butter|burro|сливочное масло|mantequilla|beurre|Butter|manteiga|黄油|زبدة|मक्खन
🍯|honey|miele|мёд|miel|miel|Honig|mel|蜂蜜|عسل|शहद
🧂|salt|sale|соль|sal|sel|Salz|sal|盐|ملح|नमक
🧃|juice|succo|сок|zumo|jus|Saft|suco|果汁|عصير|रस
🥣|I eat soup for lunch.|Mangio la zuppa a pranzo.|Я ем суп на обед.|Como sopa en el almuerzo.|Je mange de la soupe au déjeuner.|Ich esse mittags Suppe.|Como sopa no almoço.|我午饭喝汤。|آكل الشوربة في الغداء.|मैं दोपहर के खाने में सूप पीता हूँ।
🍚|I would like rice, please.|Vorrei del riso, per favore.|Мне рис, пожалуйста.|Quisiera arroz, por favor.|Je voudrais du riz, s'il vous plaît.|Ich möchte bitte Reis.|Gostaria de arroz, por favor.|请给我米饭。|أريد بعض الأرز من فضلك.|कृपया मुझे चावल दीजिए।
🥗|Do you like salad?|Ti piace l'insalata?|Ты любишь салат?|¿Te gusta la ensalada?|Aimes-tu la salade ?|Magst du Salat?|Você gosta de salada?|你喜欢沙拉吗？|هل تحب السلطة؟|क्या तुम्हें सलाद पसंद है?
🧀|There is cheese in the fridge.|C'è del formaggio in frigo.|В холодильнике есть сыр.|Hay queso en la nevera.|Il y a du fromage au réfrigérateur.|Im Kühlschrank ist Käse.|Há queijo na geladeira.|冰箱里有奶酪。|يوجد جبن في الثلاجة.|फ़्रिज में चीज़ है।
🧃|I drink juice in the morning.|Bevo succo la mattina.|Я пью сок утром.|Bebo zumo por la mañana.|Je bois du jus le matin.|Ich trinke morgens Saft.|Bebo suco de manhã.|我早上喝果汁。|أشرب العصير صباحًا.|मैं सुबह रस पीता हूँ।
🧂|Please pass me the salt.|Passami il sale, per favore.|Передай мне соль, пожалуйста.|Pásame la sal, por favor.|Passe-moi le sel, s'il te plaît.|Gib mir bitte das Salz.|Passe o sal, por favor.|请把盐递给我。|ناولني الملح من فضلك.|कृपया मुझे नमक देना।
🍞|I have toast for breakfast.|Mangio pane tostato a colazione.|Я ем тосты на завтрак.|Desayuno tostadas.|Je mange du pain grillé au petit déjeuner.|Ich esse Toast zum Frühstück.|Como torradas no café da manhã.|我早餐吃烤面包。|آكل الخبز المحمص في الفطور.|मैं नाश्ते में टोस्ट खाता हूँ।
🍽️|What would you like to eat?|Che cosa vorresti mangiare?|Что ты хочешь поесть?|¿Qué te gustaría comer?|Que voudrais-tu manger ?|Was möchtest du essen?|O que você gostaria de comer?|你想吃什么？|ماذا تريد أن تأكل؟|तुम क्या खाना चाहोगे?
`);
bank15('produce',`
🍉|watermelon|anguria|арбуз|sandía|pastèque|Wassermelone|melancia|西瓜|بطيخ|तरबूज़
🍍|pineapple|ananas|ананас|piña|ananas|Ananas|abacaxi|菠萝|أناناس|अनानास
🍑|peach|pesca|персик|melocotón|pêche|Pfirsich|pêssego|桃子|خوخ|आड़ू
🍒|cherry|ciliegia|вишня|cereza|cerise|Kirsche|cereja|樱桃|كرز|चेरी
🥭|mango|mango|манго|mango|mangue|Mango|manga|芒果|مانجو|आम
🥝|kiwi|kiwi|киви|kiwi|kiwi|Kiwi|kiwi|猕猴桃|كيوي|कीवी
🥒|cucumber|cetriolo|огурец|pepino|concombre|Gurke|pepino|黄瓜|خيار|खीरा
🥦|broccoli|broccoli|брокколи|brócoli|brocoli|Brokkoli|brócolis|西兰花|بروكلي|ब्रोकोली
🫑|bell pepper|peperone|болгарский перец|pimiento|poivron|Paprika|pimentão|甜椒|فلفل حلو|शिमला मिर्च
🍆|aubergine|melanzana|баклажан|berenjena|aubergine|Aubergine|berinjela|茄子|باذنجان|बैंगन
🧄|garlic|aglio|чеснок|ajo|ail|Knoblauch|alho|大蒜|ثوم|लहसुन
🥬|lettuce|lattuga|салат-латук|lechuga|laitue|Kopfsalat|alface|生菜|خس|सलाद पत्ता
🍉|The watermelon is sweet.|L'anguria è dolce.|Арбуз сладкий.|La sandía es dulce.|La pastèque est sucrée.|Die Wassermelone ist süß.|A melancia é doce.|西瓜很甜。|البطيخ حلو.|तरबूज़ मीठा है।
🥒|Cut the cucumber, please.|Taglia il cetriolo, per favore.|Нарежь огурец, пожалуйста.|Corta el pepino, por favor.|Coupe le concombre, s'il te plaît.|Schneide bitte die Gurke.|Corte o pepino, por favor.|请切黄瓜。|قطع الخيار من فضلك.|कृपया खीरा काटो।
🍎|I buy fresh fruit.|Compro frutta fresca.|Я покупаю свежие фрукты.|Compro fruta fresca.|J'achète des fruits frais.|Ich kaufe frisches Obst.|Compro frutas frescas.|我买新鲜水果。|أشتري فاكهة طازجة.|मैं ताज़े फल खरीदता हूँ।
🥬|We need vegetables for dinner.|Ci servono verdure per cena.|Нам нужны овощи на ужин.|Necesitamos verduras para cenar.|Il nous faut des légumes pour le dîner.|Wir brauchen Gemüse zum Abendessen.|Precisamos de legumes para o jantar.|我们晚餐需要蔬菜。|نحتاج إلى خضار للعشاء.|हमें रात के खाने के लिए सब्ज़ियाँ चाहिए।
🍋|This lemon is sour.|Questo limone è aspro.|Этот лимон кислый.|Este limón es ácido.|Ce citron est acide.|Diese Zitrone ist sauer.|Este limão é azedo.|这个柠檬很酸。|هذه الليمونة حامضة.|यह नींबू खट्टा है।
🍑|How much do the peaches cost?|Quanto costano le pesche?|Сколько стоят персики?|¿Cuánto cuestan los melocotones?|Combien coûtent les pêches ?|Wie viel kosten die Pfirsiche?|Quanto custam os pêssegos?|桃子多少钱？|كم سعر الخوخ؟|आड़ू की कीमत कितनी है?
`);
bank15('home',`
🚪|door|porta|дверь|puerta|porte|Tür|porta|门|باب|दरवाज़ा
🪟|window|finestra|окно|ventana|fenêtre|Fenster|janela|窗户|نافذة|खिड़की
🏠|hallway|corridoio|коридор|pasillo|couloir|Flur|corredor|走廊|ممر|गलियारा
🛋️|living room|soggiorno|гостиная|salón|salon|Wohnzimmer|sala de estar|客厅|غرفة المعيشة|बैठक
🛏️|bedroom|camera da letto|спальня|dormitorio|chambre|Schlafzimmer|quarto|卧室|غرفة النوم|शयनकक्ष
🍳|kitchen|cucina|кухня|cocina|cuisine|Küche|cozinha|厨房|مطبخ|रसोई
🚿|shower|doccia|душ|ducha|douche|Dusche|chuveiro|淋浴|دش|शावर
🪞|mirror|specchio|зеркало|espejo|miroir|Spiegel|espelho|镜子|مرآة|आईना
🛏️|pillow|cuscino|подушка|almohada|oreiller|Kissen|travesseiro|枕头|وسادة|तकिया
🛌|blanket|coperta|одеяло|manta|couverture|Decke|cobertor|毯子|بطانية|कंबल
💡|lamp|lampada|лампа|lámpara|lampe|Lampe|lâmpada|灯|مصباح|लैंप
🧺|wardrobe|armadio|шкаф|armario|armoire|Kleiderschrank|guarda-roupa|衣柜|خزانة ملابس|अलमारी
🪟|curtain|tenda|занавеска|cortina|rideau|Vorhang|cortina|窗帘|ستارة|परदा
🚪|Please close the door.|Chiudi la porta, per favore.|Закрой дверь, пожалуйста.|Cierra la puerta, por favor.|Ferme la porte, s'il te plaît.|Schließ bitte die Tür.|Feche a porta, por favor.|请关门。|أغلق الباب من فضلك.|कृपया दरवाज़ा बंद करो।
🪟|The window is open.|La finestra è aperta.|Окно открыто.|La ventana está abierta.|La fenêtre est ouverte.|Das Fenster ist offen.|A janela está aberta.|窗户开着。|النافذة مفتوحة.|खिड़की खुली है।
🛏️|My bedroom is small.|La mia camera è piccola.|Моя спальня маленькая.|Mi dormitorio es pequeño.|Ma chambre est petite.|Mein Schlafzimmer ist klein.|Meu quarto é pequeno.|我的卧室很小。|غرفة نومي صغيرة.|मेरा शयनकक्ष छोटा है।
💡|Turn on the light, please.|Accendi la luce, per favore.|Включи свет, пожалуйста.|Enciende la luz, por favor.|Allume la lumière, s'il te plaît.|Mach bitte das Licht an.|Acenda a luz, por favor.|请开灯。|أشعل الضوء من فضلك.|कृपया बत्ती जलाओ।
🛋️|The sofa is next to the window.|Il divano è accanto alla finestra.|Диван рядом с окном.|El sofá está junto a la ventana.|Le canapé est à côté de la fenêtre.|Das Sofa steht neben dem Fenster.|O sofá está ao lado da janela.|沙发在窗户旁边。|الأريكة بجوار النافذة.|सोफ़ा खिड़की के पास है।
🪞|The mirror is in the bathroom.|Lo specchio è in bagno.|Зеркало в ванной.|El espejo está en el baño.|Le miroir est dans la salle de bains.|Der Spiegel ist im Badezimmer.|O espelho está no banheiro.|镜子在浴室里。|المرآة في الحمام.|आईना बाथरूम में है।
🔑|Where are the keys?|Dove sono le chiavi?|Где ключи?|¿Dónde están las llaves?|Où sont les clés ?|Wo sind die Schlüssel?|Onde estão as chaves?|钥匙在哪里？|أين المفاتيح؟|चाबियाँ कहाँ हैं?
🛏️|I make my bed every morning.|Faccio il letto ogni mattina.|Я заправляю кровать каждое утро.|Hago la cama cada mañana.|Je fais mon lit chaque matin.|Ich mache jeden Morgen mein Bett.|Arrumo minha cama todas as manhãs.|我每天早上整理床铺。|أرتب سريري كل صباح.|मैं हर सुबह अपना बिस्तर ठीक करता हूँ।
`);
bank15('body',`
🦷|a tooth|un dente|зуб|un diente|une dent|ein Zahn|um dente|牙齿|سن|दाँत
👅|tongue|lingua|язык|lengua|langue|Zunge|língua|舌头|لسان|जीभ
💪|shoulder|spalla|плечо|hombro|épaule|Schulter|ombro|肩膀|كتف|कंधा
🦵|knee|ginocchio|колено|rodilla|genou|Knie|joelho|膝盖|ركبة|घुटना
✋|finger|dito|палец руки|dedo|doigt|Finger|dedo|手指|إصبع اليد|उँगली
🦶|toe|dito del piede|палец ноги|dedo del pie|orteil|Zeh|dedo do pé|脚趾|إصبع القدم|पैर की उँगली
🧍|back|schiena|спина|espalda|dos|Rücken|costas|背|ظهر|पीठ
💇|hair|capelli|волосы|pelo|cheveux|Haare|cabelo|头发|شعر|बाल
👁️|eyebrow|sopracciglio|бровь|ceja|sourcil|Augenbraue|sobrancelha|眉毛|حاجب|भौं
💋|lip|labbro|губа|labio|lèvre|Lippe|lábio|嘴唇|شفة|होंठ
🫀|heart|cuore|сердце|corazón|cœur|Herz|coração|心脏|قلب|दिल
🪥|toothbrush|spazzolino|зубная щётка|cepillo de dientes|brosse à dents|Zahnbürste|escova de dentes|牙刷|فرشاة أسنان|टूथब्रश
🧼|soap|sapone|мыло|jabón|savon|Seife|sabonete|肥皂|صابون|साबुन
🧴|shampoo|shampoo|шампунь|champú|shampoing|Shampoo|xampu|洗发水|شامبو|शैंपू
🧼|Wash your hands.|Lavati le mani.|Вымой руки.|Lávate las manos.|Lave-toi les mains.|Wasch dir die Hände.|Lave as mãos.|洗手。|اغسل يديك.|अपने हाथ धोओ।
🪥|I brush my teeth twice a day.|Mi lavo i denti due volte al giorno.|Я чищу зубы дважды в день.|Me cepillo los dientes dos veces al día.|Je me brosse les dents deux fois par jour.|Ich putze mir zweimal am Tag die Zähne.|Escovo os dentes duas vezes ao dia.|我每天刷两次牙。|أنظف أسناني مرتين يوميًا.|मैं दिन में दो बार दाँत साफ करता हूँ।
💇|She has short hair.|Ha i capelli corti.|У неё короткие волосы.|Tiene el pelo corto.|Elle a les cheveux courts.|Sie hat kurze Haare.|Ela tem cabelo curto.|她留着短发。|لديها شعر قصير.|उसके बाल छोटे हैं।
👁️|He has green eyes.|Ha gli occhi verdi.|У него зелёные глаза.|Tiene los ojos verdes.|Il a les yeux verts.|Er hat grüne Augen.|Ele tem olhos verdes.|他有绿色的眼睛。|لديه عينان خضراوان.|उसकी आँखें हरी हैं।
🦵|My knee hurts.|Mi fa male il ginocchio.|У меня болит колено.|Me duele la rodilla.|J'ai mal au genou.|Mein Knie tut weh.|Meu joelho está doendo.|我的膝盖疼。|ركبتي تؤلمني.|मेरे घुटने में दर्द है।
🧴|Where is the shampoo?|Dov'è lo shampoo?|Где шампунь?|¿Dónde está el champú?|Où est le shampoing ?|Wo ist das Shampoo?|Onde está o xampu?|洗发水在哪里？|أين الشامبو؟|शैंपू कहाँ है?
`);
bank15('clothes',`
🧥|coat|cappotto|пальто|abrigo|manteau|Mantel|casaco|大衣|معطف|कोट
🧣|scarf|sciarpa|шарф|bufanda|écharpe|Schal|cachecol|围巾|وشاح|स्कार्फ़
🧦|socks|calzini|носки|calcetines|chaussettes|Socken|meias|袜子|جوارب|मोज़े
🧤|gloves|guanti|перчатки|guantes|gants|Handschuhe|luvas|手套|قفازات|दस्ताने
👟|trainers|scarpe da ginnastica|кроссовки|zapatillas deportivas|baskets|Turnschuhe|tênis|运动鞋|حذاء رياضي|स्पोर्ट्स जूते
👔|tie|cravatta|галстук|corbata|cravate|Krawatte|gravata|领带|ربطة عنق|टाई
👗|dress|vestito|платье|vestido|robe|Kleid|vestido|连衣裙|فستان|पोशाक
👖|jeans|jeans|джинсы|vaqueros|jean|Jeans|calça jeans|牛仔裤|جينز|जींस
👚|blouse|camicetta|блузка|blusa|chemisier|Bluse|blusa|女式衬衫|بلوزة|ब्लाउज़
🧢|baseball cap|berretto con visiera|кепка|gorra|casquette|Kappe|boné|鸭舌帽|قبعة بواقية|टोपी
🎨|purple|viola|фиолетовый|morado|violet|lila|roxo|紫色|بنفسجي|बैंगनी
🎨|grey|grigio|серый|gris|gris|grau|cinza|灰色|رمادي|स्लेटी
🎨|pink|rosa|розовый|rosa|rose|rosa|rosa|粉色|وردي|गुलाबी
🎨|brown|marrone|коричневый|marrón|marron|braun|marrom|棕色|بني|भूरा
🧣|My scarf is blue.|La mia sciarpa è blu.|Мой шарф синий.|Mi bufanda es azul.|Mon écharpe est bleue.|Mein Schal ist blau.|Meu cachecol é azul.|我的围巾是蓝色的。|وشاحي أزرق.|मेरा स्कार्फ़ नीला है।
🧥|I wear a coat in winter.|In inverno indosso un cappotto.|Зимой я ношу пальто.|Llevo abrigo en invierno.|Je porte un manteau en hiver.|Im Winter trage ich einen Mantel.|Uso casaco no inverno.|我冬天穿大衣。|أرتدي معطفًا في الشتاء.|मैं सर्दियों में कोट पहनता हूँ।
👟|Where are my trainers?|Dove sono le mie scarpe da ginnastica?|Где мои кроссовки?|¿Dónde están mis zapatillas deportivas?|Où sont mes baskets ?|Wo sind meine Turnschuhe?|Onde estão meus tênis?|我的运动鞋在哪里？|أين حذائي الرياضي؟|मेरे स्पोर्ट्स जूते कहाँ हैं?
👗|She is wearing a red dress.|Indossa un vestito rosso.|На ней красное платье.|Lleva un vestido rojo.|Elle porte une robe rouge.|Sie trägt ein rotes Kleid.|Ela está usando um vestido vermelho.|她穿着红色连衣裙。|ترتدي فستانًا أحمر.|उसने लाल पोशाक पहनी है।
🧤|Put on your gloves, please.|Mettiti i guanti, per favore.|Надень перчатки, пожалуйста.|Ponte los guantes, por favor.|Mets tes gants, s'il te plaît.|Zieh bitte deine Handschuhe an.|Coloque as luvas, por favor.|请戴上手套。|ارتد قفازاتك من فضلك.|कृपया दस्ताने पहनो।
👖|These jeans are too big.|Questi jeans sono troppo grandi.|Эти джинсы слишком большие.|Estos vaqueros son demasiado grandes.|Ce jean est trop grand.|Diese Jeans ist zu groß.|Esta calça jeans é grande demais.|这条牛仔裤太大了。|هذا الجينز كبير جدًا.|यह जींस बहुत बड़ी है।
`);
bank15('school',`
📒|a notebook|un quaderno|тетрадь|un cuaderno|un cahier|ein Heft|um caderno|练习本|دفتر|कॉपी
📚|a textbook|un libro di testo|учебник|un libro de texto|un manuel|ein Lehrbuch|um livro didático|课本|كتاب مدرسي|पाठ्यपुस्तक
🖊️|a pen|una penna|ручка|un bolígrafo|un stylo|ein Stift|uma caneta|笔|قلم|कलम
📏|a ruler|un righello|линейка|una regla|une règle|ein Lineal|uma régua|尺子|مسطرة|पैमाना
📌|a noticeboard|una bacheca|доска объявлений|un tablón de anuncios|un panneau d'affichage|ein Schwarzes Brett|um quadro de avisos|公告栏|لوحة إعلانات|सूचना पट्ट
🧮|a calculator|una calcolatrice|калькулятор|una calculadora|une calculatrice|ein Taschenrechner|uma calculadora|计算器|آلة حاسبة|कैलकुलेटर
📕|a dictionary|un dizionario|словарь|un diccionario|un dictionnaire|ein Wörterbuch|um dicionário|词典|قاموس|शब्दकोश
📝|homework|i compiti|домашнее задание|los deberes|les devoirs|Hausaufgaben|lição de casa|家庭作业|واجب منزلي|गृहकार्य
📝|an exam|un esame|экзамен|un examen|un examen|eine Prüfung|uma prova|考试|امتحان|परीक्षा
🔬|science|scienze|естествознание|ciencias|sciences|Naturwissenschaften|ciências|科学|علوم|विज्ञान
📖|history|storia|история|historia|histoire|Geschichte|história|历史|تاريخ|इतिहास
🌍|a language lesson|una lezione di lingua|урок языка|una clase de idiomas|un cours de langue|eine Sprachstunde|uma aula de idiomas|语言课|درس لغة|भाषा की कक्षा
📚|I forgot my textbook.|Ho dimenticato il libro di testo.|Я забыл учебник.|Olvidé mi libro de texto.|J'ai oublié mon manuel.|Ich habe mein Lehrbuch vergessen.|Esqueci meu livro didático.|我忘带课本了。|نسيت كتابي المدرسي.|मैं अपनी पाठ्यपुस्तक भूल गया।
📖|Open your book on page ten.|Apri il libro a pagina dieci.|Открой книгу на десятой странице.|Abre el libro en la página diez.|Ouvre ton livre à la page dix.|Schlag dein Buch auf Seite zehn auf.|Abra o livro na página dez.|请把书翻到第十页。|افتح كتابك على الصفحة العاشرة.|किताब का दसवाँ पन्ना खोलो।
✏️|Write the answer in your notebook.|Scrivi la risposta sul quaderno.|Напиши ответ в тетради.|Escribe la respuesta en tu cuaderno.|Écris la réponse dans ton cahier.|Schreib die Antwort in dein Heft.|Escreva a resposta no caderno.|把答案写在练习本上。|اكتب الإجابة في دفترك.|उत्तर अपनी कॉपी में लिखो।
📝|Have you done your homework?|Hai fatto i compiti?|Ты сделал домашнее задание?|¿Has hecho los deberes?|As-tu fait tes devoirs ?|Hast du deine Hausaufgaben gemacht?|Você fez a lição de casa?|你做完作业了吗？|هل أنهيت واجبك المنزلي؟|क्या तुमने गृहकार्य पूरा किया है?
❓|I don't understand this question.|Non capisco questa domanda.|Я не понимаю этот вопрос.|No entiendo esta pregunta.|Je ne comprends pas cette question.|Ich verstehe diese Frage nicht.|Não entendo esta pergunta.|我不明白这个问题。|لا أفهم هذا السؤال.|मुझे यह सवाल समझ में नहीं आता।
🗣️|Could you speak more slowly?|Potresti parlare più lentamente?|Можешь говорить помедленнее?|¿Podrías hablar más despacio?|Pourrais-tu parler plus lentement ?|Könntest du langsamer sprechen?|Você poderia falar mais devagar?|你能说慢一点吗？|هل يمكنك التحدث ببطء أكثر؟|क्या तुम थोड़ा धीरे बोल सकते हो?
📝|We have a test tomorrow.|Domani abbiamo una verifica.|Завтра у нас контрольная.|Mañana tenemos un examen.|Nous avons un contrôle demain.|Morgen schreiben wir einen Test.|Temos uma prova amanhã.|我们明天有测验。|لدينا اختبار غدًا.|कल हमारी परीक्षा है।
📕|Look up the word in the dictionary.|Cerca la parola nel dizionario.|Посмотри слово в словаре.|Busca la palabra en el diccionario.|Cherche le mot dans le dictionnaire.|Schlag das Wort im Wörterbuch nach.|Procure a palavra no dicionário.|查一下词典里的这个词。|ابحث عن الكلمة في القاموس.|शब्दकोश में यह शब्द ढूँढो।
`);
bank15('daily',`
🛏️|to wake up|svegliarsi|просыпаться|despertarse|se réveiller|aufwachen|acordar|醒来|يستيقظ|जागना
🚿|to take a shower|fare la doccia|принимать душ|ducharse|prendre une douche|duschen|tomar banho|洗澡|يستحم|नहाना
👕|to get dressed|vestirsi|одеваться|vestirse|s'habiller|sich anziehen|se vestir|穿衣服|يرتدي ملابسه|कपड़े पहनना
🍳|to cook|cucinare|готовить|cocinar|cuisiner|kochen|cozinhar|做饭|يطبخ|खाना पकाना
📖|to read|leggere|читать|leer|lire|lesen|ler|阅读|يقرأ|पढ़ना
📺|to watch television|guardare la TV|смотреть телевизор|ver la televisión|regarder la télévision|fernsehen|assistir à televisão|看电视|يشاهد التلفاز|टीवी देखना
🚶|to walk|camminare|ходить пешком|caminar|marcher|zu Fuß gehen|caminhar|走路|يمشي|पैदल चलना
🧹|to clean|pulire|убирать|limpiar|nettoyer|putzen|limpar|打扫|ينظف|साफ़ करना
⏰|I wake up at half past six.|Mi sveglio alle sei e mezza.|Я просыпаюсь в половине седьмого.|Me despierto a las seis y media.|Je me réveille à six heures et demie.|Ich wache um halb sieben auf.|Acordo às seis e meia.|我六点半醒来。|أستيقظ في السادسة والنصف.|मैं साढ़े छह बजे जागता हूँ।
🚿|First I take a shower.|Prima faccio la doccia.|Сначала я принимаю душ.|Primero me ducho.|D'abord, je prends une douche.|Zuerst dusche ich.|Primeiro tomo banho.|我先洗澡。|أستحم أولًا.|पहले मैं नहाता हूँ।
🏫|Then I go to school.|Poi vado a scuola.|Потом я иду в школу.|Luego voy a la escuela.|Ensuite, je vais à l'école.|Dann gehe ich zur Schule.|Depois vou à escola.|然后我去上学。|ثم أذهب إلى المدرسة.|फिर मैं स्कूल जाता हूँ।
🍳|We cook dinner together.|Prepariamo la cena insieme.|Мы вместе готовим ужин.|Preparamos la cena juntos.|Nous préparons le dîner ensemble.|Wir kochen zusammen Abendessen.|Preparamos o jantar juntos.|我们一起做晚饭。|نطبخ العشاء معًا.|हम साथ में रात का खाना बनाते हैं।
📖|I read before going to bed.|Leggo prima di andare a letto.|Я читаю перед сном.|Leo antes de acostarme.|Je lis avant de me coucher.|Ich lese vor dem Schlafengehen.|Leio antes de dormir.|我睡前看书。|أقرأ قبل النوم.|मैं सोने से पहले पढ़ता हूँ।
⏰|What time do you get up?|A che ora ti alzi?|Во сколько ты встаёшь?|¿A qué hora te levantas?|À quelle heure te lèves-tu ?|Um wie viel Uhr stehst du auf?|A que horas você se levanta?|你几点起床？|متى تنهض من السرير؟|तुम कितने बजे उठते हो?
`);
bank15('leisure',`
🎸|guitar|chitarra|гитара|guitarra|guitare|Gitarre|violão|吉他|غيتار|गिटार
🎹|piano|pianoforte|пианино|piano|piano|Klavier|piano|钢琴|بيانو|पियानो
🖌️|painting|pittura|рисование красками|pintura|peinture|Malen|pintura|绘画|رسم بالألوان|चित्रकारी
🧩|puzzle|puzzle|головоломка|rompecabezas|puzzle|Puzzle|quebra-cabeça|拼图|أحجية|पहेली
🎮|video game|videogioco|видеоигра|videojuego|jeu vidéo|Videospiel|videogame|电子游戏|لعبة فيديو|वीडियो गेम
🏊|swimming|nuoto|плавание|natación|natation|Schwimmen|natação|游泳|سباحة|तैराकी
🏃|running|corsa|бег|carrera|course à pied|Laufen|corrida|跑步|جري|दौड़ना
🚴|cycling|ciclismo|езда на велосипеде|ciclismo|cyclisme|Radfahren|ciclismo|骑自行车|ركوب الدراجة|साइकिल चलाना
🏀|basketball|pallacanestro|баскетбол|baloncesto|basket-ball|Basketball|basquete|篮球|كرة السلة|बास्केटबॉल
🎾|tennis|tennis|теннис|tenis|tennis|Tennis|tênis|网球|تنس|टेनिस
🎸|I play the guitar after school.|Suono la chitarra dopo la scuola.|Я играю на гитаре после школы.|Toco la guitarra después de clase.|Je joue de la guitare après l'école.|Ich spiele nach der Schule Gitarre.|Toco violão depois da escola.|我放学后弹吉他。|أعزف على الغيتار بعد المدرسة.|मैं स्कूल के बाद गिटार बजाता हूँ।
🏊|Can you swim?|Sai nuotare?|Ты умеешь плавать?|¿Sabes nadar?|Sais-tu nager ?|Kannst du schwimmen?|Você sabe nadar?|你会游泳吗？|هل تستطيع السباحة؟|क्या तुम तैर सकते हो?
⚽|Let's play football on Saturday.|Giochiamo a calcio sabato.|Давай сыграем в футбол в субботу.|Juguemos al fútbol el sábado.|Jouons au football samedi.|Lass uns am Samstag Fußball spielen.|Vamos jogar futebol no sábado.|我们周六踢足球吧。|لنلعب كرة القدم يوم السبت.|चलो शनिवार को फ़ुटबॉल खेलें।
🖌️|I like drawing animals.|Mi piace disegnare animali.|Мне нравится рисовать животных.|Me gusta dibujar animales.|J'aime dessiner des animaux.|Ich zeichne gern Tiere.|Gosto de desenhar animais.|我喜欢画动物。|أحب رسم الحيوانات.|मुझे जानवरों के चित्र बनाना पसंद है।
🚴|My friend rides a bike every day.|Il mio amico va in bici ogni giorno.|Мой друг каждый день ездит на велосипеде.|Mi amigo monta en bici cada día.|Mon ami fait du vélo chaque jour.|Mein Freund fährt jeden Tag Fahrrad.|Meu amigo anda de bicicleta todos os dias.|我的朋友每天骑自行车。|يركب صديقي الدراجة كل يوم.|मेरा दोस्त रोज़ साइकिल चलाता है।
🎮|What do you do in your free time?|Cosa fai nel tempo libero?|Что ты делаешь в свободное время?|¿Qué haces en tu tiempo libre?|Que fais-tu pendant ton temps libre ?|Was machst du in deiner Freizeit?|O que você faz no tempo livre?|你空闲时做什么？|ماذا تفعل في وقت فراغك؟|तुम खाली समय में क्या करते हो?
`);
bank15('nature',`
🌳|a tree|un albero|дерево|un árbol|un arbre|ein Baum|uma árvore|树|شجرة|पेड़
🌷|a flower|un fiore|цветок|una flor|une fleur|eine Blume|uma flor|花|زهرة|फूल
🌿|grass|erba|трава|hierba|herbe|Gras|grama|草|عشب|घास
⛰️|mountain|montagna|гора|montaña|montagne|Berg|montanha|山|جبل|पहाड़
🏞️|river|fiume|река|río|rivière|Fluss|rio|河|نهر|नदी
🌊|sea|mare|море|mar|mer|Meer|mar|海|بحر|समुद्र
🏖️|beach|spiaggia|пляж|playa|plage|Strand|praia|海滩|شاطئ|समुद्र तट
🌲|forest|bosco|лес|bosque|forêt|Wald|floresta|森林|غابة|जंगल
☁️|cloud|nuvola|облако|nube|nuage|Wolke|nuvem|云|سحابة|बादल
🌬️|wind|vento|ветер|viento|vent|Wind|vento|风|رياح|हवा
❄️|snow|neve|снег|nieve|neige|Schnee|neve|雪|ثلج|बर्फ़
🌫️|fog|nebbia|туман|niebla|brouillard|Nebel|neblina|雾|ضباب|कोहरा
🌳|There are many trees in the park.|Ci sono molti alberi nel parco.|В парке много деревьев.|Hay muchos árboles en el parque.|Il y a beaucoup d'arbres dans le parc.|Im Park gibt es viele Bäume.|Há muitas árvores no parque.|公园里有很多树。|توجد أشجار كثيرة في الحديقة.|पार्क में बहुत पेड़ हैं।
☀️|It is sunny today.|Oggi c'è il sole.|Сегодня солнечно.|Hoy hace sol.|Il fait beau aujourd'hui.|Heute scheint die Sonne.|Hoje está ensolarado.|今天阳光明媚。|الجو مشمس اليوم.|आज धूप है।
🌬️|It is windy outside.|Fuori c'è vento.|На улице ветрено.|Hace viento fuera.|Il y a du vent dehors.|Draußen ist es windig.|Está ventando lá fora.|外面有风。|الجو عاصف في الخارج.|बाहर हवा चल रही है।
🌧️|Is it raining now?|Sta piovendo adesso?|Сейчас идёт дождь?|¿Está lloviendo ahora?|Est-ce qu'il pleut maintenant ?|Regnet es gerade?|Está chovendo agora?|现在下雨吗？|هل تمطر الآن؟|क्या अभी बारिश हो रही है?
❄️|It snows in winter.|In inverno nevica.|Зимой идёт снег.|En invierno nieva.|Il neige en hiver.|Im Winter schneit es.|Neva no inverno.|冬天下雪。|يتساقط الثلج في الشتاء.|सर्दियों में बर्फ़ पड़ती है।
🏞️|We walk by the river.|Passeggiamo lungo il fiume.|Мы гуляем вдоль реки.|Paseamos junto al río.|Nous nous promenons le long de la rivière.|Wir gehen am Fluss spazieren.|Caminhamos à beira do rio.|我们沿着河散步。|نتمشى بجانب النهر.|हम नदी के किनारे टहलते हैं।
`);
bank15('town',`
🏥|hospital|ospedale|больница|hospital|hôpital|Krankenhaus|hospital|医院|مستشفى|अस्पताल
🏪|shop|negozio|магазин|tienda|magasin|Geschäft|loja|商店|متجر|दुकान
🏦|bank|banca|банк|banco|banque|Bank|banco|银行|بنك|बैंक
📮|post office|ufficio postale|почта|oficina de correos|bureau de poste|Postamt|correio|邮局|مكتب البريد|डाकघर
📚|library|biblioteca|библиотека|biblioteca|bibliothèque|Bibliothek|biblioteca|图书馆|مكتبة|पुस्तकालय
⛽|petrol station|distributore di benzina|заправка|gasolinera|station-service|Tankstelle|posto de gasolina|加油站|محطة وقود|पेट्रोल पंप
🚏|bus stop|fermata dell'autobus|автобусная остановка|parada de autobús|arrêt de bus|Bushaltestelle|ponto de ônibus|公交车站|موقف حافلة|बस स्टॉप
🚲|bicycle|bicicletta|велосипед|bicicleta|vélo|Fahrrad|bicicleta|自行车|دراجة|साइकिल
🚇|underground train|metropolitana|метро|metro|métro|U-Bahn|metrô|地铁|مترو|मेट्रो
🚕|taxi|taxi|такси|taxi|taxi|Taxi|táxi|出租车|سيارة أجرة|टैक्सी
🚦|traffic lights|semaforo|светофор|semáforo|feu de circulation|Ampel|semáforo|红绿灯|إشارة مرور|ट्रैफ़िक लाइट
🚸|pedestrian crossing|attraversamento pedonale|пешеходный переход|paso de peatones|passage piéton|Zebrastreifen|faixa de pedestres|人行横道|ممر مشاة|पैदल यात्री क्रॉसिंग
🚏|Where is the bus stop?|Dov'è la fermata dell'autobus?|Где автобусная остановка?|¿Dónde está la parada de autobús?|Où est l'arrêt de bus ?|Wo ist die Bushaltestelle?|Onde fica o ponto de ônibus?|公交车站在哪里？|أين موقف الحافلة؟|बस स्टॉप कहाँ है?
📮|The post office is opposite the bank.|L'ufficio postale è di fronte alla banca.|Почта напротив банка.|La oficina de correos está enfrente del banco.|Le bureau de poste est en face de la banque.|Das Postamt ist gegenüber der Bank.|O correio fica em frente ao banco.|邮局在银行对面。|مكتب البريد مقابل البنك.|डाकघर बैंक के सामने है।
🚦|Turn left at the traffic lights.|Gira a sinistra al semaforo.|Поверни налево у светофора.|Gira a la izquierda en el semáforo.|Tourne à gauche au feu.|Biege an der Ampel links ab.|Vire à esquerda no semáforo.|在红绿灯处左转。|انعطف يسارًا عند الإشارة.|ट्रैफ़िक लाइट पर बाएँ मुड़ो।
🚸|Cross the road here.|Attraversa la strada qui.|Перейди дорогу здесь.|Cruza la calle aquí.|Traverse la rue ici.|Überquere hier die Straße.|Atravesse a rua aqui.|在这里过马路。|اعبر الطريق هنا.|यहाँ सड़क पार करो।
🚲|I go to work by bicycle.|Vado al lavoro in bicicletta.|Я езжу на работу на велосипеде.|Voy al trabajo en bicicleta.|Je vais au travail à vélo.|Ich fahre mit dem Fahrrad zur Arbeit.|Vou de bicicleta ao trabalho.|我骑自行车上班。|أذهب إلى العمل بالدراجة.|मैं साइकिल से काम पर जाता हूँ।
🚇|We take the underground to the centre.|Prendiamo la metro per andare in centro.|Мы едем в центр на метро.|Tomamos el metro al centro.|Nous prenons le métro pour aller au centre.|Wir fahren mit der U-Bahn ins Zentrum.|Pegamos o metrô para o centro.|我们坐地铁去市中心。|نأخذ المترو إلى وسط المدينة.|हम शहर के केंद्र तक मेट्रो से जाते हैं।
`);
bank15('emotions',`
😊|happy|felice|счастливый|feliz|heureux|glücklich|feliz|开心|سعيد|खुश
😢|sad|triste|грустный|triste|triste|traurig|triste|难过|حزين|उदास
😴|tired|stanco|уставший|cansado|fatigué|müde|cansado|累|متعب|थका
😡|angry|arrabbiato|сердитый|enfadado|en colère|wütend|irritado|生气|غاضب|गुस्से में
😨|afraid|spaventato|испуганный|asustado|effrayé|ängstlich|assustado|害怕|خائف|डरा हुआ
😌|calm|calmo|спокойный|tranquilo|calme|ruhig|calmo|平静|هادئ|शांत
😲|surprised|sorpreso|удивлённый|sorprendido|surpris|überrascht|surpreso|惊讶|متفاجئ|हैरान
😟|worried|preoccupato|обеспокоенный|preocupado|inquiet|besorgt|preocupado|担心|قلق|चिंतित
🥶|cold (feeling)|ho freddo|мне холодно|tengo frío|j'ai froid|mir ist kalt|estou com frio|我觉得冷|أشعر بالبرد|मुझे ठंड लग रही है
🥵|hot (feeling)|ho caldo|мне жарко|tengo calor|j'ai chaud|mir ist warm|estou com calor|我觉得热|أشعر بالحر|मुझे गर्मी लग रही है
😊|I am happy to see you.|Sono felice di vederti.|Я рад тебя видеть.|Me alegra verte.|Je suis heureux de te voir.|Ich freue mich, dich zu sehen.|Fico feliz em ver você.|很高兴见到你。|أنا سعيد برؤيتك.|तुमसे मिलकर खुशी हुई।
😴|I am tired today.|Oggi sono stanco.|Сегодня я устал.|Hoy estoy cansado.|Je suis fatigué aujourd'hui.|Ich bin heute müde.|Hoje estou cansado.|我今天很累。|أنا متعب اليوم.|मैं आज थका हुआ हूँ।
😟|Why are you worried?|Perché sei preoccupato?|Почему ты беспокоишься?|¿Por qué estás preocupado?|Pourquoi es-tu inquiet ?|Warum machst du dir Sorgen?|Por que você está preocupado?|你为什么担心？|لماذا أنت قلق؟|तुम चिंतित क्यों हो?
😌|Don't worry. Everything is fine.|Non preoccuparti. Va tutto bene.|Не волнуйся. Всё хорошо.|No te preocupes. Todo está bien.|Ne t'inquiète pas. Tout va bien.|Mach dir keine Sorgen. Alles ist gut.|Não se preocupe. Está tudo bem.|别担心。一切都好。|لا تقلق، كل شيء بخير.|चिंता मत करो। सब ठीक है।
😢|She feels sad today.|Oggi si sente triste.|Сегодня ей грустно.|Hoy se siente triste.|Elle se sent triste aujourd'hui.|Sie ist heute traurig.|Hoje ela está triste.|她今天很难过。|تشعر بالحزن اليوم.|वह आज उदास है।
💬|Can I help you?|Posso aiutarti?|Могу я тебе помочь?|¿Puedo ayudarte?|Puis-je t'aider ?|Kann ich dir helfen?|Posso ajudar você?|我能帮你吗？|هل يمكنني مساعدتك؟|क्या मैं तुम्हारी मदद कर सकता हूँ?
`);
bank15('communication',`
👋|Good to see you.|Che bello vederti.|Рад тебя видеть.|Qué bueno verte.|Ça fait plaisir de te voir.|Schön, dich zu sehen.|Que bom ver você.|很高兴见到你。|سعيد برؤيتك.|तुमसे मिलकर अच्छा लगा।
🌅|How is your day going?|Come va la giornata?|Как проходит твой день?|¿Cómo va tu día?|Comment se passe ta journée ?|Wie läuft dein Tag?|Como está sendo seu dia?|你今天过得怎么样？|كيف يسير يومك؟|तुम्हारा दिन कैसा जा रहा है?
🙂|Very well, thank you.|Molto bene, grazie.|Очень хорошо, спасибо.|Muy bien, gracias.|Très bien, merci.|Sehr gut, danke.|Muito bem, obrigado.|很好，谢谢。|بخير جدًا، شكرًا.|बहुत अच्छा, धन्यवाद।
🗣️|I don't speak very well yet.|Non parlo ancora molto bene.|Я пока не очень хорошо говорю.|Todavía no hablo muy bien.|Je ne parle pas encore très bien.|Ich spreche noch nicht so gut.|Ainda não falo muito bem.|我说得还不太好。|لا أتحدث جيدًا بعد.|मैं अभी बहुत अच्छी तरह नहीं बोलता हूँ।
❓|What does this word mean?|Che cosa significa questa parola?|Что означает это слово?|¿Qué significa esta palabra?|Que signifie ce mot ?|Was bedeutet dieses Wort?|O que significa esta palavra?|这个词是什么意思？|ماذا تعني هذه الكلمة؟|इस शब्द का क्या मतलब है?
✏️|How do you spell it?|Come si scrive?|Как это пишется?|¿Cómo se escribe?|Comment ça s'écrit ?|Wie schreibt man das?|Como se escreve?|这个怎么拼写？|كيف تُكتب هذه الكلمة؟|इसे कैसे लिखते हैं?
🔁|Say that again, please.|Ripetilo, per favore.|Повтори, пожалуйста.|Repítelo, por favor.|Répète, s'il te plaît.|Sag das bitte noch einmal.|Repita, por favor.|请再说一遍。|كرر ذلك من فضلك.|कृपया फिर से कहो।
🙏|Thank you for your help.|Grazie per il tuo aiuto.|Спасибо за помощь.|Gracias por tu ayuda.|Merci pour ton aide.|Danke für deine Hilfe.|Obrigado pela ajuda.|谢谢你的帮助。|شكرًا على مساعدتك.|तुम्हारी मदद के लिए धन्यवाद।
👋|See you next week.|Ci vediamo la prossima settimana.|До встречи на следующей неделе.|Nos vemos la semana que viene.|À la semaine prochaine.|Bis nächste Woche.|Até a próxima semana.|下周见。|أراك الأسبوع المقبل.|अगले हफ़्ते मिलते हैं।
📱|Can you send me a message?|Puoi mandarmi un messaggio?|Можешь отправить мне сообщение?|¿Puedes enviarme un mensaje?|Peux-tu m'envoyer un message ?|Kannst du mir eine Nachricht schicken?|Você pode me mandar uma mensagem?|你能给我发条消息吗？|هل يمكنك إرسال رسالة لي؟|क्या तुम मुझे संदेश भेज सकते हो?
📱|I'll call you later.|Ti chiamo più tardi.|Я позвоню тебе позже.|Te llamo más tarde.|Je t'appellerai plus tard.|Ich rufe dich später an.|Ligo para você mais tarde.|我晚点给你打电话。|سأتصل بك لاحقًا.|मैं तुम्हें बाद में फ़ोन करूँगा।
🗣️|Where do you live?|Dove abiti?|Где ты живёшь?|¿Dónde vives?|Où habites-tu ?|Wo wohnst du?|Onde você mora?|你住在哪里？|أين تسكن؟|तुम कहाँ रहते हो?
`);
bank15('dates',`
📅|the day before yesterday|l'altro ieri|позавчера|anteayer|avant-hier|vorgestern|anteontem|前天|أول أمس|परसों (बीता हुआ)
📅|the day after tomorrow|dopodomani|послезавтра|pasado mañana|après-demain|übermorgen|depois de amanhã|后天|بعد غد|परसों (आने वाला)
🌅|early in the morning|di prima mattina|рано утром|temprano por la mañana|tôt le matin|früh am Morgen|de manhã cedo|一大早|في الصباح الباكر|सुबह जल्दी
🌙|late at night|a tarda notte|поздно ночью|tarde por la noche|tard dans la nuit|spät in der Nacht|tarde da noite|深夜|في وقت متأخر من الليل|देर रात
⌚|a quarter to six|le sei meno un quarto|без четверти шесть|las seis menos cuarto|six heures moins le quart|Viertel vor sechs|quinze para as seis|五点四十五分|السادسة إلا ربعًا|पौने छह
⌚|half past three|le tre e mezza|половина четвёртого|las tres y media|trois heures et demie|halb vier|três e meia|三点半|الثالثة والنصف|साढ़े तीन
📅|next month|il mese prossimo|в следующем месяце|el mes próximo|le mois prochain|nächsten Monat|no próximo mês|下个月|الشهر المقبل|अगले महीने
📅|last year|l'anno scorso|в прошлом году|el año pasado|l'année dernière|letztes Jahr|no ano passado|去年|العام الماضي|पिछले साल
⌚|What time is it?|Che ore sono?|Который час?|¿Qué hora es?|Quelle heure est-il ?|Wie spät ist es?|Que horas são?|现在几点？|كم الساعة؟|कितने बजे हैं?
⌚|It is quarter to six.|Sono le sei meno un quarto.|Без четверти шесть.|Son las seis menos cuarto.|Il est six heures moins le quart.|Es ist Viertel vor sechs.|São quinze para as seis.|现在五点四十五分。|الساعة السادسة إلا ربعًا.|पौने छह बजे हैं।
📅|Today is Wednesday.|Oggi è mercoledì.|Сегодня среда.|Hoy es miércoles.|Aujourd'hui, c'est mercredi.|Heute ist Mittwoch.|Hoje é quarta-feira.|今天是星期三。|اليوم الأربعاء.|आज बुधवार है।
🎂|My birthday is in April.|Il mio compleanno è ad aprile.|Мой день рождения в апреле.|Mi cumpleaños es en abril.|Mon anniversaire est en avril.|Mein Geburtstag ist im April.|Meu aniversário é em abril.|我的生日在四月。|عيد ميلادي في أبريل.|मेरा जन्मदिन अप्रैल में है।
📅|See you on Monday at nine.|Ci vediamo lunedì alle nove.|Увидимся в понедельник в девять.|Nos vemos el lunes a las nueve.|À lundi à neuf heures.|Bis Montag um neun.|Até segunda às nove.|星期一九点见。|أراك يوم الاثنين في التاسعة.|सोमवार को नौ बजे मिलते हैं।
📅|We have two weeks of holidays.|Abbiamo due settimane di vacanza.|У нас две недели каникул.|Tenemos dos semanas de vacaciones.|Nous avons deux semaines de vacances.|Wir haben zwei Wochen Ferien.|Temos duas semanas de férias.|我们有两周假期。|لدينا أسبوعان من العطلة.|हमारी दो हफ़्ते की छुट्टी है।
`);
bank15('work-basic',`
👷|builder|muratore|строитель|albañil|maçon|Maurer|pedreiro|建筑工人|عامل بناء|राजमिस्त्री
👮|police officer|agente di polizia|полицейский|policía|policier|Polizist|policial|警察|شرطي|पुलिस अधिकारी
🧑‍🍳|baker|fornaio|пекарь|panadero|boulanger|Bäcker|padeiro|面包师|خباز|बेकर
🧑‍💻|programmer|programmatore|программист|programador|programmeur|Programmierer|programador|程序员|مبرمج|प्रोग्रामर
🧑‍⚕️|dentist|dentista|стоматолог|dentista|dentiste|Zahnarzt|dentista|牙医|طبيب أسنان|दंत चिकित्सक
🧑‍🔧|mechanic|meccanico|механик|mecánico|mécanicien|Mechaniker|mecânico|机械师|ميكانيكي|मैकेनिक
🏪|shop assistant|commesso|продавец-консультант|dependiente|vendeur|Verkäufer|vendedor|店员|بائع|दुकान का कर्मचारी
🧑‍🏫|My mother is a teacher.|Mia madre è insegnante.|Моя мама — учительница.|Mi madre es profesora.|Ma mère est enseignante.|Meine Mutter ist Lehrerin.|Minha mãe é professora.|我妈妈是老师。|أمي معلمة.|मेरी माँ शिक्षिका हैं।
🏥|My father works in a hospital.|Mio padre lavora in ospedale.|Мой отец работает в больнице.|Mi padre trabaja en un hospital.|Mon père travaille dans un hôpital.|Mein Vater arbeitet in einem Krankenhaus.|Meu pai trabalha em um hospital.|我爸爸在医院工作。|يعمل أبي في مستشفى.|मेरे पिता अस्पताल में काम करते हैं।
🧑‍🍳|The baker makes bread.|Il fornaio fa il pane.|Пекарь печёт хлеб.|El panadero hace pan.|Le boulanger fait du pain.|Der Bäcker backt Brot.|O padeiro faz pão.|面包师做面包。|يخبز الخباز الخبز.|बेकर रोटी बनाता है।
🧑‍💻|What do you do for work?|Che lavoro fai?|Кем ты работаешь?|¿A qué te dedicas?|Quel est ton métier ?|Was machst du beruflich?|Com o que você trabalha?|你做什么工作？|ما عملك؟|तुम क्या काम करते हो?
🏪|I work in a small shop.|Lavoro in un piccolo negozio.|Я работаю в маленьком магазине.|Trabajo en una tienda pequeña.|Je travaille dans un petit magasin.|Ich arbeite in einem kleinen Geschäft.|Trabalho em uma loja pequena.|我在一家小商店工作。|أعمل في متجر صغير.|मैं एक छोटी दुकान में काम करता हूँ।
`);
bank15('shapes',`
🔷|a circle|un cerchio|круг|un círculo|un cercle|ein Kreis|um círculo|圆形|دائرة|वृत्त
🔺|a triangle|un triangolo|треугольник|un triángulo|un triangle|ein Dreieck|um triângulo|三角形|مثلث|त्रिकोण
🟦|a rectangle|un rettangolo|прямоугольник|un rectángulo|un rectangle|ein Rechteck|um retângulo|长方形|مستطيل|आयत
⭐|a star|una stella|звезда|una estrella|une étoile|ein Stern|uma estrela|星形|نجمة|तारा
🔵|Draw a blue circle.|Disegna un cerchio blu.|Нарисуй синий круг.|Dibuja un círculo azul.|Dessine un cercle bleu.|Zeichne einen blauen Kreis.|Desenhe um círculo azul.|画一个蓝色的圆。|ارسم دائرة زرقاء.|एक नीला वृत्त बनाओ।
🔺|The triangle has three sides.|Il triangolo ha tre lati.|У треугольника три стороны.|El triángulo tiene tres lados.|Le triangle a trois côtés.|Das Dreieck hat drei Seiten.|O triângulo tem três lados.|三角形有三条边。|للمثلث ثلاثة أضلاع.|त्रिकोण की तीन भुजाएँ होती हैं।
⬜|The square is white.|Il quadrato è bianco.|Квадрат белый.|El cuadrado es blanco.|Le carré est blanc.|Das Quadrat ist weiß.|O quadrado é branco.|正方形是白色的。|المربع أبيض.|वर्ग सफ़ेद है।
`);
bank15('travel2',`
🧳|hand luggage|bagaglio a mano|ручная кладь|equipaje de mano|bagage à main|Handgepäck|bagagem de mão|手提行李|أمتعة يدوية|हाथ का सामान
🎫|a return ticket|un biglietto di andata e ritorno|билет туда и обратно|un billete de ida y vuelta|un billet aller-retour|eine Hin- und Rückfahrkarte|uma passagem de ida e volta|往返票|تذكرة ذهاب وإياب|आने-जाने का टिकट
🚆|Which platform does the train leave from?|Da quale binario parte il treno?|С какой платформы отправляется поезд?|¿De qué andén sale el tren?|De quel quai part le train ?|Von welchem Gleis fährt der Zug ab?|De qual plataforma sai o trem?|火车从哪个站台出发？|من أي رصيف ينطلق القطار؟|ट्रेन किस प्लेटफ़ॉर्म से जाती है?
✈️|My flight has been delayed.|Il mio volo è in ritardo.|Мой рейс задержан.|Mi vuelo se ha retrasado.|Mon vol a été retardé.|Mein Flug hat Verspätung.|Meu voo está atrasado.|我的航班延误了。|تأخرت رحلتي.|मेरी उड़ान में देरी हो गई है।
🏨|I have a reservation for two nights.|Ho una prenotazione per due notti.|У меня бронь на две ночи.|Tengo una reserva para dos noches.|J’ai une réservation pour deux nuits.|Ich habe für zwei Nächte reserviert.|Tenho uma reserva para duas noites.|我预订了两晚。|لدي حجز لليلتين.|मेरी दो रातों की बुकिंग है।
🧭|How do I get to the city centre?|Come arrivo in centro?|Как добраться до центра города?|¿Cómo llego al centro?|Comment aller au centre-ville ?|Wie komme ich ins Stadtzentrum?|Como chego ao centro da cidade?|怎么去市中心？|كيف أصل إلى وسط المدينة؟|मैं शहर के केंद्र तक कैसे पहुँचूँ?
🎒|I left my bag on the bus.|Ho lasciato la borsa sull’autobus.|Я оставил сумку в автобусе.|Dejé mi bolso en el autobús.|J’ai laissé mon sac dans le bus.|Ich habe meine Tasche im Bus vergessen.|Deixei minha bolsa no ônibus.|我把包落在公交车上了。|تركت حقيبتي في الحافلة.|मैं अपना बैग बस में भूल गया।
`);
bank15('shopping2',`
🧾|a receipt|uno scontrino|чек|un recibo|un ticket de caisse|ein Kassenbon|um recibo|收据|إيصال|रसीद
💳|Could I pay by card?|Posso pagare con la carta?|Можно оплатить картой?|¿Puedo pagar con tarjeta?|Puis-je payer par carte ?|Kann ich mit Karte bezahlen?|Posso pagar com cartão?|可以刷卡吗？|هل يمكنني الدفع بالبطاقة؟|क्या मैं कार्ड से भुगतान कर सकता हूँ?
👕|Do you have this in a larger size?|Ce l’ha in una taglia più grande?|У вас есть это на размер больше?|¿Tiene esto en una talla más grande?|Vous avez une taille au-dessus ?|Haben Sie das eine Nummer größer?|Tem isto em um tamanho maior?|这个有大一号的吗？|هل لديكم مقاس أكبر من هذا؟|क्या यह बड़े साइज़ में है?
💵|How much is it altogether?|Quanto costa in tutto?|Сколько стоит всё вместе?|¿Cuánto cuesta todo?|Combien ça fait en tout ?|Wie viel kostet das insgesamt?|Quanto custa tudo?|一共多少钱？|كم يبلغ المجموع؟|कुल कितने पैसे हुए?
🛍️|I would like to return this item.|Vorrei restituire questo articolo.|Я хотел бы вернуть этот товар.|Quisiera devolver este artículo.|Je voudrais retourner cet article.|Ich möchte diesen Artikel zurückgeben.|Gostaria de devolver este produto.|我想退掉这件商品。|أود إرجاع هذه السلعة.|मैं यह सामान वापस करना चाहता हूँ।
🥬|Is this fresh?|È fresco?|Это свежее?|¿Está fresco?|C’est frais ?|Ist das frisch?|Está fresco?|这个新鲜吗？|هل هذا طازج؟|क्या यह ताज़ा है?
`);
bank15('restaurant2',`
🥗|a side dish|un contorno|гарнир|una guarnición|un accompagnement|eine Beilage|um acompanhamento|配菜|طبق جانبي|साथ में परोसा जाने वाला व्यंजन
🍽️|Could we see the menu, please?|Possiamo vedere il menù, per favore?|Можно нам меню, пожалуйста?|¿Podemos ver el menú, por favor?|Pourrions-nous voir le menu, s’il vous plaît ?|Könnten wir bitte die Speisekarte sehen?|Podemos ver o cardápio, por favor?|请给我们看一下菜单好吗？|هل يمكننا رؤية قائمة الطعام، من فضلك؟|क्या हमें मेनू मिल सकता है?
🥜|Does this dish contain nuts?|Questo piatto contiene frutta a guscio?|В этом блюде есть орехи?|¿Este plato contiene frutos secos?|Ce plat contient-il des fruits à coque ?|Enthält dieses Gericht Nüsse?|Este prato contém castanhas?|这道菜含坚果吗？|هل يحتوي هذا الطبق على المكسرات؟|क्या इस व्यंजन में मेवे हैं?
🥄|Add a spoonful of sugar.|Aggiungi un cucchiaio di zucchero.|Добавь ложку сахара.|Añade una cucharada de azúcar.|Ajoute une cuillerée de sucre.|Gib einen Löffel Zucker dazu.|Adicione uma colher de açúcar.|加一勺糖。|أضف ملعقة من السكر.|एक चम्मच चीनी डालो।
🍲|Let the soup cool down.|Lascia raffreddare la zuppa.|Дай супу остыть.|Deja que se enfríe la sopa.|Laisse refroidir la soupe.|Lass die Suppe abkühlen.|Deixe a sopa esfriar.|让汤凉一下。|اترك الحساء يبرد.|सूप को ठंडा होने दो।
💳|Could we have separate bills?|Possiamo avere conti separati?|Можно нам отдельные счета?|¿Podemos pagar por separado?|Pourrions-nous avoir des additions séparées ?|Könnten wir getrennt bezahlen?|Podemos pagar separadamente?|我们可以分开结账吗？|هل يمكننا الدفع بشكل منفصل؟|क्या हम अलग-अलग भुगतान कर सकते हैं?
`);
bank15('services2',`
📅|an appointment|un appuntamento|запись на приём|una cita|un rendez-vous|ein Termin|um horário marcado|预约|موعد|मुलाक़ात का समय
📦|a delivery address|un indirizzo di consegna|адрес доставки|una dirección de entrega|une adresse de livraison|eine Lieferadresse|um endereço de entrega|送货地址|عنوان التسليم|डिलीवरी का पता
📞|Could I change my appointment?|Potrei spostare il mio appuntamento?|Можно перенести мою запись?|¿Podría cambiar mi cita?|Pourrais-je déplacer mon rendez-vous ?|Könnte ich meinen Termin verschieben?|Posso remarcar meu horário?|我可以改一下预约时间吗？|هل يمكنني تغيير موعدي؟|क्या मैं अपनी मुलाक़ात का समय बदल सकता हूँ?
🏠|Is water included in the rent?|L’acqua è inclusa nell’affitto?|Вода включена в арендную плату?|¿El agua está incluida en el alquiler?|L’eau est-elle comprise dans le loyer ?|Ist Wasser in der Miete enthalten?|A água está incluída no aluguel?|房租包含水费吗？|هل الماء مشمول في الإيجار؟|क्या किराए में पानी का बिल शामिल है?
📦|When will the package arrive?|Quando arriverà il pacco?|Когда придёт посылка?|¿Cuándo llegará el paquete?|Quand le colis arrivera-t-il ?|Wann kommt das Paket an?|Quando o pacote vai chegar?|包裹什么时候到？|متى سيصل الطرد؟|पार्सल कब पहुँचेगा?
🧹|I need to clean the kitchen.|Devo pulire la cucina.|Мне нужно убрать кухню.|Tengo que limpiar la cocina.|Je dois nettoyer la cuisine.|Ich muss die Küche putzen.|Preciso limpar a cozinha.|我需要打扫厨房。|عليّ تنظيف المطبخ.|मुझे रसोई साफ़ करनी है।
`);
bank15('health2',`
🌡️|a fever|la febbre|повышенная температура|fiebre|de la fièvre|Fieber|febre|发烧|حمّى|बुख़ार
💊|a prescription|una ricetta medica|рецепт врача|una receta médica|une ordonnance|ein Rezept|uma receita médica|处方|وصفة طبية|डॉक्टर का पर्चा
🏥|I have had a headache since yesterday.|Ho mal di testa da ieri.|У меня со вчерашнего дня болит голова.|Me duele la cabeza desde ayer.|J’ai mal à la tête depuis hier.|Ich habe seit gestern Kopfschmerzen.|Estou com dor de cabeça desde ontem.|我从昨天开始头疼。|أعاني من صداع منذ أمس.|कल से मेरे सिर में दर्द है।
☎️|Is there a doctor nearby?|C’è un medico qui vicino?|Здесь поблизости есть врач?|¿Hay un médico cerca?|Y a-t-il un médecin à proximité ?|Gibt es hier in der Nähe einen Arzt?|Há algum médico por perto?|附近有医生吗？|هل يوجد طبيب قريب؟|क्या पास में कोई डॉक्टर है?
🐕|My dog hasn't eaten today.|Oggi il mio cane non ha mangiato.|Моя собака сегодня не ела.|Mi perro no ha comido hoy.|Mon chien n’a pas mangé aujourd’hui.|Mein Hund hat heute nichts gefressen.|Meu cachorro não comeu hoje.|我的狗今天没吃东西。|لم يأكل كلبي اليوم.|मेरे कुत्ते ने आज कुछ नहीं खाया।
`);
bank15('social2',`
🎟️|an exhibition|una mostra|выставка|una exposición|une exposition|eine Ausstellung|uma exposição|展览|معرض|प्रदर्शनी
🎬|What time does the film start?|A che ora inizia il film?|Во сколько начинается фильм?|¿A qué hora empieza la película?|À quelle heure commence le film ?|Um wie viel Uhr beginnt der Film?|A que horas começa o filme?|电影几点开始？|متى يبدأ الفيلم؟|फ़िल्म कितने बजे शुरू होती है?
🎉|Would you like to come with us?|Ti piacerebbe venire con noi?|Хочешь пойти с нами?|¿Te gustaría venir con nosotros?|Tu aimerais venir avec nous ?|Möchtest du mit uns kommen?|Você gostaria de vir conosco?|你想和我们一起去吗？|هل ترغب في المجيء معنا؟|क्या तुम हमारे साथ आना चाहोगे?
🤝|Let's meet in front of the museum.|Vediamoci davanti al museo.|Давай встретимся перед музеем.|Quedemos delante del museo.|Retrouvons-nous devant le musée.|Treffen wir uns vor dem Museum.|Vamos nos encontrar em frente ao museu.|我们在博物馆门口见吧。|لنلتقِ أمام المتحف.|चलो संग्रहालय के सामने मिलते हैं।
☔|If it rains, we can stay inside.|Se piove, possiamo restare dentro.|Если пойдёт дождь, мы можем остаться в помещении.|Si llueve, podemos quedarnos dentro.|S’il pleut, on peut rester à l’intérieur.|Wenn es regnet, können wir drinnen bleiben.|Se chover, podemos ficar dentro.|如果下雨，我们可以待在室内。|إذا هطل المطر، يمكننا البقاء في الداخل.|अगर बारिश हुई, तो हम अंदर रह सकते हैं।
`);
bank15('admin2',`
🏦|a bank transfer|un bonifico|банковский перевод|una transferencia bancaria|un virement bancaire|eine Überweisung|uma transferência bancária|银行转账|تحويل مصرفي|बैंक हस्तांतरण
🔑|a password|una password|пароль|una contraseña|un mot de passe|ein Passwort|uma senha|密码|كلمة مرور|पासवर्ड
📮|I'd like to send this parcel abroad.|Vorrei spedire questo pacco all’estero.|Я хотел бы отправить эту посылку за границу.|Quisiera enviar este paquete al extranjero.|Je voudrais envoyer ce colis à l’étranger.|Ich möchte dieses Paket ins Ausland schicken.|Gostaria de enviar esta encomenda ao exterior.|我想把这个包裹寄到国外。|أود إرسال هذا الطرد إلى الخارج.|मैं यह पार्सल विदेश भेजना चाहता हूँ।
📚|When do I have to return the books?|Quando devo restituire i libri?|Когда нужно вернуть книги?|¿Cuándo tengo que devolver los libros?|Quand dois-je rendre les livres ?|Wann muss ich die Bücher zurückgeben?|Quando preciso devolver os livros?|我什么时候必须还书？|متى يجب أن أعيد الكتب؟|मुझे किताबें कब लौटानी हैं?
📱|I can't log into my account.|Non riesco ad accedere al mio account.|Я не могу войти в свой аккаунт.|No puedo iniciar sesión en mi cuenta.|Je n’arrive pas à me connecter à mon compte.|Ich kann mich nicht in mein Konto einloggen.|Não consigo entrar na minha conta.|我无法登录我的账户。|لا أستطيع تسجيل الدخول إلى حسابي.|मैं अपने खाते में लॉग इन नहीं कर पा रहा हूँ।
`);
bank15('career3',`
💼|a job vacancy|un posto di lavoro vacante|вакансия|una vacante|un poste vacant|eine offene Stelle|uma vaga de emprego|职位空缺|وظيفة شاغرة|खाली पद
📋|a deadline|una scadenza|крайний срок|un plazo|une échéance|eine Frist|um prazo|截止日期|موعد نهائي|समय सीमा
🤝|constructive feedback|un feedback costruttivo|конструктивная обратная связь|comentarios constructivos|un retour constructif|konstruktives Feedback|feedback construtivo|建设性反馈|ملاحظات بنّاءة|रचनात्मक प्रतिक्रिया
📊|I've been working on this project for three months.|Lavoro a questo progetto da tre mesi.|Я работаю над этим проектом уже три месяца.|Llevo tres meses trabajando en este proyecto.|Je travaille sur ce projet depuis trois mois.|Ich arbeite seit drei Monaten an diesem Projekt.|Estou trabalhando neste projeto há três meses.|我已经做这个项目三个月了。|أعمل على هذا المشروع منذ ثلاثة أشهر.|मैं तीन महीने से इस परियोजना पर काम कर रहा हूँ।
🗓️|Could we move the meeting to Thursday?|Potremmo spostare la riunione a giovedì?|Можем перенести встречу на четверг?|¿Podríamos pasar la reunión al jueves?|Pourrions-nous déplacer la réunion à jeudi ?|Könnten wir die Besprechung auf Donnerstag verschieben?|Poderíamos passar a reunião para quinta-feira?|我们可以把会议改到周四吗？|هل يمكننا نقل الاجتماع إلى يوم الخميس؟|क्या हम बैठक गुरुवार को कर सकते हैं?
🎯|My main responsibility is to support our customers.|La mia responsabilità principale è assistere i clienti.|Моя главная обязанность — помогать нашим клиентам.|Mi principal responsabilidad es atender a nuestros clientes.|Ma principale responsabilité est d’accompagner nos clients.|Meine Hauptaufgabe ist die Betreuung unserer Kunden.|Minha principal responsabilidade é atender nossos clientes.|我的主要职责是为客户提供支持。|مسؤوليتي الرئيسية هي دعم عملائنا.|मेरी मुख्य ज़िम्मेदारी ग्राहकों की मदद करना है।
💬|I appreciate your advice and will take it into account.|Apprezzo il tuo consiglio e ne terrò conto.|Спасибо за совет, я его учту.|Agradezco tu consejo y lo tendré en cuenta.|J’apprécie ton conseil et j’en tiendrai compte.|Ich schätze deinen Rat und werde ihn berücksichtigen.|Agradeço o seu conselho e vou levá-lo em consideração.|感谢你的建议，我会考虑的。|أقدر نصيحتك وسآخذها بعين الاعتبار.|मैं आपकी सलाह की कद्र करता हूँ और इसे ध्यान में रखूँगा।
`);
bank15('life3',`
🧭|a turning point|un punto di svolta|переломный момент|un punto de inflexión|un tournant|ein Wendepunkt|um ponto de virada|转折点|نقطة تحول|मोड़
🫂|mutual trust|fiducia reciproca|взаимное доверие|confianza mutua|confiance mutuelle|gegenseitiges Vertrauen|confiança mútua|相互信任|ثقة متبادلة|आपसी विश्वास
🗣️|I didn't realise how important it was until later.|Non mi sono reso conto di quanto fosse importante fino a più tardi.|Я лишь позже понял, насколько это было важно.|No me di cuenta de lo importante que era hasta más tarde.|Je n’ai compris que plus tard à quel point c’était important.|Erst später wurde mir klar, wie wichtig es war.|Só mais tarde percebi o quanto isso era importante.|直到后来我才意识到这有多重要。|لم أدرك مدى أهميته إلا لاحقًا.|बाद में मुझे एहसास हुआ कि यह कितना ज़रूरी था।
💭|If I were you, I'd talk to her about it.|Al tuo posto ne parlerei con lei.|На твоём месте я бы поговорил с ней об этом.|Si yo fuera tú, hablaría con ella de eso.|À ta place, je lui en parlerais.|An deiner Stelle würde ich mit ihr darüber sprechen.|Se eu fosse você, conversaria com ela sobre isso.|如果我是你，我会跟她谈谈这件事。|لو كنت مكانك لتحدثت معها عن الأمر.|अगर मैं तुम्हारी जगह होता, तो उससे इस बारे में बात करता।
🌱|I'm learning to deal with unexpected changes.|Sto imparando a gestire i cambiamenti imprevisti.|Я учусь справляться с неожиданными переменами.|Estoy aprendiendo a afrontar cambios inesperados.|J’apprends à faire face aux changements imprévus.|Ich lerne, mit unerwarteten Veränderungen umzugehen.|Estou aprendendo a lidar com mudanças inesperadas.|我正在学习如何应对意外变化。|أتعلم التعامل مع التغييرات غير المتوقعة.|मैं अचानक होने वाले बदलावों से निपटना सीख रहा हूँ।
`);
bank15('learning3',`
📖|a learning goal|un obiettivo di apprendimento|учебная цель|un objetivo de aprendizaje|un objectif d’apprentissage|ein Lernziel|um objetivo de aprendizagem|学习目标|هدف تعليمي|सीखने का लक्ष्य
📝|a draft|una bozza|черновик|un borrador|un brouillon|ein Entwurf|um rascunho|草稿|مسودة|मसौदा
🧠|I find it easier to remember words in context.|Trovo più facile ricordare le parole nel contesto.|Мне легче запоминать слова в контексте.|Me resulta más fácil recordar las palabras en contexto.|Je trouve plus facile de retenir les mots en contexte.|Ich kann mir Wörter im Zusammenhang leichter merken.|Acho mais fácil lembrar das palavras no contexto.|我发现结合语境更容易记住单词。|أجد أن تذكر الكلمات في سياقها أسهل.|मुझे संदर्भ में शब्द याद रखना आसान लगता है।
📚|The course helped me develop my writing skills.|Il corso mi ha aiutato a sviluppare le capacità di scrittura.|Курс помог мне развить навыки письма.|El curso me ayudó a desarrollar mis habilidades de escritura.|Le cours m’a aidé à développer mes compétences en rédaction.|Der Kurs hat mir geholfen, meine Schreibfähigkeiten zu verbessern.|O curso me ajudou a desenvolver minhas habilidades de escrita.|这门课帮助我提高了写作能力。|ساعدتني الدورة على تطوير مهارات الكتابة.|इस पाठ्यक्रम ने मेरी लेखन क्षमता सुधारने में मदद की।
🔍|What is the author trying to tell us?|Che cosa cerca di dirci l’autore?|Что автор пытается нам сказать?|¿Qué intenta decirnos el autor?|Qu’est-ce que l’auteur essaie de nous dire ?|Was will uns der Autor sagen?|O que o autor está tentando nos dizer?|作者想告诉我们什么？|ماذا يحاول الكاتب أن يخبرنا؟|लेखक हमें क्या बताना चाहता है?
`);
bank15('community3',`
🏘️|a neighbourhood association|un’associazione di quartiere|районное объединение жителей|una asociación vecinal|une association de quartier|ein Nachbarschaftsverein|uma associação de moradores|社区居民协会|جمعية الحي|मोहल्ला संघ
🔧|a maintenance request|una richiesta di manutenzione|заявка на ремонт|una solicitud de mantenimiento|une demande de maintenance|eine Wartungsanfrage|uma solicitação de manutenção|维修申请|طلب صيانة|रखरखाव का अनुरोध
🤝|Volunteering helped me get to know my neighbours.|Il volontariato mi ha aiutato a conoscere i vicini.|Волонтёрство помогло мне познакомиться с соседями.|El voluntariado me ayudó a conocer a mis vecinos.|Le bénévolat m’a aidé à faire connaissance avec mes voisins.|Durch ehrenamtliche Arbeit habe ich meine Nachbarn kennengelernt.|O voluntariado me ajudou a conhecer meus vizinhos.|志愿活动帮助我认识了邻居。|ساعدني التطوع على التعرف إلى جيراني.|स्वयंसेवा से मुझे अपने पड़ोसियों को जानने में मदद मिली।
🏠|The heating hasn't been working since Monday.|Il riscaldamento non funziona da lunedì.|Отопление не работает с понедельника.|La calefacción no funciona desde el lunes.|Le chauffage ne fonctionne plus depuis lundi.|Die Heizung funktioniert seit Montag nicht mehr.|O aquecimento não funciona desde segunda-feira.|暖气从周一开始就不工作了。|التدفئة لا تعمل منذ يوم الاثنين.|सोमवार से हीटिंग काम नहीं कर रही है।
🌍|It took me a few months to adapt to a new culture.|Mi ci sono voluti alcuni mesi per adattarmi a una nuova cultura.|Мне понадобилось несколько месяцев, чтобы привыкнуть к новой культуре.|Tardé unos meses en adaptarme a una nueva cultura.|Il m’a fallu quelques mois pour m’adapter à une nouvelle culture.|Ich brauchte einige Monate, um mich an eine neue Kultur zu gewöhnen.|Levei alguns meses para me adaptar a uma nova cultura.|我花了几个月才适应新的文化。|استغرقت بضعة أشهر للتكيف مع ثقافة جديدة.|नई संस्कृति में ढलने में मुझे कुछ महीने लगे।
`);
bank15('money3',`
💳|a refund|un rimborso|возврат денег|un reembolso|un remboursement|eine Rückerstattung|um reembolso|退款|استرداد الأموال|धनवापसी
📊|monthly expenses|spese mensili|ежемесячные расходы|gastos mensuales|dépenses mensuelles|monatliche Ausgaben|despesas mensais|每月开支|نفقات شهرية|मासिक खर्च
🧾|I was charged twice for the same order.|Mi hanno addebitato due volte lo stesso ordine.|С меня дважды списали деньги за один заказ.|Me cobraron dos veces el mismo pedido.|On m’a facturé deux fois la même commande.|Mir wurde dieselbe Bestellung zweimal berechnet.|Cobraram duas vezes pelo mesmo pedido.|同一个订单我被扣了两次款。|خُصم مني ثمن الطلب نفسه مرتين.|एक ही ऑर्डर के लिए मुझसे दो बार पैसे लिए गए।
📦|The product doesn't match the description.|Il prodotto non corrisponde alla descrizione.|Товар не соответствует описанию.|El producto no coincide con la descripción.|Le produit ne correspond pas à la description.|Das Produkt entspricht nicht der Beschreibung.|O produto não corresponde à descrição.|商品与描述不符。|المنتج لا يطابق الوصف.|उत्पाद विवरण से मेल नहीं खाता।
💰|I'm trying to put some money aside each month.|Cerco di mettere da parte un po’ di soldi ogni mese.|Я стараюсь каждый месяц откладывать немного денег.|Intento ahorrar algo de dinero cada mes.|J’essaie de mettre un peu d’argent de côté chaque mois.|Ich versuche, jeden Monat etwas Geld zurückzulegen.|Tento guardar um pouco de dinheiro todo mês.|我尽量每个月存一点钱。|أحاول ادخار بعض المال كل شهر.|मैं हर महीने कुछ पैसे बचाने की कोशिश करता हूँ।
`);
bank15('media3',`
📰|a reliable source|una fonte affidabile|надёжный источник|una fuente fiable|une source fiable|eine zuverlässige Quelle|uma fonte confiável|可靠来源|مصدر موثوق|विश्वसनीय स्रोत
🔒|personal information|informazioni personali|личная информация|información personal|informations personnelles|persönliche Informationen|informações pessoais|个人信息|معلومات شخصية|व्यक्तिगत जानकारी
📱|I check the source before sharing a story online.|Controllo la fonte prima di condividere una notizia online.|Я проверяю источник, прежде чем делиться новостью в интернете.|Compruebo la fuente antes de compartir una noticia en internet.|Je vérifie la source avant de partager une information en ligne.|Ich prüfe die Quelle, bevor ich eine Nachricht online teile.|Verifico a fonte antes de compartilhar uma notícia online.|在网上分享新闻前，我会核实来源。|أتحقق من المصدر قبل مشاركة خبر على الإنترنت.|ऑनलाइन कोई ख़बर साझा करने से पहले मैं उसका स्रोत जाँचता हूँ।
📵|I spend less time on social media than I used to.|Passo meno tempo sui social rispetto a prima.|Я провожу меньше времени в соцсетях, чем раньше.|Paso menos tiempo en redes sociales que antes.|Je passe moins de temps sur les réseaux sociaux qu’avant.|Ich verbringe weniger Zeit in sozialen Medien als früher.|Passo menos tempo nas redes sociais do que antes.|我使用社交媒体的时间比以前少了。|أقضي وقتًا أقل على وسائل التواصل الاجتماعي من السابق.|मैं पहले से कम समय सोशल मीडिया पर बिताता हूँ।
`);
bank15('environment3',`
♻️|household waste|rifiuti domestici|бытовые отходы|residuos domésticos|déchets ménagers|Haushaltsabfälle|resíduos domésticos|生活垃圾|نفايات منزلية|घरेलू कचरा
🚲|I cycle instead of driving whenever I can.|Vado in bicicletta invece di guidare ogni volta che posso.|По возможности я езжу на велосипеде вместо машины.|Voy en bicicleta en vez de conducir siempre que puedo.|Je prends le vélo plutôt que la voiture chaque fois que je peux.|Wenn möglich, fahre ich mit dem Fahrrad statt mit dem Auto.|Sempre que posso, vou de bicicleta em vez de dirigir.|只要可以，我就骑自行车而不是开车。|أركب الدراجة بدلًا من القيادة كلما استطعت.|जब भी संभव होता है, मैं गाड़ी की जगह साइकिल चलाता हूँ।
🌿|We could reduce waste by repairing things.|Potremmo ridurre i rifiuti riparando gli oggetti.|Мы могли бы сократить количество отходов, ремонтируя вещи.|Podríamos reducir los residuos reparando las cosas.|Nous pourrions réduire les déchets en réparant les objets.|Wir könnten Abfall reduzieren, indem wir Dinge reparieren.|Poderíamos reduzir o lixo consertando as coisas.|我们可以通过修理物品来减少垃圾。|يمكننا تقليل النفايات بإصلاح الأشياء.|हम चीज़ों की मरम्मत करके कचरा कम कर सकते हैं।
`);
bank15('health3',`
🧘|a balanced lifestyle|uno stile di vita equilibrato|сбалансированный образ жизни|un estilo de vida equilibrado|un mode de vie équilibré|ein ausgewogener Lebensstil|um estilo de vida equilibrado|均衡的生活方式|نمط حياة متوازن|संतुलित जीवनशैली
💤|I've been sleeping better since I changed my routine.|Dormo meglio da quando ho cambiato le mie abitudini.|Я лучше сплю с тех пор, как изменил распорядок дня.|Duermo mejor desde que cambié mi rutina.|Je dors mieux depuis que j’ai changé mes habitudes.|Ich schlafe besser, seit ich meinen Tagesablauf geändert habe.|Durmo melhor desde que mudei minha rotina.|改变作息后，我睡得更好了。|أنام بشكل أفضل منذ أن غيرت روتيني.|दिनचर्या बदलने के बाद से मैं बेहतर सो रहा हूँ।
🏃|I gradually increased the distance I could run.|Ho aumentato gradualmente la distanza che riuscivo a correre.|Я постепенно увеличивал дистанцию, которую мог пробежать.|Aumenté poco a poco la distancia que podía correr.|J’ai progressivement augmenté la distance que je pouvais courir.|Ich habe die Laufstrecke schrittweise verlängert.|Aumentei gradualmente a distância que conseguia correr.|我逐渐增加了能跑的距离。|زدت تدريجيًا المسافة التي أستطيع ركضها.|मैंने धीरे-धीरे दौड़ने की दूरी बढ़ाई।
`);
bank15('business4',`
📊|a measurable outcome|un risultato misurabile|измеримый результат|un resultado medible|un résultat mesurable|ein messbares Ergebnis|um resultado mensurável|可衡量的成果|نتيجة قابلة للقياس|मापने योग्य परिणाम
🤝|a mutually beneficial agreement|un accordo reciprocamente vantaggioso|взаимовыгодное соглашение|un acuerdo mutuamente beneficioso|un accord mutuellement avantageux|eine für beide Seiten vorteilhafte Vereinbarung|um acordo mutuamente benéfico|互利协议|اتفاق مفيد للطرفين|दोनों पक्षों के लिए लाभदायक समझौता
📈|customer retention|fidelizzazione dei clienti|удержание клиентов|retención de clientes|fidélisation des clients|Kundenbindung|retenção de clientes|客户留存|الاحتفاظ بالعملاء|ग्राहक प्रतिधारण
💬|Before we commit, we need to clarify the scope of the project.|Prima di impegnarci, dobbiamo chiarire l’ambito del progetto.|Прежде чем брать обязательства, нужно уточнить объём проекта.|Antes de comprometernos, debemos aclarar el alcance del proyecto.|Avant de nous engager, il faut préciser le périmètre du projet.|Bevor wir uns verpflichten, müssen wir den Projektumfang klären.|Antes de nos comprometermos, precisamos esclarecer o escopo do projeto.|在作出承诺之前，我们需要明确项目范围。|قبل أن نلتزم، علينا توضيح نطاق المشروع.|प्रतिबद्ध होने से पहले हमें परियोजना का दायरा स्पष्ट करना होगा।
📦|If the supplier misses the deadline, we will need an alternative.|Se il fornitore non rispetta la scadenza, avremo bisogno di un’alternativa.|Если поставщик не уложится в срок, нам понадобится альтернатива.|Si el proveedor incumple el plazo, necesitaremos una alternativa.|Si le fournisseur ne respecte pas le délai, il nous faudra une solution de rechange.|Wenn der Lieferant die Frist nicht einhält, brauchen wir eine Alternative.|Se o fornecedor não cumprir o prazo, precisaremos de uma alternativa.|如果供应商未能按时交付，我们需要替代方案。|إذا لم يلتزم المورد بالموعد النهائي، فسنحتاج إلى بديل.|यदि आपूर्तिकर्ता समय सीमा चूकता है, तो हमें विकल्प चाहिए होगा।
🎯|Rather than focusing on short-term sales, we should build lasting relationships.|Anziché concentrarci sulle vendite a breve termine, dovremmo costruire relazioni durature.|Вместо того чтобы сосредотачиваться на краткосрочных продажах, стоит строить долгосрочные отношения.|En lugar de centrarnos en las ventas a corto plazo, deberíamos construir relaciones duraderas.|Plutôt que de viser les ventes à court terme, nous devrions construire des relations durables.|Statt uns auf kurzfristige Verkäufe zu konzentrieren, sollten wir dauerhafte Beziehungen aufbauen.|Em vez de focar nas vendas de curto prazo, deveríamos construir relações duradouras.|与其专注于短期销售，不如建立长久的关系。|بدلًا من التركيز على المبيعات قصيرة الأجل، ينبغي بناء علاقات مستدامة.|अल्पकालिक बिक्री पर ध्यान देने के बजाय, हमें स्थायी संबंध बनाने चाहिए।
`);
bank15('debate4',`
⚖️|a conflicting viewpoint|un punto di vista contrastante|противоположная точка зрения|un punto de vista contrapuesto|un point de vue opposé|eine gegensätzliche Sichtweise|um ponto de vista conflitante|相反的观点|وجهة نظر معارضة|विरोधी दृष्टिकोण
🗣️|Although I understand your argument, I draw a different conclusion.|Pur comprendendo la tua argomentazione, giungo a una conclusione diversa.|Хотя я понимаю твой аргумент, я прихожу к другому выводу.|Aunque entiendo tu argumento, llego a una conclusión diferente.|Bien que je comprenne ton argument, j’arrive à une conclusion différente.|Obwohl ich dein Argument verstehe, ziehe ich eine andere Schlussfolgerung.|Embora eu entenda seu argumento, chego a uma conclusão diferente.|虽然我理解你的论点，但我的结论不同。|رغم أنني أفهم حجتك، فإنني أتوصل إلى استنتاج مختلف.|हालाँकि मैं तुम्हारा तर्क समझता हूँ, लेकिन मेरा निष्कर्ष अलग है।
🌍|Equal access to education should not depend on income.|La parità di accesso all’istruzione non dovrebbe dipendere dal reddito.|Равный доступ к образованию не должен зависеть от дохода.|La igualdad de acceso a la educación no debería depender de los ingresos.|L’égalité d’accès à l’éducation ne devrait pas dépendre du revenu.|Gleicher Zugang zu Bildung sollte nicht vom Einkommen abhängen.|O acesso igualitário à educação não deveria depender da renda.|平等的受教育机会不应取决于收入。|ينبغي ألا تتوقف المساواة في الوصول إلى التعليم على الدخل.|शिक्षा तक समान पहुँच आय पर निर्भर नहीं होनी चाहिए।
💡|Could you give an example to illustrate your point?|Potresti fare un esempio per illustrare il tuo punto di vista?|Можешь привести пример, поясняющий твою мысль?|¿Podrías dar un ejemplo para ilustrar tu argumento?|Pourrais-tu donner un exemple pour illustrer ton propos ?|Könntest du deinen Standpunkt anhand eines Beispiels erläutern?|Você poderia dar um exemplo para ilustrar seu ponto?|你能举个例子说明你的观点吗？|هل يمكنك إعطاء مثال لتوضيح وجهة نظرك؟|क्या तुम अपनी बात समझाने के लिए एक उदाहरण दे सकते हो?
`);
bank15('science4',`
🔬|a testable hypothesis|un’ipotesi verificabile|проверяемая гипотеза|una hipótesis comprobable|une hypothèse vérifiable|eine überprüfbare Hypothese|uma hipótese testável|可检验的假设|فرضية قابلة للاختبار|परीक्षण योग्य परिकल्पना
🔎|a representative sample|un campione rappresentativo|репрезентативная выборка|una muestra representativa|un échantillon représentatif|eine repräsentative Stichprobe|uma amostra representativa|有代表性的样本|عينة تمثيلية|प्रतिनिधि नमूना
📊|The findings are promising, but further research is required.|I risultati sono promettenti, ma sono necessarie ulteriori ricerche.|Результаты обнадёживают, но необходимы дальнейшие исследования.|Los resultados son prometedores, pero se necesita más investigación.|Les résultats sont prometteurs, mais des recherches supplémentaires sont nécessaires.|Die Ergebnisse sind vielversprechend, aber weitere Forschung ist erforderlich.|Os resultados são promissores, mas são necessárias mais pesquisas.|研究结果令人期待，但仍需进一步研究。|النتائج واعدة، لكن هناك حاجة إلى مزيد من البحث.|नतीजे आशाजनक हैं, लेकिन और शोध की ज़रूरत है।
🔐|Users should know how their personal data is being processed.|Gli utenti dovrebbero sapere come vengono trattati i loro dati personali.|Пользователи должны знать, как обрабатываются их персональные данные.|Los usuarios deberían saber cómo se procesan sus datos personales.|Les utilisateurs devraient savoir comment leurs données personnelles sont traitées.|Nutzer sollten wissen, wie ihre personenbezogenen Daten verarbeitet werden.|Os usuários deveriam saber como seus dados pessoais são tratados.|用户应当知道自己的个人数据如何被处理。|ينبغي أن يعرف المستخدمون كيفية معالجة بياناتهم الشخصية.|उपयोगकर्ताओं को पता होना चाहिए कि उनके व्यक्तिगत डेटा को कैसे संसाधित किया जा रहा है।
`);
bank15('sustain4',`
🌱|resource efficiency|efficienza nell’uso delle risorse|эффективное использование ресурсов|eficiencia en el uso de recursos|efficacité des ressources|Ressourceneffizienz|eficiência no uso de recursos|资源利用效率|كفاءة استخدام الموارد|संसाधन दक्षता
🏙️|accessible public transport|trasporto pubblico accessibile|доступный общественный транспорт|transporte público accesible|transports publics accessibles|barrierefreier öffentlicher Verkehr|transporte público acessível|无障碍公共交通|نقل عام ميسر|सुलभ सार्वजनिक परिवहन
⚡|Renewable energy can reduce dependence on fossil fuels.|L’energia rinnovabile può ridurre la dipendenza dai combustibili fossili.|Возобновляемая энергия может снизить зависимость от ископаемого топлива.|La energía renovable puede reducir la dependencia de los combustibles fósiles.|Les énergies renouvelables peuvent réduire la dépendance aux combustibles fossiles.|Erneuerbare Energien können die Abhängigkeit von fossilen Brennstoffen verringern.|A energia renovável pode reduzir a dependência de combustíveis fósseis.|可再生能源可以减少对化石燃料的依赖。|يمكن للطاقة المتجددة أن تقلل الاعتماد على الوقود الأحفوري.|नवीकरणीय ऊर्जा जीवाश्म ईंधन पर निर्भरता कम कर सकती है।
♻️|Products should be designed to last and be repaired.|I prodotti dovrebbero essere progettati per durare ed essere riparati.|Товары следует проектировать так, чтобы они долго служили и поддавались ремонту.|Los productos deberían diseñarse para durar y poder repararse.|Les produits devraient être conçus pour durer et être réparés.|Produkte sollten so gestaltet sein, dass sie lange halten und repariert werden können.|Os produtos deveriam ser projetados para durar e permitir reparos.|产品设计应注重耐用性和可维修性。|ينبغي تصميم المنتجات لتدوم طويلاً وتكون قابلة للإصلاح.|उत्पाद इस तरह डिज़ाइन होने चाहिए कि वे टिकाऊ और मरम्मत योग्य हों।
`);
bank15('culture4',`
🎨|creative interpretation|interpretazione creativa|творческая интерпретация|interpretación creativa|interprétation créative|kreative Interpretation|interpretação criativa|创造性解读|تفسير إبداعي|रचनात्मक व्याख्या
📚|The novel explores the tension between freedom and belonging.|Il romanzo esplora la tensione tra libertà e appartenenza.|Роман исследует противоречие между свободой и чувством принадлежности.|La novela explora la tensión entre la libertad y la pertenencia.|Le roman explore la tension entre liberté et appartenance.|Der Roman untersucht das Spannungsverhältnis zwischen Freiheit und Zugehörigkeit.|O romance explora a tensão entre liberdade e pertencimento.|小说探讨了自由与归属之间的张力。|تستكشف الرواية التوتر بين الحرية والانتماء.|उपन्यास स्वतंत्रता और अपनेपन के बीच के तनाव की पड़ताल करता है।
🎨|The design is visually appealing without sacrificing usability.|Il design è esteticamente gradevole senza sacrificare la facilità d’uso.|Дизайн визуально привлекателен и при этом удобен в использовании.|El diseño es atractivo sin sacrificar la facilidad de uso.|Le design est visuellement attrayant sans sacrifier la facilité d’utilisation.|Das Design ist optisch ansprechend, ohne die Benutzerfreundlichkeit zu beeinträchtigen.|O design é visualmente atraente sem comprometer a usabilidade.|该设计兼具视觉吸引力和易用性。|التصميم جذاب بصريًا دون التضحية بسهولة الاستخدام.|डिज़ाइन उपयोग में आसानी से समझौता किए बिना आकर्षक है।
`);
bank15('evidence5',`
🔎|corroborating evidence|prove a sostegno|подтверждающие доказательства|pruebas corroborantes|éléments corroborants|bestätigende Belege|evidências corroborantes|佐证|أدلة مؤيدة|पुष्टिकारक साक्ष्य
📊|methodological limitations|limiti metodologici|методологические ограничения|limitaciones metodológicas|limites méthodologiques|methodische Einschränkungen|limitações metodológicas|方法论局限|قيود منهجية|पद्धतिगत सीमाएँ
🧠|The available evidence does not warrant such a sweeping conclusion.|Le prove disponibili non giustificano una conclusione così generalizzata.|Имеющиеся доказательства не позволяют сделать столь категоричный вывод.|Las pruebas disponibles no justifican una conclusión tan generalizada.|Les éléments disponibles ne justifient pas une conclusion aussi générale.|Die verfügbaren Belege rechtfertigen eine derart weitreichende Schlussfolgerung nicht.|As evidências disponíveis não justificam uma conclusão tão abrangente.|现有证据不足以支持如此笼统的结论。|الأدلة المتاحة لا تبرر استنتاجًا بهذا القدر من التعميم.|उपलब्ध साक्ष्य इतने व्यापक निष्कर्ष को उचित नहीं ठहराते।
⚖️|Correlation alone is insufficient to establish causality.|La sola correlazione non è sufficiente a stabilire un rapporto causale.|Одной корреляции недостаточно для установления причинно-следственной связи.|La correlación por sí sola no basta para establecer causalidad.|La corrélation seule ne suffit pas à établir un lien de causalité.|Eine Korrelation allein reicht nicht aus, um Kausalität nachzuweisen.|A correlação por si só é insuficiente para estabelecer causalidade.|仅凭相关性不足以确立因果关系。|الارتباط وحده لا يكفي لإثبات السببية.|केवल सहसंबंध कारणता स्थापित करने के लिए पर्याप्त नहीं है।
📑|The report distinguishes verified findings from assumptions.|Il rapporto distingue i risultati verificati dalle supposizioni.|В отчёте разграничиваются подтверждённые результаты и предположения.|El informe distingue los hallazgos verificados de las suposiciones.|Le rapport distingue les constats vérifiés des hypothèses.|Der Bericht unterscheidet überprüfte Erkenntnisse von Annahmen.|O relatório distingue constatações verificadas de suposições.|报告区分了经核实的发现与假设。|يميز التقرير النتائج المتحقق منها عن الافتراضات.|रिपोर्ट सत्यापित निष्कर्षों और धारणाओं में अंतर करती है।
`);
bank15('policy5',`
🏛️|institutional accountability|responsabilità delle istituzioni|подотчётность институтов|rendición de cuentas institucional|responsabilité institutionnelle|institutionelle Rechenschaftspflicht|responsabilização institucional|机构问责|المساءلة المؤسسية|संस्थागत जवाबदेही
🧾|regulatory oversight|vigilanza normativa|регуляторный надзор|supervisión regulatoria|contrôle réglementaire|regulatorische Aufsicht|supervisão regulatória|监管监督|رقابة تنظيمية|नियामक निरीक्षण
⚖️|Policy objectives must be reconciled with practical constraints.|Gli obiettivi delle politiche devono essere conciliati con i vincoli pratici.|Цели государственной политики необходимо согласовывать с практическими ограничениями.|Los objetivos de las políticas deben conciliarse con las limitaciones prácticas.|Les objectifs des politiques publiques doivent être conciliés avec les contraintes pratiques.|Politische Ziele müssen mit praktischen Einschränkungen in Einklang gebracht werden.|Os objetivos das políticas devem ser conciliados com as restrições práticas.|政策目标必须与实际限制相协调。|يجب التوفيق بين أهداف السياسات والقيود العملية.|नीतिगत उद्देश्यों को व्यावहारिक सीमाओं के साथ संतुलित करना होगा।
🤝|A durable agreement requires concessions on both sides.|Un accordo duraturo richiede concessioni da entrambe le parti.|Устойчивое соглашение требует уступок с обеих сторон.|Un acuerdo duradero requiere concesiones de ambas partes.|Un accord durable exige des concessions de part et d’autre.|Eine dauerhafte Einigung erfordert Zugeständnisse auf beiden Seiten.|Um acordo duradouro exige concessões de ambos os lados.|持久的协议需要双方作出让步。|يتطلب الاتفاق الدائم تنازلات من الطرفين.|स्थायी समझौते के लिए दोनों पक्षों की रियायतें आवश्यक हैं।
`);
bank15('strategy5',`
📈|a competitive advantage|un vantaggio competitivo|конкурентное преимущество|una ventaja competitiva|un avantage concurrentiel|ein Wettbewerbsvorteil|uma vantagem competitiva|竞争优势|ميزة تنافسية|प्रतिस्पर्धात्मक लाभ
🎯|opportunity cost|costo opportunità|альтернативная стоимость|coste de oportunidad|coût d’opportunité|Opportunitätskosten|custo de oportunidade|机会成本|تكلفة الفرصة البديلة|अवसर लागत
💼|The apparent savings may be offset by long-term operational costs.|I risparmi apparenti potrebbero essere compensati dai costi operativi a lungo termine.|Кажущаяся экономия может быть нивелирована долгосрочными эксплуатационными расходами.|El ahorro aparente podría verse contrarrestado por los costes operativos a largo plazo.|Les économies apparentes peuvent être annulées par les coûts opérationnels à long terme.|Die vermeintlichen Einsparungen könnten durch langfristige Betriebskosten aufgehoben werden.|A economia aparente pode ser anulada pelos custos operacionais de longo prazo.|表面上的节省可能被长期运营成本抵消。|قد تتلاشى الوفورات الظاهرية بسبب التكاليف التشغيلية طويلة الأجل.|दिखने वाली बचत दीर्घकालीन परिचालन लागत से निष्प्रभावी हो सकती है।
🤝|We should weigh the potential gains against the risks of implementation.|Dovremmo soppesare i potenziali vantaggi rispetto ai rischi di attuazione.|Стоит сопоставить потенциальные выгоды с рисками реализации.|Deberíamos sopesar los posibles beneficios frente a los riesgos de implementación.|Nous devrions mettre en balance les gains potentiels et les risques de mise en œuvre.|Wir sollten den möglichen Nutzen gegen die Umsetzungsrisiken abwägen.|Devemos ponderar os ganhos potenciais em relação aos riscos da implementação.|我们应该权衡潜在收益与实施风险。|ينبغي أن نوازن بين المكاسب المحتملة ومخاطر التنفيذ.|हमें संभावित लाभों और कार्यान्वयन के जोखिमों को तौलना चाहिए।
`);
bank15('ethics5',`
🧭|moral responsibility|responsabilità morale|моральная ответственность|responsabilidad moral|responsabilité morale|moralische Verantwortung|responsabilidade moral|道德责任|مسؤولية أخلاقية|नैतिक ज़िम्मेदारी
⚖️|competing ethical principles|principi etici in conflitto|противоречащие друг другу этические принципы|principios éticos en conflicto|principes éthiques contradictoires|widerstreitende ethische Grundsätze|princípios éticos conflitantes|相互冲突的伦理原则|مبادئ أخلاقية متعارضة|परस्पर विरोधी नैतिक सिद्धांत
💭|A decision can be legally permissible yet morally questionable.|Una decisione può essere legalmente ammissibile ma moralmente discutibile.|Решение может быть законным, но сомнительным с моральной точки зрения.|Una decisión puede ser legalmente admisible y, sin embargo, moralmente cuestionable.|Une décision peut être juridiquement admissible tout en étant moralement contestable.|Eine Entscheidung kann rechtlich zulässig und dennoch moralisch fragwürdig sein.|Uma decisão pode ser legalmente admissível e, ainda assim, moralmente questionável.|一个决定可能在法律上允许，却在道德上值得质疑。|قد يكون القرار جائزًا قانونيًا لكنه محل شك أخلاقيًا.|कोई निर्णय कानूनी रूप से स्वीकार्य होते हुए भी नैतिक रूप से संदिग्ध हो सकता है।
🌱|Future generations will bear the consequences of choices made today.|Le generazioni future subiranno le conseguenze delle scelte compiute oggi.|Будущие поколения столкнутся с последствиями решений, принятых сегодня.|Las generaciones futuras cargarán con las consecuencias de las decisiones actuales.|Les générations futures subiront les conséquences des choix faits aujourd’hui.|Künftige Generationen werden die Folgen heutiger Entscheidungen tragen.|As gerações futuras arcarão com as consequências das escolhas feitas hoje.|后代将承担今天所作选择的后果。|ستتحمل الأجيال القادمة تبعات الخيارات المتخذة اليوم.|आने वाली पीढ़ियाँ आज किए गए विकल्पों के परिणाम भुगतेंगी।
`);
bank15('systems5',`
🌐|systemic resilience|resilienza sistemica|устойчивость системы|resiliencia sistémica|résilience systémique|systemische Resilienz|resiliência sistêmica|系统韧性|مرونة منظومية|प्रणालीगत लचीलापन
🛰️|unintended consequences|conseguenze indesiderate|непредвиденные последствия|consecuencias imprevistas|conséquences imprévues|unbeabsichtigte Folgen|consequências não intencionais|意外后果|عواقب غير مقصودة|अनपेक्षित परिणाम
🌍|A seemingly minor disruption can trigger cascading failures.|Una perturbazione apparentemente minore può innescare guasti a cascata.|На первый взгляд небольшой сбой может вызвать цепочку отказов.|Una perturbación aparentemente menor puede desencadenar fallos en cascada.|Une perturbation apparemment mineure peut déclencher des défaillances en cascade.|Eine scheinbar geringfügige Störung kann Kaskadenausfälle auslösen.|Uma perturbação aparentemente pequena pode desencadear falhas em cascata.|看似微小的中断可能引发连锁故障。|قد يؤدي اضطراب يبدو طفيفًا إلى سلسلة من الأعطال.|दिखने में मामूली व्यवधान से क्रमिक विफलताएँ शुरू हो सकती हैं।
🔬|Uncertainty must be incorporated into long-term projections.|L’incertezza deve essere integrata nelle proiezioni a lungo termine.|Неопределённость необходимо учитывать в долгосрочных прогнозах.|La incertidumbre debe incorporarse a las proyecciones a largo plazo.|L’incertitude doit être intégrée aux projections à long terme.|Unsicherheit muss in langfristige Projektionen einbezogen werden.|A incerteza precisa ser incorporada às projeções de longo prazo.|长期预测必须考虑不确定性。|يجب إدماج عدم اليقين في التوقعات طويلة الأجل.|दीर्घकालीन अनुमानों में अनिश्चितता को शामिल करना आवश्यक है।
`);
bank15('language5',`
✍️|a nuanced interpretation|un’interpretazione sfumata|тонкая интерпретация|una interpretación matizada|une interprétation nuancée|eine differenzierte Interpretation|uma interpretação matizada|细致入微的解读|تفسير دقيق متعدد الأبعاد|सूक्ष्म व्याख्या
📰|implicit assumptions|presupposti impliciti|неявные предположения|supuestos implícitos|présupposés implicites|implizite Annahmen|pressupostos implícitos|隐含假设|افتراضات ضمنية|निहित धारणाएँ
📚|The choice of register subtly shapes the reader's perception.|La scelta del registro influenza sottilmente la percezione del lettore.|Выбор речевого регистра незаметно формирует восприятие читателя.|La elección del registro moldea sutilmente la percepción del lector.|Le choix du registre façonne subtilement la perception du lecteur.|Die Wahl des Sprachregisters prägt die Wahrnehmung des Lesers auf subtile Weise.|A escolha do registro molda sutilmente a percepção do leitor.|语体的选择微妙地影响读者的感知。|يشكّل اختيار المستوى اللغوي تصور القارئ بطريقة خفية.|भाषाई शैली का चुनाव सूक्ष्म रूप से पाठक की धारणा को आकार देता है।
🗣️|The speaker acknowledges the counterargument without conceding the main point.|L’oratore riconosce la controargomentazione senza cedere sul punto centrale.|Оратор признаёт контраргумент, не отступая от основной позиции.|El orador reconoce el contraargumento sin ceder en el punto principal.|L’orateur reconnaît le contre-argument sans céder sur le point principal.|Der Redner erkennt das Gegenargument an, ohne in der Hauptsache nachzugeben.|O orador reconhece o contra-argumento sem ceder no ponto principal.|演讲者承认反方论点，但没有放弃核心立场。|يقر المتحدث بالحجة المضادة دون التنازل عن النقطة الأساسية.|वक्ता मुख्य बिंदु से पीछे हटे बिना प्रतितर्क को स्वीकार करता है।
`);
/* Each cluster is deliberately scoped to related situations. Existing material
   from a sibling topic appears as a clearly labelled recap, never as new words.
   Every new bank entry has an independent, stable ID within its topic. */
const CLUSTERS15=[];
function cluster15(level,banks,ids){CLUSTERS15.push({level,banks:banks.split(' '),ids:ids.split('|')})}
cluster15('A1','family','family');
cluster15('A1','animals','animals|petscare');
cluster15('A1','food produce','food|breakfast|v14-snacks|fruit');
cluster15('A1','home','home|furniture|bathroom|v14-room-position');
cluster15('A1','school','school|v14-classroom-request|v14-schoolbag|v14-school-subjects');
cluster15('A1','body clothes','body|v14-describing-people');
cluster15('A1','clothes nature','colors|v14-clothes-weather');
cluster15('A1','leisure','hobbies|sports|v14-playground');
cluster15('A1','nature','outdoors|weather');
cluster15('A1','dates daily','time|calendar|v14-clock-daily|v14-birthdays');
cluster15('A1','town','town|transport|directionsbasic');
cluster15('A1','daily','actions');
cluster15('A1','emotions','feelings');
cluster15('A1','communication','greetings|introductions|v14-personal-details|phone|countries');
cluster15('A1','work-basic','jobs');
cluster15('A1','shapes','shapes');
cluster15('A1','','numbers');
cluster15('A2','travel2','airport|travel|hotel|directions|publictransport|vacation|v14-train-station|v14-lost-found');
cluster15('A2','shopping2','shopping|supermarket|clothing|v14-market|v14-hairdresser');
cluster15('A2','restaurant2','restaurant|cooking|v14-cafe-order|v14-in-the-kitchen');
cluster15('A2','services2','routine|schedules|renting|housework|v14-appointments|v14-delivery');
cluster15('A2','health2','doctor|pharmacy|emergency');
cluster15('A2','health2 animals','petsvet');
cluster15('A2','social2','weekend|cinema|party|museum|friends|weatherplans|v14-tickets-events');
cluster15('A2','admin2','banking|postoffice|online|makingcalls|v14-library|education');
cluster15('B1','career3','work|jobinterview|workmeeting|customer|v14-onboarding|v14-work-feedback');
cluster15('B1','life3','experiences|storytelling|relationships|emotions|future|communication|problem');
cluster15('B1','learning3','learning|educationfuture|v14-course-choice|books|creativity');
cluster15('B1','health3','health|fitness|v14-healthy-routine');
cluster15('B1','community3','housing|community|cultural|travelproblems|v14-neighbours|v14-moving-abroad|v14-repair-service|v14-volunteer|foodculture');
cluster15('B1','money3','shoppingonline|complaints|personalfinance|v14-product-review');
cluster15('B1','media3','technology|socialmedia|news|media|v14-digital-safety');
cluster15('B1','environment3','environment');
cluster15('B2','business4','negotiation|leadership|remote|logistics|presentations|marketing|careerchange|financebusiness|projectmanagement|humanresources|v14-customer-retention|v14-sales-discovery|v14-supplier-selection|v14-performance-review|timeproductivity');
cluster15('B2','debate4','opinions|conflict|publicspeaking|globalisation|psychology|equality|socialissues|v14-intercultural-team|v14-accessibility|educationpolicy');
cluster15('B2','science4','science|innovation|ai|digitalrights|media literacy|v14-research-literacy');
cluster15('B2','sustain4','sustainability|urban|transportpolicy|travelculture|v14-circular-economy|v14-energy-transition');
cluster15('B2','culture4','artdesign|literature|consumer|v14-service-design');
cluster15('C1','evidence5','critical|evidence|audit|risk|researchmethods|v14-argument-quality|v14-evidence-uncertainty|academicwriting');
cluster15('C1','policy5','diplomacy|governance|lawlanguage|economicpolicy|migration|healthsystems|v14-institutional-trust|v14-policy-implementation');
cluster15('C1','strategy5','economics|strategy|organisations|negotiationadvanced|entrepreneurship|v14-strategic-tradeoffs');
cluster15('C1','ethics5','ethics|philosophy|deepconversations|v14-ethical-innovation|v14-pluralism|v14-intergenerational');
cluster15('C1','systems5','climatescience|cyberpolicy|futures|complexsystems|designthinking');
cluster15('C1','language5','formal|rhetoric|language|literarycrit|journalism|culturalanalysis|v14-linguistic-register|v14-narrative-identity');
const sources15=new Map(COURSE.map(c=>[c.id,c]));
const map15=new Map(CLUSTERS15.flatMap(g=>g.ids.map(id=>[id,g])));
const priorCourse15=availableCourse,priorGroups15=pathGroups,priorQuestions15=questionSet,priorOpen15=openPathGroup;
const wordNames15=v14Names('Words & expressions|Parole ed espressioni|Слова и выражения|Palabras y expresiones|Mots et expressions|Wörter und Ausdrücke|Palavras e expressões|词汇与表达|كلمات وتعبيرات|शब्द और अभिव्यक्तियाँ');
const phraseNames15=v14Names('Phrases in context|Frasi in contesto|Фразы в ситуации|Frases en contexto|Phrases en contexte|Sätze im Kontext|Frases em contexto|情境句子|جمل في السياق|संदर्भ में वाक्य');
const recapNames15=v14Names('Related vocabulary|Ripasso collegato|Слова по смежной теме|Repaso relacionado|Révision liée|Verwandter Wortschatz|Revisão relacionada|关联词汇复习|مراجعة مفردات مرتبطة|संबंधित शब्दों की पुनरावृत्ति');
const recapPhraseNames15=v14Names('Related phrases|Ripasso di frasi|Фразы для повторения|Repaso de frases|Révision de phrases|Sätze zur Wiederholung|Revisão de frases|关联句子复习|مراجعة جمل مرتبطة|संबंधित वाक्यों की पुनरावृत्ति');
const drillNames15=v14Names('Sentence challenge|Sfida di frasi|Практика предложений|Reto de frases|Défi de phrases|Satztraining|Desafio de frases|句子挑战|تحدي الجمل|वाक्य चुनौती');
const phrase15=i=>['question','statement','instruction'].includes(form14(i));
const full15=i=>LANGS.every(([code])=>typeof i.text[code]==='string'&&i.text[code].trim());
function batches15(items,prefix,names,type='content',size=8){
 const out=[];for(let j=0;j<items.length;j+=size)out.push({id:prefix+'-'+(j/size+1),type,names:Object.fromEntries(Object.entries(names).map(([k,v])=>[k,v+(items.length>size?' '+(j/size+1):'')])),items:items.slice(j,j+size),phrase15:type==='mastery'});return out;
}
const decks15=new Map();
const routes225={"greetings":[["communication",0],["communication",1],["communication",2],["communication",7],["communication",8]],"introductions":[["communication",3],["communication",11]],"v14-classroom-request":[["communication",4],["communication",5],["communication",6],["school",16],["school",17]],"phone":[["communication",9],["communication",10]],"numbers":[["numbers",0],["numbers",1],["numbers",2],["numbers",3],["numbers",4],["numbers",5],["numbers",6],["numbers",7],["numbers",8],["numbers",9],["numbers",10],["numbers",11],["numbers",12],["numbers",13],["numbers",14],["numbers",15],["numbers",16],["numbers",17],["numbers",18],["numbers",19],["numbers",20],["numbers",21],["numbers",22],["numbers",23]],"family":[["family",0],["family",1],["family",2],["family",3],["family",4],["family",5],["family",6],["family",7],["family",8],["family",9],["family",10],["family",11],["family",12],["family",13],["family",14],["family",15],["family",16],["family",17],["family",18],["family",19],["family",20],["family",21],["family",22],["family",23],["family",24],["family",25],["family",26],["family",27],["family",28],["family",29],["family",30],["family",31],["family",32],["family",33],["family",34],["family",35],["family",36],["family",37],["family",38],["family",39],["family",40],["family",41],["family",42],["family",43],["family",44],["family",45],["family",46],["family",47],["family",48],["family",49],["family",50],["family",51],["family",52],["family",53],["family",54],["family",55]],"animals":[["animals",0],["animals",1],["animals",2],["animals",3],["animals",4],["animals",5],["animals",7],["animals",8],["animals",9],["animals",10],["animals",11],["animals",12],["animals",17],["animals",18],["animals",19]],"petscare":[["animals",6],["animals",13],["animals",14],["animals",15],["animals",16],["animals",20],["animals",21],["animals",22]],"food":[["food",0],["food",1],["food",2],["food",3],["food",4],["food",6],["food",7],["food",11],["food",13],["food",14],["food",15],["food",16],["food",18],["food",20]],"breakfast":[["food",5],["food",8],["food",9],["food",10],["food",17],["food",19]],"v14-snacks":[["food",12]],"fruit":[["produce",0],["produce",1],["produce",2],["produce",3],["produce",4],["produce",5],["produce",6],["produce",7],["produce",8],["produce",9],["produce",10],["produce",11],["produce",12],["produce",13],["produce",14],["produce",15],["produce",16],["produce",17]],"v14-clothes-weather":[["clothes",0],["clothes",1],["clothes",2],["clothes",3],["clothes",4],["clothes",5],["clothes",6],["clothes",7],["clothes",8],["clothes",9],["clothes",15],["clothes",16],["clothes",18],["clothes",19]],"colors":[["clothes",10],["clothes",11],["clothes",12],["clothes",13],["clothes",14],["clothes",17]],"outdoors":[["nature",0],["nature",1],["nature",2],["nature",3],["nature",4],["nature",5],["nature",6],["nature",7],["nature",12],["nature",17]],"weather":[["nature",8],["nature",9],["nature",10],["nature",11],["nature",13],["nature",14],["nature",15],["nature",16]],"home":[["home",0],["home",1],["home",2],["home",3],["home",4],["home",5],["home",13],["home",14],["home",15],["home",19],["home",20]],"bathroom":[["home",6],["home",7],["home",18],["body",11],["body",12],["body",13],["body",14],["body",15],["body",19]],"furniture":[["home",8],["home",9],["home",10],["home",11],["home",12],["home",16],["home",17]],"hobbies":[["leisure",0],["leisure",1],["leisure",2],["leisure",3],["leisure",4],["leisure",10],["leisure",13],["leisure",15]],"sports":[["leisure",5],["leisure",6],["leisure",7],["leisure",8],["leisure",9],["leisure",11],["leisure",12],["leisure",14]],"calendar":[["dates",0],["dates",1],["dates",6],["dates",7],["dates",10],["dates",12],["dates",13]],"time":[["dates",2],["dates",3],["dates",4],["dates",5],["dates",8],["dates",9]],"v14-birthdays":[["dates",11]],"actions":[["daily",0],["daily",1],["daily",2],["daily",3],["daily",4],["daily",5],["daily",6],["daily",7]],"routine":[["daily",8],["daily",9],["daily",10],["daily",11],["daily",12],["daily",13]],"airport":[["travel2",0],["travel2",3]],"travel":[["travel2",1],["travel2",5]],"v14-train-station":[["travel2",2]],"hotel":[["travel2",4]],"publictransport":[["travel2",6]],"restaurant":[["restaurant2",0],["restaurant2",1],["restaurant2",2],["restaurant2",5]],"cooking":[["restaurant2",3],["restaurant2",4]],"shopping":[["shopping2",0],["shopping2",1],["shopping2",3],["shopping2",4]],"clothing":[["shopping2",2]],"supermarket":[["shopping2",5]],"doctor":[["services2",0],["health2",0],["health2",2],["health2",3]],"v14-delivery":[["services2",1],["services2",4]],"v14-appointments":[["services2",2]],"renting":[["services2",3]],"housework":[["services2",5]],"jobinterview":[["career3",0],["career3",5]],"workmeeting":[["career3",1],["career3",4]],"v14-work-feedback":[["career3",2],["career3",6]],"work":[["career3",3]],"experiences":[["life3",0],["life3",2]],"relationships":[["life3",1],["life3",3]],"problem":[["life3",4]],"v14-healthy-routine":[["health3",0],["health3",1]],"fitness":[["health3",2]],"opinions":[["debate4",0],["debate4",1],["debate4",3]],"educationpolicy":[["debate4",2]],"projectmanagement":[["business4",0],["business4",3]],"negotiation":[["business4",1]],"marketing":[["business4",2],["business4",5]],"logistics":[["business4",4]],"evidence":[["evidence5",0],["evidence5",2],["evidence5",4]],"researchmethods":[["evidence5",1],["evidence5",3]],"literarycrit":[["language5",0],["language5",1]],"language":[["language5",2]],"rhetoric":[["language5",3]],"v14-schoolbag":[["school",0],["school",1],["school",2],["school",3],["school",5],["school",6]],"school":[["school",4],["school",7],["school",8],["school",12],["school",13],["school",14],["school",15],["school",18],["school",19]],"v14-school-subjects":[["school",9],["school",10],["school",11]],"body":[["body",0],["body",1],["body",2],["body",3],["body",4],["body",5],["body",6],["body",7],["body",8],["body",9],["body",10],["body",18]],"v14-describing-people":[["body",16],["body",17]],"jobs":[["work-basic",0],["work-basic",1],["work-basic",2],["work-basic",3],["work-basic",4],["work-basic",5],["work-basic",6],["work-basic",7],["work-basic",8],["work-basic",9],["work-basic",10],["work-basic",11]],"town":[["town",0],["town",1],["town",2],["town",3],["town",4],["town",5],["town",13]],"transport":[["town",6],["town",7],["town",8],["town",9],["town",12],["town",16],["town",17]],"directionsbasic":[["town",10],["town",11],["town",14],["town",15]],"feelings":[["emotions",0],["emotions",1],["emotions",2],["emotions",3],["emotions",4],["emotions",5],["emotions",6],["emotions",7],["emotions",8],["emotions",9],["emotions",10],["emotions",11],["emotions",12],["emotions",13],["emotions",14],["emotions",15]],"shapes":[["shapes",0],["shapes",1],["shapes",2],["shapes",3],["shapes",4],["shapes",5],["shapes",6]],"pharmacy":[["health2",1]],"petsvet":[["health2",4]],"banking":[["admin2",0]],"online":[["admin2",1],["admin2",4]],"postoffice":[["admin2",2]],"v14-library":[["admin2",3]],"museum":[["social2",0],["social2",3]],"cinema":[["social2",1]],"friends":[["social2",2]],"weatherplans":[["social2",4]],"learning":[["learning3",0],["learning3",1],["learning3",2],["learning3",3]],"books":[["learning3",4]],"community":[["community3",0],["community3",2]],"housing":[["community3",1],["community3",3]],"cultural":[["community3",4]],"environment":[["environment3",0],["environment3",1],["environment3",2]],"news":[["media3",0],["media3",2]],"socialmedia":[["media3",1],["media3",3]],"complaints":[["money3",0],["money3",2]],"personalfinance":[["money3",1],["money3",4]],"shoppingonline":[["money3",3]],"sustainability":[["sustain4",0],["sustain4",2],["sustain4",3]],"transportpolicy":[["sustain4",1]],"science":[["science4",0],["science4",1],["science4",2]],"digitalrights":[["science4",3]],"literature":[["culture4",0],["culture4",1]],"artdesign":[["culture4",2]],"ethics":[["ethics5",0],["ethics5",1],["ethics5",2],["ethics5",3]],"governance":[["policy5",0],["policy5",1],["policy5",2]],"diplomacy":[["policy5",3]],"strategy":[["strategy5",0],["strategy5",1],["strategy5",2]],"risk":[["strategy5",3]],"complexsystems":[["systems5",0],["systems5",1],["systems5",2]],"futures":[["systems5",3]]},supplement225={"calendar":[{"en":"week","it":"settimana","ru":"неделя","es":"semana","fr":"semaine","de":"Woche","pt":"semana","zh":"周","ar":"أسبوع","hi":"सप्ताह","ja":"週"},{"en":"month","it":"mese","ru":"месяц","es":"mes","fr":"mois","de":"Monat","pt":"mês","zh":"月","ar":"شهر","hi":"महीना","ja":"月"},{"en":"year","it":"anno","ru":"год","es":"año","fr":"année","de":"Jahr","pt":"ano","zh":"年","ar":"سنة","hi":"साल","ja":"年"}],"phone":[{"en":"screen","it":"schermo","ru":"экран","es":"pantalla","fr":"écran","de":"Bildschirm","pt":"tela","zh":"屏幕","ar":"شاشة","hi":"स्क्रीन","ja":"画面"},{"en":"charger","it":"caricabatterie","ru":"зарядное устройство","es":"cargador","fr":"chargeur","de":"Ladegerät","pt":"carregador","zh":"充电器","ar":"شاحن","hi":"चार्जर","ja":"充電器"},{"en":"battery","it":"batteria","ru":"батарея","es":"batería","fr":"batterie","de":"Akku","pt":"bateria","zh":"电池","ar":"بطارية","hi":"बैटरी","ja":"バッテリー"}],"petscare":[{"en":"leash","it":"guinzaglio","ru":"поводок","es":"correa","fr":"laisse","de":"Leine","pt":"guia","zh":"牵引绳","ar":"مقود","hi":"पट्टा","ja":"リード"},{"en":"food bowl","it":"ciotola","ru":"миска для корма","es":"comedero","fr":"gamelle","de":"Futternapf","pt":"tigela de ração","zh":"食盆","ar":"وعاء الطعام","hi":"खाने का कटोरा","ja":"餌入れ"},{"en":"brush","it":"spazzola","ru":"щётка","es":"cepillo","fr":"brosse","de":"Bürste","pt":"escova","zh":"刷子","ar":"فرشاة","hi":"ब्रश","ja":"ブラシ"}],"friends":[{"en":"friendship","it":"amicizia","ru":"дружба","es":"amistad","fr":"amitié","de":"Freundschaft","pt":"amizade","zh":"友谊","ar":"صداقة","hi":"दोस्ती","ja":"友情"},{"en":"trust","it":"fiducia","ru":"доверие","es":"confianza","fr":"confiance","de":"Vertrauen","pt":"confiança","zh":"信任","ar":"ثقة","hi":"भरोसा","ja":"信頼"},{"en":"invitation","it":"invito","ru":"приглашение","es":"invitación","fr":"invitation","de":"Einladung","pt":"convite","zh":"邀请","ar":"دعوة","hi":"निमंत्रण","ja":"招待"}],"vacation":[{"en":"beach","it":"spiaggia","ru":"пляж","es":"playa","fr":"plage","de":"Strand","pt":"praia","zh":"海滩","ar":"شاطئ","hi":"समुद्र तट","ja":"海辺"},{"en":"suitcase","it":"valigia","ru":"чемодан","es":"maleta","fr":"valise","de":"Koffer","pt":"mala","zh":"行李箱","ar":"حقيبة سفر","hi":"सूटकेस","ja":"スーツケース"},{"en":"souvenir","it":"ricordo di viaggio","ru":"сувенир","es":"recuerdo","fr":"souvenir","de":"Souvenir","pt":"lembrança","zh":"纪念品","ar":"تذكار","hi":"स्मृति चिह्न","ja":"お土産"},{"en":"We spent a week by the sea.","it":"Abbiamo passato una settimana al mare.","ru":"Мы провели неделю у моря.","es":"Pasamos una semana junto al mar.","fr":"Nous avons passé une semaine au bord de la mer.","de":"Wir haben eine Woche am Meer verbracht.","pt":"Passamos uma semana à beira-mar.","zh":"我们在海边待了一个星期。","ar":"قضينا أسبوعًا على البحر.","hi":"हमने समुद्र के किनारे एक हफ़्ता बिताया।","ja":"海辺で一週間過ごしました。"},{"en":"When do you go on holiday?","it":"Quando vai in vacanza?","ru":"Когда ты едешь в отпуск?","es":"¿Cuándo te vas de vacaciones?","fr":"Quand pars-tu en vacances ?","de":"Wann fährst du in den Urlaub?","pt":"Quando você sai de férias?","zh":"你什么时候去度假？","ar":"متى تذهب في إجازة؟","hi":"आप छुट्टी पर कब जा रहे हैं?","ja":"いつ休暇に出かけますか。"}],"petsvet":[{"en":"vet","it":"veterinario","ru":"ветеринар","es":"veterinario","fr":"vétérinaire","de":"Tierarzt","pt":"veterinário","zh":"兽医","ar":"طبيب بيطري","hi":"पशु चिकित्सक","ja":"獣医"},{"en":"vaccine","it":"vaccino","ru":"вакцина","es":"vacuna","fr":"vaccin","de":"Impfstoff","pt":"vacina","zh":"疫苗","ar":"لقاح","hi":"टीका","ja":"ワクチン"},{"en":"paw","it":"zampa","ru":"лапа","es":"pata","fr":"patte","de":"Pfote","pt":"pata","zh":"爪子","ar":"مخلب","hi":"पंजा","ja":"足"}],"makingcalls":[{"en":"missed call","it":"chiamata persa","ru":"пропущенный звонок","es":"llamada perdida","fr":"appel manqué","de":"verpasster Anruf","pt":"chamada perdida","zh":"未接来电","ar":"مكالمة فائتة","hi":"मिस्ड कॉल","ja":"不在着信"},{"en":"voicemail","it":"segreteria telefonica","ru":"голосовая почта","es":"buzón de voz","fr":"messagerie vocale","de":"Mailbox","pt":"correio de voz","zh":"语音信箱","ar":"بريد صوتي","hi":"वॉइसमेल","ja":"留守番電話"},{"en":"phone number","it":"numero di telefono","ru":"номер телефона","es":"número de teléfono","fr":"numéro de téléphone","de":"Telefonnummer","pt":"número de telefone","zh":"电话号码","ar":"رقم الهاتف","hi":"फ़ोन नंबर","ja":"電話番号"},{"en":"Can I call you back?","it":"Posso richiamarti?","ru":"Можно тебе перезвонить?","es":"¿Puedo devolverte la llamada?","fr":"Je peux te rappeler ?","de":"Kann ich dich zurückrufen?","pt":"Posso ligar de volta?","zh":"我可以给你回电话吗？","ar":"هل يمكنني معاودة الاتصال بك؟","hi":"क्या मैं आपको बाद में फ़ोन कर सकता हूँ?","ja":"かけ直してもいいですか。"},{"en":"The line is busy.","it":"La linea è occupata.","ru":"Линия занята.","es":"La línea está ocupada.","fr":"La ligne est occupée.","de":"Die Leitung ist besetzt.","pt":"A linha está ocupada.","zh":"电话占线。","ar":"الخط مشغول.","hi":"लाइन व्यस्त है।","ja":"話し中です。"}],"weatherplans":[{"en":"forecast","it":"previsioni del tempo","ru":"прогноз погоды","es":"pronóstico del tiempo","fr":"prévisions météo","de":"Wettervorhersage","pt":"previsão do tempo","zh":"天气预报","ar":"توقعات الطقس","hi":"मौसम का पूर्वानुमान","ja":"天気予報"},{"en":"storm","it":"temporale","ru":"гроза","es":"tormenta","fr":"orage","de":"Gewitter","pt":"tempestade","zh":"雷雨","ar":"عاصفة","hi":"तूफ़ान","ja":"雷雨"},{"en":"umbrella","it":"ombrello","ru":"зонт","es":"paraguas","fr":"parapluie","de":"Regenschirm","pt":"guarda-chuva","zh":"雨伞","ar":"مظلة","hi":"छाता","ja":"傘"}],"problem":[{"en":"cause","it":"causa","ru":"причина","es":"causa","fr":"cause","de":"Ursache","pt":"causa","zh":"原因","ar":"سبب","hi":"कारण","ja":"原因"},{"en":"solution","it":"soluzione","ru":"решение","es":"solución","fr":"solution","de":"Lösung","pt":"solução","zh":"解决方案","ar":"حل","hi":"समाधान","ja":"解決策"},{"en":"obstacle","it":"ostacolo","ru":"препятствие","es":"obstáculo","fr":"obstacle","de":"Hindernis","pt":"obstáculo","zh":"障碍","ar":"عقبة","hi":"बाधा","ja":"障害"}],"future":[{"en":"plan","it":"piano","ru":"план","es":"plan","fr":"projet","de":"Plan","pt":"plano","zh":"计划","ar":"خطة","hi":"योजना","ja":"計画"},{"en":"prediction","it":"previsione","ru":"прогноз","es":"predicción","fr":"prévision","de":"Prognose","pt":"previsão","zh":"预测","ar":"توقع","hi":"पूर्वानुमान","ja":"予測"},{"en":"possibility","it":"possibilità","ru":"возможность","es":"posibilidad","fr":"possibilité","de":"Möglichkeit","pt":"possibilidade","zh":"可能性","ar":"إمكانية","hi":"संभावना","ja":"可能性"},{"en":"Things may change.","it":"Le cose potrebbero cambiare.","ru":"Всё может измениться.","es":"Las cosas pueden cambiar.","fr":"Les choses peuvent changer.","de":"Die Dinge können sich ändern.","pt":"As coisas podem mudar.","zh":"情况可能会变。","ar":"قد تتغير الأمور.","hi":"हालात बदल सकते हैं।","ja":"状況は変わるかもしれません。"},{"en":"Where will we live in ten years?","it":"Dove vivremo tra dieci anni?","ru":"Где мы будем жить через десять лет?","es":"¿Dónde viviremos dentro de diez años?","fr":"Où habiterons-nous dans dix ans ?","de":"Wo werden wir in zehn Jahren wohnen?","pt":"Onde vamos morar daqui a dez anos?","zh":"十年后我们会住在哪里？","ar":"أين سنعيش بعد عشر سنوات؟","hi":"दस साल बाद हम कहाँ रहेंगे?","ja":"十年後、私たちはどこに住んでいるでしょうか。"}],"communication":[{"en":"listener","it":"ascoltatore","ru":"слушатель","es":"oyente","fr":"auditeur","de":"Zuhörer","pt":"ouvinte","zh":"听众","ar":"مستمع","hi":"श्रोता","ja":"聞き手"},{"en":"misunderstanding","it":"malinteso","ru":"недоразумение","es":"malentendido","fr":"malentendu","de":"Missverständnis","pt":"mal-entendido","zh":"误会","ar":"سوء فهم","hi":"गलतफ़हमी","ja":"誤解"},{"en":"clarification","it":"chiarimento","ru":"уточнение","es":"aclaración","fr":"clarification","de":"Klarstellung","pt":"esclarecimento","zh":"澄清","ar":"توضيح","hi":"स्पष्टीकरण","ja":"説明"},{"en":"What exactly do you mean?","it":"Che cosa intendi esattamente?","ru":"Что именно ты имеешь в виду?","es":"¿Qué quieres decir exactamente?","fr":"Que veux-tu dire exactement ?","de":"Was genau meinst du?","pt":"O que exatamente você quer dizer?","zh":"你具体是什么意思？","ar":"ماذا تقصد بالضبط؟","hi":"आपका ठीक-ठीक क्या मतलब है?","ja":"具体的にはどういう意味ですか。"},{"en":"Let me put it another way.","it":"Provo a dirlo in un altro modo.","ru":"Скажу по-другому.","es":"Déjame decirlo de otra manera.","fr":"Je vais le dire autrement.","de":"Ich formuliere es anders.","pt":"Vou dizer de outra forma.","zh":"我换个说法。","ar":"دعني أصغ الأمر بطريقة أخرى.","hi":"इसे दूसरे तरीके से समझते हैं।","ja":"別の言い方をします。"}],"ai":[{"en":"artificial intelligence","it":"intelligenza artificiale","ru":"искусственный интеллект","es":"inteligencia artificial","fr":"intelligence artificielle","de":"künstliche Intelligenz","pt":"inteligência artificial","zh":"人工智能","ar":"ذكاء اصطناعي","hi":"कृत्रिम बुद्धिमत्ता","ja":"人工知能"},{"en":"training data","it":"dati di addestramento","ru":"обучающие данные","es":"datos de entrenamiento","fr":"données d’entraînement","de":"Trainingsdaten","pt":"dados de treinamento","zh":"训练数据","ar":"بيانات التدريب","hi":"प्रशिक्षण डेटा","ja":"訓練データ"},{"en":"algorithm","it":"algoritmo","ru":"алгоритм","es":"algoritmo","fr":"algorithme","de":"Algorithmus","pt":"algoritmo","zh":"算法","ar":"خوارزمية","hi":"एल्गोरिदम","ja":"アルゴリズム"},{"en":"The model makes mistakes.","it":"Il modello commette errori.","ru":"Модель допускает ошибки.","es":"El modelo comete errores.","fr":"Le modèle fait des erreurs.","de":"Das Modell macht Fehler.","pt":"O modelo comete erros.","zh":"模型会犯错。","ar":"يرتكب النموذج أخطاء.","hi":"मॉडल गलतियाँ करता है।","ja":"モデルも間違えます。"},{"en":"human oversight","it":"supervisione umana","ru":"контроль со стороны человека","es":"supervisión humana","fr":"supervision humaine","de":"menschliche Aufsicht","pt":"supervisão humana","zh":"人工监督","ar":"إشراف بشري","hi":"मानवीय निगरानी","ja":"人間による監督"}],"transportpolicy":[{"en":"public transport","it":"trasporto pubblico","ru":"общественный транспорт","es":"transporte público","fr":"transports publics","de":"Nahverkehr","pt":"transporte público","zh":"公共交通","ar":"النقل العام","hi":"सार्वजनिक परिवहन","ja":"公共交通"},{"en":"traffic congestion","it":"congestione stradale","ru":"дорожные заторы","es":"congestión vial","fr":"embouteillages","de":"Verkehrsstau","pt":"congestionamento","zh":"交通拥堵","ar":"ازدحام مروري","hi":"यातायात जाम","ja":"交通渋滞"},{"en":"cycle lane","it":"pista ciclabile","ru":"велодорожка","es":"carril bici","fr":"piste cyclable","de":"Radweg","pt":"ciclovia","zh":"自行车道","ar":"مسار الدراجات","hi":"साइकिल पथ","ja":"自転車道"}],"travelculture":[{"en":"local customs","it":"usanze locali","ru":"местные обычаи","es":"costumbres locales","fr":"coutumes locales","de":"lokale Bräuche","pt":"costumes locais","zh":"当地习俗","ar":"عادات محلية","hi":"स्थानीय रीति-रिवाज","ja":"地域の習慣"},{"en":"language barrier","it":"barriera linguistica","ru":"языковой барьер","es":"barrera lingüística","fr":"barrière linguistique","de":"Sprachbarriere","pt":"barreira linguística","zh":"语言障碍","ar":"حاجز اللغة","hi":"भाषा की बाधा","ja":"言葉の壁"},{"en":"cultural exchange","it":"scambio culturale","ru":"культурный обмен","es":"intercambio cultural","fr":"échange culturel","de":"Kulturaustausch","pt":"intercâmbio cultural","zh":"文化交流","ar":"تبادل ثقافي","hi":"सांस्कृतिक आदान-प्रदान","ja":"文化交流"},{"en":"What is customary here?","it":"Che cosa si usa fare qui?","ru":"Как здесь принято поступать?","es":"¿Qué se suele hacer aquí?","fr":"Comment fait-on ici ?","de":"Was ist hier üblich?","pt":"O que é comum fazer aqui?","zh":"这里有什么习俗？","ar":"ما المتعارف عليه هنا؟","hi":"यहाँ क्या रिवाज है?","ja":"ここではどうするのが普通ですか。"},{"en":"a local guide","it":"una guida del posto","ru":"местный гид","es":"un guía local","fr":"un guide local","de":"ein örtlicher Reiseführer","pt":"um guia local","zh":"当地导游","ar":"مرشد محلي","hi":"स्थानीय गाइड","ja":"地元のガイド"}],"timeproductivity":[{"en":"priority","it":"priorità","ru":"приоритет","es":"prioridad","fr":"priorité","de":"Priorität","pt":"prioridade","zh":"优先事项","ar":"أولوية","hi":"प्राथमिकता","ja":"優先事項"},{"en":"deadline","it":"scadenza","ru":"крайний срок","es":"plazo","fr":"échéance","de":"Frist","pt":"prazo","zh":"截止日期","ar":"موعد نهائي","hi":"समय सीमा","ja":"締め切り"},{"en":"workload","it":"carico di lavoro","ru":"рабочая нагрузка","es":"carga de trabajo","fr":"charge de travail","de":"Arbeitsbelastung","pt":"carga de trabalho","zh":"工作量","ar":"عبء العمل","hi":"कार्यभार","ja":"仕事量"},{"en":"a realistic schedule","it":"un programma realistico","ru":"реалистичный график","es":"un horario realista","fr":"un planning réaliste","de":"ein realistischer Zeitplan","pt":"um cronograma realista","zh":"合理的时间表","ar":"جدول زمني واقعي","hi":"व्यावहारिक समय-सारणी","ja":"現実的な日程"},{"en":"Which task takes priority?","it":"Quale attività ha la priorità?","ru":"Какая задача важнее?","es":"¿Qué tarea tiene prioridad?","fr":"Quelle tâche est prioritaire ?","de":"Welche Aufgabe hat Vorrang?","pt":"Qual tarefa tem prioridade?","zh":"哪项任务优先？","ar":"أي مهمة لها الأولوية؟","hi":"किस काम को प्राथमिकता दें?","ja":"どの作業を優先しますか。"}],"socialissues":[{"en":"poverty","it":"povertà","ru":"бедность","es":"pobreza","fr":"pauvreté","de":"Armut","pt":"pobreza","zh":"贫困","ar":"فقر","hi":"गरीबी","ja":"貧困"},{"en":"inequality","it":"disuguaglianza","ru":"неравенство","es":"desigualdad","fr":"inégalité","de":"Ungleichheit","pt":"desigualdade","zh":"不平等","ar":"عدم المساواة","hi":"असमानता","ja":"不平等"},{"en":"social inclusion","it":"inclusione sociale","ru":"социальная интеграция","es":"inclusión social","fr":"inclusion sociale","de":"soziale Inklusion","pt":"inclusão social","zh":"社会包容","ar":"اندماج اجتماعي","hi":"सामाजिक समावेशन","ja":"社会的包摂"},{"en":"access to housing","it":"accesso alla casa","ru":"доступ к жилью","es":"acceso a la vivienda","fr":"accès au logement","de":"Zugang zu Wohnraum","pt":"acesso à moradia","zh":"住房保障","ar":"الحصول على سكن","hi":"आवास की उपलब्धता","ja":"住宅の確保"},{"en":"the cost of living","it":"il costo della vita","ru":"стоимость жизни","es":"el coste de la vida","fr":"le coût de la vie","de":"die Lebenshaltungskosten","pt":"o custo de vida","zh":"生活成本","ar":"تكاليف المعيشة","hi":"जीवनयापन की लागत","ja":"生活費"}],"researchmethods":[{"en":"sample bias","it":"distorsione del campione","ru":"смещение выборки","es":"sesgo de la muestra","fr":"biais d’échantillonnage","de":"Stichprobenverzerrung","pt":"viés de amostragem","zh":"抽样偏差","ar":"تحيز العينة","hi":"नमूना पूर्वाग्रह","ja":"標本の偏り"},{"en":"control group","it":"gruppo di controllo","ru":"контрольная группа","es":"grupo de control","fr":"groupe témoin","de":"Kontrollgruppe","pt":"grupo de controle","zh":"对照组","ar":"مجموعة ضابطة","hi":"नियंत्रण समूह","ja":"対照群"},{"en":"data collection","it":"raccolta dati","ru":"сбор данных","es":"recopilación de datos","fr":"collecte de données","de":"Datenerhebung","pt":"coleta de dados","zh":"数据收集","ar":"جمع البيانات","hi":"डेटा संग्रह","ja":"データ収集"}],"migration":[{"en":"residence permit","it":"permesso di soggiorno","ru":"вид на жительство","es":"permiso de residencia","fr":"titre de séjour","de":"Aufenthaltserlaubnis","pt":"autorização de residência","zh":"居留许可","ar":"تصريح إقامة","hi":"निवास परमिट","ja":"在留許可"},{"en":"labour mobility","it":"mobilità lavorativa","ru":"трудовая мобильность","es":"movilidad laboral","fr":"mobilité professionnelle","de":"Arbeitsmobilität","pt":"mobilidade profissional","zh":"劳动力流动","ar":"تنقل العمالة","hi":"श्रम गतिशीलता","ja":"労働移動"},{"en":"integration","it":"integrazione","ru":"интеграция","es":"integración","fr":"intégration","de":"Integration","pt":"integração","zh":"融入","ar":"اندماج","hi":"एकीकरण","ja":"統合"},{"en":"recognition of qualifications","it":"riconoscimento delle qualifiche","ru":"признание квалификаций","es":"reconocimiento de títulos","fr":"reconnaissance des qualifications","de":"Anerkennung von Abschlüssen","pt":"reconhecimento de qualificações","zh":"资历认证","ar":"الاعتراف بالمؤهلات","hi":"योग्यताओं की मान्यता","ja":"資格の認定"},{"en":"cross-border movement","it":"mobilità transfrontaliera","ru":"перемещение через границу","es":"movilidad transfronteriza","fr":"mobilité transfrontalière","de":"grenzüberschreitende Mobilität","pt":"mobilidade transfronteiriça","zh":"跨境流动","ar":"التنقل عبر الحدود","hi":"सीमा पार आवाजाही","ja":"国境を越える移動"}],"entrepreneurship":[{"en":"start-up capital","it":"capitale iniziale","ru":"стартовый капитал","es":"capital inicial","fr":"capital initial","de":"Startkapital","pt":"capital inicial","zh":"启动资金","ar":"رأس المال الأولي","hi":"प्रारंभिक पूंजी","ja":"創業資金"},{"en":"market demand","it":"domanda di mercato","ru":"рыночный спрос","es":"demanda del mercado","fr":"demande du marché","de":"Marktnachfrage","pt":"demanda de mercado","zh":"市场需求","ar":"طلب السوق","hi":"बाजार की मांग","ja":"市場需要"},{"en":"break-even point","it":"punto di pareggio","ru":"точка безубыточности","es":"punto de equilibrio","fr":"seuil de rentabilité","de":"Gewinnschwelle","pt":"ponto de equilíbrio","zh":"盈亏平衡点","ar":"نقطة التعادل","hi":"लाभ-अलाभ बिंदु","ja":"損益分岐点"},{"en":"a viable business model","it":"un modello di business sostenibile","ru":"жизнеспособная бизнес-модель","es":"un modelo de negocio viable","fr":"un modèle économique viable","de":"ein tragfähiges Geschäftsmodell","pt":"um modelo de negócio viável","zh":"可行的商业模式","ar":"نموذج عمل قابل للتطبيق","hi":"व्यवहार्य व्यवसाय मॉडल","ja":"実現可能な事業モデル"},{"en":"customer acquisition","it":"acquisizione di clienti","ru":"привлечение клиентов","es":"captación de clientes","fr":"acquisition de clients","de":"Kundengewinnung","pt":"aquisição de clientes","zh":"获取客户","ar":"اكتساب العملاء","hi":"ग्राहक अधिग्रहण","ja":"顧客獲得"}],"futures":[{"en":"possible scenario","it":"scenario possibile","ru":"возможный сценарий","es":"escenario posible","fr":"scénario possible","de":"mögliches Szenario","pt":"cenário possível","zh":"可能的情景","ar":"سيناريو محتمل","hi":"संभावित परिदृश्य","ja":"想定されるシナリオ"},{"en":"long-term planning","it":"pianificazione a lungo termine","ru":"долгосрочное планирование","es":"planificación a largo plazo","fr":"planification à long terme","de":"langfristige Planung","pt":"planejamento de longo prazo","zh":"长期规划","ar":"تخطيط طويل الأجل","hi":"दीर्घकालिक योजना","ja":"長期計画"},{"en":"uncertainty","it":"incertezza","ru":"неопределённость","es":"incertidumbre","fr":"incertitude","de":"Unsicherheit","pt":"incerteza","zh":"不确定性","ar":"عدم اليقين","hi":"अनिश्चितता","ja":"不確実性"}],"complexsystems":[{"en":"feedback loop","it":"ciclo di retroazione","ru":"петля обратной связи","es":"bucle de retroalimentación","fr":"boucle de rétroaction","de":"Rückkopplung","pt":"ciclo de feedback","zh":"反馈回路","ar":"حلقة تغذية راجعة","hi":"प्रतिक्रिया चक्र","ja":"フィードバックループ"},{"en":"chain reaction","it":"reazione a catena","ru":"цепная реакция","es":"reacción en cadena","fr":"réaction en chaîne","de":" Kettenreaktion","pt":"reação em cadeia","zh":"连锁反应","ar":"تفاعل متسلسل","hi":"श्रृंखला अभिक्रिया","ja":"連鎖反応"},{"en":"system resilience","it":"resilienza del sistema","ru":"устойчивость системы","es":"resiliencia del sistema","fr":"résilience du système","de":"Widerstandsfähigkeit des Systems","pt":"resiliência do sistema","zh":"系统韧性","ar":"مرونة النظام","hi":"प्रणाली का लचीलापन","ja":"システムの回復力"}],"culturalanalysis":[{"en":"symbolic meaning","it":"significato simbolico","ru":"символическое значение","es":"significado simbólico","fr":"sens symbolique","de":"symbolische Bedeutung","pt":"significado simbólico","zh":"象征意义","ar":"معنى رمزي","hi":"प्रतीकात्मक अर्थ","ja":"象徴的な意味"},{"en":"cultural context","it":"contesto culturale","ru":"культурный контекст","es":"contexto cultural","fr":"contexte culturel","de":"kultureller Kontext","pt":"contexto cultural","zh":"文化背景","ar":"سياق ثقافي","hi":"सांस्कृतिक संदर्भ","ja":"文化的背景"},{"en":"interpretation","it":"interpretazione","ru":"интерпретация","es":"interpretación","fr":"interprétation","de":"Interpretation","pt":"interpretação","zh":"解读","ar":"تفسير","hi":"व्याख्या","ja":"解釈"},{"en":"historical background","it":"contesto storico","ru":"исторический фон","es":"contexto histórico","fr":"contexte historique","de":"historischer Hintergrund","pt":"contexto histórico","zh":"历史背景","ar":"الخلفية التاريخية","hi":"ऐतिहासिक पृष्ठभूमि","ja":"歴史的背景"},{"en":"a shift in meaning","it":"uno slittamento di significato","ru":"изменение смысла","es":"un cambio de significado","fr":"un glissement de sens","de":"ein Bedeutungswandel","pt":"uma mudança de sentido","zh":"语义变化","ar":"تحول في المعنى","hi":"अर्थ में बदलाव","ja":"意味の変化"}],"bathroom":[{"en":"towel","it":"asciugamano","ru":"полотенце","es":"toalla","fr":"serviette","de":"Handtuch","pt":"toalha","zh":"毛巾","ar":"منشفة","hi":"तौलिया","ja":"タオル"},{"en":"soap","it":"sapone","ru":"мыло","es":"jabón","fr":"savon","de":"Seife","pt":"sabonete","zh":"肥皂","ar":"صابون","hi":"साबुन","ja":"石けん"},{"en":"mirror","it":"specchio","ru":"зеркало","es":"espejo","fr":"miroir","de":"Spiegel","pt":"espelho","zh":"镜子","ar":"مرآة","hi":"आईना","ja":"鏡"}]},titles225={"bathroom":{"es":"Cuidado personal","de":"Körperpflege","pt":"Higiene pessoal","zh":"个人护理","ar":"العناية الشخصية","hi":"व्यक्तिगत देखभाल"},"calendar":{"es":"Meses y días de la semana","de":"Monate und Wochentage","pt":"Meses e dias da semana","zh":"月份与星期","ar":"الشهور وأيام الأسبوع","hi":"महीने और सप्ताह के दिन"},"phone":{"es":"Teléfono y mensajes","de":"Telefon und Nachrichten","pt":"Telefone e mensagens","zh":"电话和消息","ar":"الهاتف والرسائل","hi":"फ़ोन और संदेश"},"petscare":{"es":"Cuidar a una mascota","de":"Haustierpflege","pt":"Cuidados com animais","zh":"照顾宠物","ar":"رعاية الحيوانات الأليفة","hi":"पालतू जानवर की देखभाल"},"friends":{"es":"Amistad","de":"Freundschaft","pt":"Amizade","zh":"朋友","ar":"الأصدقاء","hi":"दोस्त"},"vacation":{"es":"Vacaciones","de":"Urlaub","pt":"Férias","zh":"假期","ar":"العطلات","hi":"छुट्टियाँ"},"petsvet":{"es":"En el veterinario","de":"Beim Tierarzt","pt":"No veterinário","zh":"看兽医","ar":"عند الطبيب البيطري","hi":"पशु चिकित्सक के पास"},"makingcalls":{"es":"Llamadas telefónicas","de":"Telefonieren","pt":"Telefonemas","zh":"打电话","ar":"المكالمات الهاتفية","hi":"फ़ोन पर बातचीत"},"weatherplans":{"es":"El tiempo y los planes","de":"Wetter und Pläne","pt":"Clima e planos","zh":"天气与计划","ar":"الطقس والخطط","hi":"मौसम और योजनाएँ"},"creativity":{"es":"Creatividad","de":"Kreativität","pt":"Criatividade","zh":"创造力","ar":"الإبداع","hi":"रचनात्मकता"},"books":{"es":"Libros y lectura","de":"Bücher und Lesen","pt":"Livros e leitura","zh":"书籍与阅读","ar":"الكتب والقراءة","hi":"किताबें और पढ़ना"},"problem":{"es":"Resolver problemas","de":"Probleme lösen","pt":"Resolver problemas","zh":"解决问题","ar":"حل المشكلات","hi":"समस्या समाधान"},"future":{"es":"Planes de futuro","de":"Zukunftspläne","pt":"Planos para o futuro","zh":"未来计划","ar":"خطط المستقبل","hi":"भविष्य की योजनाएँ"},"communication":{"es":"Comunicación","de":"Kommunikation","pt":"Comunicação","zh":"沟通","ar":"التواصل","hi":"संचार"},"consumer":{"es":"Comportamiento del consumidor","de":"Konsumverhalten","pt":"Comportamento do consumidor","zh":"消费者行为","ar":"سلوك المستهلك","hi":"उपभोक्ता व्यवहार"},"ai":{"es":"Inteligencia artificial","de":"Künstliche Intelligenz","pt":"Inteligência artificial","zh":"人工智能","ar":"الذكاء الاصطناعي","hi":"कृत्रिम बुद्धिमत्ता"},"transportpolicy":{"es":"Política de transporte","de":"Verkehrspolitik","pt":"Política de transporte","zh":"交通政策","ar":"سياسة النقل","hi":"परिवहन नीति"},"travelculture":{"es":"Viajes y cultura","de":"Reisen und Kultur","pt":"Viagens e cultura","zh":"旅行与文化","ar":"السفر والثقافة","hi":"यात्रा और संस्कृति"},"timeproductivity":{"es":"Tiempo y productividad","de":"Zeit und Produktivität","pt":"Tempo e produtividade","zh":"时间与效率","ar":"الوقت والإنتاجية","hi":"समय और उत्पादकता"},"socialissues":{"es":"Problemas sociales","de":"Soziale Fragen","pt":"Questões sociais","zh":"社会问题","ar":"القضايا الاجتماعية","hi":"सामाजिक मुद्दे"},"researchmethods":{"es":"Métodos de investigación","de":"Forschungsmethoden","pt":"Métodos de pesquisa","zh":"研究方法","ar":"مناهج البحث","hi":"शोध विधियाँ"},"migration":{"es":"Migración","de":"Migration","pt":"Migração","zh":"移民","ar":"الهجرة","hi":"प्रवासन"},"entrepreneurship":{"es":"Emprendimiento","de":"Unternehmertum","pt":"Empreendedorismo","zh":"创业","ar":"ريادة الأعمال","hi":"उद्यमिता"},"futures":{"es":"Escenarios futuros","de":"Zukunftsszenarien","pt":"Cenários futuros","zh":"未来情景","ar":"سيناريوهات المستقبل","hi":"भविष्य के परिदृश्य"},"complexsystems":{"es":"Sistemas complejos","de":"Komplexe Systeme","pt":"Sistemas complexos","zh":"复杂系统","ar":"الأنظمة المعقدة","hi":"जटिल प्रणालियाँ"},"culturalanalysis":{"es":"Análisis cultural","de":"Kulturanalyse","pt":"Análise cultural","zh":"文化分析","ar":"التحليل الثقافي","hi":"सांस्कृतिक विश्लेषण"}},femaleHi225={"मैं थोड़ा थका हूँ।":"मैं थोड़ी थकी हूँ।","मैं अभी बहुत अच्छी तरह नहीं बोलता हूँ।":"मैं अभी बहुत अच्छी तरह नहीं बोलती हूँ।","मैं तुम्हें बाद में फ़ोन करूँगा।":"मैं तुम्हें बाद में फ़ोन करूँगी।","मैं मकान नंबर 25 में रहता हूँ।":"मैं मकान नंबर 25 में रहती हूँ।","मैं रोम में रहता हूँ।":"मैं रोम में रहती हूँ।","मैं अंग्रेज़ी बोलता हूँ।":"मैं अंग्रेज़ी बोलती हूँ।","मैं एक भाषा सीख रहा हूँ।":"मैं एक भाषा सीख रही हूँ।","मैं अपना परिचय देना चाहता हूँ।":"मैं अपना परिचय देना चाहती हूँ।","मैं आज थोड़ा थका हूँ।":"मैं आज थोड़ी थकी हूँ।","मैं पिछले साल यहाँ आया।":"मैं पिछले साल यहाँ आई।","मैं थोड़ी फ़्रांसीसी बोलता हूँ।":"मैं थोड़ी फ़्रांसीसी बोलती हूँ।","मैं अपने सौतेले पिता के साथ रहता हूँ।":"मैं अपने सौतेले पिता के साथ रहती हूँ।","मैं सुबह अपने कुत्ते को घुमाता हूँ।":"मैं सुबह अपने कुत्ते को घुमाती हूँ।","मैं दोपहर के खाने में सूप पीता हूँ।":"मैं दोपहर के खाने में सूप पीती हूँ।","मैं सुबह रस पीता हूँ।":"मैं सुबह रस पीती हूँ।","मैं नाश्ते में टोस्ट खाता हूँ।":"मैं नाश्ते में टोस्ट खाती हूँ।","मैं ताज़े फल खरीदता हूँ।":"मैं ताज़े फल खरीदती हूँ।","मैं सर्दियों में कोट पहनता हूँ।":"मैं सर्दियों में कोट पहनती हूँ।","मैं हर सुबह अपना बिस्तर ठीक करता हूँ।":"मैं हर सुबह अपना बिस्तर ठीक करती हूँ।","मैं स्कूल के बाद गिटार बजाता हूँ।":"मैं स्कूल के बाद गिटार बजाती हूँ।","मैं साढ़े छह बजे जागता हूँ।":"मैं साढ़े छह बजे जागती हूँ।","मैं सोने से पहले पढ़ता हूँ।":"मैं सोने से पहले पढ़ती हूँ।","मैं सात बजे उठता हूँ।":"मैं सात बजे उठती हूँ।","मैं नौ बजे सोने जाता हूँ।":"मैं नौ बजे सोने जाती हूँ।","मैं यहाँ छुट्टियाँ मनाने आया हूँ।":"मैं यहाँ छुट्टियाँ मनाने आई हूँ।","मैं एक सप्ताह रहूँगा।":"मैं एक सप्ताह रहूँगी।","मैं अपना बैग बस में भूल गया।":"मैं अपना बैग बस में भूल गई।","मैं रेलवे स्टेशन ढूँढ रहा हूँ।":"मैं रेलवे स्टेशन ढूँढ रही हूँ।","मैं रास्ता भूल गया हूँ।":"मैं रास्ता भूल गई हूँ।","मैं कार्ड से भुगतान करना चाहता हूँ।":"मैं कार्ड से भुगतान करना चाहती हूँ।","मैं बस देख रहा हूँ, धन्यवाद।":"मैं बस देख रही हूँ, धन्यवाद।","मैं इसे लेता हूँ।":"मैं इसे लेती हूँ।","मैं नकद भुगतान करूँगा।":"मैं नकद भुगतान करूँगी।","मैं यह सामान वापस करना चाहता हूँ।":"मैं यह सामान वापस करना चाहती हूँ।","मैं यह वाला लूँगा।":"मैं यह वाला लूँगी।","मैं आमतौर पर सात बजे उठता हूँ।":"मैं आमतौर पर सात बजे उठती हूँ।","मैं काम से पहले नाश्ता करता हूँ।":"मैं काम से पहले नाश्ता करती हूँ।","मैं ट्रेन से काम पर जाता हूँ।":"मैं ट्रेन से काम पर जाती हूँ।","मैं सप्ताह में दो बार व्यायाम करता हूँ।":"मैं सप्ताह में दो बार व्यायाम करती हूँ।","मैं नाश्ते के बाद दाँत साफ करता हूँ।":"मैं नाश्ते के बाद दाँत साफ करती हूँ।","मैं पैदल काम पर जाता हूँ।":"मैं पैदल काम पर जाती हूँ।","मैं एक शांत जगह ढूँढ रहा/रही हूँ।":"मैं एक शांत जगह ढूँढ रही/रही हूँ।","मैं कपड़े पहले ही धो चुका/चुकी हूँ।":"मैं कपड़े पहले ही धो चुकी/चुकी हूँ।","मैं हमेशा जापान जाना चाहता था।":"मैं हमेशा जापान जाना चाहती थी।","मैं इसे फिर से करना चाहूँगा।":"मैं इसे फिर से करना चाहूँगी।","मैं अचानक होने वाले बदलावों से निपटना सीख रहा हूँ।":"मैं अचानक होने वाले बदलावों से निपटना सीख रही हूँ।","मैं इसे कभी नहीं भूलूँगा/भूलूँगी।":"मैं इसे कभी नहीं भूलूँगी/भूलूँगी।","मैं आमतौर पर कम समय सीमा में काम करता हूँ।":"मैं आमतौर पर कम समय सीमा में काम करती हूँ।","मैं नए अवसर तलाश रहा हूँ।":"मैं नए अवसर तलाश रही हूँ।","मैं तीन महीने से इस परियोजना पर काम कर रहा हूँ।":"मैं तीन महीने से इस परियोजना पर काम कर रही हूँ।","मैं आपकी सलाह की कद्र करता हूँ और इसे ध्यान में रखूँगा।":"मैं आपकी सलाह की कद्र करती हूँ और इसे ध्यान में रखूँगी।","हाल ही में मैं थका हुआ महसूस कर रहा हूँ।":"हाल ही में मैं थकी हुई महसूस कर रही हूँ।","मैं अपनी दिनचर्या बदलने की कोशिश कर रहा हूँ।":"मैं अपनी दिनचर्या बदलने की कोशिश कर रही हूँ।","मैं एक अपॉइंटमेंट लेना चाहता हूँ।":"मैं एक अपॉइंटमेंट लेना चाहती हूँ।","मैं पहले सबसे ज़रूरी काम पूरे करने की कोशिश करता हूँ।":"मैं पहले सबसे ज़रूरी काम पूरे करने की कोशिश करती हूँ।","मैं सप्ताह में तीन बार व्यायाम करता हूँ।":"मैं सप्ताह में तीन बार व्यायाम करती हूँ।","मैं अपनी तकनीक पर काम कर रहा हूँ।":"मैं अपनी तकनीक पर काम कर रही हूँ।","आज मैं आराम कर रहा हूँ।":"आज मैं आराम कर रही हूँ।","मैं आपकी बात समझता हूँ, लेकिन मेरा दृष्टिकोण अलग है।":"मैं आपकी बात समझती हूँ, लेकिन मेरा दृष्टिकोण अलग है।","मैं प्रस्तावित व्यवस्थाओं के बारे में जानकारी के लिए लिख रहा हूँ।":"मैं प्रस्तावित व्यवस्थाओं के बारे में जानकारी के लिए लिख रही हूँ।","मैं आगे सहयोग करने के अवसर की प्रतीक्षा कर रहा हूँ।":"मैं आगे सहयोग करने के अवसर की प्रतीक्षा कर रही हूँ।","मैं अपनी पाठ्यपुस्तक भूल गया।":"मैं अपनी पाठ्यपुस्तक भूल गई।","मैं दिन में दो बार दाँत साफ करता हूँ।":"मैं दिन में दो बार दाँत साफ करती हूँ।","मैं एक दुकान में काम करता हूँ।":"मैं एक दुकान में काम करती हूँ।","मैं एक छोटी दुकान में काम करता हूँ।":"मैं एक छोटी दुकान में काम करती हूँ।","मैं बस से जाता हूँ।":"मैं बस से जाती हूँ।","मैं साइकिल से काम पर जाता हूँ।":"मैं साइकिल से काम पर जाती हूँ।","मैं हर दिन पढ़ता हूँ।":"मैं हर दिन पढ़ती हूँ।","मैं आज थका हुआ हूँ।":"मैं आज थकी हुई हूँ।","मैं आपको बता दूँगा।":"मैं आपको बता दूँगी।","मैं अपने डॉक्टर से पूछूँगा।":"मैं अपने डॉक्टर से पूछूँगी।","मैं यह पार्सल विदेश भेजना चाहता हूँ।":"मैं यह पार्सल विदेश भेजना चाहती हूँ।","मैं अपने खाते में लॉग इन नहीं कर पा रहा हूँ।":"मैं अपने खाते में लॉग इन नहीं कर पा रही हूँ।","मैं परीक्षा की तैयारी कर रहा हूँ।":"मैं परीक्षा की तैयारी कर रही हूँ।","मैं औपचारिक कपड़े ढूँढ़ रहा हूँ।":"मैं औपचारिक कपड़े ढूँढ़ रही हूँ।","मैं दोनों खरीदूँगा।":"मैं दोनों खरीदूँगी।","मैं परीक्षा में पास हो गया।":"मैं परीक्षा में पास हो गई।","मैं दबाव में अच्छा काम करता हूँ।":"मैं दबाव में अच्छा काम करती हूँ।","मैं तुरंत काम शुरू कर सकता हूँ।":"मैं तुरंत काम शुरू कर सकती हूँ।","मैं करके सबसे अच्छी तरह सीखता हूँ।":"मैं करके सबसे अच्छी तरह सीखती हूँ।","मैं दो पाठ्यक्रमों की प्रवेश शर्तों की तुलना कर रहा हूँ।":"मैं दो पाठ्यक्रमों की प्रवेश शर्तों की तुलना कर रही हूँ।","मैं आगे की पढ़ाई करने पर विचार कर रहा हूँ।":"मैं आगे की पढ़ाई करने पर विचार कर रही हूँ।","मैं कुछ नया आज़मा रहा हूँ।":"मैं कुछ नया आज़मा रही हूँ।","मैं नए कौशल विकसित करना चाहता हूँ।":"मैं नए कौशल विकसित करना चाहती हूँ।","मैं ऑनलाइन कम समय बिताने की कोशिश कर रहा/रही हूँ।":"मैं ऑनलाइन कम समय बिताने की कोशिश कर रही/रही हूँ।","मैं पहले से कम समय सोशल मीडिया पर बिताता हूँ।":"मैं पहले से कम समय सोशल मीडिया पर बिताती हूँ।","मैं आपको इसकी सलाह दूँगा/दूँगी।":"मैं आपको इसकी सलाह दूँगी/दूँगी।","मैं ज़रूरी फ़ाइलों का नियमित बैकअप बनाता हूँ।":"मैं ज़रूरी फ़ाइलों का नियमित बैकअप बनाती हूँ।","मैं हर महीने कुछ पैसे बचाने की कोशिश करता हूँ।":"मैं हर महीने कुछ पैसे बचाने की कोशिश करती हूँ।","मैं बाद में सारांश भेजूँगा।":"मैं बाद में सारांश भेजूँगी।","मैं कल तक बैठक का विवरण सबको भेज दूँगा।":"मैं कल तक बैठक का विवरण सबको भेज दूँगी।","मैं आपकी चिंता समझता हूँ।":"मैं आपकी चिंता समझती हूँ।","मैं जल्द आपसे संपर्क करूँगा।":"मैं जल्द आपसे संपर्क करूँगी।","मैं महीने में दो बार सामुदायिक केंद्र में स्वयंसेवा करता हूँ।":"मैं महीने में दो बार सामुदायिक केंद्र में स्वयंसेवा करती हूँ।","मैं थोड़ा थका हुआ हूँ।":"मैं थोड़ी थकी हुई हूँ।","आज मैं थोड़ा थका हुआ हूँ।":"आज मैं थोड़ी थकी हुई हूँ।"},feminine225={"it":{"Sono stanco.":"Sono stanca.","Sono pronto.":"Sono pronta."},"fr":{"Je suis fatigué.":"Je suis fatiguée."},"es":{"Estoy cansado.":"Estoy cansada."},"pt":{"Estou cansado.":"Estou cansada."},"ru":{"Я устал.":"Я устала.","Я готов.":"Я готова."},"ar":{"أنا متعب.":"أنا متعبة."}};
const key225=s=>String(s).normalize('NFC').toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?。؟।]+$/u,'').trim()
const topicKey225=s=>key225(s).replace(/^(a|an) /,'').replace(/wi-fi/g,'wifi').replace(/what's/g,'what is')
const hi225={
 "you're welcome":'कोई बात नहीं।',"good afternoon":'शुभ दोपहर!',"good to see you":'आपको देखकर अच्छा लगा!',"it's good to see you":'आपको देखकर अच्छा लगा!',"nice to meet you":'आपसे मिलकर खुशी हुई।',"cheese":'चीज़',"boots":'बूट',"i have two cousins":'मेरे दो कज़िन हैं।',"say that again, please":'कृपया फिर से कहिए।',"i'm a little tired":'मैं थोड़ा थका हुआ हूँ।',"i'm a little tired today":'आज मैं थोड़ा थका हुआ हूँ।',"a connection":'कनेक्टिंग ट्रेन या फ़्लाइट',"bread":'ब्रेड',"screen":'स्क्रीन',"thank you for your help":'आपकी मदद के लिए धन्यवाद।',"could you speak more slowly":'क्या आप थोड़ा धीरे बोल सकते हैं?',"what do you do for work":'आप क्या काम करते हैं?',"how are you":'आप कैसे हैं?',"see you tomorrow":'कल मिलते हैं।'
}
function card225(i){
 const text={...i.text},k=key225(text.en)
 if(hi225[k])text.hi=hi225[k]
 if(k==='my aunt has a daughter'&&['hi'].includes(state.target==='hi'?state.target:state.base))text.en="My aunt (my father’s younger brother’s wife) has a daughter."
 if(state.speaker225==='f'){
  text.hi=femaleHi225[text.hi]||text.hi
  for(const [code,forms] of Object.entries(feminine225))if(forms[text[code]])text[code]=forms[text[code]]
 }
 return {...i,text}
}
const variants230=new WeakMap()
function course225(){
 const cacheKey=[state.base,state.target,state.speaker225].join(':')
 if(decks15.has(cacheKey))return decks15.get(cacheKey)
 const specialized=new Map(priorCourse15().map(c=>[c.id,c]))
 const output=COURSE.map(raw=>{
  const id=raw.id,old=specialized.get(id),items=[],seen=new Set(),pairs=new Set(),base=old||raw
  function add(i){
   if(!i.text[state.base]||!i.text[state.target])return
   const x=card225(i),k=topicKey225(x.text.en)
   if(seen.has(k)||!k)return
   const pair=JSON.stringify([norm(t(x)),norm(native(x))])
   if(pairs.has(pair))return
   pairs.add(pair);seen.add(k);items.push(x)
  }
  for(const x of base.items)add(x)
  for(const [bank,j] of routes225[id]||[]){
   const i=BANK15[bank]?.[j]
   if(i)add({...i,id:id+'-v15-'+bank+'-'+j})
  }
  for(const i of contexts225[id]||[])add(i)
  for(const [j,text] of (supplement225[id]||[]).entries())add({id:id+'-extra225-'+j,text,icon:raw.icon})
  for(const field of [state.base,state.target]){
   const groups=new Map()
   for(const i of items){
    const value=key225(i.text[field])
    if(!groups.has(value))groups.set(value,[])
    groups.get(value).push(i)
   }
   for(const group of groups.values())if(group.length>1){
    const out=field===state.base?state.target:state.base
    const alternatives=group.map(i=>i.text[out])
    for(const i of group)variants230.set(i,{...variants230.get(i),[out]:alternatives})
   }
  }
  return {...base,items,base15:{...base,items},added15:[],newCount15:items.length,recapCount15:0}
 })
 if(decks15.size>=4){decks15.delete(decks15.keys().next().value);v14Indexes.clear()}
 decks15.set(cacheKey,output)
 return output
}
const contexts225={}
function groups225(c){
 const items=c.items
 if(!items.length)return []
 const g=batches15(items,'core',wordNames15,'content',8)
 if(g.length>1&&g.at(-1).items.length===1)g.at(-1).items.unshift(...g.at(-2).items.splice(-3))
 const phrases=items.filter(phrase15)
 if(phrases.length>1)g.push(...batches15(phrases,'v15-sentences',drillNames15,'mastery',Math.ceil(phrases.length/Math.ceil(phrases.length/10))))
 if(SCENARIOS14[c.id]?.every(row=>t(row.p)&&t(row.a)&&row.options.every(o=>o[state.target]))||DIALOGUES[c.id]&&DIALOGUES[c.id].flat(2).every(w=>items.some(i=>i.text.en===w)))g.push({id:'dialogue',type:'dialogue',items})
 if(c.conversation)g.push({id:'discussion',type:'discussion',items})
 return g.concat(['listening','speaking','mastery'].map((type,i)=>({id:['listen','speak','master'][i],type,items})))
}

availableCourse=course225
pathGroups=groups225
for(const c of COURSE){
 if(titles225[c.id])c.names={...c.names,...titles225[c.id]}
 if(c.id==='breakfast')c.names={...c.names,hi:'सुबह का नाश्ता'}
}
/* Missing whole words only; retain punctuation and all other words.
   Intl.Segmenter makes this a word task even for scripts without spaces.
   A translation hint fixes the intended meaning instead of ambiguous options. */
function gap15(i,items=[]){
 if(!phrase15(i))return null;
 const s=t(i);let parts=[];
 if(typeof Intl.Segmenter==='function')parts=Array.from(new Intl.Segmenter(lang(state.target)[3],{granularity:'word'}).segment(s)).filter(p=>p.isWordLike);
 else parts=Array.from(s.matchAll(/[\p{L}\p{M}\p{N}]+/gu),m=>({segment:m[0],index:m.index}));
 if(parts.length<2)return null;
 // For Latin/Cyrillic, avoid articles and pronouns when possible.
 const eligible=parts.filter(p=>/\p{L}/u.test(p.segment)&&(state.target==='zh'||Array.from(p.segment).length>=3));
 if(!eligible.length)return null;
 const p=eligible.sort((a,b)=>Array.from(b.segment).length-Array.from(a.segment).length)[0];
 const mask=s.slice(0,p.index)+'_____'+s.slice(p.index+p.segment.length);
 const alternates=new Set();
 const before=s.slice(0,p.index),after=s.slice(p.index+p.segment.length);
 for(const other of items){
  if(other===i||!phrase15(other))continue;
  const x=t(other);if(!x.startsWith(before)||!x.endsWith(after)||x.length<=before.length+after.length)continue;
  const different=x.slice(before.length,x.length-after.length);
  if(different!==p.segment&&norm(different)!==norm(p.segment)&&wordsOf(different,state.target).length===1)alternates.add(different);
 }
 if(alternates.size>=2)return {kind:'cloze',item:i,wholeWord15:true,mask,answer:p.segment,opts:shuffle([p.segment,...Array.from(alternates).slice(0,3)])};
 return {kind:'type',item:i,fillBlank:true,wholeWord15:true,mask,answer:p.segment};
}
questionSet=function(items){
 const out=priorQuestions15(items).filter(q=>q.kind!=='cloze'&&!q.fillBlank);
 for(const i of items){
  const gap=gap15(i,items);if(gap)out.push(gap);
  if(!out.some(q=>q.item===i))out.push({kind:'type',item:i,answer:t(i)});
 }
 return out;
};
openPathGroup=function(id,gid){
 const c=findTopic(id),g=c&&pathGroups(c).find(x=>x.id===gid);
 if(!g?.phrase15)return priorOpen15(id,gid);
 active=pathActive(c,g);pathParentId=id;practiceMode='pathmaster';
 const bank=questionSet(g.items);
 questions=g.items.map((i,j)=>{
  const candidates=bank.filter(q=>q.item===i),gap=candidates.find(q=>q.wholeWord15);
  const desired=['type','order','dictation','reverse'][j%4];
  return (j%4===0&&gap)||candidates.find(q=>q.kind===desired&&!q.fillBlank)||gap||{kind:'type',item:i,answer:t(i)};
 });
 qi=score=0;showQuestion();
};
v14Indexes.clear();
bank15('numbers',`
🔢|twenty-five|venticinque|двадцать пять|veinticinco|vingt-cinq|fünfundzwanzig|vinte e cinco|二十五|خمسة وعشرون|पच्चीस
🔢|thirty-six|trentasei|тридцать шесть|treinta y seis|trente-six|sechsunddreißig|trinta e seis|三十六|ستة وثلاثون|छत्तीस
🔢|forty-seven|quarantasette|сорок семь|cuarenta y siete|quarante-sept|siebenundvierzig|quarenta e sete|四十七|سبعة وأربعون|सैंतालीस
🔢|fifty-eight|cinquantotto|пятьдесят восемь|cincuenta y ocho|cinquante-huit|achtundfünfzig|cinquenta e oito|五十八|ثمانية وخمسون|अट्ठावन
🔢|sixty-nine|sessantanove|шестьдесят девять|sesenta y nueve|soixante-neuf|neunundsechzig|sessenta e nove|六十九|تسعة وستون|उनहत्तर
🔢|seventy-two|settantadue|семьдесят два|setenta y dos|soixante-douze|zweiundsiebzig|setenta e dois|七十二|اثنان وسبعون|बहत्तर
🔢|eighty-three|ottantatré|восемьдесят три|ochenta y tres|quatre-vingt-trois|dreiundachtzig|oitenta e três|八十三|ثلاثة وثمانون|तिरासी
🔢|ninety-four|novantaquattro|девяносто четыре|noventa y cuatro|quatre-vingt-quatorze|vierundneunzig|noventa e quatro|九十四|أربعة وتسعون|चौरानवे
💯|two hundred|duecento|двести|doscientos|deux cents|zweihundert|duzentos|两百|مئتان|दो सौ
💯|three hundred|trecento|триста|trescientos|trois cents|dreihundert|trezentos|三百|ثلاثمئة|तीन सौ
🔢|one thousand|mille|тысяча|mil|mille|eintausend|mil|一千|ألف|एक हज़ार
🔢|ten thousand|diecimila|десять тысяч|diez mil|dix mille|zehntausend|dez mil|一万|عشرة آلاف|दस हज़ार
🔢|one hundred thousand|centomila|сто тысяч|cien mil|cent mille|hunderttausend|cem mil|十万|مئة ألف|एक लाख
🔢|one million|un milione|миллион|un millón|un million|eine Million|um milhão|一百万|مليون|दस लाख
🔢|one billion|un miliardo|миллиард|mil millones|un milliard|eine Milliarde|um bilhão|十亿|مليار|एक अरब
🥇|first|primo|первый|primero|premier|erste|primeiro|第一|الأول|पहला
🥈|second|secondo|второй|segundo|deuxième|zweite|segundo|第二|الثاني|दूसरा
🥉|third|terzo|третий|tercero|troisième|dritte|terceiro|第三|الثالث|तीसरा
🔢|fourth|quarto|четвёртый|cuarto|quatrième|vierte|quarto|第四|الرابع|चौथा
🔢|fifth|quinto|пятый|quinto|cinquième|fünfte|quinto|第五|الخامس|पाँचवाँ
🔢|tenth|decimo|десятый|décimo|dixième|zehnte|décimo|第十|العاشر|दसवाँ
🛍️|It costs twenty-five euros.|Costa venticinque euro.|Это стоит двадцать пять евро.|Cuesta veinticinco euros.|Cela coûte vingt-cinq euros.|Das kostet fünfundzwanzig Euro.|Custa vinte e cinco euros.|它售价二十五欧元。|سعره خمسة وعشرون يورو.|इसकी कीमत पच्चीस यूरो है।
🏢|We live on the third floor.|Abitiamo al terzo piano.|Мы живём на третьем этаже.|Vivimos en el tercer piso.|Nous habitons au troisième étage.|Wir wohnen im dritten Stock.|Moramos no terceiro andar.|我们住在三楼。|نسكن في الطابق الثالث.|हम तीसरी मंज़िल पर रहते हैं।
🎟️|I need two tickets.|Mi servono due biglietti.|Мне нужно два билета.|Necesito dos billetes.|Il me faut deux billets.|Ich brauche zwei Fahrkarten.|Preciso de duas passagens.|我需要两张票。|أحتاج إلى تذكرتين.|मुझे दो टिकट चाहिए।
`);
map15.get('numbers').banks=['numbers'];
