/* French A2: aligned original translations for all 24 added A2 topics. */
const frenchA2=`
schedules|Tu es libre demain ?|Quelle heure te convient ?|Retrouvons-nous à six heures.|Je suis en retard.|Peut-on reporter ?|On se retrouve là-bas.|J’ai d’autres projets.|Ça me convient.|On réserve une table ?|Je te tiendrai au courant.
directions|Passe devant la banque.|Traverse la rue.|Aux feux de circulation.|Du côté opposé.|C’est juste au coin de la rue.|Prends la deuxième rue à gauche.|Combien de temps faut-il ?|Je crois que je me suis perdu(e).|Est-ce accessible à pied ?|Pouvez-vous m’indiquer la direction ?
doctor|rendez-vous|mal de tête|mal de gorge|fièvre|toux|Je ne me sens pas bien.|Ça a commencé hier.|J’ai mal à la tête.|Où avez-vous mal ?|Je dois voir un médecin.
pharmacy|ordonnance|médicament|bandage|thermomètre|allergie|Est-ce disponible sans ordonnance ?|Avez-vous un thermomètre ?|Je suis allergique à cela.|Pourriez-vous m’expliquer la notice ?|Je demanderai à mon médecin.
banking|compte bancaire|distributeur automatique|espèces|reçu|virement|Je dois retirer de l’argent.|Y a-t-il une banque à proximité ?|Puis-je payer par carte ?|Quels sont les frais ?|J’ai perdu ma carte.
postoffice|colis|enveloppe|timbre|adresse|numéro de suivi|Je voudrais envoyer ce colis.|Combien coûtera la livraison ?|Quand arrivera-t-il ?|Est-il assuré ?|Signez ici, s’il vous plaît.
renting|loyer|propriétaire|dépôt de garantie|meublé|charges|L’appartement est-il disponible ?|Quel est le loyer mensuel ?|Les charges sont-elles comprises ?|Puis-je visiter l’appartement ?|Je cherche un endroit calme.
housework|faire la vaisselle|faire la lessive|balayer le sol|passer l’aspirateur|sortir les poubelles|faire le lit|ranger la chambre|arroser les plantes|Pourrais-tu m’aider à nettoyer ?|J’ai déjà fait la lessive.
cooking|couper en tranches|hacher|faire bouillir|faire frire|cuire au four|remuer|ajouter une pincée de sel|éplucher les pommes de terre|Faites cuire dix minutes.|Servez chaud.
supermarket|panier|chariot|caisse|produits laitiers|produits surgelés|Où puis-je trouver le riz ?|C’est en promotion ?|Je voudrais un kilo de pommes.|Vous avez besoin d’un sac ?|Gardez le ticket de caisse.
clothing|cabine d’essayage|manche|ceinture|écharpe|robe|C’est trop serré.|C’est trop long.|Est-ce que ça existe en noir ?|Ça me va parfaitement.|Je le prends.
publictransport|quai|horaires|aller simple|abonnement|retard|De quel quai part-il ?|Ce bus s’arrête-t-il au centre-ville ?|Je dois changer de train.|Le prochain train est dans dix minutes.|J’ai raté mon arrêt.
weekend|faire de la randonnée|visiter un musée|faire un pique-nique|rester à la maison|sortir avec des amis|Qu’est-ce que tu fais ce week-end ?|Je compte me détendre.|Tu aimerais venir ?|Il devrait faire beau.|Décidons plus tard.
cinema|comédie|documentaire|écran|sous-titres|spectacle|Qu’est-ce qui passe ce soir ?|Deux places, s’il vous plaît.|Le film commence à neuf heures.|Je préfère les comédies.|Le film t’a plu ?
online|site web|moteur de recherche|télécharger|mettre en ligne|pièce jointe|Je n’arrive pas à me connecter.|J’ai oublié mon mot de passe.|La connexion est lente.|Envoie-moi le lien.|J’ai joint le fichier.
party|anniversaire|cadeau|invitation|invités|gâteau|Joyeux anniversaire !|Félicitations !|Merci de m’avoir invité(e).|Puis-je amener un ami ?|Nous avons passé un excellent moment.
museum|exposition|musée|tableau|sculpture|prix d’entrée|À quelle heure ça ouvre ?|Les photos sont-elles autorisées ?|Proposez-vous des visites guidées ?|Je voudrais acheter un billet.|Ce tableau est magnifique.
emergency|Au secours !|J’ai besoin d’aide.|J’ai perdu mon sac.|Mon téléphone ne fonctionne pas.|Pourriez-vous appeler un taxi ?|Où se trouve le commissariat le plus proche ?|Je ne comprends pas.|Pourriez-vous parler plus lentement ?|Pourriez-vous répéter ?|Merci pour votre aide.
education|devoirs|examen|note|notes de cours|matière|Je prépare un examen.|Je trouve les maths difficiles.|Peux-tu réexpliquer cela ?|J’ai besoin de plus de pratique.|J’ai réussi le test.
friends|se retrouver|discuter|se faire des amis|garder le contact|faire connaissance|On prend un café ?|Avec plaisir.|Une autre fois, peut-être.|Ça m’a fait plaisir de te voir.|Gardons le contact.
vacation|plage|visites touristiques|guide touristique|souvenir|crème solaire|Nous restons une semaine.|Où peut-on louer un vélo ?|Je voudrais découvrir la ville.|Nous avons pris beaucoup de photos.|C’étaient des vacances reposantes.
petsvet|vétérinaire|vaccination|caisse de transport|nourriture pour animaux|bilan de santé|Mon chien ne veut pas manger.|Mon chat semble fatigué.|Je voudrais prendre rendez-vous.|Mon animal a-t-il besoin d’un bilan ?|J’ai les papiers de mon animal.
makingcalls|Pourrais-je parler à Anna ?|Qui est à l’appareil ?|Ne quittez pas, s’il vous plaît.|Elle n’est pas disponible pour le moment.|Puis-je laisser un message ?|Je rappellerai plus tard.|La ligne est occupée.|Je crois que vous vous êtes trompé de numéro.|Je vous entends mal.|Merci de votre appel.
weatherplans|prévisions météo|éclaircies|fortes pluies|canicule|parapluie|Il pourrait pleuvoir plus tard.|Prends un parapluie.|Il fait de plus en plus froid.|Nous irons s’il fait beau.|Changeons nos projets.
`;
for(const row of frenchA2.trim().split('\n')){const [id,...fr]=row.split('|');const c=COURSE.find(c=>c.id===id);if(!c||fr.length!==c.items.length)throw Error('French A2 alignment '+id);c.items.forEach((i,j)=>i.text.fr=fr[j])}
const extraShopping=`
🛒|shopping trolley|carrello|тележка|carrito|chariot|Einkaufswagen|carrinho|购物车|عربة تسوق|खरीदारी की गाड़ी
👛|wallet|portafoglio|кошелёк|cartera|portefeuille|Geldbeutel|carteira|钱包|محفظة|बटुआ
🧥|jacket|giacca|куртка|chaqueta|veste|Jacke|casaco|夹克|سترة|जैकेट
🧣|scarf|sciarpa|шарф|bufanda|écharpe|Schal|cachecol|围巾|وشاح|स्कार्फ़
👟|trainers|scarpe da ginnastica|кроссовки|zapatillas|baskets|Turnschuhe|ténis|运动鞋|حذاء رياضي|स्पोर्ट्स जूते
💳|Can I pay by card?|Posso pagare con la carta?|Могу оплатить картой?|¿Puedo pagar con tarjeta?|Puis-je payer par carte ?|Kann ich mit Karte bezahlen?|Posso pagar com cartão?|可以刷卡吗？|هل يمكنني الدفع بالبطاقة؟|क्या मैं कार्ड से भुगतान कर सकता हूँ?
🚪|Where is the fitting room?|Dov’è il camerino?|Где примерочная?|¿Dónde está el probador?|Où est la cabine d’essayage ?|Wo ist die Umkleidekabine?|Onde fica o provador?|试衣间在哪里？|أين غرفة القياس؟|ट्रायल रूम कहाँ है?
🪞|It fits perfectly.|Mi sta perfettamente.|Сидит идеально.|Me queda perfecto.|Ça me va parfaitement.|Es passt perfekt.|Fica perfeito em mim.|非常合身。|إنه يناسبني تمامًا.|यह बिल्कुल ठीक बैठता है।
🔵|Do you have it in blue?|Ce l’avete in blu?|Есть в синем цвете?|¿Lo tiene en azul?|Vous l’avez en bleu ?|Haben Sie es in Blau?|Tem em azul?|有蓝色的吗？|هل لديك منه باللون الأزرق؟|क्या यह नीले रंग में है?
💰|That is too expensive.|È troppo caro.|Это слишком дорого.|Es demasiado caro.|C’est trop cher.|Das ist zu teuer.|É caro demais.|太贵了。|هذا غالٍ جدًا.|यह बहुत महँगा है।
🧾|Could I have the receipt, please?|Potrei avere lo scontrino, per favore?|Можно чек, пожалуйста?|¿Me da el recibo, por favor?|Je pourrais avoir le ticket de caisse, s’il vous plaît ?|Könnte ich bitte den Kassenbon haben?|Posso receber o recibo, por favor?|请给我小票好吗？|هل يمكنني الحصول على الإيصال من فضلك؟|कृपया रसीद दे सकते हैं?
🎁|I’ll take it.|Lo prendo.|Я это беру.|Me lo llevo.|Je le prends.|Ich nehme es.|Vou levar.|我买这个。|سآخذه.|मैं इसे लेता हूँ।
`;
const shopping=COURSE.find(c=>c.id==='shopping');
for(const row of extraShopping.trim().split('\n')){const [icon,...values]=row.split('|');if(values.length!==LANGS.length)throw Error('Shopping alignment');shopping.items.push({id:'shopping-'+shopping.items.length,icon,text:Object.fromEntries(LANGS.map((l,i)=>[l[0],values[i]]))})}
/* Finish the original short A2 lessons to at least 10 cards across all ten languages. */
const extraA2=`
airport|🛂|Where is passport control?|Dov’è il controllo passaporti?|Где паспортный контроль?|¿Dónde está el control de pasaportes?|Où est le contrôle des passeports ?|Wo ist die Passkontrolle?|Onde fica o controlo de passaportes?|护照检查在哪里？|أين مراقبة جوازات السفر؟|पासपोर्ट नियंत्रण कहाँ है?
airport|🧳|My luggage hasn’t arrived.|Il mio bagaglio non è arrivato.|Мой багаж не прибыл.|Mi equipaje no ha llegado.|Mes bagages ne sont pas arrivés.|Mein Gepäck ist nicht angekommen.|A minha bagagem não chegou.|我的行李还没到。|لم تصل أمتعتي.|मेरा सामान नहीं आया है।
travel|↔️|Is it far from here?|È lontano da qui?|Это далеко отсюда?|¿Está lejos de aquí?|C’est loin d’ici ?|Ist es weit von hier?|É longe daqui?|离这里远吗？|هل هو بعيد من هنا؟|क्या यह यहाँ से दूर है?
travel|🚉|I’m looking for the train station.|Cerco la stazione ferroviaria.|Я ищу железнодорожный вокзал.|Busco la estación de tren.|Je cherche la gare.|Ich suche den Bahnhof.|Estou à procura da estação de comboios.|我在找火车站。|أبحث عن محطة القطار.|मैं रेलवे स्टेशन ढूँढ रहा हूँ।
restaurant|🍽️|What do you recommend?|Che cosa mi consiglia?|Что вы рекомендуете?|¿Qué recomienda?|Que recommandez-vous ?|Was empfehlen Sie?|O que recomenda?|您推荐什么？|بماذا تنصحني؟|आप क्या सुझाते हैं?
restaurant|🥗|I’d like a salad, please.|Vorrei un’insalata, per favore.|Мне салат, пожалуйста.|Quisiera una ensalada, por favor.|Je voudrais une salade, s’il vous plaît.|Ich hätte gern einen Salat, bitte.|Queria uma salada, por favor.|我想要一份沙拉，谢谢。|أريد سلطة من فضلك.|मुझे एक सलाद चाहिए, कृपया।
routine|⏰|I usually wake up at seven.|Di solito mi sveglio alle sette.|Я обычно просыпаюсь в семь.|Normalmente me despierto a las siete.|Je me réveille généralement à sept heures.|Normalerweise wache ich um sieben auf.|Normalmente acordo às sete.|我通常七点起床。|عادةً أستيقظ في السابعة.|मैं आमतौर पर सात बजे उठता हूँ।
routine|🪥|I brush my teeth after breakfast.|Mi lavo i denti dopo colazione.|Я чищу зубы после завтрака.|Me cepillo los dientes después de desayunar.|Je me brosse les dents après le petit-déjeuner.|Ich putze mir nach dem Frühstück die Zähne.|Escovo os dentes depois do pequeno-almoço.|我早餐后刷牙。|أنظف أسناني بعد الإفطار.|मैं नाश्ते के बाद दाँत साफ करता हूँ।
routine|🚶|I walk to work.|Vado al lavoro a piedi.|Я хожу на работу пешком.|Voy al trabajo a pie.|Je vais au travail à pied.|Ich gehe zu Fuß zur Arbeit.|Vou a pé para o trabalho.|我步行去上班。|أذهب إلى العمل سيرًا على الأقدام.|मैं पैदल काम पर जाता हूँ।
routine|📖|I read before going to bed.|Leggo prima di andare a letto.|Я читаю перед сном.|Leo antes de acostarme.|Je lis avant de me coucher.|Ich lese vor dem Schlafengehen.|Leio antes de me deitar.|我睡觉前看书。|أقرأ قبل النوم.|मैं सोने से पहले पढ़ता हूँ।
hotel|🛎️|I have a reservation.|Ho una prenotazione.|У меня есть бронь.|Tengo una reserva.|J’ai une réservation.|Ich habe eine Reservierung.|Tenho uma reserva.|我有预订。|لدي حجز.|मेरे पास आरक्षण है।
hotel|🛏️|Can I have an extra pillow?|Posso avere un altro cuscino?|Можно дополнительную подушку?|¿Me puede dar otra almohada?|Puis-je avoir un oreiller supplémentaire ?|Kann ich ein zusätzliches Kissen bekommen?|Posso ter uma almofada extra?|可以再给我一个枕头吗？|هل يمكنني الحصول على وسادة إضافية؟|क्या मुझे एक अतिरिक्त तकिया मिल सकता है?
hotel|📶|What is the Wi-Fi password?|Qual è la password del Wi-Fi?|Какой пароль от Wi-Fi?|¿Cuál es la contraseña del wifi?|Quel est le mot de passe du Wi-Fi ?|Wie lautet das WLAN-Passwort?|Qual é a palavra-passe do Wi-Fi?|无线网络密码是什么？|ما كلمة مرور الواي فاي؟|वाई-फ़ाई का पासवर्ड क्या है?
hotel|🕛|What time is check-out?|A che ora è il check-out?|Во сколько нужно выехать?|¿A qué hora es la salida?|À quelle heure faut-il libérer la chambre ?|Wann muss ich auschecken?|A que horas é o check-out?|退房时间是几点？|متى موعد تسجيل المغادرة؟|चेक-आउट कितने बजे है?
`;
for(const row of extraA2.trim().split('\n')){const [id,icon,...values]=row.split('|');const c=COURSE.find(c=>c.id===id);if(!c||values.length!==LANGS.length)throw Error('A2 addition alignment '+id);c.items.push({id:id+'-'+c.items.length,icon,text:Object.fromEntries(LANGS.map((l,i)=>[l[0],values[i]]))})}
