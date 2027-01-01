/* Shared pronunciation display policy. The legacy speech-engine strings are estimates,
 * not a phonemic dictionary. Hand-edited starter entries take precedence over lazy assets.
 * IPA notation: https://www.internationalphoneticassociation.org/IPAcharts/IPA_charts_TI/IPA_charts_TI.html
 * French inventory: Larousse pronunciation table (CNIG PDF, 1999).
 * German inventory: Duden, Die deutsche Rechtschreibung, Aussprache der Stichwörter.
 */
const Pronunciation256=(()=>{
 const key=s=>String(s??'').normalize('NFC').replace(/[’‘]/g,"'").trim().replace(/^[¿¡]+|[.!?。！？؟।]+$/gu,'').trim().toLowerCase();
 const edits={
 fr:`Salut !|saly
Bonjour !|bɔ̃ʒuʁ
Bonsoir !|bɔ̃swaʁ
Bonne nuit !|bɔn nɥi
Comment vas-tu ?|kɔmɑ̃ va ty
Je vais bien, merci.|ʒə vɛ bjɛ̃ mɛʁsi
S’il vous plaît.|sil vu plɛ
Merci beaucoup.|mɛʁsi boku
Excusez-moi.|ɛkskyze mwa
À demain !|a dəmɛ̃
Coucou !|kuku
Bon après-midi !|bɔn apʁɛmidi
Ça fait plaisir de te voir !|sa fɛ pleziʁ də tə vwaʁ
Plutôt bien, merci.|plyto bjɛ̃ mɛʁsi
Pas mal.|pa mal
Et toi ?|e twa
Je suis un peu fatigué.|ʒə sɥi œ̃ pø fatiɡe
Je suis un peu fatiguée.|ʒə sɥi œ̃ pø fatiɡe
De rien.|də ʁjɛ̃
Je suis désolé.|ʒə sɥi dezɔle
Je suis désolée.|ʒə sɥi dezɔle
Pas de problème.|pa də pʁɔblɛm
Au revoir !|o ʁəvwaʁ
À plus tard !|a ply taʁ
Bonne journée !|bɔn ʒuʁne
Prends soin de toi !|pʁɑ̃ swɛ̃ də twa
Bonjour, monsieur.|bɔ̃ʒuʁ məsjø
Bonsoir, madame.|bɔ̃swaʁ madam
Enchanté.|ɑ̃ʃɑ̃te
Enchantée.|ɑ̃ʃɑ̃te
Enchanté(e).|ɑ̃ʃɑ̃te
Bienvenue dans nos bureaux.|bjɛ̃vəny dɑ̃ no byʁo
Merci d’être venu.|mɛʁsi dɛtʁ vəny
Merci d’être venue.|mɛʁsi dɛtʁ vəny
Comment se passe ta journée ?|kɔmɑ̃ sə pas ta ʒuʁne
Très bien, merci.|tʁɛ bjɛ̃ mɛʁsi
Comment tu t’appelles ?|kɔmɑ̃ ty tapɛl
Comment vous appelez-vous ?|kɔmɑ̃ vu.zaple vu
Je m’appelle Anna.|ʒə mapɛl ana
D’où viens-tu ?|du vjɛ̃ ty
Où habites-tu ?|u abit ty
Quel âge as-tu ?|kɛl aʒ a ty
Je parle français.|ʒə paʁl fʁɑ̃sɛ
Je parle un peu français.|ʒə paʁl œ̃ pø fʁɑ̃sɛ
Je suis étudiant.|ʒə sɥi zetydjɑ̃
Je suis étudiante.|ʒə sɥi zetydjɑ̃t
Nous avons beaucoup en commun.|nu zavɔ̃ boku ɑ̃ kɔmœ̃
J'apprends une langue.|ʒapʁɑ̃ yn lɑ̃ɡ
Aujourd’hui|oʒuʁdɥi
nuit|nɥi
huit|ɥit
lui|lɥi
cuisine|kɥizin
huile|ɥil
fruit|fʁɥi
fruits|fʁɥi
suis|sɥi
bonjour|bɔ̃ʒuʁ
merci|mɛʁsi
monsieur|məsjø
femme|fam
homme|ɔm
un|œ̃
deux|dø
trois|tʁwa
quatre|katʁ
cinq|sɛ̃k
six|sis
sept|sɛt
huit|ɥit
neuf|nœf
dix|dis
France|fʁɑ̃s
français|fʁɑ̃sɛ
écran|ekʁɑ̃
Italie|itali
Angleterre|ɑ̃ɡlətɛʁ
Russie|ʁysi
italien|italjɛ̃
Ça coûte dix euros.|sa kut diz øʁo
La sœur de mon père a une fille.|la sœʁ də mɔ̃ pɛʁ a yn fij
Mon chat a besoin d'un examen de contrôle.|mɔ̃ ʃa a bəzwɛ̃ dœ̃n ɛɡzamɛ̃ də kɔ̃tʁol
Le chien s'est blessé à la patte.|lə ʃjɛ̃ sɛ blese a la pat
Mon animal a-t-il besoin d'un vaccin ?|mɔ̃n animal a til bəzwɛ̃ dœ̃ vaksɛ̃
Si le temps s'améliore, nous irons nous promener.|si lə tɑ̃ sameljɔʁ nu ziʁɔ̃ nu pʁɔmne
Prends un parapluie, au cas où.|pʁɑ̃ œ̃ paʁaplɥi o kaz u
Identifions la cause principale.|idɑ̃tifjɔ̃ la koz pʁɛ̃sipal
Nous avons besoin d'une solution pratique.|nu zavɔ̃ bəzwɛ̃ dyn sɔlysjɔ̃ pʁatik
Nous avons surmonté l'obstacle ensemble.|nu zavɔ̃ syʁmɔ̃te lɔbstakl ɑ̃sɑ̃bl
algorithme|alɡɔʁitm
Un réseau de bus fiable réduit les embouteillages.|œ̃ ʁezo də bys fjabl ʁedɥi le zɑ̃butɛjaʒ
La ville devrait donner la priorité aux pistes cyclables sûres.|la vil dəvʁɛ dɔne la pʁijɔʁite o pist siklabl syʁ
Des tarifs abordables rendent les transports publics plus accessibles.|de taʁif abɔʁdabl ʁɑ̃d le tʁɑ̃spɔʁ pyblik plyz aksɛsibl
un planning réaliste|œ̃ planiŋ ʁealist
Les projections reposent sur des hypothèses qui ne sont peut-être plus valables.|le pʁɔʒɛksjɔ̃ ʁəpoz syʁ de zipɔtɛz ki nə sɔ̃ pøtɛtʁ ply valabl
La planification par scénarios aide les institutions à se préparer à des perturbations imprévues.|la planifikasjɔ̃ paʁ senaʁjo ɛd le zɛ̃stitysjɔ̃ a sə pʁepaʁe a de pɛʁtyʁbasjɔ̃ ɛ̃pʁevy
Une stratégie flexible peut s'adapter à une série d'issues plausibles.|yn stʁateʒi flɛksibl pø sadapte a yn seʁi disy plozibl`,
 de:`Hallo!|haˈloː
Guten Morgen!|ˈɡuːtən ˈmɔʁɡən
Guten Abend!|ˈɡuːtən ˈaːbənt
Gute Nacht!|ˈɡuːtə naxt
Wie geht es dir?|viː ɡeːt ɛs diːɐ̯
Mir geht es gut, danke.|miːɐ̯ ɡeːt ɛs ɡuːt ˈdaŋkə
Bitte.|ˈbɪtə
Vielen Dank.|ˈfiːlən daŋk
Entschuldigung.|ɛntˈʃʊldɪɡʊŋ
Bis morgen!|bɪs ˈmɔʁɡən
Hallo zusammen!|haˈloː tsuˈzamən
Guten Tag!|ˈɡuːtən taːk
Schön, dich zu sehen!|ʃøːn dɪç tsuː ˈzeːən
Ganz gut, danke.|ɡants ɡuːt ˈdaŋkə
Nicht schlecht.|nɪçt ʃlɛçt
Und dir?|ʊnt diːɐ̯
Ich bin etwas müde.|ɪç bɪn ˈɛtvas ˈmyːdə
Gern geschehen.|ɡɛʁn ɡəˈʃeːən
Es tut mir leid.|ɛs tuːt miːɐ̯ laɪ̯t
Kein Problem.|kaɪ̯n pʁoˈbleːm
Auf Wiedersehen!|aʊ̯f ˈviːdɐˌzeːən
Bis später!|bɪs ˈʃpɛːtɐ
Einen schönen Tag noch!|ˈaɪ̯nən ˈʃøːnən taːk nɔx
Pass auf dich auf!|pas aʊ̯f dɪç aʊ̯f
Guten Morgen, mein Herr.|ˈɡuːtən ˈmɔʁɡən maɪ̯n hɛʁ
Guten Abend, meine Dame.|ˈɡuːtən ˈaːbənt ˈmaɪ̯nə ˈdaːmə
Sehr erfreut.|zeːɐ̯ ɛɐ̯ˈfʁɔʏ̯t
Willkommen in unserem Büro.|vɪlˈkɔmən ɪn ˈʊnzəʁəm byˈʁoː
Danke, dass Sie gekommen sind.|ˈdaŋkə das ziː ɡəˈkɔmən zɪnt
Wie läuft dein Tag?|viː lɔʏ̯ft daɪ̯n taːk
Sehr gut, danke.|zeːɐ̯ ɡuːt ˈdaŋkə
Ich spreche noch nicht so gut.|ɪç ˈʃpʁɛçə nɔx nɪçt zoː ɡuːt
Was bedeutet dieses Wort?|vas bəˈdɔʏ̯tət ˈdiːzəs vɔʁt
Wie schreibt man das?|viː ʃʁaɪ̯pt man das
Ich heiße Anna.|ɪç ˈhaɪ̯sə ˈana
Wie heißt du?|viː haɪ̯st duː
Wie heißen Sie?|viː ˈhaɪ̯sən ziː
Wo wohnst du?|voː voːnst duː
Woher kommst du?|voˈheːɐ̯ kɔmst duː
Ich komme aus Italien.|ɪç ˈkɔmə aʊ̯s iˈtaːli̯ən
Ich wohne in Rom.|ɪç ˈvoːnə ɪn ʁoːm
Ich spreche Englisch.|ɪç ˈʃpʁɛçə ˈɛŋlɪʃ
Ich spreche ein bisschen Französisch.|ɪç ˈʃpʁɛçə aɪ̯n ˈbɪsçən fʁanˈtsøːzɪʃ
Ich bin Student.|ɪç bɪn ʃtuˈdɛnt
Ich bin Studentin.|ɪç bɪn ʃtuˈdɛntɪn
Deutsch|dɔʏ̯tʃ
Deutschland|ˈdɔʏ̯tʃlant
Morgen|ˈmɔʁɡən
Abend|ˈaːbənt
Nacht|naxt
Danke|ˈdaŋkə
Entschuldigung|ɛntˈʃʊldɪɡʊŋ
Wiedersehen|ˈviːdɐˌzeːən
Koffer|ˈkɔfɐ
Name|ˈnaːmə
Flughafen|ˈfluːkˌhaːfən
Familie|faˈmiːli̯ə
Haus|haʊ̯s
heute|ˈhɔʏ̯tə
Euro|ˈɔʏ̯ʁo
Schule|ˈʃuːlə
Straße|ˈʃtʁaːsə
Brot|bʁoːt
Wasser|ˈvasɐ
Milch|mɪlç
Mädchen|ˈmɛːtçən
Apfel|ˈapfəl
eins|aɪ̯ns
zwei|tsvaɪ̯
drei|dʁaɪ̯
vier|fiːɐ̯
fünf|fʏnf
sechs|zɛks
sieben|ˈziːbən
acht|axt
neun|nɔʏ̯n
zehn|tseːn
zwölf|tsvœlf
Die Schwester meines Vaters hat eine Tochter.|diː ˈʃvɛstɐ ˈmaɪ̯nəs ˈfaːtɐs hat ˈaɪ̯nə ˈtɔxtɐ
Die E-Mail ist schon da.|diː ˈiːmeɪ̯l ɪst ʃoːn daː
Kannst du mir eine E-Mail schreiben?|kanst duː miːɐ̯ ˈaɪ̯nə ˈiːmeɪ̯l ˈʃʁaɪ̯bən
Meine Katze braucht eine Kontrolluntersuchung.|ˈmaɪ̯nə ˈkatsə bʁaʊ̯xt ˈaɪ̯nə kɔnˈtʁɔlʊntɐˌzuːxʊŋ
Der Hund hat sich an der Pfote verletzt.|deːɐ̯ hʊnt hat zɪç an dɛɐ̯ ˈpfoːtə fɛɐ̯ˈlɛtst
Braucht mein Haustier eine Impfung?|bʁaʊ̯xt maɪ̯n ˈhaʊ̯sˌtiːɐ̯ ˈaɪ̯nə ˈɪmpfʊŋ
Mailbox|ˈmeɪ̯lˌbɔks
Es könnte später regnen.|ɛs ˈkœntə ˈʃpɛːtɐ ˈʁeːɡnən
Wenn das Wetter besser wird, gehen wir spazieren.|vɛn das ˈvɛtɐ ˈbɛsɐ vɪʁt ˈɡeːən viːɐ̯ ʃpaˈtsiːʁən
Nimm vorsichtshalber einen Regenschirm mit.|nɪm ˈfoːɐ̯zɪçtsˌhalbɐ ˈaɪ̯nən ˈʁeːɡənˌʃɪʁm mɪt
Ermitteln wir die Hauptursache.|ɛɐ̯ˈmɪtəln viːɐ̯ diː ˈhaʊ̯ptˌuːɐ̯zaxə
Wir brauchen eine praktische Lösung.|viːɐ̯ ˈbʁaʊ̯xən ˈaɪ̯nə ˈpʁaktɪʃə ˈløːzʊŋ
Wir haben das Hindernis gemeinsam überwunden.|viːɐ̯ ˈhaːbən das ˈhɪndɐnɪs ɡəˈmaɪ̯nzaːm yːbɐˈvʊndən
Ein zuverlässiges Busnetz verringert Verkehrsstaus.|aɪ̯n ˈtsuːfɛɐ̯ˌlɛsɪɡəs ˈbʊsˌnɛts fɛɐ̯ˈʁɪŋɐt fɛɐ̯ˈkeːɐ̯sˌʃtaʊ̯s
Die Stadt sollte sicheren Radwegen Vorrang geben.|diː ʃtat ˈzɔltə ˈzɪçəʁən ˈʁaːtˌveːɡən ˈfoːɐ̯ʁaŋ ˈɡeːbən
Bezahlbare Fahrpreise erleichtern den Zugang zum öffentlichen Nahverkehr.|bəˈtsaːlbaːʁə ˈfaːɐ̯ˌpʁaɪ̯zə ɛɐ̯ˈlaɪ̯çtɐn deːn ˈtsuːɡaŋ tsʊm ˈœfəntlɪçən ˈnaːfɛɐ̯ˌkeːɐ̯
Die Prognosen beruhen auf Annahmen, die möglicherweise nicht mehr zutreffen.|diː pʁoˈɡnoːzən bəˈʁuːən aʊ̯f ˈanˌnaːmən diː ˈmøːɡlɪçɐˌvaɪ̯zə nɪçt meːɐ̯ ˈtsuːˌtʁɛfən
Szenarioplanung hilft Institutionen, sich auf unvorhergesehene Störungen vorzubereiten.|stseˈnaːʁi̯oˌplaːnʊŋ hɪlft ɪnstɪtuˈtsi̯oːnən zɪç aʊ̯f ʊnfoːɐ̯hɛɐ̯ɡəˈzeːənə ˈʃtøːʁʊŋən ˈfoːɐ̯tsubəˌʁaɪ̯tən
Eine flexible Strategie kann sich an eine Reihe plausibler Entwicklungen anpassen.|ˈaɪ̯nə flɛkˈsiːblə ʃtʁateˈɡiː kan zɪç an ˈaɪ̯nə ˈʁaɪ̯ə plaʊ̯ˈziːblɐ ɛntˈvɪklʊŋən ˈanˌpasən`,
 en:`Hello!|həˈləʊ
Good morning!|ɡʊd ˈmɔːnɪŋ
Good evening!|ɡʊd ˈiːvnɪŋ
Good night!|ɡʊd naɪt
How are you?|haʊ ɑː juː
I am fine, thank you.|aɪ əm faɪn θæŋk juː
Please.|pliːz
Thank you very much.|θæŋk juː ˈveri mʌtʃ
Excuse me.|ɪkˈskjuːz miː
See you tomorrow!|siː juː təˈmɒrəʊ
centre|ˈsentə
water|ˈwɔːtə
schedule|ˈʃedjuːl
teacher|ˈtiːtʃə
family|ˈfæməli
quality|ˈkwɒləti
interpreter|ɪnˈtɜːprɪtə`,
 it:`Ciao!|ˈtʃa.o
Buongiorno!|bwɔnˈdʒorno
Buonasera!|bwɔnaˈsera
Buonanotte!|bwɔnaˈnɔt.te
Come stai?|ˈko.me stai
Sto bene, grazie.|stɔ ˈbɛ.ne ˈɡrat.tsje
Per favore.|per faˈvo.re
Grazie mille.|ˈɡrat.tsje ˈmil.le
Mi scusi.|mi ˈsku.zi
A domani!|a doˈma.ni
acqua|ˈak.kwa
famiglia|faˈmiʎ.ʎa
scuola|ˈskwɔ.la
mangiare|manˈdʒa.re`,
 es:`¡Hola!|ˈola
¡Buenos días!|ˈbwenos ˈdias
¡Buenas tardes!|ˈbwenas ˈtaɾdes
¡Buenas noches!|ˈbwenas ˈnotʃes
¿Cómo estás?|ˈkomo esˈtas
Estoy bien, gracias.|esˈtoi̯ bjen ˈɡɾaθjas
Por favor.|poɾ faˈboɾ
Muchas gracias.|ˈmutʃas ˈɡɾaθjas
Disculpe.|disˈkulpe
Hasta mañana.|ˈasta maˈɲana
centro|ˈθentɾo
agua|ˈaɡwa
familia|faˈmilja
cinco|ˈθinko`,
 pt:`Olá!|oˈla
Bom dia!|bõ ˈdʒiɐ
Boa noite!|ˈboɐ ˈnojtʃi
Boa tarde!|ˈboɐ ˈtaʁdʒi
Como você está?|ˈkomu voˈse esˈta
Estou bem, obrigado.|esˈtow bẽj̃ obɾiˈɡadu
Estou bem, obrigada.|esˈtow bẽj̃ obɾiˈɡadɐ
Por favor.|poʁ faˈvoʁ
Muito obrigado.|ˈmũjtu obɾiˈɡadu
Muito obrigada.|ˈmũjtu obɾiˈɡadɐ
Com licença.|kõ liˈsẽsɐ
Até amanhã!|aˈtɛ amaˈɲɐ̃
Oi!|oj
água|ˈaɡwɐ
ônibus|ˈõnibʊs
escola|esˈkɔlɐ`,
 ru:`Привет!|prʲɪˈvʲet
Доброе утро!|ˈdobrəjə ˈutrə
Добрый вечер!|ˈdobrɨj ˈvʲetɕɪr
Спокойной ночи!|spɐˈkojnəj ˈnotɕɪ
Как дела?|kak dʲɪˈla
Хорошо, спасибо.|xərɐˈʂo spɐˈsʲibə
Пожалуйста.|pɐˈʐalʊstə
Большое спасибо.|bɐlʲˈʂojə spɐˈsʲibə
Извините.|ɪzvʲɪˈnʲitʲɪ
До завтра!|dɐ ˈzaftrə
молоко|məlɐˈko
вода|vɐˈda
семья|sʲɪmʲˈja
школа|ˈʂkolə`,
 zh:`你好！|nǐ hǎo
早上好！|zǎoshang hǎo
晚上好！|wǎnshang hǎo
晚安！|wǎn'ān
你好吗？|nǐ hǎo ma
我很好，谢谢。|wǒ hěn hǎo, xièxie
请。|qǐng
非常感谢。|fēicháng gǎnxiè
打扰一下。|dǎrǎo yíxià
明天见！|míngtiān jiàn
谢谢|xièxie
中国|Zhōngguó
北京|Běijīng
中文|Zhōngwén`,
 ja:`こんにちは！|konnichiwa
おはようございます！|ohayō gozaimasu
こんばんは！|konbanwa
おやすみなさい！|oyasuminasai
お元気ですか？|ogenki desu ka
元気です。ありがとうございます。|genki desu. arigatō gozaimasu.
お願いします。|onegaishimasu
どうもありがとうございます。|dōmo arigatō gozaimasu
すみません。|sumimasen
また明日！|mata ashita
ありがとう|arigatō
日本|Nihon
東京|Tōkyō
学校|gakkō`,
 hi:`नमस्ते!|namaste
सुप्रभात!|suprabhāt
शुभ संध्या!|śubh sandhyā
शुभ रात्रि!|śubh rātri
आप कैसे हैं?|āp kaise haĩ
मैं ठीक हूँ, धन्यवाद।|maĩ ṭhīk hū̃, dhanyavād
कृपया।|kṛpayā
बहुत धन्यवाद।|bahut dhanyavād
माफ़ कीजिए।|māf kījiye
कोई बात नहीं।|koī bāt nahī̃
आपसे मिलकर खुशी हुई।|āpse milkar khuśī huī
धन्यवाद|dhanyavād
पानी|pānī
स्कूल|skūl`,
 ar:`مرحبًا!|marḥaban
صباح الخير!|ṣabāḥ al-khayr
مساء الخير!|masāʾ al-khayr
تصبح على خير!|tuṣbiḥ ʿalā khayr
كيف حالك؟|kayfa ḥāluka
أنا بخير، شكرًا.|anā bi-khayr, shukran
من فضلك.|min faḍlik
شكرًا جزيلًا.|shukran jazīlan
عذرًا.|ʿudhran
إلى اللقاء!|ilā al-liqāʾ
شكرًا|shukran
ماء|māʾ
مدرسة|madrasa
كتاب|kitāb
وأنت؟|wa-anta / wa-anti
أربعة|arbaʿa
خمسة|khamsa
ستة|sitta
سبعة|sabʿa
تسعة|tisʿa
بطة|baṭṭa
رفّ|raff
يستحم|yastaḥimm
يطبخ|yaṭbukh
يقرأ|yaqraʾ
ينظف|yunaẓẓif
أمتعة|amtiʿa
أطعمة مجمّدة|aṭʿima mujammada
معلّم|muʿallim
سبّورة|sabbūra
ممرّض|mumarriḍ
يأكل|yaʾkul
يشرب|yashrab
يركض|yarkuḍ
يكتب|yaktub
يستمع|yastamiʿ
يتحدث|yataḥaddath
أمتعة مفقودة|amtiʿa mafqūda
مئة|miʾa
وأنت، كيف حالك؟|wa-anta, kayfa ḥāluka?
سلّم لي على عائلتك.|sallim lī ʿalā ʿāʾilatik
تشرفت بلقائك.|tasharraftu bi-liqāʾik
أتحدث الإنجليزية.|ataḥaddathu al-inglīziyya
أتعلم لغة.|ataʿallamu lugha
أود أن أعرّف بنفسي.|awaddu an uʿarrifa bi-nafsī
نشأت في إسبانيا.|nashaʾtu fī isbāniyā
أتحدث قليلًا من الفرنسية.|ataḥaddathu qalīlan min al-faransiyya
هل يمكنك التحدث ببطء أكثر؟|hal yumkinuka at-taḥadduth bi-buṭʾ akthar?
ماذا تحب أن تفعل؟|mādhā tuḥibbu an tafʿal?
هل تود أن نلتقي مرة أخرى؟|hal tawaddu an naltaqiya marratan ukhrā?
سعدت بلقائك.|saʿidtu bi-liqāʾik
لا أتحدث جيدًا بعد.|lā ataḥaddathu jayyidan baʿd
خمسة وعشرون|khamsa wa-ʿishrūn
ستة وثلاثون|sitta wa-thalāthūn
سبعة وأربعون|sabʿa wa-arbaʿūn
تسعة وستون|tisʿa wa-sittūn
أربعة وتسعون|arbaʿa wa-tisʿūn
مئة ألف|miʾat alf
سعره خمسة وعشرون يورو.|siʿruhu khamsa wa-ʿishrūna yūrū
أخ لأب|akh li-ab
ابن أخي يذهب إلى المدرسة.|ibn akhī yadhhabu ilā al-madrasa
تتحرك السلحفاة ببطء.|tataḥarraku as-sulaḥfāh bi-buṭʾ
تسبح السمكة في الماء.|tasbaḥu as-samaka fī al-māʾ
هل تحب السلطة؟|hal tuḥibbu as-salaṭa?
يوجد جبن في الثلاجة.|yūjadu jubn fī ath-thallāja
ماذا تريد أن تأكل؟|mādhā turīdu an taʾkul?
أرتب سريري كل صباح.|urattibu sarīrī kulla ṣabāḥ
أعزف على الغيتار بعد المدرسة.|aʿzifu ʿalā al-ghītār baʿda al-madrasa
ماذا تفعل في وقت فراغك؟|mādhā tafʿalu fī waqt farāghik?
لنذهب في نزهة.|linadhhab fī nuzha
يبدأ اليوم مبكرًا.|yabdaʾu al-yawm mubakkiran
تستمر الدورة شهرًا.|tastamirru ad-dawra shahran
سأذهب للسباحة بعد الظهر.|sa-adhhabu li-s-sibāḥa baʿda aẓ-ẓuhr
يرن منبهي في السابعة.|yarinnu munabbihī fī as-sābiʿa
الساعة متقدمة خمس دقائق.|as-sāʿa mutaqaddima khamsa daqāʾiq
ماذا ستفعل الأسبوع المقبل؟|mādhā satafʿalu al-usbūʿ al-muqbil?
هل ستمر بنا بعد ظهر اليوم؟|hal satamurru binā baʿda ẓuhri al-yawm?`
 };
 const corrected=Object.fromEntries(Object.entries(edits).map(([code,rows])=>[code,new Map(rows.split('\n').map(row=>{const [text,value]=row.split('|');return [key(text),value]}))]));
 const romanKind={ja:'Rōmaji',zh:'Pinyin',ar:'Romanization',hi:'Romanization'};
 const more258=typeof Pronunciation258!=='undefined'?Pronunciation258:typeof module!=='undefined'&&module.exports?require('./pronunciation258.js'):{};
 const supplemental258=Object.fromEntries(Object.entries(more258).map(([code,rows])=>[code,new Map(rows.split('\n').map(row=>{const [text,value]=row.split('|');return [key(text),value]}))]));
 const indexes=new WeakMap();
 function rawFor(data,text){
  if(!data)return '';
  if(Object.hasOwn(data,text))return data[text];
  if(!indexes.has(data)){
   const idx=new Map();for(const [word,value] of Object.entries(data)){const k=key(word);if(!idx.has(k))idx.set(k,value);else if(idx.get(k)!==value)idx.set(k,'')}
   indexes.set(data,idx);
  }
  return indexes.get(data).get(key(text))||'';
 }
 function invalidate(data){if(data)indexes.delete(data)}
 const vowels='aeiouyɑɒæɐəɚɜɝɛɞɘɨɪʊʌɔœøɵʏɤɯɶɐ';
 const vowel=c=>!!c&&vowels.includes(c);
 // The legacy generator often put stress directly before the vowel. Move it to the
 // start of an initial syllable; for medial syllables preserve explicit boundaries
 // and move only the final onset unit (or a clear permitted cluster).
 const onsets={de:['ʃpʁ','ʃtʁ','ʃp','ʃt','tʃ','ts','pf','kv','kʁ','ɡʁ','bʁ','pʁ','dʁ','tʁ','fʁ','bl','pl','ɡl','kl','fl'],en:['stɹ','spɹ','skɹ','spl','skw','tʃ','dʒ','tɹ','dɹ','pɹ','bɹ','kɹ','ɡɹ','fɹ','θɹ','ʃɹ','pl','bl','kl','ɡl','fl','sp','st','sk','sw','kw'],it:['str','spr','skr','tʃ','dʒ','ts','dz','pr','br','tr','dr','kr','ɡr','fr','pl','bl','kl','ɡl','fl','sp','st','sk','kw','ɡw'],es:['tʃ','pr','br','tr','dr','kr','ɡr','fr','pɾ','bɾ','tɾ','dɾ','kɾ','ɡɾ','fɾ','pl','bl','kl','ɡl','fl'],pt:['tʃ','dʒ','pɾ','bɾ','tɾ','dɾ','kɾ','ɡɾ','fɾ','pl','bl','kl','ɡl','fl']};
 function stress(word,code){
  const a=Array.from(word);for(let i=0;i<a.length;i++){
   if(!['ˈ','ˌ'].includes(a[i])||!vowel(a[i+1]||'')||i===0)continue;
   let j=i-1;while(j>=0&&!vowel(a[j])&&!/[.ˈˌ\s]/u.test(a[j]))j--;
   // Vowel diacritics/length are part of the preceding nucleus, not the onset.
   let start=j+1;while(start<i&&/[\p{M}ːˑ]/u.test(a[start]))start++;
   if(start===i)continue;
   if(j>=0&&a[j]!=='.'&&a[j]!=='ˈ'&&a[j]!=='ˌ'){
    const cluster=a.slice(start,i).join('');const suffix=(onsets[code]||[]).find(x=>cluster.endsWith(x));
    if(suffix)start=i-Array.from(suffix).length;
    else{start=i-1;while(start>j+1&&/[\p{M}ʲʰʷˠˤː]/u.test(a[start]))start--;}
   }
   if(start<i){const mark=a.splice(i,1)[0];a.splice(start,0,mark)}
  }return a.join('')
 }
 function ipa(raw,code){
  let s=String(raw??'').normalize('NFD').trim().replace(/^\/+|\/+$/g,'').replace(/^\[|\]$/g,'').replace(/["^]/g,'').replace(/\s+/gu,' ').trim();
  if(!s)return '';
  if(code==='fr')s=s.replace(/[ˈˌ-]/g,'').replace(/y(?=i)/g,'ɥ');
  if(code==='de')s=s.replace(/ɔø/g,'ɔʏ').replace(/[ɾr]/g,'ʁ').replace(/ɜ/g,'ɐ').replace(/ɑ/g,'a');
  if(code==='it')s=s.replace(/ɪ/g,'i').replace(/ʊ/g,'u').replace(/ɾ/g,'r');
  if(code==='es')s=s.replace(/[β]/g,'b').replace(/ð/g,'d').replace(/ɣ/g,'ɡ').replace(/ɪ/g,'i').replace(/ʊ/g,'u').replace(/ɛ/g,'e');
  if(code==='ru')s=s.replace(/ɭ/g,'l').replace(/\by\b/g,'ɨ').replace(/y/g,'ɨ');
  // Apply stress repair only to approximate legacy values; edits already use correct positions.
  if(code!=='fr')s=s.split(' ').map(w=>stress(w,code)).join(' ');
  return s.replace(/\s+/gu,' ').trim().normalize('NFC');
 }
 function roman(raw,code){
  let s=String(raw??'').normalize('NFC').trim().replace(/^[\/\[]+|[\/\]]+$/g,'').replace(/[。！？！，、（）・〜～]/g,x=>({'。':'.','！':'!','？':'?','，':',','、':',','（':'(','）':')','・':' ','〜':'~','～':'~'})[x]).replace(/\s+([,.!?;:])/g,'$1').replace(/\s+/g,' ');
  // Reject script leaks and unsupported engine placeholders rather than guessing a reading.
  if(!s||/[^\p{Script=Latin}\p{M}0-9\s.,!?;:'’ʿʾʼ~\-()]/u.test(s))return '';
  return s;
 }
 function validIpa(s){s=String(s??'').normalize('NFD');return !!s&&/[aeiouyɑɒæɐəɚɜɝɛɞɘɨɪʊʌɔœøɵʏɤɯɶ]/u.test(s)&&/^[\p{Script=Latin}\p{M}ʔʕʰʲʷˠˤˈˌːˑθχβ.‿͡\s-]+$/u.test(s)&&!/[0-9]/u.test(s)}
 function lookup(code,text,raw='',options={}){
  const hit=corrected[code]?.get(key(text));
  if(hit)return {value:hit,kind:romanKind[code]||'IPA',approx:false,locale:code==='pt'?'pt-BR':null};
  const draft=supplemental258[code]?.get(key(text));
  if(draft&&(romanKind[code]?roman(draft,code):validIpa(draft)))return {value:draft,kind:romanKind[code]||'IPA',approx:true,locale:code==='pt'?'pt-PT':code==='en'?'en-GB':null};
  // Explicit native-script reading aids are romanizations, never silently presented as IPA.
  if(options.roman){const value=roman(options.roman,code);if(value)return {value,kind:romanKind[code]||'Romanization',approx:true,locale:null}}
  if(code==='ja'||code==='zh'){
   const value=roman(raw,code);return value?{value,kind:romanKind[code],approx:true,locale:null}:null;
  }
  const value=options.authored?String(raw??'').trim().replace(/^\/+|\/+$/g,''):ipa(raw,code);if(!validIpa(value))return null;
  if(code==='ar'&&value.split(/\s+/).some(word=>word.replace(/[ˈˌː.\p{M}]/gu,'').length>1&&!Array.from(word.normalize('NFD')).some(vowel)))return null;
  // The old pt files use European pronunciation despite pt-BR audio. Do not pass off
  // this separate variant as Brazilian. It is visibly labeled and remains an estimate.
  return {value,kind:'IPA',approx:true,locale:code==='pt'?(options.locale||'pt-PT'):null};
 }
 const approxLabels={en:'Approximate pronunciation (not yet independently checked)',it:'Pronuncia approssimativa (da verificare)',ru:'Приблизительное произношение (требуется проверка)',es:'Pronunciación aproximada (pendiente de revisión)',fr:'Prononciation approximative (à vérifier)',de:'Ungefähre Aussprache (noch zu prüfen)',pt:'Pronúncia aproximada (a verificar)',zh:'近似发音（待核对）',ja:'発音の目安（要確認）',hi:'अनुमानित उच्चारण (जाँच बाकी है)',ar:'نطق تقريبي (بحاجة إلى المراجعة)'};
 const romanLabels={en:'Romanization',it:'Traslitterazione',ru:'Романизация',es:'Romanización',fr:'Romanisation',de:'Umschrift',pt:'Romanização',zh:'罗马字转写',ja:'ローマ字表記',hi:'रोमन लिप्यंतरण',ar:'النقل بالحروف اللاتينية'};
 function kindLabel(entry,base='en'){return entry.kind==='Romanization'?(romanLabels[base]||romanLabels.en):entry.kind==='Pinyin'&&base==='zh'?'拼音':entry.kind==='Rōmaji'&&base==='ja'?'ローマ字':entry.kind}
 function format(entry,base='en'){if(!entry)return '';return (entry.approx?'≈ ':'')+(entry.kind==='IPA'?'/'+entry.value+'/':entry.value+' · '+kindLabel(entry,base))+(entry.locale?' · '+entry.locale:'')}
 function label(entry,base){if(!entry)return '';return kindLabel(entry,base)+(entry.locale?' · '+entry.locale:'')+(entry.approx?' · '+(approxLabels[base]||approxLabels.en):'')}
 return {lookup,format,label,validIpa,corrected,ipa,roman,rawFor,invalidate};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Pronunciation256;
