/* GoEasy • Story studio. Uses the current profile, translations and audio engine. */
const Studio24=(()=>{
const labels={
 en:['Stories','Transcript','Listen first','Which did you hear?','Grammar','True','False','Back to the story','Review mistakes'],
 ru:['Истории','Текст и произношение','Сначала послушай','Что прозвучало?','Грамматика','Верно','Неверно','К истории','Разбор ошибок'],
 it:['Storie','Trascrizione','Ascolta prima','Che cosa hai sentito?','Grammatica','Vero','Falso','Alla storia','Ripassa gli errori'],
 es:['Historias','Transcripción','Escucha primero','¿Qué has oído?','Gramática','Verdadero','Falso','Volver al texto','Revisar errores'],
 fr:['Histoires','Transcription','Écoute d’abord','Qu’as-tu entendu ?','Grammaire','Vrai','Faux','Retour au texte','Revoir les erreurs'],
 de:['Geschichten','Transkript','Erst zuhören','Was hast du gehört?','Grammatik','Richtig','Falsch','Zum Text','Fehler üben'],
 pt:['Histórias','Transcrição','Ouça primeiro','O que você ouviu?','Gramática','Verdadeiro','Falso','Voltar ao texto','Rever erros'],
 zh:['故事','原文','先听','你听到了什么？','语法','正确','错误','返回原文','复习错题'],
 ja:['物語','スクリプト','まず聞く','何が聞こえましたか？','文法','正しい','誤り','本文へ','復習'],
 hi:['कहानियाँ','पाठ','पहले सुनें','आपने क्या सुना?','व्याकरण','सही','गलत','पाठ पर वापस','गलतियाँ दोहराएँ'],
 ar:['قصص','النص','استمع أولاً','ماذا سمعت؟','القواعد','صحيح','خطأ','إلى النص','مراجعة الأخطاء']};
const L=n=>(labels[state.base]||labels.en)[n],say=(en,ru,it)=>state.base==='ru'?ru:state.base==='it'?it:en;
const sound=(s,c=state.target)=>typeof sounds24==='undefined'?'':sounds24[c]?.[s]||sounds24[c]?.[s.toLowerCase()]||'';
function ipa(s,c=state.target){
 const p=sound(s,c)||(c==='en'?s.match(/[a-z]+(?:['’][a-z]+)*/gi)?.map(w=>sound(w,c)).filter(Boolean).join(' '):'');
 return p?'<span class="ipa24" dir="ltr">'+(['zh','ja'].includes(c)?esc(p):'/'+esc(p)+'/')+'</span>':''
}
const btn=(a,t,cl='secondary')=>'<button class="'+cl+'" onclick="Studio24.'+a+'">'+t+'</button>';
const oldBasics=showBasics;
showBasics=function(...args){oldBasics(...args);if(basicMode==='numbers')app.querySelectorAll('.basic-tile span').forEach(el=>el.insertAdjacentHTML('afterend',ipa(el.textContent)))};
const oldStudy=showStudy,oldFlip=showLabFlip,oldDict=drawWords;
showStudy=function(){oldStudy();app.querySelector('.phrase')?.insertAdjacentHTML('afterend',ipa(t(studyDeck[studyIndex])))};
showLabFlip=function(){oldFlip();if(!labFlipped)app.querySelector('.flip-card strong')?.insertAdjacentHTML('afterend',ipa(t(labDeck[labIndex])))};
drawWords=function(...args){oldDict(...args);app.querySelectorAll('#wordList strong').forEach(el=>el.insertAdjacentHTML('afterend',ipa(el.textContent)))};
const previousChoice=audio19Choice;
audio19Choice=function(code){const v=previousChoice(code);return code==='en'&&!state.voiceChoices?.en?matchingVoices('en').find(x=>audio19Locale(x.lang)==='en-gb')||v:v};
let course,episode=-1,book,passage,words,questions,position,mode,review,locked,returnPage,stamp;
const english=()=>state.target==='en';
const specials={hotel:[0,1,2,3],travel:[4,5,6,7],breakfast:[0,3],animals:[1],food:[3,7],publictransport:[4,5],weather:[6],restaurant:[7],time:[4],'v14-train-station':[4,5],vacation:[6,7],transport:[5],weatherplans:[6],petscare:[1],furniture:[2],numbers:[3,7],travelproblems:[4]};
const idFor=(id,n)=>[state.base,state.target,n<0?id:'case'+n].join(':');
function entry(c){
 const one=n=>{let s=state.studio24?.[idFor(c.id,n)];return btn('open('+n+')',(s?.finished?'✓ ':n<0?'🎧 ':'🐾 ')+(n<0?(english()?L(0):l('listen'))+' · '+l('practice'):cases24[n][0])+' →',n<0?'secondary':'ghost')};
 return '<div class="entrance24">'+one(-1)+'</div>'
}
const pathOld=showPath;
showPath=function(id,p=0){pathOld(id,p);const c=findTopic(id);if(!c)return;course=c;returnPage=p;app.querySelector('.path-rows')?.insertAdjacentHTML('beforebegin',entry(c))};
const detailOld=showLessonDetail;
showLessonDetail=function(){detailOld();let c=findTopic(active?.parentId||active?.id);if(c){course=c;returnPage=pathPage;app.querySelector('.lesson-shell')?.insertAdjacentHTML('beforeend',entry(c))}};
const checks={"greetings": ["What does Dot point at?", "The moon", "The sun", "!Pip gets the time of day right at first.", "His watch", "What does Pip ask about at the end?", "Dinner", "Breakfast", "School"], "introductions": ["Who waves?", "A little girl", "A teacher", "May and Ben are in the same family."], "numbers": ["How many stamps do I use?", "Four", "Three", "!All the stamps are for postcards."], "family": ["Who is Sue’s sister?", "My mum", "My daughter", "!Sue is my grandmother."], "animals": ["What can I see?", "A tail", "A nose", "The animal makes a sound."], "food": ["What is missing?", "Cheese", "Milk", "!The fridge is empty."], "colors": ["What colour does Pip add?", "Blue", "Yellow", "Two colours go into the pot."], "home": ["How many beds are there?", "One", "Two", "!Each bedroom has a bed."], "hobbies": ["Where do I go on Fridays?", "To the river", "To school", "I use a pencil for my hobby."], "outdoors": ["What do we take to eat?", "Sandwiches", "Apples", "!The weather stays dry."], "time": ["When does school start?", "8:45", "8:15", "At 8:30 I still have time."], "airport": ["Where am I?", "London", "Paris", "!My bag is in the same city as me."], "travel": ["When can we go home?", "On Sunday", "On Saturday night", "We cannot catch another bus that night."], "restaurant": ["What does the waiter bring?", "A menu", "The bill", "!The customers want to order their first meal."], "shopping": ["What is too long?", "The sleeves", "The scarf", "The coat is too big."], "routine": ["What happens first?", "The cat gets food", "I make coffee", "!Coffee comes first."], "hotel": ["When does the phone ring?", "At midnight", "At noon", "A call comes from a room with no registered guest."], "experiences": ["How many trips to Scotland have I made?", "Two", "Three", "!I tried a different kind of transport on my second trip.", "One", "What do I miss on my second trip?", "Talking to the woman", "The view of the sea", "My seat by the window"], "work": ["When do I arrive?", "8:50", "9:10", "I get there before work starts."], "health": ["What hurts?", "My throat", "My hand", "!Talking is easy for me today."], "opinions": ["Who dislikes the ending?", "Jo", "The speaker", "The two people have different opinions."], "negotiation": ["What is the first asking price?", "£90", "£70", "!The buyer pays the full asking price."], "critical": ["What makes Marta suspicious?", "Repeated wording", "Different prices", "Marta wants a second source of information."], "formal": ["Who will read the application?", "An unknown person", "A close friend", "!The writer knows the reader’s job title."], "school": ["What did I leave at home?", "A pen", "A board", "I need something to write with."], "body": ["What do I wear on my finger?", "A ring", "A watch", "!I wear my watch on my foot."], "jobs": ["What does Sam drive?", "A bus", "A taxi", "Sam’s wife works with numbers."], "fruit": ["What colour is the fruit?", "Yellow", "Red", "!The fruit tastes sweet."], "weather": ["What hits the window?", "Rain", "Leaves", "I need something to stay dry."], "transport": ["How many wheels are there?", "Two", "Four", "!I need petrol for my trip."], "town": ["What do I need to buy?", "A stamp", "A book", "The bank is near the post office."], "actions": ["Where do I start?", "Page one", "The last page", "!The book stays closed."], "feelings": ["What is missing?", "My keys", "My ticket", "I have little time to look."], "breakfast": ["How many eggs do I use?", "Two", "Three", "!I make this dish without milk."], "furniture": ["How many places are there to sit?", "Four", "Two", "The food is ready."], "directionsbasic": ["What do I walk past?", "A bank", "A school", "!I need to turn left."], "shapes": ["How many sides are there?", "Three", "Four", "The shape has no curved sides."], "countries": ["Which city is on the card?", "Paris", "Madrid", "!The picture shows a beach."], "sports": ["What do both players have?", "Rackets", "Bats", "A net separates the players."], "bathroom": ["Where is the towel?", "On the floor", "On a chair", "!The mirror is dry."], "calendar": ["What day is tomorrow?", "Saturday", "Sunday", "The weekend starts tomorrow."], "phone": ["How much power is left?", "1%", "10%", "!The battery is full."], "petscare": ["What does the dog bring?", "His lead", "His bowl", "The dog is ready to go out."], "schedules": ["How long must we wait on Sunday at 9:30?", "Half an hour", "An hour", "!The café opens earlier on Sundays."], "directions": ["What is the sign that I went too far?", "The station", "The bridge", "I need to go back a little."], "doctor": ["When can I expect to see the doctor?", "3:20", "2:40", "!The doctor is on time."], "pharmacy": ["What is wrong with the bag?", "The name", "The colour", "The customer wants to be sure it is the right medicine."], "banking": ["What does the machine return?", "My card", "My cash", "!I get the money I need straight away."], "postoffice": ["What does the postman leave?", "A card", "A key", "The parcel cannot fit through the door slot."], "renting": ["What does the rent cover?", "Water", "Electricity", "!The lights are switched off every evening."], "housework": ["What goes into the wash by mistake?", "A red sock", "A blue dress", "The shirts change colour."], "cooking": ["Why do I use the hob again?", "The soup is cold", "The pan is dirty", "!I want the soup to cool down."], "supermarket": ["Where do I notice something is missing?", "At the till", "At home", "I have only two items from my list."], "clothing": ["What happens to the jumper?", "It gets smaller", "It gets longer", "!I follow the washing instructions."], "publictransport": ["Why can’t we get on?", "There is no space", "We have no tickets", "We need another bus."], "weekend": ["What changes our plans?", "The weather", "A phone call", "!We spend Saturday walking in the rain."], "cinema": ["Who stays behind?", "Jo", "Everyone except Jo", "Jo wants to know who made the film."], "online": ["Why do I press the button again?", "The screen stops responding", "I change the message", "!My friend gets two different emails."], "party": ["Where do we hide?", "Behind the sofa", "Under the table", "Bea enters a dark room."], "museum": ["When do we get there?", "4:45", "5:15", "!We arrive after closing time."], "emergency": ["Where does the teacher check the group?", "Outside", "In class", "The alarm is part of a rehearsal."], "education": ["When am I free to study?", "After work", "Before breakfast", "!I need a morning course."], "friends": ["Why does Tom call early?", "He has a flight", "He forgot the date", "Tom usually remembers the occasion."], "vacation": ["What covers the path?", "Seawater", "Snow", "!We can walk back at high tide."], "petsvet": ["What does the owner show the vet?", "An empty packet", "A full bowl", "The vet wants to know about the dog’s food."], "makingcalls": ["Why leave contact details?", "So Dan can ring back", "To book a room", "!Dan answers the phone himself."], "weatherplans": ["What may make the trip unsafe?", "Poor visibility", "Heavy snow", "The captain suggests a different day."], "storytelling": ["What happens when I stop?", "The footsteps stop", "The footsteps get louder", "!A person is following me."], "jobinterview": ["What do the interviewers ask about?", "Solving a problem", "My last salary", "The answer focuses on an actual event."], "learning": ["How do I study now?", "I write short stories", "I copy long lists", "!I learn words in isolation now."], "relationships": ["What caused the argument?", "How the message sounded", "Where it was sent", "Meeting in person cleared up the confusion."], "community": ["What changed the empty space?", "A vegetable garden", "A car park", "!Only old friends talk there."], "environment": ["How much litter did we collect?", "Two bags", "One bottle", "The distant view was misleading."], "technology": ["Who triggered the purchase?", "A bird", "A child", "!Someone deliberately ordered food for a pet."], "socialmedia": ["When was the picture taken?", "In July", "In January", "People confused the posting date with the holiday date."], "shoppingonline": ["What gave away the real size?", "The delivery fitted through a small opening", "It took two people to lift it", "!The chair was big enough for an adult."], "housing": ["What saves money in the new flat?", "Walking to work", "Lower rent", "The move cuts transport costs."], "complaints": ["Why not exchange the item?", "None were left", "The zip was fine", "!The fault appeared after months of use."], "news": ["Where was the reopening time given?", "At the bottom", "In the headline", "The headline left out important information."], "media": ["What was removed from the picture?", "Unused seats", "The whole audience", "!The two papers showed identical views."], "fitness": ["What has improved?", "My stamina", "My sense of direction", "I can run further without stopping now."], "emotions": ["What helped calm my nerves?", "A positive reaction", "An empty room", "!The first joke fell flat."], "educationfuture": ["How is class time used?", "Joint problem solving", "Watching lectures", "Preparation takes place at home."], "workmeeting": ["Why was the date changed?", "No one was free", "The venue was too small", "!The meeting was postponed until later in the week."], "customer": ["Why check the notes?", "To save the customer time", "To find a translator", "The customer had told her story more than once."], "cultural": ["What were the hosts doing?", "Preparing food", "Leaving home", "!Local guests are expected to arrive early."], "travelproblems": ["What caused the missed connection?", "The first journey was still in progress", "The ticket was lost", "The guard helped me continue my journey."], "foodculture": ["How did Gran show the amount?", "With her hands", "With a measuring cup", "!Gran followed exact weights."], "personalfinance": ["Where does the spare money go?", "Into savings", "On new subscriptions", "I cut back on services I hardly used."], "creativity": ["Why change the colour?", "A supply ran out", "The artist disliked black", "!The exhibition had to be called off."], "books": ["What changed the reader’s mind?", "A diary", "A newspaper", "The detective initially seemed trustworthy."], "problem": ["What blocked the entrance?", "Accumulated mail", "A broken lock", "!The key would not turn."], "future": ["What will improve for villagers?", "Direct travel to London", "Free tickets", "The new station is still under construction."], "communication": ["What did Friday refer to?", "A reply deadline", "The meeting itself", "!Everyone interpreted the request correctly."], "leadership": ["Who waited to speak?", "The director", "Junior staff", "The team became less concerned with pleasing the boss."], "remote": ["Why rotate the calls?", "To spread the inconvenience", "To reduce staff numbers", "!London and Tokyo found the original time equally convenient."], "sustainability": ["What made reuse practical?", "The café accepted the cup", "The cup stayed at home", "Ownership alone changed nothing."], "digitalrights": ["What went beyond the agreement?", "Tracking after the trip", "Using a map during the trip", "!Tracking ended on arrival."], "marketing": ["Which measure improved?", "Clicks", "Sales", "Extra attention failed to generate purchases."], "logistics": ["What caused the queue?", "Limited unloading space", "A late arrival", "!Both vehicles could unload together."], "presentations": ["What helped people understand?", "A simple drawing", "More slides", "A technical problem led to a clearer explanation."], "conflict": ["What settled the disagreement?", "An extra screen", "A larger table", "!Both colleagues needed silence."], "publicspeaking": ["What encouraged participation?", "Time to think", "A second speaker", "The silence was followed by a response."], "innovation": ["Who proposed the solution?", "A nurse", "An accountant", "!Fixing the leak required extra spending."], "globalisation": ["What ran out locally?", "Brake parts", "Food", "A distant disaster affected a local retailer."], "educationpolicy": ["What improved attendance?", "A late bus", "Lower tuition fees alone", "!Free classes immediately solved the problem."], "science": ["What else varied besides light?", "Heat", "Plant species", "The experiment did not isolate one variable."], "urban": ["Who gained space?", "People sitting down", "Drivers", "!Parking capacity increased."], "media literacy": ["What exposed the old footage?", "A former shop", "A weather forecast", "The background challenged the date."], "careerchange": ["What did Lina carry into her new job?", "Dealing with distressed people", "Programming expertise from hospitality", "!Her previous career was of no use."], "financebusiness": ["What grew fastest?", "Costs", "Revenue", "Higher sales concealed weaker profitability."], "projectmanagement": ["What determined the opening date?", "Official permission", "Completion of the design", "!Finishing the design early brought the launch forward."], "humanresources": ["What did assessors see first?", "Work samples", "Names", "The process aimed to limit personal prejudice."], "artdesign": ["What made the poster easier to read?", "Stronger contrast", "Winning an award", "!The original poster worked well from across the street."], "literature": ["What casts doubt on the narrator?", "Precise memories", "Missing details", "Her account conflicts with her stated lack of recall."], "psychology": ["What was manipulated?", "The description of difficulty", "The puzzle itself", "!Different groups faced different tasks."], "consumer": ["Who spotted the pricing trick?", "Returning shoppers", "First-time visitors", "The discount was calculated from an inflated price."], "ai": ["What was missing from training?", "Enough night scenes", "Enough daylight scenes", "!Laboratory success guaranteed reliable night performance."], "transportpolicy": ["Who switched to buses?", "Cyclists", "Drivers", "Higher ridership failed to ease traffic."], "travelculture": ["Which skill needed practice?", "Listening to directions", "Asking the way", "!The travellers had rehearsed both sides of the exchange."], "timeproductivity": ["Which took longer?", "Planning the work", "Doing the tasks would have", "Organisation delayed action."], "socialissues": ["Who struggled with the original hours?", "People with two jobs", "Only retired people", "!Attendance accurately reflected demand."], "rhetoric": ["What did the speaker seek?", "An effect on listeners", "A count of opinions", "No spoken response was required."], "academicwriting": ["Why soften the claim?", "Limited evidence", "A larger sample", "!The revision expressed greater certainty."], "ethics": ["Whose investment mattered?", "The judge’s brother’s", "The judge’s neighbour’s", "The judge withdrew to protect impartiality."], "diplomacy": ["What made signing possible?", "Flexible wording", "Agreement on every detail", "!Both sides attached identical meanings to the phrase."], "governance": ["What remained undisclosed?", "Reasons for votes", "Final decisions", "Publishing results alone limited scrutiny."], "economics": ["What became scarce?", "Pears", "Buyers", "!Demand collapsed after the harvest."], "strategy": ["What resisted imitation?", "Supplier relationships", "Price tags", "Long-standing ties provided an advantage."], "evidence": ["What linked the witnesses?", "A shared article", "Separate experiments", "!Matching accounts proved independent confirmation."], "audit": ["What raised suspicion?", "Matching transaction details", "Different suppliers", "Distinct references could conceal the same charge."], "risk": ["Why consider a rare event?", "It threatened survival", "It was certain to occur", "!The board judged risk by frequency alone."], "lawlanguage": ["Which word removes discretion?", "Must", "May", "The revised clause makes renewal compulsory."], "philosophy": ["What did the museum preserve in its description?", "The boat’s identity", "Its original timber", "!Some original planks remained."], "literarycrit": ["What does the garden accompany?", "Loss of freedom", "Financial success", "The image returns at moments of restriction."], "journalism": ["What did the journalist seek?", "Independent verification", "A catchier title", "!The anonymous claim went straight to print."], "climatescience": ["Why examine decades of data?", "To identify a lasting pattern", "To predict one cold day", "A single season cannot settle the trend."], "healthsystems": ["Where did delays increase?", "At testing", "At initial appointments", "!The whole process became faster."], "economicpolicy": ["Who captured part of the subsidy?", "Property owners", "Tour operators", "More applicants competed for unchanged housing stock."], "organisations": ["What remained unclear?", "Spending authority", "The number of offices", "!Removing a management layer settled approval rights."], "language": ["What was the colleague implying?", "The timing might be unrealistic", "The deadline was generous", "Politeness initially concealed a reservation."], "negotiationadvanced": ["What did the seller seek in exchange?", "A longer commitment", "Immediate cancellation", "!The price cut came without conditions."], "designthinking": ["What exposed the design problem?", "Watching users", "Their initial praise", "Reported ease differed from actual behaviour."], "cyberpolicy": ["What did the audit find missing?", "A deletion procedure", "A written promise", "!Outdated records were routinely removed."], "researchmethods": ["Who was overlooked?", "Peak-only travellers", "Midday commuters", "The survey timing skewed the sample."], "migration": ["What took two years?", "Recognition of credentials", "The border crossing", "!The surgeon’s qualifications were accepted immediately."], "entrepreneurship": ["Which signal was weak?", "Willingness to pay", "Verbal approval", "Praise overstated the business opportunity."], "futures": ["What drove the choice?", "Resilience across outcomes", "Certainty about one forecast", "!The team relied on a single prediction."], "complexsystems": ["Where did traffic build up?", "At a busy junction", "On an empty runway", "A local closure had wider consequences."], "culturalanalysis": ["What adopted the protest symbol?", "Luxury advertising", "A weather report", "!The gesture retained exactly the same significance."], "equality": ["What obstructed entry?", "Stairs", "Unequal ticket prices", "Identical tickets did not ensure equal access."], "deepconversations": ["What gave the father room to speak?", "An extended pause", "Repeated interruptions", "!The narrator kept filling the silence."], "v14-classroom-request": ["What does the speaker need?", "Slower speech", "A louder voice", "The teacher changes the speed."], "v14-personal-details": ["What is Lily’s surname?", "Hill", "Lily", "!Hill is her first name."], "v14-schoolbag": ["How many books do I remove?", "Three", "Two", "The bag is easier to carry now."], "v14-playground": ["Where are the children?", "On the swings", "In a bus", "!I can start straight away."], "v14-snacks": ["When do I eat something small?", "Between meals", "Only at dinner", "I want a little food."], "v14-clothes-weather": ["What is the weather like?", "Snowy", "Hot and sunny", "!I need clothes for hot weather."], "v14-room-position": ["What is on the desk?", "A lamp", "A cat", "The cat is resting."], "v14-clock-daily": ["When do I wake up?", "Seven", "Eight", "!I leave as soon as I wake up."], "v14-school-subjects": ["What do we study?", "Mountains", "Songs", "We learn about the natural world."], "v14-describing-people": ["How can you recognise Jo?", "Her glasses", "Her hair colour alone", "!Sue has fair hair."], "v14-birthdays": ["How old am I now?", "Ten", "Nine", "My birthday is today."], "v14-train-station": ["Where am I going?", "York", "Paris", "!My fare covers the journey home."], "v14-cafe-order": ["What do I drink?", "Tea", "Coffee", "I want something sweet too."], "v14-market": ["How much do I buy?", "500 grams", "Two kilos", "!I pay the full kilo price."], "v14-appointments": ["When am I free?", "After midday", "Friday morning", "The first offer does not suit me."], "v14-delivery": ["What colour is my door?", "Green", "Blue", "!The picture matches my front door."], "v14-library": ["Why do I need more time?", "I have not finished reading", "I lost the book", "The loan ends today."], "v14-hairdresser": ["How much hair is cut off?", "20 cm", "2 cm", "!I get exactly the trim I requested."], "v14-lost-found": ["What is on the missing purse?", "A silver star", "A gold heart", "The decoration does not match."], "v14-tickets-events": ["Why are places available again?", "Tickets were returned", "A second show was added", "!Tickets were still available online."], "v14-in-the-kitchen": ["What am I preparing?", "An onion", "A cake mix", "I need a safe surface for cutting."], "v14-neighbours": ["Where does the music come from?", "A radio", "A live concert next door", "!The neighbours are at home playing."], "v14-onboarding": ["What prevented access?", "Missing login details", "A broken laptop", "The manager asked for technical help."], "v14-work-feedback": ["What needed changing?", "Length", "Clarity", "!The main conclusions were removed."], "v14-course-choice": ["Why choose live discussions?", "To practise speaking", "To spend less", "The cheapest option lacks a necessary activity."], "v14-moving-abroad": ["Who did I first speak to?", "A neighbour", "A bookseller", "!I needed a phrasebook for that conversation."], "v14-repair-service": ["What remained after the repair?", "The noise", "A missing machine", "Changing a component did not fix the fault."], "v14-volunteer": ["Which job attracted no volunteers at first?", "Cleaning up", "Serving lunch", "!Everyone wanted to wash up."], "v14-healthy-routine": ["What helps me focus?", "A midday walk", "Skipping every break", "My approach to breaks has changed."], "v14-product-review": ["Where did a weakness emerge?", "On a train", "In a silent room", "!The review criticises the sound quality itself."], "v14-digital-safety": ["How was the request checked?", "A call to a familiar number", "Sending money", "The supposed sender denied writing it."], "v14-sales-discovery": ["What mattered most to the buyer?", "Dependability", "Speed", "!The original demonstration matched the buyer’s priority."], "v14-customer-retention": ["Why did subscribers leave?", "An unresolved defect", "A missing discount", "A lower fee failed to retain most customers."], "v14-supplier-selection": ["What changed the ranking?", "Delivery charges", "A currency change", "!The lowest quote remained cheapest overall."], "v14-performance-review": ["What made the team vulnerable?", "Dependence on one person", "Poor individual results", "Written instructions could help colleagues take over."], "v14-intercultural-team": ["What brought objections to light?", "Written feedback", "More interruptions", "!Silence during calls signalled unanimous support."], "v14-service-design": ["Where was the delay?", "Locating confirmation", "Completing the booking screen", "A quick form concealed a slower overall experience."], "v14-circular-economy": ["Which component was retained?", "The frame", "The old fabric", "!The manufacturer discarded every part."], "v14-energy-transition": ["When did the village import power?", "After dark", "At noon", "A daytime surplus did not guarantee self-sufficiency."], "v14-research-literacy": ["What limits the conclusion?", "A narrow participant pool", "A lack of volunteers altogether", "!The sample represented many unrelated groups."], "v14-accessibility": ["What did the captions convey?", "File names", "Visual meaning", "Technical compliance failed to provide useful access."], "v14-argument-quality": ["What was attacked?", "The author’s experience", "The underlying evidence", "!The proposal was rejected after close analysis of its data."], "v14-evidence-uncertainty": ["Why avoid a firm ranking?", "Overlapping uncertainty ranges", "Identical methods alone", "The apparent difference was small relative to uncertainty."], "v14-institutional-trust": ["What helped restore confidence?", "An open correction process", "Concealing the error", "!Trust returned immediately."], "v14-ethical-innovation": ["Whose needs delayed release?", "Owners of older devices", "Only the fastest users", "Efficiency gains came with an access problem."], "v14-strategic-tradeoffs": ["What constrained expansion?", "Support capacity", "An excess of staff", "!The firm prioritised reach over service."], "v14-policy-implementation": ["What blocked applications?", "An unavailable document", "A lack of legal entitlement", "Formal eligibility did not ensure practical access."], "v14-linguistic-register": ["What prompted more formal wording?", "The hearing", "A change in the requested time", "!The interpreter changed the purpose of the request."], "v14-narrative-identity": ["What changed over time?", "The meaning attached to leaving", "The historical event itself", "The author reconsidered her motives."], "v14-intergenerational": ["Which option lasted longer?", "Replacement", "Repair", "!The lowest initial cost offered the longest service."], "v14-pluralism": ["What could the panel agree on?", "Rules for coexistence", "One ideal city", "Cooperation survived disagreement over goals."]} ;
let notes=[],noteIndex=0,clip='';
const rules=[
 ['had','Past perfect','Had + третья форма показывает, что событие произошло раньше другого события в прошлом.','Had + past participle places an event before another past event.'],
 

 ['is|are','is ↔ are','С he, she, it ставим is. С you, we, they — are.','Singular vs plural. Use are with you.'],
 ['was|were','was ↔ were','В прошлом I, he, she, it + was. You, we, they + were.','Past of be. I, he, she, it + was. You, we, they + were.'],
 ['has|have','has ↔ have','В настоящем he, she, it + has. I, you, we, they + have. После модального глагола — have.','Use has with he, she, it in the present. Use have after a modal.'],
 ['could|would|should|will|can|must','modal + verb','После модального глагола используем начальную форму без to.','A modal takes the bare infinitive.'],
 ['a|an','a ↔ an','Выбор зависит от первого звука следующего слова. Перед гласным звуком — an.','Use an before a vowel sound, a before a consonant sound.'],
 ['to|in|by|on|at|with|for|from|of|into|through|about|after|before|without','Prepositions','Запомни сочетание целиком. Восстанови предлог именно из записи.','Learn the phrase as a unit. Restore the exact preposition from the audio.'],
 ['and|but|so|because|while|yet|although|when|until|if','Linking words','Связки показывают причину, контраст, время или условие. Вспомни связь в тексте.','Linkers express contrast, cause, time or condition. Recall the wording in the story.'],
 ['the','the','Определённый артикль указывает на конкретный предмет или ситуацию.','The points to a specific referent.']
];
function grammar(s){
 let list=[];
 for(const [keys,tag,ru,en] of rules){
  const m=new RegExp('\\b('+keys+')\\b','i').exec(s);if(!m)continue;
  let a=m[0],start=m.index,end=start+a.length,opts=keys.split('|').filter(x=>x!==a.toLowerCase()).slice(0,2);
  if(tag==='Past perfect'){
 if(!/^ (?:[a-z]+ed|been|done|taken|gone|written|read|left|seen|made|bought|found|become|built|kept|spent|lost|put|grown|come|heard|told)\b/i.test(s.slice(end)))continue;
 opts=['has','have']
 }
 
 if(tag==='modal + verb'){const z=/^ ([a-z]+)/i.exec(s.slice(end));if(!z||/^(not|also|still|only|no|never|always|usually|now|barely|even|i|you|we|they|he|she|it)$/i.test(z[1]))continue;start=end+1;a=z[1];end=start+a.length;opts=['to '+a,a==='be'?'is':a==='have'?'has':a+(/(ch|sh|ss|x|o)$/.test(a)?'es':'s')]}
  if(!opts.length)opts=['a','an'];
  if(a[0]===a[0].toUpperCase())opts=opts.map(x=>x[0].toUpperCase()+x.slice(1));
  list.push([L(4)+' · '+tag,s.slice(0,start)+' ___ '+s.slice(end),[a,...opts],(state.base==='ru'?ru:en)+' · '+s]);
 }
 const extra=[
 ['I’ve','I’m','Present perfect','I have + past participle','I have + третья форма глагола.'],
 ['I am','I is','be','I + am','После I в настоящем времени ставим am.'],
 ['hurts','hurt','Present simple','My throat = it. Add -s.','My throat заменяем на it и добавляем -s.'],
 ['says','say','Present simple','With he, she or it, add -s.','В Present Simple после he, she, it к say добавляем -s.'],
 ['find','finding','can’t','Use the base form after can’t.','После can’t ставим глагол без to.'],
 ['leaves','leave','Present simple','My train = it. Add -s.','My train заменяем на it и добавляем -s.'],
 ['him','he','Object pronouns','Ask + object pronoun.','После ask нужно объектное местоимение.'],
 ['larger','largest','Comparatives','Compare two images with -er.','Два изображения сравниваем с помощью -er.'],
 ['held','holded','Past simple','Hold → held.','Hold — неправильный глагол, в прошлом held.'],
 ['speaks','speak','Present simple','A single teacher takes -s.','Один учитель — третье лицо, окончание -s.'],
 ['lighter','more light','Comparatives','Short adjectives take -er.','К короткому прилагательному добавляем -er.'],
 ['had concealed','had conceal','Past perfect','Had + past participle.','После had нужна третья форма глагола.'],
 ['Inviting','Invite','-ing','An -ing phrase can be a subject.','Фраза с -ing выступает подлежащим.']
 ];
 for(const [a,b,label,en,ru] of extra)if(new RegExp('\\b'+a+'\\b').test(s))list.push([L(4)+' · '+label,s.replace(a,'___'),[a,b],(state.base==='ru'?ru:en)+' · '+s]);
 return list.slice(0,2)
}
function makeNotes(text){
 const sentences=text.replace(/([!?]”?) (says|asks|she asks|he says)/g,(_,end,tag)=>end.replace('!','‽').replace('?','¿')+' '+tag).match(/[^.!?]+[.!?]+[”’"]?|[^.!?]+$/g)?.map(x=>x.trim().replaceAll('‽','!').replaceAll('¿','?'))||[text];
 const found=new Map()
 for(const line of sentences){
  for(const row of grammar(line)){
   if(!found.has(row[0]))found.set(row[0],[...row,null,line])
  }
 }
 if(course.id==='greetings'&&episode<0){
  const first=found.values().next().value
  first[3]=(state.base==='ru'?'Когда описываем обстановку, начинаем с it. В настоящем времени после it ставим is. Сравни с They are outside.':'Use it to describe the surroundings. Use is with it and are with they.')+' · It is dark outside.'
  const second=found.get(L(4)+' · Present simple')
  second[1]='“Good morning!” ___ Pip.'
  second[5]='“Good morning!” says Pip.'
  second[3]=second[3].split(' · ')[0]+' · '+second[5]
  return [first,second]
 }
 const rows=[...found.values()]
 const order=['Past perfect','Present perfect','modal + verb','was ↔ were','has ↔ have','is ↔ are','Linking words','a ↔ an','Prepositions','the']
 const rank=r=>{let i=order.indexOf(r[0].split(' · ')[1]);return i<0?4:i}
 return rows.sort((a,b)=>rank(a)-rank(b)).slice(0,2)
}
function explain(i=0){
 noteIndex=i
 const [title,q,opts,why,,example]=notes[i]
 const rule=why.split(' · ')[0]
 frame('<div class="stack grammar221">'+tabs()+'<section class="card stack"><h2>'+esc(title.split(' · ').at(-1))+'</h2><p>'+esc(rule)+'</p><div class="example221" dir="ltr">'+esc(example)+'</div>'+btn('example()','🔊 '+l('listen'),'ghost')+'<b>'+say('Try it','Проверь себя','Prova')+'</b><div dir="ltr">'+esc(q)+'</div><div class="controls24">'+shuffle(opts.map((_,j)=>j)).map(j=>btn('checkRule('+j+')',esc(opts[j]),'ghost')).join('')+'</div><div id="ruleReply" aria-live="polite"></div></section>'+(notes.length>1?btn('explain('+(i?0:1)+')',esc(notes[i?0:1][0].split(' · ').at(-1))+' →'):'')+'</div>')
}
function checkRule(j){
 const r=notes[noteIndex]
 $('ruleReply').textContent=j?'↻ '+say('Try again','Попробуй ещё раз','Riprova'):'✓ '+r[1].replace('___',r[2][0])
}
function prepare(n){
 episode=n;const c=course,k=cases24[n],index=COURSE.findIndex(r=>r.id===c.id),rows=c.items.map(i=>[t(i),native(i),i.icon]);
 words=Array.from(new Map(rows.map(r=>[r[0],r])).values()).slice(0,7);
 let quiz=[],focus,src,correct,other;
 if(k){
  passage=k[1];words=k[2].split(';').map(w=>{let [a,b]=w.split('=');return [a,state.base==='ru'?b:caseMeaning[a], '🐾']});
  quiz.push([L(3),k[3],k[4].split('/'),passage]);
  const tf=(i,b)=>[L(0),k[i],[L(b?5:6),L(b?6:5)],passage];
  quiz.push(...(n%2?[tf(6,false),tf(5,true)]:[tf(5,true),tf(6,false)]),[L(4),k[7],k[8].split('/'),state.base==='ru'?k[9]:k[7].replace('___',k[8].split('/')[0])],[L(0),k[10],k[11].split('/'),state.base==='ru'?k[12]:passage])
 }else if(english()){
  let [raw,gloss]=stories24[c.id];let [mark,a,b]=raw.match(/\[([^/]+)\/([^\]]+)\]/);
  passage=raw.replace(mark,a);src=raw.replace(mark,'_____');correct=a;other=b;
  if(state.base==='ru'&&!words.some(w=>w[0].toLowerCase()===a.toLowerCase()))words.unshift([a,gloss,c.icon]);
  const [query,yes,no,statement,third,extra,...options]=checks[c.id]
  const label=say('About the story','По тексту','Sul testo')
  const truth=!statement.startsWith('!')
  quiz.push([label,query,[yes,no,...(third?[third]:[])],passage,null,passage],
   [L(5)+' / '+L(6),statement.replace(/^!/,''),[L(truth?5:6),L(truth?6:5)],passage,null,passage])
  if(extra)quiz.push([label,extra,options,sequel219[c.id],null,sequel219[c.id]])
  quiz.push([L(3),src,[a,b],passage,null,passage])
 }else{
  passage=miniText[c.id]?.[state.target]||words.slice(0,4).map(w=>w[0]).join(' … ');
  if(!miniText[c.id]?.[state.target])quiz.push([L(3),'1 → 2 → ?', [words[2][0],words[0][0],words[1][0]],passage])
 }
 notes=[]
 if(english()){
  notes=makeNotes(passage+(k?'':' '+sequel219[c.id]))
  quiz.push(...notes)
 }
 words.forEach(([a,b],i)=>{
  let wrong=[...new Set(words.slice(i+1).concat(words.slice(0,i)).map(w=>w[1]).filter(x=>x!==b))].slice(0,2);
  if(wrong.length)quiz.push([i%2?l('hear'):l('translate'),i%2?'':a,[b,...wrong],a+' — '+b,a]);
 });
 if(english()&&!k)passage+=' '+sequel219[c.id]
 if(k){
  const clips=[
   [[3,4],[4,5],[1,2],[5,6]],
   [[2,3],[5,7],[1,2],[3,7]],
   [[3,4],[5,7],[0,3],[1,4]],
   [[2,4],[5,6],[0,1],[1,5]],
   [[3,4],[0,2],[2,3],[2,5]],
   [[4,5],[2,4],[1,3],[2,4]],
   [[3,4],[4,6],[0,2],[0,3]],
   [[5,6],[6,8],[0,2],[2,4]]
  ][n]
  const lines=split()
  quiz.slice(0,5).forEach((row,i)=>{
   const pair=clips[i===0?0:i===4?3:row[1]===k[5]?1:2]
   row[5]=i===3?row[1].replace('___',row[2][0]):lines.slice(...pair).join(' ')
   if(row[3]===passage)row[3]=row[5]
   if(row[1]===k[5])row[1]=['Anna’s drink has not gone cold.','Olive left some food for Anna.','Neither kitten is awake.','Anna would like something warm to drink.','Pip is too late for the first train.','The man clears the seat beside him.','Pip goes out without his umbrella.','The bird leaves Alfie something to drink.'][n]
   if(i===1||i===2)row[0]=L(5)+' / '+L(6)
   if(i===0||i===4)row[0]=say('About the story','По тексту','Sul testo')
  })
 }
 questions=quiz;stamp=idFor(c.id,n);state.studio24??={};book=state.studio24[stamp]??={index:0,miss:[],paid:[],total:quiz.length};if(english()&&!book.v221){book.v221=true;book.index=0;book.miss=[];book.finished=false;book.paid=book.paid.filter(i=>i<quiz.length)}if(book.total!==quiz.length){book.finished=false;book.index=Math.min(book.index,quiz.length-1)} book.total=quiz.length;
}
const caseMeaning={'salmon':'a pink fish','empty':'with nothing in it','paw print':'a mark left by an animal’s foot','bill':'a list of what you must pay','upstairs':'on a higher floor','noon':'twelve in the daytime','collar':'a band around a pet’s neck','ran away':'left quickly','quiet':'not noisy','above':'higher than','beside':'next to','between':'in the space separating two things','free':'costing nothing','without':'not having','includes':'has as part of the price','lap':'the top of your legs when sitting','station':'where trains stop','delayed':'later than planned','on time':'at the planned time','platform':'where you wait beside a train','aisle':'path between seats','seat':'a place to sit','opposite':'facing you','tunnel':'a passage through a hill or under the ground','forecast':'a prediction of the weather','bright spells':'short sunny periods','showers':'short periods of rain','kite':'a toy flown in the wind','on their own':'with nothing else','take away':'eat somewhere else','fiver':'a five-pound note','change':'money given back'};
function split(){return passage.replace(/([.!?。！？])\s+/gu,'$1\n').split(/\n| … /u).filter(Boolean)}
function scene(n){
 const cat='<path fill="#f3a448" d="M66 109Q56 93 66 64L61 29L89 47Q108 40 127 47L151 27L148 65Q161 91 144 108Z"/><path d="M92 46l5 13m9-14v13m14-13-4 14" stroke="#b75b37" stroke-width="5"/><g fill="#28203c"><ellipse cx="85" cy="73" rx="5" ry="7"/><ellipse cx="128" cy="73" rx="5" ry="7"/><path d="M100 81h12l-6 7Z"/></g><path d="M81 86l-31-5m30 11-27 4m80-10 30-7m-30 13 27 3M106 87q-6 10-13 3m13-3q6 10 13 3" fill="none" stroke="#542f3a" stroke-width="2"/>';
 const props=['<ellipse cx="216" cy="118" rx="50" ry="10" fill="#8ecced"/><path d="M187 110q31-13 59 0" fill="none" stroke="#e4faff" stroke-width="4"/><g fill="#5b3840"><circle cx="266" cy="85" r="7"/><circle cx="256" cy="77" r="3"/><circle cx="265" cy="73" r="3"/><circle cx="274" cy="77" r="3"/></g>','<rect x="181" y="66" width="82" height="55" rx="6" fill="#ffefc9"/><path d="M182 69l39 29 40-29" fill="none" stroke="#bc7541" stroke-width="3"/><circle cx="221" cy="98" r="8" fill="#ec685f"/>','<path d="M169 87h103l-12 36h-80Z" fill="#b1673e"/><path d="M175 98h90m-85 12h82" stroke="#fcc37d" stroke-width="5"/><text x="202" y="72" fill="#fff" font-size="26">z Z</text>','<circle cx="250" cy="93" r="16" stroke="#fff9e9" stroke-width="8" fill="none"/><path d="M187 77h61q0 48-30 48t-31-48" fill="#fff9e9"/><ellipse cx="217" cy="78" rx="28" ry="6" fill="#84472f"/><path d="M207 63q12-8 0-19m20 20q11-10 0-20" stroke="#fff" stroke-width="3" fill="none"/>'];
 const train='<path d="M0 121h320" stroke="#e8c498" stroke-width="7"/><path d="M-5 41H183Q228 42 261 92Q274 112 248 112H-5" fill="#fff4e2"/><path d="M-5 95h265" stroke="#dc5759" stroke-width="9"/><g fill="#21375a">'+[10,63,116,169].map(x=>'<rect x="'+x+'" y="53" width="43" height="29" rx="7"/><circle cx="'+(x+10)+'" cy="112" r="9"/>').join('')+'</g><circle cx="275" cy="36" r="25" fill="#fff6de" stroke="#212e45" stroke-width="5"/><path d="M264 24l11 12h16" fill="none" stroke="#282443" stroke-width="3"/>';
 const shore='<path d="M0 94q34-14 68 0t68 0 68 0 68 0 68 0v55H0" fill="#4cacc2"/><path d="M0 79h159m-150 0v45m53-45v37m60-37v46" stroke="#483754" stroke-width="9"/><path d="M35 42q15-9 24 6 10-14 26-8m90 20q13-8 22 5 8-11 20-6" fill="none" stroke="#fff" stroke-width="4"/>'+(n===6?'<path d="M149 14l29 18-21 39-25-36Z" fill="#ff7153"/><path d="M157 70q-20 1-15 17t-30 9" stroke="white" fill="none"/>':'<path d="M211 87h56l-9 44h-38Z" fill="#db4951"/><path d="M218 91l-4-29m16 30 1-34m10 33 4-28m7 28 8-36" stroke="#ffd277" stroke-width="9"/>');
 return '<div class="scene24"><svg viewBox="0 0 320 144" height="100%" aria-hidden="true">'+(n<4?cat+'<path d="M0 104h320v40H0" fill="#915056"/>'+props[n]:n<6?train:shore)+'</svg></div>'
}
function art(){
 if(episode>=0)return scene(episode);
 const pair=course.icon+' '+(words.find(w=>w[2]&&w[2]!==course.icon)?.[2]||'📖');
 return '<div class="scene24" aria-hidden="true"><i>✦</i><b>'+pair+'</b><i>✧</i></div>'
}
function frame(html){
 stopVoice();clip='';
 render('<div class="lesson-shell stack s24"><div class="between">'+btn('leave()','← '+l('back'),'ghost')+'<span class="tag">'+(episode<0?esc(local(course.title)):cases24[episode][0])+'</span></div>'+html+'</div>','studio24')
}
function pause(el){
 const synth=window.speechSynthesis
 if(!synth)return
 if(synth.paused){synth.resume();el.textContent='⏸'}
 else if(synth.speaking){synth.pause();el.textContent='▶'}
}
function stop(){
 stopVoice()
 const b=app.querySelector('.pause221');if(b)b.textContent='⏸'
}
function player(toggle=''){
 return '<div class="controls24 player221">'+btn('play(-1)','▶ '+l('listen'))+btn('play(-2)','🐢','ghost')+'<button class="ghost pause221" aria-label="'+say('Pause / resume','Пауза или продолжить','Pausa / riprendi')+'" onclick="Studio24.pause(this)">⏸</button>'+btn('stop()','■','ghost')+toggle+'</div>'
}
let currentWord=0,readingPage=0,parts=[],flash=[],sequence=0;
function tabs(){
 return '<div class="tabs219">'+btn('intro(false)',say('Text','Текст','Testo'),'ghost')+btn('deck()',l('words'),'ghost')+(notes.length?btn('explain()',L(4),'ghost'):'')+btn('start()',l('practice'),'secondary')+'</div>'
}
function storyTokens(str){
 return english()?str.split(/([a-z]+(?:[’'][a-z]+)*)/ig).map(w=>sound(w)?'<button class="token24" onclick="Studio24.token(this)">'+esc(w)+'</button>':esc(w)).join(''):esc(str)
}
function turn(delta=0){
 const box=app.querySelector('#page219');if(!box)return;
 readingPage=Math.max(0,Math.min(parts.length-1,readingPage+delta));
 book.read=readingPage;save();
 box.innerHTML=storyTokens(parts[readingPage]||passage);
 app.querySelector('#paging219').innerHTML=btn('turn(-1)','‹','ghost')+'<span>'+ (readingPage+1)+' / '+parts.length+'</span>'+btn('turn(1)','›','ghost');
 app.querySelector('#paging219').hidden=parts.length<2;
 const buttons=app.querySelectorAll('#paging219 button');buttons[0].disabled=!readingPage;buttons[1].disabled=readingPage>=parts.length-1;
 app.querySelector('#hint24').textContent='';
}
function paginate(){
 const box=app.querySelector('#page219');if(!box)return;
 const tokens=passage.match(/\S+\s*/gu)||[passage];
 const pager=app.querySelector('#paging219')
 pager.hidden=true;box.innerHTML=storyTokens(passage)
 if(box.scrollHeight<=box.clientHeight+1){parts=[passage];turn();return}
 pager.hidden=false
 parts=[];let i=0;
 while(i<tokens.length){
  let lo=i+1,hi=tokens.length;
  while(lo<hi){
   const end=Math.ceil((hi+lo)/2);box.innerHTML=storyTokens(tokens.slice(i,end).join('').trim());
   if(box.scrollHeight<=box.clientHeight+1)lo=end;else hi=end-1
  }
  if(lo<tokens.length)for(let k=lo;k>i+(lo-i)*.62;k--){if(/[.!?][”’"]?\s*$/.test(tokens[k-1])){lo=k;break}}
  parts.push(tokens.slice(i,lo).join('').trim());i=lo
 }
 turn()
}
function intro(listen=false){
 mode=listen;readingPage=book.read||0;
 const tools=player('<button class="ghost" aria-label="'+(listen?L(1):L(2))+'" onclick="Studio24.intro('+!listen+')">'+(listen?'📖':'🎧')+'</button>')
 frame('<div class="reader219">'+tabs()+tools+(listen?art():'<article id="page219" class="story25" dir="auto"></article><div id="hint24" aria-live="polite"></div><div id="paging219"></div>')+(book.miss.length?btn('retry()',L(8),'ghost'):'')+'</div>');
 if(!listen){parts=[passage];const saved=readingPage;turn();readingPage=saved;paginate()}
}
window.addEventListener('resize',()=>requestAnimationFrame(paginate));
function deck(){
 flash=words.map((_,i)=>i);
 if(book.reviewWords?.length)flash.sort((a,b)=>Number(book.reviewWords.includes(b))-Number(book.reviewWords.includes(a)));
 sequence=0;card()
}
function card(){
 currentWord=flash[sequence];
 const [a,b,icon]=words[currentWord],src=course.items.find(i=>t(i)===a);
 const illustration=src?cardIllustration(src):icon;
 const base=episode>=0&&state.base!=='ru'?'en':state.base;
 const artWord='<button class="art interactive-art wordImage219" onclick="Studio24.word(0)">'+(illustration||course.icon||'📚')+'</button>';
 frame('<div class="deck219">'+tabs()+bar(sequence,flash.length)+'<div class="card learn-card stack">'+artWord+'<div class="phrase" dir="auto">'+esc(a)+'</div>'+ipa(a)+'<div class="translation" dir="auto">'+esc(b)+'</div><div class="listen219">'+btn('word(0)','🔊 '+l('listen'))+btn('word(1)','🐢 '+l('listenSlow'),'ghost')+btn('word(2)','🔊 '+lang(base)[2],'ghost')+'</div></div><div class="wordActions219">'+(sequence?btn('previous()','‹','ghost'):'')+btn('remember(false)',l('again'),'ghost')+btn('remember(true)',l('remember')+' →','primary')+'</div></div>')
}
function word(n){
 const [a,b]=words[currentWord];speak(n===2?b:a,n===2?(episode>=0&&state.base!=='ru'?'en':state.base):state.target,n===1)
}
function remember(ok){
 const i=course.items.find(i=>t(i)===words[currentWord][0]);
 if(i){mark(i);state.studySeen[key(i)]=true;scheduleMemory(i,ok);if(!ok)miss(i)}
 book.reviewWords=(book.reviewWords||[]).filter(n=>n!==currentWord);
 book.learned=(book.learned||[]).filter(n=>n!==currentWord);
 (ok?book.learned:book.reviewWords).push(currentWord);save();
 if(++sequence<flash.length){card();return}
 frame('<div class="card stack result-center">'+art()+'<h2>✓ '+l('words')+'</h2>'+bar(book.learned.length,words.length)+(book.reviewWords.length?btn('againWords()',l('again')):'')+btn('start()',l('practice')+' →','primary')+btn('intro(false)',L(7),'ghost')+'</div>')
}
function start(){if(book.finished){book.finished=false;book.index=0;book.miss=[]}review=false;position=book.index;save();ask()}
function retry(){review=true;position=book.miss[0];ask()}
function ask(){
 locked=false;const [title,q,opts,why,audio]=questions[position];
 frame('<div class="card stack"><div class="between"><strong>'+title+'</strong><span>'+(review?'↻ '+book.miss.length:'')+'</span></div>'+bar(position,questions.length)+player()+'<div class="prompt24" dir="auto">'+esc(q)+(q&&audio?ipa(q):'')+'</div><div id="options24">'+shuffle(opts.map((_,i)=>i)).map(i=>btn('answer('+i+',this)',esc(opts[i]),'ghost')).join('')+'</div><div id="reply24" aria-live="polite"></div>'+btn('intro('+mode+')','← '+L(7),'ghost')+'</div>')
 clip=audio||questions[position][5]||why;
}
function answer(i,el){
 if(locked)return;locked=true;const [title,q,opts,why,audio]=questions[position];
 const ok=i===0;
 app.querySelectorAll('#options24 button').forEach(b=>{b.disabled=true;if(b.textContent===opts[0])b.classList.add('good24');else if(b===el)b.classList.add('bad24')});
 if(ok){book.miss=book.miss.filter(x=>x!==position);if(!book.paid.includes(position)){book.paid.push(position);xp(2)}}
 else if(!book.miss.includes(position))book.miss.push(position);
 if(!review){book.index=position+1;book.finished=book.index===questions.length}
 save();
 frame('<div class="card stack"><div id="reply24"></div></div>');let r=app.querySelector('#reply24');r.innerHTML='<strong>'+(ok?'✓ '+l('correct'):'↻ '+esc(opts[0]))+'</strong>'+ipa(audio||opts[0])+'<p dir="auto">'+esc(why)+'</p>'+btn('next()',l('next')+' →','primary')
}
function next(){
 if(!locked)return;locked=false;
 if(review&&book.miss.length){book.miss.push(...book.miss.splice(0,book.miss[0]===position?1:0));retry();return}
 if(!book.finished){position=book.index;ask();return}
 frame('<div class="card stack result-center">'+art()+'<h2>'+Math.round(100*(questions.length-book.miss.length)/questions.length)+'%'+'</h2><p>'+esc(local(course.title))+' · '+book.paid.length*2+' XP</p>'+(book.miss.length?btn('retry()',L(8)+' · '+book.miss.length,'primary'):'')+btn('intro(false)',L(7))+btn('leave()',l('finish'),'ghost')+'</div>')
}
let fromShelf=false,section=0;
const priorHome=home,priorProgress=showProgress;

function portal(){return '<div class="entrance24">'+btn('shelf(0)','🎧 '+(english()?L(0):l('listen'))+' →')+'</div>'}
if(app.querySelector(".dashboard-v9 .course-list"))app.querySelector(".course-list").insertAdjacentHTML("beforebegin",portal());
home=function(){priorHome();app.querySelector('.dashboard-v9 .course-list')?.insertAdjacentHTML('beforebegin',portal())};
showProgress=function(){priorProgress();app.querySelector('.grid')?.insertAdjacentHTML('beforebegin',portal())};
function shelf(p=0){
 section=p;fromShelf=true;
 const lib=availableCourse(),rows=lib.map((c,i)=>[i,-1,local(c.title)]).filter(([i])=>lib[i].level===levelFilter);
 if(english()&&levelFilter==='A2')rows.unshift(...cases24.map((k,n)=>[lib.findIndex(c=>c.id===(n<4?'hotel':'travel')),n,'🐾 '+k[0]]));
 const size=Math.min(8,Math.max(3,Math.floor((app.clientHeight-202)/75))),pages=Math.ceil(rows.length/size);p=section=Math.min(p,pages-1);
 render('<div class="lesson-shell stack s24"><div class="between">'+btn('exitShelf()','← '+l('back'),'ghost')+'<b>🎧 '+(english()?L(0):l('listen'))+'</b></div><div class="controls24 levels218">'+LEVELS.map(([z],i)=>btn('level('+i+')',z,z===levelFilter?'secondary':'ghost')).join('')+'</div>'+rows.slice(p*size,p*size+size).map(([i,n,label])=>{
 let r=state.studio24?.[idFor(lib[i].id,n)];
 return btn('pick('+i+','+n+')',(r?.finished?'✓ ':n<0?lib[i].icon+' ':'')+esc(label)+(r?.miss.length?' ↻ '+r.miss.length:''),'ghost')
 }).join('')+'<div class="between">'+(p?btn('shelf('+(p-1)+')','‹','ghost'):'<span></span>')+'<strong>'+(p+1)+' / '+pages+'</strong>'+(p+1<pages?btn('shelf('+(p+1)+')','›','ghost'):'<span></span>')+'</div></div>','studio24')
}

const dictionary=new Map();
function hintTranslation(s){
 const id=state.base+':'+state.target;if(!dictionary.has(id))dictionary.set(id,new Map(allItems().map(i=>[t(i).toLowerCase(),native(i)])));
 return words.find(w=>w[0].toLowerCase()===s.toLowerCase())?.[1]||dictionary.get(id).get(s.toLowerCase())||''
}
return {explain,checkRule,example(){speak(notes[noteIndex][5])},pause,deck,word,remember,turn,previous(){sequence=Math.max(0,sequence-1);card()},againWords(){flash=[...book.reviewWords];sequence=0;card()},shelf,exitShelf(){fromShelf=false;home()},level(i){levelFilter=LEVELS[i][0];shelf()},pick(i,n){course=availableCourse()[i];prepare(n);intro()},prepare,open(n){fromShelf=false;prepare(n);intro()},intro,start,retry,answer,next,leave(){if(fromShelf)return shelf(section);showPath(course.id,returnPage)},play(i){stop();speak(i<0?(clip||passage):words[i][0],state.target,i===-2)},stop,line(i){speak(split()[i])},token(el){speak(el.textContent);const hint=app.querySelector('#hint24');hint.innerHTML='<b>'+esc(el.textContent)+'</b>'+ipa(el.textContent)+esc(hintTranslation(el.textContent));hint.style.display='block';clearTimeout(hint._timer);hint._timer=setTimeout(()=>hint.style.display='none',3500)},listenQ(){speak(questions[position][4])},inspect(){return {notes,clip,questions,words,passage,book}}}
})();
