/* German A1 extension: explicit German–Russian–English vocabulary, with grammatical
   contextual examples. No machine fallback; other course directions stay intact. */
const DEEP_DE_A1={};
function deRow(s){const [icon,de,ru,en]=s.split('|').map(v=>v.trim());if(!icon||!de||!ru||!en)throw Error('German row: '+s);return {icon,text:{de,ru,en}}}
function deGroups(id,part,title,raw){const g=(DEEP_DE_A1[id]??=[]),rows=raw.trim().split('\n').filter(Boolean).map(deRow);for(let n=0;n<rows.length;n+=8)g.push({id:'de13-'+part+'-'+(n/8+1),names:{ru:title[0]+(rows.length>8?' '+(n/8+1):''),en:title[1]+(rows.length>8?' '+(n/8+1):'')},type:'content',items:rows.slice(n,n+8).map((r,j)=>({...r,id:id+'-de13-'+part+'-'+(n+j)}))})}
function deNouns(id,raw,patterns){
 const rows=raw.trim().split('\n').map(deRow);
 const capital=s=>s[0].toUpperCase()+s.slice(1);
 const fields=rows.map(({icon,text:{de,ru,en}})=>({icon,de,ru,en,acc:de.replace(/^der /,'den '),ind:de.replace(/^der /,'ein ').replace(/^die /,'eine ').replace(/^das /,'ein '),indacc:de.replace(/^der /,'einen ').replace(/^die /,'eine ').replace(/^das /,'ein ')}));
 const base=rows.map(r=>[r.icon,r.text.de,r.text.ru,r.text.en].join('|')).join('\n');
 deGroups(id,'words',['Новые слова','New vocabulary'],base);
 patterns.forEach(([ruTitle,enTitle,make],j)=>deGroups(id,'context'+j,[ruTitle,enTitle],fields.map((r,j)=>[r.icon,...make(r,j)].join('|')).join('\n')));
}
const DE_FIND=['Где это?','Finding things',r=>['Wo ist '+r.de+'?', 'Где '+r.ru+'?', 'Where is the '+r.en+'?']];
const DE_SEE=['Рядом с нами','Around us',r=>['Da ist '+r.de+'.','Вон '+r.ru+'.','There is the '+r.en+'.']];
const DE_SHOW=['Покажи и назови','Point and say',r=>['Das ist '+r.de+'.','Это '+r.ru+'.','That is the '+r.en+'.']];
const DE_HAVE=['Что у тебя есть?','What do you have?',r=>['Ich habe '+r.indacc+'.','У меня есть '+r.ru+'.','I have '+(/^[aeiou]/i.test(r.en)?'an ':'a ')+r.en+'.']];
const DE_NEED=['Что нужно?','What do you need?',r=>['Wir brauchen '+r.indacc+'.','Нам нужен предмет: '+r.ru+'.','We need '+(/^[aeiou]/i.test(r.en)?'an ':'a ')+r.en+'.']];
const DE_WHERE=['Места и предметы','Places and objects',r=>['Hier ist '+r.de+'.','Вот '+r.ru+'.','Here is the '+r.en+'.']];
deNouns('family',`
👶|das Baby|малыш|baby
👩|die Tante|тётя|aunt
👨|der Onkel|дядя|uncle
👧|die Cousine|двоюродная сестра|cousin (female)
👦|der Cousin|двоюродный брат|cousin (male)
👴|der Opa|дедушка|grandpa
👵|die Oma|бабушка|grandma
👩‍👧|die Tochter|дочь|daughter
👨‍👦|der Sohn|сын|son
👭|die Freundin|подруга|female friend
👬|der Freund|друг|friend
👨‍👩‍👧|die Familie|семья|family
🧑|der Erwachsene|взрослый|adult
👧|das Mädchen|девочка|girl
`,[DE_SHOW,DE_FIND]);
deNouns('animals',`
🐭|die Maus|мышь|mouse
🐹|der Hamster|хомяк|hamster
🐢|die Schildkröte|черепаха|turtle
🦊|der Fuchs|лиса|fox
🐻|der Bär|медведь|bear
🐺|der Wolf|волк|wolf
🦁|der Löwe|лев|lion
🐯|der Tiger|тигр|tiger
🐒|der Affe|обезьяна|monkey
🐄|die Kuh|корова|cow
🐑|das Schaf|овца|sheep
🦆|die Ente|утка|duck
🐝|die Biene|пчела|bee
🦋|der Schmetterling|бабочка|butterfly
`,[DE_SHOW,DE_SEE]);
deNouns('food',`
🍚|der Reis|рис|rice
🍝|die Pasta|паста|pasta
🥣|die Suppe|суп|soup
🥗|der Salat|салат|salad
🍕|die Pizza|пицца|pizza
🥪|das Sandwich|сэндвич|sandwich
🥩|das Fleisch|мясо|meat
🐟|der Fisch|рыба|fish
🍰|der Kuchen|пирог|cake
🍦|das Eis|мороженое|ice cream
🍫|die Schokolade|шоколад|chocolate
🧂|das Salz|соль|salt
🧃|der Saft|сок|juice
🍵|der Tee|чай|tea
`,[['На столе','On the table',r=>[r.de[0].toUpperCase()+r.de.slice(1)+' ist auf dem Tisch.','На столе '+r.ru+'.','The '+r.en+' is on the table.']],['Что вкусно?','What tastes good?',r=>[r.de[0].toUpperCase()+r.de.slice(1)+' schmeckt gut.','Вкусно: '+r.ru+'.','The '+r.en+' tastes good.']]]);
deNouns('colors',`
🧢|die Mütze|шапка|cap
🧣|der Schal|шарф|scarf
🧥|der Mantel|пальто|coat
👗|das Kleid|платье|dress
👕|das T-Shirt|футболка|T-shirt
🧦|die Socke|носок|sock
🧤|der Handschuh|перчатка|glove
👟|der Turnschuh|кроссовка|sneaker
🩳|die Shorts|шорты|shorts
👖|die Jeans|джинсы|jeans
🎒|der Rucksack|рюкзак|backpack
👚|die Bluse|блузка|blouse
🎩|der Hut|шляпа|hat
👔|die Krawatte|галстук|tie
`.replace('die Shorts|шорты|shorts','der Gürtel|ремень|belt').replace('die Jeans|джинсы|jeans','der Rock|юбка|skirt'),[['Цвета одежды','Clothing colours',(r,j)=>{const a=[['blau','синий','blue'],['rot','красный','red'],['grün','зелёный','green'],['gelb','жёлтый','yellow'],['schwarz','чёрный','black'],['weiß','белый','white']][j%6];return [r.de[0].toUpperCase()+r.de.slice(1)+' ist '+a[0]+'.','Цвет предмета «'+r.ru+'» — '+a[1]+'.','The '+r.en+' is '+a[2]+'.']}],DE_FIND]);
deNouns('home',`
🏢|die Wohnung|квартира|flat
🚪|der Flur|коридор|hallway
🛋️|das Wohnzimmer|гостиная|living room
🛏️|das Schlafzimmer|спальня|bedroom
🏠|das Dach|крыша|roof
🪜|die Treppe|лестница|staircase
🪴|der Balkon|балкон|balcony
🌳|der Garten|сад|garden
🧱|die Wand|стена|wall
🪟|der Vorhang|штора|curtain
🔑|der Schlüssel|ключ|key
🧺|der Korb|корзина|basket
📦|die Kiste|ящик|box
🧹|der Besen|метла|broom
`,[DE_SHOW,DE_FIND]);
deNouns('furniture',`
🪑|der Sessel|кресло|armchair
🛏️|die Matratze|матрас|mattress
🛌|das Kissen|подушка|pillow
🛌|die Decke|одеяло|blanket
🗄️|die Kommode|комод|chest of drawers
🪑|die Bank|скамья|bench
🪞|der Schrank|шкаф|cupboard
🗑️|der Mülleimer|мусорное ведро|bin
🖼️|das Bild|картина|picture
🪴|die Pflanze|растение|plant
🧺|die Truhe|сундук|chest
🪑|der Hocker|табурет|stool
💡|die Glühbirne|лампочка|light bulb
🔌|die Steckdose|розетка|socket
`,[DE_SHOW,DE_FIND]);
deNouns('bathroom',`
🪥|die Zahnbürste|зубная щётка|toothbrush
🦷|die Zahnpasta|зубная паста|toothpaste
🧼|die Seife|мыло|soap
🧴|das Shampoo|шампунь|shampoo
🚿|die Dusche|душ|shower
🛁|die Badewanne|ванна|bathtub
🪮|der Kamm|расчёска|comb
🧻|das Toilettenpapier|туалетная бумага|toilet paper
🪒|der Rasierer|бритва|razor
🧺|das Handtuch|полотенце|towel
🚽|die Toilette|туалет|toilet
🪞|der Spiegel|зеркало|mirror
🚰|das Waschbecken|раковина|sink
🧴|die Creme|крем|cream
`,[DE_SHOW,DE_FIND]);
deNouns('school',`
📏|das Lineal|линейка|ruler
✂️|die Schere|ножницы|pair of scissors
🖍️|der Buntstift|цветной карандаш|coloured pencil
🎒|die Schultasche|школьная сумка|school bag
🧮|der Taschenrechner|калькулятор|calculator
📐|das Dreieck|треугольник|triangle
📋|die Aufgabe|задание|exercise
📄|das Blatt|лист бумаги|sheet of paper
🗺️|die Karte|карта|map
🖊️|der Füller|перьевая ручка|fountain pen
🧽|der Radiergummi|ластик|eraser
📕|das Wörterbuch|словарь|dictionary
🔔|die Pause|перемена|break
🖥️|der Computer|компьютер|computer
`,[DE_SHOW,DE_FIND]);
deNouns('body',`
🦷|der Zahn|зуб|tooth
👅|die Zunge|язык|tongue
🦴|der Knochen|кость|bone
💇|das Haar|волос|strand of hair
🙂|das Gesicht|лицо|face
👂|das Ohrläppchen|мочка уха|earlobe
💪|die Schulter|плечо|shoulder
🦵|das Knie|колено|knee
🦶|die Zehe|палец ноги|toe
☝️|der Finger|палец руки|finger
👊|die Faust|кулак|fist
🫀|das Herz|сердце|heart
🧍|der Rücken|спина|back
🦶|die Ferse|пятка|heel
`,[DE_SHOW,['Части тела','Body parts',r=>['Wo ist dein'+(r.de.startsWith('die ')?'e ':' ')+r.de.slice(4)+'?','Где у тебя '+r.ru+'?','Where is your '+r.en+'?']]]);
deNouns('jobs',`
👩‍⚕️|die Ärztin|врач (женщина)|female doctor
👨‍🔧|der Mechaniker|механик|mechanic
👩‍💻|die Programmiererin|программистка|female programmer
👮|der Polizist|полицейский|police officer
👨‍🚒|der Feuerwehrmann|пожарный|firefighter
🧑‍🍳|die Köchin|повар (женщина)|female cook
🧑‍🏫|die Lehrerin|учительница|female teacher
💇|der Friseur|парикмахер|hairdresser
🧑‍🎨|die Malerin|художница|female painter
🦷|der Zahnarzt|стоматолог|dentist
🧑‍🌾|die Gärtnerin|садовница|female gardener
🛠️|der Handwerker|ремесленник|tradesperson
👩‍✈️|die Pilotin|лётчица|female pilot
🧑‍💼|der Verkäufer|продавец|shop assistant
`,[DE_SHOW,DE_FIND]);
deNouns('fruit',`
🍑|der Pfirsich|персик|peach
🍒|die Kirsche|вишня|cherry
🍉|die Wassermelone|арбуз|watermelon
🍍|die Ananas|ананас|pineapple
🥝|die Kiwi|киви|kiwi
🍐|die Pflaume|слива|plum
🥭|die Mango|манго|mango
🥒|die Gurke|огурец|cucumber
🥦|der Brokkoli|брокколи|broccoli
🥬|der Kohl|капуста|cabbage
🫑|die Paprika|сладкий перец|bell pepper
🧄|der Knoblauch|чеснок|garlic
🍄|der Pilz|гриб|mushroom
🥑|die Avocado|авокадо|avocado
`,[DE_SHOW,['Вкус','Taste',r=>[r.de[0].toUpperCase()+r.de.slice(1)+' schmeckt gut.','Вкусно: '+r.ru+'.','The '+r.en+' tastes good.']]]);
deNouns('breakfast',`
🥐|das Croissant|круассан|croissant
🥖|das Brötchen|булочка|bread roll
🥣|das Müsli|мюсли|muesli
🥛|der Joghurt|йогурт|yoghurt
🍯|der Honig|мёд|honey
🥓|der Speck|бекон|bacon
🧀|der Frischkäse|творожный сыр|cream cheese
🍽️|der Teller|тарелка|plate
🥄|der Löffel|ложка|spoon
🍴|die Gabel|вилка|fork
🔪|das Messer|нож|knife
☕|die Tasse|чашка|cup
🥛|das Glas|стакан|glass
🫖|die Teekanne|чайник|teapot
`,[DE_SHOW,DE_FIND]);
deNouns('town',`
🏛️|das Rathaus|мэрия|town hall
🏊|das Schwimmbad|бассейн|swimming pool
🚉|der Bahnhof|вокзал|train station
🚌|die Haltestelle|остановка|bus stop
🏪|der Supermarkt|супермаркет|supermarket
🏨|das Hotel|отель|hotel
🍴|das Restaurant|ресторан|restaurant
☕|das Café|кафе|café
🏰|das Schloss|замок|castle
🏥|die Arztpraxis|кабинет врача|doctor's office
🏟️|das Stadion|стадион|stadium
⛪|die Kirche|церковь|church
🏞️|der Spielplatz|детская площадка|playground
🚦|die Kreuzung|перекрёсток|junction
`,[DE_FIND,DE_WHERE]);
deNouns('transport',`
🚋|die Straßenbahn|трамвай|tram
🚇|die U-Bahn|метро|underground train
🚛|der Lastwagen|грузовик|lorry
🚁|der Hubschrauber|вертолёт|helicopter
🚢|die Fähre|паром|ferry
🛴|der Roller|самокат|scooter
🚏|die Bushaltestelle|автобусная остановка|bus stop
🛤️|das Gleis|путь (железнодорожный)|railway track
🎫|der Fahrschein|проездной билет|ticket
🧳|der Koffer|чемодан|suitcase
🧑‍✈️|der Pilot|пилот|pilot
🛫|der Flughafen|аэропорт|airport
🚘|der Parkplatz|парковка|car park
🚲|der Helm|шлем|helmet
`,[DE_FIND,DE_WHERE]);
deNouns('outdoors',`
🌲|der Wald|лес|forest
🏞️|der See|озеро|lake
🏞️|der Fluss|река|river
🌊|der Strand|пляж|beach
🪨|der Stein|камень|stone
🌿|das Gras|трава|grass
🍃|das Blatt|лист|leaf
🌱|der Busch|куст|bush
🌼|die Wiese|луг|meadow
🛤️|der Weg|тропинка|path
🦆|der Teich|пруд|pond
🪵|der Ast|ветка|branch
🌳|die Eiche|дуб|oak
🏕️|das Zelt|палатка|tent
`,[DE_SHOW,DE_SEE]);
deNouns('weather',`
⛈️|das Gewitter|гроза|thunderstorm
🌈|der Regenbogen|радуга|rainbow
🌫️|der Nebel|туман|fog
🌪️|der Sturm|буря|storm
☔|der Regenschirm|зонт|umbrella
🌡️|das Thermometer|термометр|thermometer
☁️|der Himmel|небо|sky
❄️|die Schneeflocke|снежинка|snowflake
⚡|der Blitz|молния|lightning bolt
🥶|der Frost|мороз|frost
🌧️|der Regentropfen|капля дождя|raindrop
☀️|der Sonnenschein|солнечный свет|sunshine
🌡️|die Temperatur|температура|temperature
🧣|die Winterjacke|зимняя куртка|winter coat
`,[]);
deGroups('weather','context0',["В разговоре","In conversation"],`
⛈️|Ein Gewitter kommt.|Надвигается гроза.|A thunderstorm is coming.
🌈|Ich sehe einen Regenbogen.|Я вижу радугу.|I can see a rainbow.
🌫️|Der Nebel ist dicht.|Стоит густой туман.|The fog is thick.
🌪️|Der Sturm ist vorbei.|Буря закончилась.|The storm is over.
☔|Nimm deinen Regenschirm mit!|Возьми с собой зонт!|Take your umbrella with you!
🌡️|Das Thermometer zeigt zehn Grad an.|Термометр показывает десять градусов.|The thermometer reads ten degrees.
☁️|Der Himmel ist grau.|Небо серое.|The sky is grey.
❄️|Eine Schneeflocke fällt auf meine Hand.|Снежинка падает мне на руку.|A snowflake lands on my hand.
⚡|Ein Blitz erhellt den Himmel.|Молния освещает небо.|A flash of lightning lights up the sky.
🥶|Heute Nacht gibt es Frost.|Сегодня ночью будут заморозки.|There will be frost tonight.
🌧️|Ein Regentropfen fällt auf meine Nase.|Капля дождя падает мне на нос.|A raindrop lands on my nose.
☀️|Ich liebe den Sonnenschein.|Я люблю солнечную погоду.|I love the sunshine.
🌡️|Die Temperatur steigt.|Температура растёт.|The temperature is rising.
🧣|Meine Winterjacke ist warm.|Моя зимняя куртка тёплая.|My winter coat is warm.
`);
deGroups('weather','context1',["Вопросы","Questions"],`
⛈️|Gibt es heute ein Gewitter?|Сегодня будет гроза?|Will there be a thunderstorm today?
🌈|Siehst du den Regenbogen?|Видишь радугу?|Can you see the rainbow?
🌫️|Wann verschwindet der Nebel?|Когда рассеется туман?|When will the fog clear?
🌪️|Ist der Sturm schon vorbei?|Буря уже закончилась?|Is the storm over yet?
☔|Wem gehört dieser Regenschirm?|Чей это зонт?|Whose umbrella is this?
🌡️|Wo hängt das Thermometer?|Где висит термометр?|Where is the thermometer hanging?
☁️|Welche Farbe hat der Himmel?|Какого цвета небо?|What colour is the sky?
❄️|Warum schmilzt die Schneeflocke?|Почему снежинка тает?|Why is the snowflake melting?
⚡|Siehst du den Blitz?|Видишь вспышку молнии?|Can you see the flash of lightning?
🥶|Gibt es morgen früh Frost?|Завтра утром будут заморозки?|Will there be frost tomorrow morning?
🌧️|Hörst du die Regentropfen auf dem Dach?|Слышишь, как капли дождя стучат по крыше?|Can you hear the raindrops on the roof?
☀️|Magst du Sonnenschein?|Тебе нравится солнечная погода?|Do you like sunshine?
🌡️|Wie hoch ist die Temperatur draußen?|Какая температура на улице?|What’s the temperature outside?
🧣|Brauchst du eine Winterjacke?|Тебе нужна зимняя куртка?|Do you need a winter coat?
`);
deNouns('sports',`
🏐|der Volleyball|волейбольный мяч|volleyball
🏓|der Schläger|ракетка|racket
⚽|der Ball|мяч|ball
🥅|das Tor|ворота|goal
🏆|der Pokal|кубок|trophy
🥇|die Medaille|медаль|medal
🏅|der Wettkampf|соревнование|competition
🏃|der Lauf|забег|race
🏟️|die Sporthalle|спортзал|sports hall
🧑‍🏫|der Trainer|тренер|coach
👥|die Mannschaft|команда|team
🛹|das Skateboard|скейтборд|skateboard
⛷️|der Ski|лыжа|ski
🥊|der Boxhandschuh|боксёрская перчатка|boxing glove
`,[DE_SHOW,DE_FIND]);
deNouns('phone',`
📱|das Handy|мобильный телефон|mobile phone
📞|der Anruf|звонок|call
💬|die Nachricht|сообщение|message
🖼️|das Foto|фотография|photo
🔋|der Akku|аккумулятор|battery
🔌|das Ladegerät|зарядное устройство|charger
🎧|die Kopfhörer|наушники|headphones
📲|die App|приложение|app
🖥️|der Bildschirm|экран|screen
📶|das WLAN|Wi-Fi|Wi-Fi
🔑|das Passwort|пароль|password
📧|die E-Mail|электронное письмо|email
🔔|der Klingelton|мелодия звонка|ringtone
💾|die Datei|файл|file
`,[]);
deGroups('phone','context0',["В разговоре","In conversation"],`
📱|Mein Handy ist lautlos.|У меня телефон на беззвучном режиме.|My phone is on silent.
📞|Ich warte auf einen Anruf.|Я жду звонка.|I’m waiting for a call.
💬|Du hast eine neue Nachricht.|У тебя новое сообщение.|You’ve got a new message.
🖼️|Das Foto ist unscharf.|Фотография размытая.|The photo is blurry.
🔋|Mein Akku ist fast leer.|У меня почти разрядился телефон.|My phone battery is nearly flat.
🔌|Mein Ladegerät ist zu Hause.|Моё зарядное устройство дома.|My charger is at home.
🎧|Ich höre Musik über Kopfhörer.|Я слушаю музыку в наушниках.|I listen to music through headphones.
📲|Die App ist kostenlos.|Приложение бесплатное.|The app is free.
🖥️|Der Bildschirm ist kaputt.|Экран сломан.|The screen is broken.
📶|Das WLAN funktioniert wieder.|Wi-Fi снова работает.|The Wi-Fi is working again.
🔑|Ich habe mein Passwort vergessen.|Я не помню свой пароль.|I’ve forgotten my password.
📧|Die E-Mail ist schon da.|Письмо уже пришло.|The email has already arrived.
🔔|Das ist mein neuer Klingelton.|Это моя новая мелодия звонка.|That’s my new ringtone.
💾|Die Datei ist zu groß.|Файл слишком большой.|The file is too big.
`);
deGroups('phone','context1',["Вопросы","Questions"],`
📱|Kann ich dein Handy benutzen?|Можно воспользоваться твоим телефоном?|Can I use your phone?
📞|Von wem war der Anruf?|Кто звонил?|Who was the call from?
💬|Hast du meine Nachricht bekommen?|До тебя дошло моё сообщение?|Did you get my message?
🖼️|Kannst du mir das Foto schicken?|Можешь прислать мне фотографию?|Can you send me the photo?
🔋|Wie lange hält der Akku?|На сколько хватает заряда батареи?|How long does the battery last?
🔌|Hast du ein Ladegerät für mich?|У тебя есть для меня зарядка?|Have you got a charger I can use?
🎧|Wo sind meine Kopfhörer?|Где мои наушники?|Where are my headphones?
📲|Wie heißt die App?|Как называется приложение?|What’s the app called?
🖥️|Kannst du meinen Bildschirm sehen?|Видишь мой экран?|Can you see my screen?
📶|Gibt es hier WLAN?|Здесь есть Wi-Fi?|Is there Wi-Fi here?
🔑|Wie kann ich mein Passwort ändern?|Как мне изменить пароль?|How can I change my password?
📧|Kannst du mir eine E-Mail schreiben?|Можешь написать мне по электронной почте?|Can you email me?
🔔|Wie ändere ich den Klingelton?|Как поменять мелодию звонка?|How do I change the ringtone?
💾|Kannst du die Datei öffnen?|Можешь открыть файл?|Can you open the file?
`);
deNouns('petscare',`
🐾|das Haustier|домашнее животное|pet
🦴|der Knochen|косточка|bone
🦮|die Leine|поводок|lead
🍽️|der Napf|миска|bowl
💧|die Trinkflasche|поилка|water bottle
🐕|die Hundehütte|собачья будка|doghouse
🐈|der Kratzbaum|когтеточка|scratching post
🐦|der Käfig|клетка|cage
🐠|das Aquarium|аквариум|aquarium
🧸|das Spielzeug|игрушка|toy
🩺|der Tierarzt|ветеринар|vet
🪮|die Bürste|щётка|brush
🛏️|das Körbchen|лежанка|pet bed
🥫|das Futter|корм|pet food
`,[DE_SHOW,DE_FIND]);
function deVerbs(id,raw){
 const rows=raw.trim().split('\n').map(s=>s.split('|'));
 deGroups(id,'verbs',['Действия и занятия','Actions and activities'],rows.map(([icon,de,ru,en])=>[icon,de,ru,en].join('|')).join('\n'));
 deGroups(id,'likes',['Что нравится?','What do you like?'],rows.map(([icon,de,ru,en,first])=>[icon,'Ich '+first.replace(/^(\S+)(.*)$/,'$1 gern$2')+'.','Мне нравится '+ru+'.','I like to '+en+'.'].join('|')).join('\n'));
 deGroups(id,'ability',['Что ты умеешь?','What can you do?'],rows.map(([icon,de,ru,en])=>[icon,'Kannst du '+de+'?','Ты умеешь '+ru+'?','Can you '+en+'?'].join('|')).join('\n'));
}
deVerbs('hobbies',`
🎸|Gitarre spielen|играть на гитаре|play the guitar|spiele Gitarre
🎹|Klavier spielen|играть на пианино|play the piano|spiele Klavier
🎤|singen|петь|sing|singe
📷|fotografieren|фотографировать|take photos|fotografiere
🧩|puzzeln|собирать пазлы|do puzzles|puzzle
🍪|backen|печь|bake|backe
🧶|stricken|вязать|knit|stricke
✏️|zeichnen|рисовать|draw|zeichne
💃|Tango tanzen|танцевать танго|dance the tango|tanze Tango
🎮|Videospiele spielen|играть в видеоигры|play video games|spiele Videospiele
🛹|Skateboard fahren|кататься на скейтборде|skateboard|fahre Skateboard
♟️|Schach spielen|играть в шахматы|play chess|spiele Schach
🏕️|zelten|ходить в поход с палаткой|camp|zelte
🎣|angeln|ловить рыбу|fish|angle
`);
deVerbs('actions',`
🧑‍🍳|kochen|готовить|cook|koche
🧼|waschen|мыть|wash|wasche
🧹|putzen|убирать|clean|putze
🛒|einkaufen|ходить за покупками|shop|kaufe gern ein
🏃|joggen|бегать трусцой|jog|jogge
📚|lernen|учиться|study|lerne
🗣️|fragen|спрашивать|ask questions|frage
🚲|Rad fahren|ездить на велосипеде|ride a bike|fahre Rad
📞|telefonieren|говорить по телефону|talk on the phone|telefoniere
🧳|reisen|путешествовать|travel|reise
🔧|reparieren|ремонтировать|repair things|repariere
🧑‍🍳|braten|жарить|fry food|brate
🎶|pfeifen|свистеть|whistle|pfeife
👏|klatschen|хлопать|clap|klatsche
`.replace('kaufe gern ein','kaufe ein'));
// fix separable verb placement in affirmative statements
for(const g of DEEP_DE_A1.actions)for(const i of g.items)i.text.de=i.text.de.replace('kaufe ein gern','kaufe gern ein');
function deAdjectives(id,raw,subject){
 const rows=raw.trim().split('\n').map(deRow);
 deGroups(id,'adj',['Слова и признаки','Words and descriptions'],raw);
 deGroups(id,'describe',['Описываем','Describing'],rows.map(r=>[r.icon,subject[0]+' '+r.text.de+'.',subject[1]+' '+r.text.ru+'.',subject[2]+' '+r.text.en+'.'].join('|')).join('\n'));
 deGroups(id,'questions',['Вопросы','Questions'],rows.map(r=>[r.icon,subject[3]+' '+r.text.de+'?',subject[4]+' '+r.text.ru+'?',subject[5]+' '+r.text.en+'?'].join('|')).join('\n'));
}
deAdjectives('feelings',`
😌|ruhig|спокоен|calm
😴|schläfrig|сонный|sleepy
😃|fröhlich|весёлый|cheerful
😟|nervös|нервничающий|nervous
😠|böse|сердитый|angry
😳|verlegen|смущённый|embarrassed
🤔|neugierig|любопытный|curious
🥱|gelangweilt|скучающий|bored
💪|stark|сильный|strong
😎|stolz|гордый|proud
😞|enttäuscht|разочарованный|disappointed
😰|aufgeregt|взволнованный|excited
🤒|krank|больной|ill
🙂|zufrieden|довольный|satisfied
`,['Er ist','Он','He is','Bist du','Ты','Are you']);
deAdjectives('shapes',`
📏|kurz|короткий|short
📐|breit|широкий|wide
🪄|dünn|тонкий|thin
🧱|dick|толстый|thick
⚪|rund|круглый|round
📦|eckig|угловатый|angular
⬛|quadratisch|квадратный|square
🔶|rechteckig|прямоугольный|rectangular
🏔️|hoch|высокий|high
🕳️|tief|глубокий|deep
💪|schwer|тяжёлый|heavy
🪶|leicht|лёгкий|light
🧽|weich|мягкий|soft
🪨|hart|твёрдый|hard
`,['Der Gegenstand ist','Предмет','The object is','Ist der Gegenstand','Предмет','Is the object']);
deNouns('countries',`
🇩🇪|das Deutschlandlied|«Песня немцев»|the Song of the Germans
🗺️|die Landkarte|карта страны|country map
🏳️|die Flagge|флаг|flag
🌍|der Kontinent|континент|continent
🏙️|die Hauptstadt|столица|capital city
🗺️|die Grenze|граница|border
🗣️|die Sprache|язык|language
🧳|der Reisepass|паспорт|passport
🏡|die Heimat|родина|homeland
🏞️|das Land|страна|country
🏙️|die Stadt|город|city
🌎|die Welt|мир|world
👤|der Einwohner|житель|resident
🎫|das Visum|виза|visa
`,[]);
deGroups('countries','context0',["В разговоре","In conversation"],`
🇩🇪|Wir hören das Deutschlandlied.|Мы слушаем «Песню немцев».|We’re listening to the Song of the Germans.
🗺️|Die Landkarte hängt an der Wand.|Карта висит на стене.|The map is on the wall.
🏳️|Die Flagge weht im Wind.|Флаг развевается на ветру.|The flag is blowing in the wind.
🌍|Afrika ist ein Kontinent.|Африка — это континент.|Africa is a continent.
🏙️|Berlin ist die Hauptstadt von Deutschland.|Берлин — столица Германии.|Berlin is the capital of Germany.
🗺️|Wir sind an der Grenze.|Мы на границе.|We’re at the border.
🗣️|Ich lerne eine neue Sprache.|Я учу новый язык.|I’m learning a new language.
🧳|Mein Reisepass ist noch gültig.|Мой загранпаспорт ещё действителен.|My passport is still valid.
🏡|Ich vermisse meine Heimat.|Я скучаю по родине.|I miss my homeland.
🏞️|In diesem Land gibt es viele Seen.|В этой стране много озёр.|There are lots of lakes in this country.
🏙️|Die Stadt liegt am Meer.|Город находится у моря.|The town is by the sea.
🌎|Wir reisen um die Welt.|Мы путешествуем по всему миру.|We travel around the world.
👤|Unser Dorf hat fünfhundert Einwohner.|В нашей деревне пятьсот жителей.|Our village has five hundred inhabitants.
🎫|Für diese Reise brauche ich ein Visum.|Для этой поездки мне нужна виза.|I need a visa for this trip.
`);
deGroups('countries','context1',["Вопросы","Questions"],`
🇩🇪|Kennst du das Deutschlandlied?|Ты знаешь «Песню немцев»?|Do you know the Song of the Germans?
🗺️|Kannst du mir das auf der Landkarte zeigen?|Можешь показать мне это на карте?|Can you show me that on the map?
🏳️|Welche Farben hat die Flagge?|Каких цветов флаг?|What colours are on the flag?
🌍|Auf welchem Kontinent liegt Brasilien?|На каком континенте находится Бразилия?|Which continent is Brazil in?
🏙️|Wie heißt die Hauptstadt von Italien?|Как называется столица Италии?|What’s the capital of Italy?
🗺️|Wie weit ist es bis zur Grenze?|Далеко до границы?|How far is it to the border?
🗣️|Welche Sprache sprichst du zu Hause?|На каком языке ты говоришь дома?|What language do you speak at home?
🧳|Hast du deinen Reisepass dabei?|У тебя с собой загранпаспорт?|Have you got your passport with you?
🏡|Was vermisst du an deiner Heimat?|Чего тебе не хватает вдали от родины?|What do you miss about your homeland?
🏞️|Aus welchem Land kommst du?|Из какой ты страны?|Which country are you from?
🏙️|In welcher Stadt wohnst du?|В каком городе ты живёшь?|Which city do you live in?
🌎|Möchtest du um die Welt reisen?|Хочешь отправиться в кругосветное путешествие?|Would you like to travel around the world?
👤|Wie viele Einwohner hat die Stadt?|Сколько жителей в городе?|How many people live in the city?
🎫|Brauche ich ein Visum?|Мне нужна виза?|Do I need a visa?
`);
deGroups('countries','places',['Страны и языки','Countries and languages'],`
🇩🇪|Deutschland|Германия|Germany
🇦🇹|Österreich|Австрия|Austria
🇨🇭|die Schweiz|Швейцария|Switzerland
🇪🇸|Spanien|Испания|Spain
🇵🇹|Portugal|Португалия|Portugal
🇨🇳|China|Китай|China
🇮🇳|Indien|Индия|India
🇺🇸|die USA|США|the USA
🇯🇵|Japan|Япония|Japan
🇵🇱|Polen|Польша|Poland
🇬🇷|Griechenland|Греция|Greece
🇺🇦|die Ukraine|Украина|Ukraine
🇩🇪|Ich spreche Deutsch.|Я говорю по-немецки.|I speak German.
🇫🇷|Wir lernen Französisch.|Мы учим французский.|We are learning French.
🇪🇸|Sprichst du Spanisch?|Ты говоришь по-испански?|Do you speak Spanish?
🇨🇭|Sie wohnt in der Schweiz.|Она живёт в Швейцарии.|She lives in Switzerland.
`);
deNouns('time',`
⏰|die Stunde|час|hour
⏱️|die Minute|минута|minute
⏲️|die Sekunde|секунда|second
📅|der Tag|день|day
📆|die Woche|неделя|week
🗓️|der Monat|месяц|month
🎆|das Jahr|год|year
🌅|der Vormittag|первая половина дня|morning
🌞|der Mittag|полдень|noon
🌇|der Nachmittag|вторая половина дня|afternoon
🌃|die Nacht|ночь|night
⏰|der Wecker|будильник|alarm clock
🕰️|die Uhr|часы|clock
📅|der Termin|встреча по записи|appointment
`,[]);
deGroups('time','context0',["В разговоре","In conversation"],`
⏰|Der Film dauert eine Stunde.|Фильм длится час.|The film lasts an hour.
⏱️|Ich brauche noch eine Minute.|Мне нужна ещё минута.|I need another minute.
⏲️|Warte eine Sekunde!|Подожди секунду!|Wait a second!
📅|Der Tag beginnt früh.|День начинается рано.|The day starts early.
📆|Wir bleiben eine Woche.|Мы остаёмся на неделю.|We’re staying for a week.
🗓️|Der Kurs dauert einen Monat.|Курс длится месяц.|The course lasts a month.
🎆|Ein Jahr hat zwölf Monate.|В году двенадцать месяцев.|There are twelve months in a year.
🌅|Am Vormittag habe ich Deutschunterricht.|До обеда у меня урок немецкого.|I have a German lesson in the morning.
🌞|Um zwölf Uhr ist Mittag.|В двенадцать часов дня наступает полдень.|Noon is at twelve o’clock.
🌇|Am Nachmittag gehe ich schwimmen.|После обеда я иду плавать.|I’m going swimming in the afternoon.
🌃|In der Nacht ist es still.|Ночью тихо.|It’s quiet at night.
⏰|Mein Wecker klingelt um sieben.|Мой будильник звонит в семь.|My alarm goes off at seven.
🕰️|Die Uhr geht fünf Minuten vor.|Часы спешат на пять минут.|The clock is five minutes fast.
📅|Ich habe morgen einen Termin beim Arzt.|Завтра у меня приём у врача.|I’ve got a doctor’s appointment tomorrow.
`);
deGroups('time','context1',["Вопросы","Questions"],`
⏰|Hast du eine Stunde Zeit?|У тебя есть час свободного времени?|Have you got an hour to spare?
⏱️|Hast du kurz eine Minute?|У тебя есть минутка?|Have you got a minute?
⏲️|Kannst du eine Sekunde warten?|Можешь подождать секунду?|Can you wait a second?
📅|Welcher Tag ist heute?|Какой сегодня день недели?|What day is it today?
📆|Was machst du nächste Woche?|Что ты делаешь на следующей неделе?|What are you doing next week?
🗓️|In welchem Monat hast du Geburtstag?|В каком месяце у тебя день рождения?|What month is your birthday in?
🎆|Wie viele Wochen hat ein Jahr?|Сколько недель в году?|How many weeks are there in a year?
🌅|Hast du morgen Vormittag Zeit?|У тебя завтра до обеда есть время?|Are you free tomorrow morning?
🌞|Treffen wir uns um zwölf Uhr mittags?|Встретимся в полдень?|Shall we meet at noon?
🌇|Kommst du heute Nachmittag vorbei?|Зайдёшь сегодня после обеда?|Are you coming round this afternoon?
🌃|Wie war deine Nacht?|Как прошла твоя ночь?|How was your night?
⏰|Auf wie viel Uhr soll ich den Wecker stellen?|На сколько мне поставить будильник?|What time shall I set the alarm for?
🕰️|Wie spät ist es auf deiner Uhr?|Сколько времени на твоих часах?|What time does your watch say?
📅|Kann ich den Termin verschieben?|Можно перенести встречу?|Can I reschedule the appointment?
`);
deGroups('time','clock',['Который час?','Telling the time'],`
🕐|Es ist ein Uhr.|Сейчас час.|It is one o'clock.
🕑|Es ist zwei Uhr fünf.|Сейчас два часа пять минут.|It is five past two.
🕒|Es ist Viertel nach drei.|Сейчас четверть четвёртого.|It is quarter past three.
🕓|Es ist halb fünf.|Сейчас половина пятого.|It is half past four.
🕔|Es ist Viertel vor sechs.|Сейчас без четверти шесть.|It is quarter to six.
🕗|Es ist acht Uhr zwanzig.|Сейчас восемь двадцать.|It is eight twenty.
🕘|Um neun Uhr.|В девять часов.|At nine o'clock.
🕚|Gegen elf Uhr.|Около одиннадцати.|Around eleven o'clock.
`);
deGroups('calendar','dates',['Дни и месяцы','Days and months'],`
📅|Dienstag|вторник|Tuesday
📅|Mittwoch|среда|Wednesday
📅|Donnerstag|четверг|Thursday
📅|Freitag|пятница|Friday
📅|Samstag|суббота|Saturday
📅|Sonntag|воскресенье|Sunday
❄️|Januar|январь|January
❄️|Februar|февраль|February
🌱|März|март|March
🌧️|April|апрель|April
🌷|Mai|май|May
☀️|Juni|июнь|June
☀️|Juli|июль|July
🌞|August|август|August
🍂|September|сентябрь|September
🎃|Oktober|октябрь|October
🍁|November|ноябрь|November
🎄|Dezember|декабрь|December
🎂|der Geburtstag|день рождения|birthday
🎊|der Feiertag|праздничный день|public holiday
📆|das Datum|дата|date
📅|der Kalender|календарь|calendar
`);
for(const [de,ru,en] of [['Montag','понедельник','Monday'],['Dienstag','вторник','Tuesday'],['Mittwoch','среда','Wednesday'],['Donnerstag','четверг','Thursday'],['Freitag','пятница','Friday'],['Samstag','суббота','Saturday'],['Sonntag','воскресенье','Sunday']])deGroups('calendar','day-'+en,['Дни недели в фразах','Days in sentences'],`📅|Heute ist ${de}.|Сегодня ${ru}.|Today is ${en}.
📅|Morgen ist ${de}.|Завтра ${ru}.|Tomorrow is ${en}.`);
const months13=[['Januar','январе','January'],['Februar','феврале','February'],['März','марте','March'],['April','апреле','April'],['Mai','мае','May'],['Juni','июне','June'],['Juli','июле','July'],['August','августе','August'],['September','сентябре','September'],['Oktober','октябре','October'],['November','ноябре','November'],['Dezember','декабре','December']];
deGroups('calendar','months',['Когда день рождения?','When is your birthday?'],months13.map(([a,b,c])=>'🎂|Mein Geburtstag ist im '+a+'.|Мой день рождения в '+b+'.|My birthday is in '+c+'.').join('\n'));
deNouns('directionsbasic',`
⬅️|die linke Seite|левая сторона|left side
➡️|die rechte Seite|правая сторона|right side
🚦|die Ampel|светофор|traffic light
🚸|der Zebrastreifen|пешеходный переход|pedestrian crossing
🌉|die Brücke|мост|bridge
🛤️|die Straße|улица|street
🛣️|der Gehweg|тротуар|pavement
🏁|das Ziel|цель|destination
🧭|der Norden|север|north
🧭|der Süden|юг|south
🧭|der Osten|восток|east
🧭|der Westen|запад|west
🚏|die Ecke|угол|corner
🚪|der Eingang|вход|entrance
`,[]);
deGroups('directionsbasic','context0',["В разговоре","In conversation"],`
⬅️|Die Post ist auf der linken Seite.|Почта с левой стороны.|The post office is on the left.
➡️|Das Hotel ist auf der rechten Seite.|Отель с правой стороны.|The hotel is on the right.
🚦|An der Ampel biegen wir links ab.|На светофоре мы поворачиваем налево.|We turn left at the traffic lights.
🚸|Wir gehen über den Zebrastreifen.|Мы переходим дорогу по зебре.|We use the zebra crossing.
🌉|Die Brücke führt über den Fluss.|Мост ведёт через реку.|The bridge crosses the river.
🛤️|Diese Straße ist sehr schmal.|Эта улица очень узкая.|This street is very narrow.
🛣️|Bleib auf dem Gehweg!|Оставайся на тротуаре!|Stay on the pavement!
🏁|Wir sind fast am Ziel.|Мы почти на месте.|We’re nearly there.
🧭|Wir fahren nach Norden.|Мы едем на север.|We’re heading north.
🧭|Im Süden ist es wärmer.|На юге теплее.|It’s warmer in the south.
🧭|Die Sonne geht im Osten auf.|Солнце восходит на востоке.|The sun rises in the east.
🧭|Die Sonne geht im Westen unter.|Солнце садится на западе.|The sun sets in the west.
🚏|An der Ecke ist eine Bäckerei.|На углу есть пекарня.|There’s a bakery on the corner.
🚪|Der Eingang ist hinten.|Вход сзади.|The entrance is at the back.
`);
deGroups('directionsbasic','context1',["Вопросы","Questions"],`
⬅️|Ist die Bank auf der linken Seite?|Банк с левой стороны?|Is the bank on the left?
➡️|Ist die Schule auf der rechten Seite?|Школа с правой стороны?|Is the school on the right?
🚦|Muss ich an der Ampel abbiegen?|Мне нужно повернуть на светофоре?|Do I need to turn at the traffic lights?
🚸|Wo ist der nächste Zebrastreifen?|Где ближайший пешеходный переход?|Where’s the nearest zebra crossing?
🌉|Müssen wir über die Brücke gehen?|Нам нужно перейти мост?|Do we need to cross the bridge?
🛤️|Wie heißt diese Straße?|Как называется эта улица?|What’s this street called?
🛣️|Gibt es hier einen Gehweg?|Здесь есть тротуар?|Is there a pavement here?
🏁|Wie weit ist es noch bis zum Ziel?|Сколько ещё до места назначения?|How much further is it to our destination?
🧭|Fährt der Zug nach Norden?|Поезд идёт на север?|Is the train going north?
🧭|Liegt das Dorf im Süden?|Деревня находится на юге?|Is the village in the south?
🧭|Gehen wir nach Osten?|Мы идём на восток?|Are we walking east?
🧭|Liegt der Flughafen im Westen der Stadt?|Аэропорт на западе города?|Is the airport in the west of the city?
🚏|Treffen wir uns an der Ecke?|Встретимся на углу?|Shall we meet on the corner?
🚪|Ist das der Haupteingang?|Это главный вход?|Is this the main entrance?
`);
deGroups('directionsbasic','route',['Как пройти?','Asking the way'],`
⬅️|Geh nach links.|Иди налево.|Go left.
➡️|Geh nach rechts.|Иди направо.|Go right.
⬆️|Geh geradeaus.|Иди прямо.|Go straight ahead.
🚦|Warte an der Ampel.|Жди у светофора.|Wait at the traffic light.
🌉|Geh über die Brücke.|Иди через мост.|Cross the bridge.
🚶|Wie weit ist es?|Как далеко это?|How far is it?
📍|Es ist ganz in der Nähe.|Это совсем близко.|It is very close.
🗺️|Kannst du mir den Weg zeigen?|Можешь показать мне дорогу?|Can you show me the way?
`);
deGroups('greetings','polite',['Вежливые фразы','Polite expressions'],`
🙋|Grüß dich!|Привет!|Greetings!
👋|Moin!|Привет! (север Германии)|Hello! (northern Germany)
👋|Servus!|Привет! (юг и Австрия)|Hi! (southern Germany and Austria)
😊|Herzlich willkommen!|Добро пожаловать!|A warm welcome!
🙂|Alles klar?|Всё в порядке?|All good?
😊|Mir geht es sehr gut.|У меня всё отлично.|I am very well.
😐|Es geht so.|Так себе.|So-so.
😔|Heute geht es mir nicht so gut.|Сегодня я чувствую себя не очень.|I am not feeling so well today.
🙏|Danke schön!|Большое спасибо!|Thank you very much!
🙏|Bitte schön!|Пожалуйста!|You're welcome!
😅|Verzeihung!|Простите!|Excuse me!
👋|Tschüss!|Пока!|Bye!
🌞|Schönen Nachmittag!|Хорошего дня!|Have a nice afternoon!
🌙|Schönen Abend!|Хорошего вечера!|Have a nice evening!
🛏️|Schlaf gut!|Спокойного сна!|Sleep well!
👋|Bis bald!|До скорого!|See you soon!
👋|Bis nächste Woche!|До следующей недели!|See you next week!
🙌|Viel Spaß!|Хорошо повеселиться!|Have fun!
🍀|Viel Glück!|Удачи!|Good luck!
🎉|Herzlichen Glückwunsch!|Поздравляю!|Congratulations!
🙏|Danke für deine Hilfe.|Спасибо за твою помощь.|Thanks for your help.
🙂|Das macht nichts.|Ничего страшного.|Never mind.
💬|Wie bitte?|Простите, что?|Pardon?
🤝|Darf ich Ihnen helfen?|Могу я вам помочь?|May I help you?
🙋|Guten Tag, wie geht es Ihnen?|Добрый день, как ваши дела?|Good day, how are you?
👋|Auf Wiederhören!|До свидания (по телефону)!|Goodbye (on the phone)!
💬|Alles Gute!|Всего доброго!|All the best!
🎄|Frohe Weihnachten!|Счастливого Рождества!|Merry Christmas!
🎆|Frohes neues Jahr!|С Новым годом!|Happy New Year!
`);
deGroups('introductions','more',['Расскажи о себе','Talk about yourself'],`
👤|Mein Vorname ist Max.|Меня зовут Макс.|My first name is Max.
🪪|Mein Nachname ist Müller.|Моя фамилия Мюллер.|My surname is Müller.
🎂|Wie alt bist du?|Сколько тебе лет?|How old are you?
🎂|Ich bin elf Jahre alt.|Мне одиннадцать лет.|I am eleven years old.
🏫|Ich gehe zur Schule.|Я хожу в школу.|I go to school.
🎒|In welche Klasse gehst du?|В каком ты классе?|What grade are you in?
📚|Ich bin in der fünften Klasse.|Я в пятом классе.|I am in fifth grade.
🏡|Ich wohne mit meiner Familie.|Я живу с семьёй.|I live with my family.
👫|Hast du Geschwister?|У тебя есть братья или сёстры?|Do you have siblings?
👦|Ich habe einen Bruder.|У меня есть брат.|I have a brother.
🐶|Hast du ein Haustier?|У тебя есть питомец?|Do you have a pet?
😺|Ich habe eine Katze.|У меня есть кошка.|I have a cat.
💬|Was ist deine Muttersprache?|Какой у тебя родной язык?|What is your native language?
🇷🇺|Meine Muttersprache ist Russisch.|Мой родной язык русский.|My native language is Russian.
🇩🇪|Ich lerne Deutsch in der Schule.|Я изучаю немецкий в школе.|I learn German at school.
😊|Ich bin neu hier.|Я здесь новенький.|I am new here.
🤝|Das ist meine Freundin Lara.|Это моя подруга Лара.|This is my friend Lara.
👋|Darf ich mich vorstellen?|Можно представиться?|May I introduce myself?
⚽|Mein Hobby ist Fußball.|Моё хобби — футбол.|My hobby is football.
🎵|Magst du Musik?|Тебе нравится музыка?|Do you like music?
🍕|Mein Lieblingsessen ist Pizza.|Моя любимая еда — пицца.|My favourite food is pizza.
🎨|Meine Lieblingsfarbe ist Grün.|Мой любимый цвет зелёный.|My favourite colour is green.
📱|Wie ist deine Telefonnummer?|Какой у тебя номер телефона?|What is your phone number?
🏠|Wie ist deine Adresse?|Какой у тебя адрес?|What is your address?
📍|Ich wohne in einer kleinen Stadt.|Я живу в небольшом городе.|I live in a small town.
🌍|Wo wohnst du?|Где ты живёшь?|Where do you live?
🇩🇪|Ich spreche noch nicht gut Deutsch.|Я ещё не очень хорошо говорю по-немецки.|I do not speak German well yet.
💬|Ich verstehe dich.|Я тебя понимаю.|I understand you.
💬|Ich verstehe das nicht.|Я этого не понимаю.|I do not understand that.
👍|Kannst du mir helfen?|Можешь мне помочь?|Can you help me?
`);
/* Preserve the old units and their IDs: previously earned progress remains valid. */
const availableV12=availableCourse, groupsV12=pathGroups;
const deCourseCache={};
availableCourse=function(){
 if(state.target!=='de'||!['ru','en'].includes(state.base))return availableV12();
 if(deCourseCache[state.base])return deCourseCache[state.base];
 const old=new Map(availableV12().map(c=>[c.id,c]));
 return deCourseCache[state.base]=COURSE.flatMap(c=>{
  const prev=old.get(c.id),extended=DEEP_DE_A1[c.id];
  if(c.level!=='A1'||!extended)return prev?[prev]:[];
  const previous=prev?.items||[],seen=new Set(previous.map(i=>i.text.de.trim().toLowerCase()));
  const groups=extended.map(g=>({...g,items:g.items.filter(i=>{const k=i.text.de.trim().toLowerCase();if(seen.has(k))return false;seen.add(k);return true})})).filter(g=>g.items.length);
  return [{...(prev||c),items:[...previous,...groups.flatMap(g=>g.items)],de13Groups:groups,de13Original:prev||null}];
 });
};
pathGroups=function(c){
 if(!c.de13Groups)return groupsV12(c);
 const previous=c.de13Original?groupsV12(c.de13Original):[];
 const content=previous.filter(g=>g.type==='content'),review=previous.filter(g=>g.type!=='content').map(g=>({...g,items:c.items}));
 if(!review.length)review.push({id:'listen',type:'listening',items:c.items},{id:'speak',type:'speaking',items:c.items},{id:'master',type:'mastery',items:c.items});
 return [...content,...c.de13Groups,...review];
};

/* Standard German foundations: cardinal and ordinal numbers, pronunciation
   inventory, and important spelling / reading patterns. */
const deUnits=['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn','elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn'];
const deTens=['','','zwanzig','dreißig','vierzig','fünfzig','sechzig','siebzig','achtzig','neunzig'];
function deCardinal(n){
 if(n<20)return deUnits[n];
 if(n<100)return (n%10?(n%10===1?'ein':deUnits[n%10])+'und':'')+deTens[Math.floor(n/10)];
 if(n<1000){const q=Math.floor(n/100),r=n%100;return (q===1?'ein':deUnits[q])+'hundert'+(r?deCardinal(r):'')}
 if(n<1000000){const q=Math.floor(n/1000),r=n%1000;return (q===1?'ein':deCardinal(q).replace(/eins$/,'ein'))+'tausend'+(r?deCardinal(r):'')}
 const unit=n>=1e9?1e9:1e6,q=Math.floor(n/unit),r=n%unit,word=unit===1e9?'Milliarde':'Million';
 return (q===1?'eine '+word:deCardinal(q)+' '+word+(unit===1e9?'n':'en'))+(r?' '+deCardinal(r):'')
}
function deOrdinal(n){
 const special={1:'erste',3:'dritte',7:'siebte',8:'achte'};
 if(n<20)return special[n]||deCardinal(n)+'te';
 if(n%100===0)return deCardinal(n).replace(/ /g,'').toLowerCase()+'ste';
 if(n>=100&&n%100<20)return deCardinal(n-n%100)+deOrdinal(n%100);
 return deCardinal(n)+'ste';
}
const DE_NUMBERS=[...Array.from({length:101},(_,i)=>i),101,105,110,125,136,150,199,200,250,300,400,500,600,700,800,900,999,1000,1001,1010,1025,1100,1234,2000,3000,10000,25000,100000,250000,999999,1000000,2000000,5000000,10000000,100000000,1000000000,2000000000,3000000000];
const DE_ORDINALS=[...Array.from({length:31},(_,i)=>i+1),40,50,60,70,80,90,100,101,200,300,1000];
const DE_SOUNDS_SECTIONS=[
 ['Краткие и долгие гласные','Short and long vowels',[
 'a · kurz|/a/|Mann','a · lang|/aː/|Name','e · kurz|/ɛ/|Bett','e · lang|/eː/|See','i · kurz|/ɪ/|mit','i · lang|/iː/|Biene']],
 ['Гласные o, u, ä','Vowels o, u, ä',[
 'o · kurz|/ɔ/|Sonne','o · lang|/oː/|Boot','u · kurz|/ʊ/|Hund','u · lang|/uː/|Schule','ä · kurz|/ɛ/|Äpfel','ä · lang|/ɛː/|Mädchen']],
 ['Умлауты и безударные звуки','Umlauts and unstressed sounds',[
 'ö · kurz|/œ/|zwölf','ö · lang|/øː/|schön','ü · kurz|/ʏ/|Mütze','ü · lang|/yː/|Tür','-e · unbetont|/ə/|bitte','-er · Ende|/ɐ/|Mutter']],
 ['Двойные гласные и долгота','Diphthongs and vowel length',[
 'ei / ai|/aɪ̯/|Mais','au|/aʊ̯/|Haus','eu / äu|/ɔʏ̯/|Bäume','ie|/iː/|Liebe','Vokal + h|/oː/|Sohn','aa / ee / oo|/aː/|Saal']],
 ['Смычные согласные','Plosive consonants',[
 'p|/p/|Paket','b|/b/|Ball','t|/t/|Tisch','d|/d/|Dach','k|/k/|Katze','g|/g/|Gabel']],
 ['Губные, свистящие и шипящие','Labial and sibilant sounds',[
 'f / v|/f/|Fisch','w / v|/v/|Wasser','s · stimmhaft|/z/|Salat','s / ss / ß|/s/|Straße','sch|/ʃ/|Schaf','j · Fremdwort|/ʒ/|Journal']],
 ['ch, h, носовые звуки','Ch, h, nasal consonants',[
 'ch · ich|/ç/|ich','ch · ach|/x/|Bach','h|/h/|Hand','m|/m/|Maus','n|/n/|Nase','ng|/ŋ/|Ring']],
 ['Сонорные, аффрикаты и заимствования','Sonorants, affricates and loan sounds',[
 'l|/l/|Lampe','r|/ʁ/|Rose','j|/j/|Jacke','pf|/pf/|Pferd','z / tz|/ts/|Zug','tsch|/tʃ/|Deutsch']],
 ['Сочетания и особые случаи','Clusters and special cases',[
 'dsch|/dʒ/|Dschungel','sp · Anfang|/ʃp/|Spiel','st · Anfang|/ʃt/|Stein','qu|/kv/|Quelle','x / chs|/ks/|Fuchs','Vokal · Ansatz|/ʔ/|Apfel']],
 ['Правила чтения: согласные','Reading rules: consonants',[
 'ck|/k/|Zucker','tz|/ts/|Platz','ph|/f/|Phase','v · Fremdwort|/v/|Vase','ch · Fremdwort|/k/|Chor','y · Fremdwort|/yː/|Typ']],
 ['Оглушение и слоги','Final devoicing and syllables',[
 'b · Ende|/p/|Korb','d · Ende|/t/|Rad','g · Ende|/k/|Tag','-ig · Ende|/ɪç/|fertig','-en|[n̩] / [ən]|laufen','-el|[l̩] / [əl]|Vogel']],
 ['Читаем по слогам','Read by syllables',[
 'Ma-ma|/maːma/|Mama','Na-se|/naːzə/|Nase','Ta-fel|/taːfəl/|Tafel','Le-ben|/leːbən/|Leben','Ü-bung|/yːbʊŋ/|Übung','Schmet-ter-ling|/ʃmɛtɐlɪŋ/|Schmetterling']]
];
const oldBasicRows13=basicRows,oldShowBasics13=showBasics,oldStartBasic13=startBasicQuiz,oldAnswerBasic13=answerBasic;
const deFoundation=()=>state.target==='de';
const deExtra246={"it": ["Alfabeto", "Cardinali", "Ordinali", "Suoni", "Basi del tedesco", "Sezione", "Scegli sezione", "imparati", "Esercitati", "Che cosa senti?", "Perfetto!", "Sezione completata", "Torna alla sezione", "Sezione successiva", "Riprova"], "es": ["Alfabeto", "Cardinales", "Ordinales", "Sonidos", "Alemán básico", "Sección", "Elegir sección", "aprendidos", "Practicar", "¿Qué oyes?", "¡Perfecto!", "Sección completada", "Volver a la sección", "Siguiente sección", "Reintentar"], "fr": ["Alphabet", "Cardinaux", "Ordinaux", "Sons", "Bases de l’allemand", "Section", "Choisir une section", "acquis", "S’entraîner", "Qu’entends-tu ?", "Parfait !", "Section terminée", "Retour à la section", "Section suivante", "Réessayer"], "pt": ["Alfabeto", "Cardinais", "Ordinais", "Sons", "Alemão básico", "Seção", "Escolher seção", "aprendidos", "Praticar", "O que você ouve?", "Perfeito!", "Seção concluída", "Voltar à seção", "Próxima seção", "Tentar novamente"], "hi": ["वर्णमाला", "संख्याएँ", "क्रमवाचक", "ध्वनियाँ", "जर्मन की बुनियाद", "भाग", "भाग चुनें", "सीखे", "अभ्यास करें", "क्या सुनाई दिया?", "बहुत बढ़िया!", "भाग पूरा हुआ", "भाग पर लौटें", "अगला भाग", "फिर कोशिश करें"], "ar": ["الأبجدية", "الأعداد", "الترتيب", "الأصوات", "أساسيات الألمانية", "القسم", "اختر القسم", "تم إتقانها", "تدرب", "ماذا تسمع؟", "ممتاز!", "اكتمل القسم", "العودة إلى القسم", "القسم التالي", "حاول مجددًا"], "zh": ["字母表", "基数词", "序数词", "发音", "德语基础", "单元", "选择单元", "已掌握", "练习本单元", "你听到了什么？", "太棒了！", "单元已完成", "返回单元", "下一单元", "重试"], "ja": ["アルファベット", "基数", "序数", "発音", "ドイツ語の基礎", "セクション", "セクションを選択", "習得済み", "練習する", "何が聞こえましたか？", "完璧！", "セクション完了", "戻る", "次のセクション", "もう一度"]}
const deNames246=["Alphabet", "Cardinals", "Ordinals", "Sounds / reading", "German foundations", "Section", "Select section", "mastered", "Practice this section", "What do you hear?", "Perfect!", "Section complete", "Back to section", "Next section", "Try again"]
const deLabel=(ru,en)=>state.base==='ru'?ru:state.base==='en'?en:deExtra246[state.base]?.[deNames246.indexOf(en)]??(basicMode==='numbers'?'21 → einundzwanzig':basicMode==='ordinals'?'1. → der erste · 2. → der zweite':'🔊 · /IPA/');
const deNumberDisplay=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
basicRows=function(){
 if(!deFoundation())return oldBasicRows13();
 if(basicMode==='sounds')return DE_SOUNDS_SECTIONS.flatMap(s=>s[2].map(r=>r.split('|')));
 if(basicMode==='ordinals')return DE_ORDINALS.map(n=>[deNumberDisplay(n)+'.','der '+deOrdinal(n),'der '+deOrdinal(n)]);
 return DE_NUMBERS.map(n=>[deNumberDisplay(n),deCardinal(n),deCardinal(n)]);
};
function deFoundationPageLabel(mode,p,rows){
 if(mode==='sounds'&&deExtra246[state.base])return rows.slice(p*6,p*6+6).map(x=>x[0]).join(' · ');if(mode==='sounds')return (DE_SOUNDS_SECTIONS[p]||DE_SOUNDS_SECTIONS[0])[state.base==='ru'?0:1];
 return rows[p*6][0]+' – '+rows[Math.min(rows.length-1,p*6+5)][0];
}
showBasics=function(mode=basicMode,p=0){
 if(!deFoundation())return oldShowBasics13(mode==='ordinals'?'numbers':mode,p);
 stopVoice();active=null;basicMode=['numbers','ordinals','sounds'].includes(mode)?mode:'numbers';
 const rows=basicRows(),pages=Math.ceil(rows.length/6);basicPage=Math.max(0,Math.min(Number(p)||0,pages-1));p=basicPage;
 const done=state.deFoundationCorrect||{},count=rows.filter(r=>done[basicMode+':'+r[0]]).length;
 const tips={
 numbers:deLabel('21 = один-и-двадцать. Сотни и тысячи пишутся слитно; Million и Milliarde отдельно.','21 = one-and-twenty. Hundreds and thousands are joined; Million and Milliarde are separate.'),
 ordinals:deLabel('Порядок: der erste, der zweite. До 19 обычно -te, с 20 — -ste. Окончание меняется по падежу.','Ordinal: der erste, der zweite. Usually -te through 19, then -ste. Endings inflect.'),
 sounds:deLabel('Нажми на слово, чтобы услышать пример. IPA между косыми чертами; произношение может различаться.','Tap a word to hear it. IPA is in slashes; pronunciation varies by accent.')
 };
 const tabs=[['alphabet',deLabel('Алфавит','Alphabet')],['numbers',deLabel('Количество','Cardinals')],['ordinals',deLabel('Порядок','Ordinals')],['sounds',deLabel('Звуки / чтение','Sounds / reading')]];
 render('<div class="lesson-shell stack de-foundations"><button class="ghost" onclick="home()">← '+l('back')+'</button>'+headline(deLabel('Основы немецкого','German foundations'))+'<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px">'+tabs.map(([id,label])=>'<button class="secondary '+(id===basicMode?'selected':'')+'" onclick="'+(id==='alphabet'?'showAlphabet()':"showBasics('"+id+"')")+'">'+label+'</button>').join('')+'</div><p class="muted small" style="margin:0">'+(basicMode==='sounds'?deLabel(...DE_READING_TIPS[p]):tips[basicMode])+'</p><label class="small">'+deLabel('Раздел','Section')+' <select aria-label="'+deLabel('Выбрать раздел','Select section')+'" style="max-width:100%;width:100%;padding:6px;border-radius:8px;background:#272a46;color:#fff;font-size:15px" onchange="showBasics(basicMode,this.value)">'+Array.from({length:pages},(_,i)=>'<option value="'+i+'" '+(i===p?'selected':'')+'>'+esc(deFoundationPageLabel(basicMode,i,rows))+'</option>').join('')+'</select></label><div class="basic-grid" style="grid-template-columns:repeat(2,minmax(0,1fr))">'+rows.slice(p*6,p*6+6).map((r,j)=>'<button class="basic-tile" style="min-height:64px;min-width:0;padding:4px 7px" onclick="speakBasic('+(p*6+j)+')"><strong style="font-size:clamp(15px,4vw,21px);overflow-wrap:anywhere;max-width:100%">'+esc(r[0])+'</strong><span style="font-size:14px;max-width:100%">'+esc(r[1])+'</span>'+(basicMode==='sounds'?'<small style="font-size:14px">'+esc(r[2])+'</small>':'')+'<i>'+(done[basicMode+':'+r[0]]?'✓':'♪')+'</i></button>').join('')+'</div><div class="between"><button class="ghost" onclick="showBasics(basicMode,'+(p-1)+')" '+(p===0?'disabled':'')+'>‹</button><small>'+count+'/'+rows.length+' '+deLabel('освоено','mastered')+' · '+(p+1)+'/'+pages+'</small><button class="ghost" onclick="showBasics(basicMode,'+(p+1)+')" '+(p===pages-1?'disabled':'')+'>›</button></div><button class="primary full" onclick="startBasicQuiz()">'+deLabel('Проверить этот раздел','Practice this section')+' →</button></div>','basics');
};
startBasicQuiz=function(){
 if(!deFoundation())return oldStartBasic13();
 basicQuiz=shuffle(basicRows().map((_,j)=>j).slice(basicPage*6,basicPage*6+6));basicIndex=basicScore=0;showBasicQuestion();
};
answerBasic=function(j){
 if(deFoundation()&&!basicLocked&&j===basicQuiz[basicIndex]){state.deFoundationCorrect||={};state.deFoundationCorrect[basicMode+':'+basicRows()[j][0]]=true;}
 return oldAnswerBasic13(j);
};
const DE_READING_TIPS=[
 ['Краткие звуки обычно перед двумя согласными; долгие — в открытом слоге.','Short vowels often precede two consonants; long vowels often occur in open syllables.'],
 ['o и u бывают краткими и долгими; ä звучит близко к открытому «э».','o and u have short and long forms; ä is close to open e.'],
 ['Для ö округли губы как для «о», произнося «э»; для ü — как для «у», произнося «и».','For ö, round your lips while saying e; for ü, round your lips while saying ee.'],
 ['ei/ai ≈ ай, au ≈ ау, eu/äu ≈ ой. ie — долгое «и», h после гласной часто не читается.','ei/ai ≈ eye, au ≈ ow, eu/äu ≈ oy. ie is long ee; h often marks vowel length.'],
 ['p, t, k в начале ударного слога часто с придыханием. b, d, g могут оглушаться в конце.','p, t, k are often aspirated at the start of stressed syllables. b, d, g devoice at the end.'],
 ['w звучит как «в»; v часто как «ф», но в Vase как «в». sch = «ш».','w sounds like v; v often sounds like f, but in Vase like v. sch sounds like sh.'],
 ['ch после i/e/ä/ö/ü мягкий, после a/o/u/au обычно твёрдый. ng — единый носовой звук.','ch after i/e/ä/ö/ü is soft; after a/o/u/au usually velar. ng is one nasal sound.'],
 ['j = «й», z = «ц», pf = «пф», tsch ≈ «ч». r имеет несколько допустимых вариантов.','j = y, z = ts, pf = pf, tsch = ch. r has several accepted pronunciations.'],
 ['sp/st в начале корня обычно «шп/шт»; qu = «кв», x/chs часто «кс».','sp/st at the start of a root are usually shp/sht; qu = kv, x/chs often ks.'],
 ['ck = к, tz = ц, ph = ф; произношение ch, v и y в заимствованиях зависит от слова.','ck = k, tz = ts, ph = f; ch, v and y in loanwords depend on the word.'],
 ['В конце слога b/d/g обычно звучат как p/t/k. В -en/-el безударная гласная может выпадать.','At syllable ends b/d/g usually sound like p/t/k. In unstressed -en/-el the vowel may drop.'],
 ['Сначала прочитай слово по слогам, затем послушай его целиком.','Read each syllable first, then listen to the complete word.']
];
const basicQuestionBefore13=showBasicQuestion;
showBasicQuestion=function(){
 if(!deFoundation())return basicQuestionBefore13();
 basicLocked=false;
 const rows=basicRows(),answer=basicQuiz[basicIndex],same=basicQuiz.filter(j=>j!==answer),rest=rows.map((_,j)=>j).filter(j=>j!==answer&&!same.includes(j)&&rows[j][2]!==rows[answer][2]);
 const opts=shuffle([answer,...shuffle(same).slice(0,3),...shuffle(rest).slice(0,Math.max(0,3-same.length))]);
 render('<div class="lesson-shell stack"><button class="ghost" onclick="showBasics(basicMode,basicPage)">← '+l('back')+'</button>'+bar(basicIndex,basicQuiz.length)+'<h2>'+deLabel('Что ты слышишь?','What do you hear?')+' · '+(basicIndex+1)+'/'+basicQuiz.length+'</h2><button class="primary full" onclick="speakBasic('+answer+')">🔊 '+l('listen')+'</button><div class="grid">'+opts.map(j=>'<button class="choice" data-basic="'+j+'" onclick="answerBasic('+j+')">'+esc(rows[j][0])+(basicMode==='sounds'?' · '+esc(rows[j][2]):'')+'</button>').join('')+'</div><p id="basicfeedback" aria-live="polite"></p><button id="basicnext" class="primary hidden" onclick="nextBasic()">'+l('next')+'</button></div>','basicquiz');
};
const previousNextBasic13=nextBasic;
nextBasic=function(){
 if(!deFoundation())return previousNextBasic13();
 if(!basicLocked)return;
 if(++basicIndex<basicQuiz.length)return showBasicQuestion();
 playSound(basicScore===basicQuiz.length?'perfect':'complete');
 render('<div class="lesson-shell stack result-center"><div class="result-art">'+avatarArt(state.avatar,state.gear,'celebrate')+'</div>'+headline(basicScore===basicQuiz.length?deLabel('Отлично!','Perfect!'):deLabel('Раздел пройден','Section complete'))+'<p class="stat">'+basicScore+' / '+basicQuiz.length+'</p><button class="primary full" onclick="showBasics(basicMode,basicPage)">'+deLabel('Вернуться к разделу','Back to section')+'</button><button class="secondary full" onclick="showBasics(basicMode,basicPage+1)">'+deLabel('Следующий раздел','Next section')+' →</button><button class="ghost" onclick="startBasicQuiz()">'+deLabel('Попробовать ещё раз','Try again')+'</button></div>','result');
};
