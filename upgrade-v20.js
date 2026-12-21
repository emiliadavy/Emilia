/* Go Easy 20: fitted wardrobe editions, full material colour, celebratory rewards. */
const AV20_RETIRED={alien:'kai',fox:'rio'};
const AV20_HUMANS=['maya','leo','sofia','kai','rio','alex'];
HUMAN_AVATARS.splice(0,HUMAN_AVATARS.length,...AV20_HUMANS);
PULSE_AVATARS.splice(3,2,['sofia',['Sofia','Sofia','София'],''],['kai',['Kai','Kai','Кай'],''],['rio',['Rio','Rio','Рио'],''],['alex',['Alex','Alex','Алекс'],'']);
function migrateAvatar20(){if(AV20_RETIRED[state.avatar]){state.avatar=AV20_RETIRED[state.avatar];save()}}
migrateAvatar20();
const av20OldLoad=loadProfile16;loadProfile16=function(...args){const result=av20OldLoad(...args);migrateAvatar20();return result};
const av20OldShow=showAvatar;showAvatar=function(){migrateAvatar20();return av20OldShow()};
const av20OldArt=avatarArt;
const av20OldPalette=humanPalette;
humanPalette=function(id,k){
 if(k==='hair')return ['#30282b','#78452d','#d5b166','#151821','#56347d','#a05a71','#baa99b','#b5542d','#246f82','#97433d'];
 if(k==='shoes')return ['#f4f4ff','#242739','#76b45c','#d78a56','#8065cc','#429be0','#2f8e98','#b74355'];
 if(k==='bottom')return ['#345478','#22252f','#8f566d','#657f62','#bf9a63','#7555a8','#a7b3bd'];
 if(k==='outfit'){
  const base={maya:'#8549b1',leo:'#318e8e',sofia:'#497baa',kai:'#354360',rio:'#bb9244',alex:'#4a7bb6'}[id]||'#497baa';
  return [base,'#c95365','#448ac1','#d49a51','#8457ad','#555865','#5c8c69','#e2dfd2'];
 }return av20OldPalette(id,k)
};
humanPrefs=function(id){return {skin:1,hair:({sofia:2,kai:3,rio:3,alex:2,leo:1,maya:1})[id]??1,eyes:1,outfit:0,shoes:0,bottom:0,accessory:0,style:0,length:0,...(state.looks?.[id]||{})}};
const av20Sheets={};
function installSheet20(k,url,cols,rows){const sheet={url,cols,rows,image:null,ready:false};av20Sheets[k]=sheet;if(typeof Image==='undefined')return;const im=new Image();sheet.image=im;im.onload=()=>{sheet.ready=true;document.querySelectorAll('.wardrobe20').forEach(el=>{try{const p=JSON.parse(el.dataset.p),r=avatarRaster20(el.dataset.id,p,el.dataset.celebrate==='1');if(r)el.innerHTML='<img alt="" src="'+r+'">'}catch{}})};im.src=url}
installSheet20('legacy',WARDROBE_ATLAS,4,2);
installSheet20('new','./avatars-v20.webp',3,2);
installSheet20('wear','./wardrobe-v20-extra.webp',3,2);
installSheet20('style','./styles-v20.webp',5,2);
installSheet20('extra','./extra-v20.webp',2,3);
installSheet20('extraWear','./extra-wear-v20.webp',2,2);
installSheet20('fhair','./female-hair-v20.webp',3,3);
installSheet20('mhair','./male-hair-v20.webp',3,3);
const av20Cache=new Map();
function avatarCell20(id,p,celebrate=false){
 const legacy=id==='maya'||id==='leo',col=['maya','leo','sofia','kai','rio'].indexOf(id);
 if(celebrate&&['maya','leo','sofia'].includes(id))return ['new',col,1,true];
 if(p.length>0&&p.style===0&&!p.accessory){const ladies=['maya','sofia','rio'],men=['leo','kai','alex'],f=ladies.includes(id),sheet=f?'fhair':'mhair';if(av20Sheets[sheet])return [sheet,(f?ladies:men).indexOf(id),Math.min(2,p.length-1),false]}
 if(id==='rio'||id==='alex'){
  if(p.accessory&&av20Sheets.extraWear)return ['extraWear',id==='rio'?0:1,p.accessory===1?0:1,false];
  if(av20Sheets.extra)return ['extra',id==='rio'?0:1,Math.min(2,p.style||0),false];
  return ['new',id==='rio'?2:1,0,false];
 }
 if(p.style&&av20Sheets.style)return ['style',col,p.style===2?1:0,false];
 if(legacy)return ['legacy',p.accessory===1?1:p.accessory>=2?2:0,id==='leo'?1:0,false];
 if(p.accessory)return ['wear',id==='sofia'?0:1,p.accessory===1?0:1,false];
 return ['new',id==='sofia'?0:1,0,false]
}
function paintMaterial20(d,i,h,s,l,w,color,source=.43){
 if(w<.04||!color)return;const [hh,ss,ll]=hslV12(...hexV12(color));
 const out=rgbV12(hh,Math.min(.94,ss*(.88+.23*s)),clampV12(ll+(l-source)*.86,.035,.94));
 for(let k=0;k<3;k++)d[i+k]=Math.round(d[i+k]+(out[k]-d[i+k])*w)
}
function avatarRaster20(id,p,celebrate=false){
 const [sheetKey,col,row,portrait]=avatarCell20(id,p,celebrate),sheet=av20Sheets[sheetKey];if(!sheet?.ready)return '';
 const ck=JSON.stringify([id,p,sheetKey,col,row,portrait,new Date().getMonth()]);if(av20Cache.has(ck))return av20Cache.get(ck);
 const canvas=document.createElement('canvas'),n=320;canvas.width=canvas.height=n;const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)return '';
 const cw=sheet.image.naturalWidth/sheet.cols,ch=sheet.image.naturalHeight/sheet.rows;
 ctx.fillStyle='#151a2a';ctx.fillRect(0,0,n,n);const scale=Math.min(n/cw,n/ch),w=cw*scale,ht=ch*scale;ctx.drawImage(sheet.image,col*cw,row*ch,cw,ch,(n-w)/2,(n-ht)/2,w,ht);
 const im=ctx.getImageData(0,0,n,n),d=im.data,palette=k=>humanPalette(id,k)[p[k]];
 const legacy=sheetKey==='legacy',female=['maya','sofia','rio'].includes(id),hairDef=({sofia:2,kai:3,rio:3,alex:2})[id]??1;
 // Determine silhouette bounds from all pixels unlike the dark backdrop. Preserve its shadows.
 let minY=n,maxY=0;for(let y=0;y<n;y++)for(let x=65;x<255;x++){const i=(y*n+x)*4,[h,s,l]=hslV12(d[i],d[i+1],d[i+2]);if(l>.23&&!(h>195&&h<250&&l<.28)){minY=Math.min(minY,y);maxY=Math.max(maxY,y)}}
 if(maxY-minY<90){minY=0;maxY=n}
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=(y*n+x)*4,[h,s,l]=hslV12(d[i],d[i+1],d[i+2]),v=(y-minY)/(maxY-minY),dx=Math.abs(x/n-.5);
  if(dx>.28||v<-.03||v>1.03||l<.085||(h>200&&h<245&&l<.145&&s<.5))continue;
  const skin=hueWeightV12(h,24,31)*smoothV12(.12,.25,s)*smoothV12(.17,.33,l);
  const hairEdge=(1-smoothV12(.21,.26,dx))*(1-smoothV12(female?.30:.135,female?.38:.20,v));
  const face=(1-smoothV12(.065,.115,dx))*smoothV12(.035,.075,v)*(1-smoothV12(.23,.31,v));
  const hairMask=hairEdge*(1-face*skin)*((h<80||h>320)?1:(l<.22?.82:0))*smoothV12(.075,.16,l)*(1-smoothV12(.67,.91,l));
  if(p.hair!==hairDef)paintMaterial20(d,i,h,s,l,hairMask,palette('hair'),id==='sofia'||id==='alex'?.52:.25);
  const bodyY=portrait?v>.34:v>.22&&v<(p.style===2&&female?.83:.55);
  const primary={maya:[282,70],leo:[182,60],sofia:[217,70],kai:[220,90],rio:[38,60],alex:[217,70],ugo:[5,65]}[id];
  const garment=hueWeightV12(h,...primary)*smoothV12(.09,.20,s)*smoothV12(.09,.19,l)*(1-skin*.65);
  if(p.outfit&&bodyY)paintMaterial20(d,i,h,s,l,garment,palette('outfit'),id==='kai'?.27:.43);
  if(!portrait&&p.bottom&&v>.50&&v<.86){const cloth=hueWeightV12(h,220,85)*smoothV12(.06,.18,s)*smoothV12(.09,.14,l)*(1-skin);paintMaterial20(d,i,h,s,l,cloth,palette('bottom'),.34)}
  if(!portrait&&p.shoes&&v>.885&&v<.98&&dx<.23){
   const sole=v>.955&&l>.58;const shoe=sole?.12:smoothV12(.12,.25,l)*(1-skin*.65);paintMaterial20(d,i,h,s,l,shoe,palette('shoes'),.69)
  }
  if(p.skin!==1){const hand=v>.30&&v<.55&&dx>.08,faceZone=v>.05&&v<.27;if(hand||faceZone)shadeV12(d,i,h,s,l,skin,{0:.07,2:-.065,3:-.12}[p.skin]||0,.95)}
  if(p.accessory>=2&&legacy&&v>.20&&v<.48&&dx<.12&&h>28&&h<63&&s>.30&&l>.26){const color=p.accessory===3?'#3e779c':p.accessory===4?'#448264':new Date().getMonth()===11?'#b3364b':'#9e7b49';paintMaterial20(d,i,h,s,l,.95,color,.52)}
 }
 ctx.putImageData(im,0,0);const result=canvas.toDataURL('image/webp',.89);av20Cache.set(ck,result);if(av20Cache.size>72)av20Cache.delete(av20Cache.keys().next().value);return result
}
function av20Markup(id,p,celebrate=false){const [s,c,r]=avatarCell20(id,p,celebrate),sheet=av20Sheets[s];const url=avatarRaster20(id,p,celebrate);return '<span class="wardrobe20" data-id="'+id+'" data-p="'+esc(JSON.stringify(p))+'" data-celebrate="'+(+celebrate)+'" style="background-image:'+(s==='legacy'?'var(--wardrobe-atlas)':'url('+sheet.url+')')+';background-size:'+sheet.cols*100+'% '+sheet.rows*100+'%;background-position:'+(c/(sheet.cols-1)*100)+'% '+(r/(sheet.rows-1)*100)+'%">'+(url?'<img alt="" src="'+url+'">':'')+'</span>'}
avatarArt=function(id=state.avatar,gear=state.gear,extra=''){id=AV20_RETIRED[id]||id;if(!AV20_HUMANS.includes(id))return av20OldArt(id,gear,extra);const a=PULSE_AVATARS.find(x=>x[0]===id);return '<span class="avatar-art avatar-v11 portrait-art avatar20 '+extra+'" role="img" aria-label="'+esc(local(a[1]))+'">'+av20Markup(id,humanPrefs(id),extra.includes('celebrate-success'))+'</span>'};
const labels20={...A11_LABELS,style:['Clothing style','Stile','Фасон одежды','Estilo','Style','Kleidungsstil','Estilo','服装款式','نمط الملابس','पोशाक','服装'],length:['Hair length','Lunghezza capelli','Длина волос','Largo del pelo','Longueur des cheveux','Haarlänge','Comprimento','头发长度','طول الشعر','बालों की लंबाई','髪の長さ'],bottom:['Bottom colour','Colore pantaloni','Цвет брюк / юбки','Color inferior','Couleur du bas','Hosenfarbe','Cor inferior','下装颜色','لون السروال','नीचे का रंग','ボトムの色']};
const ui20=(en,it,ru,es,fr,de,pt,zh,ar,hi,ja)=>[en,it,ru,es,fr,de,pt,zh,ar,hi,ja][['en','it','ru','es','fr','de','pt','zh','ar','hi','ja'].indexOf(state.base)]||en;
const label20=a=>ui20(...a);
function options20(id,k){
 const female=['maya','sofia','rio'].includes(id);
 if(k==='style')return [ui20('Casual','Casual','Повседневный'),ui20(female?'Skirt & flats':'Trousers & boots',female?'Gonna e scarpe':'Pantaloni e stivali',female?'Юбка и балетки':'Брюки и ботинки'),ui20(female?'Dress & heels':'Smart outfit',female?'Vestito e tacchi':'Completo elegante',female?'Платье и каблуки':'Элегантный комплект')];
 if(k==='length')return [ui20('Original','Originale','Исходная'),ui20('Short','Corti','Короткие'),ui20('Medium','Medi','Средние'),ui20('Long','Lunghi','Длинные')];
 if(k==='accessory')return [label20(A11_ACCESS[0].slice(1)),label20(A11_ACCESS[1].slice(1)),ui20('Seasonal scarf','Sciarpa stagionale','Сезонный шарф'),ui20('Blue winter scarf','Sciarpa blu','Голубой зимний шарф'),ui20('Green winter scarf','Sciarpa verde','Зелёный зимний шарф')];
 return humanPalette(id,k)
}
function av20Available(id,k){if(k==='style')return id==='rio'||id==='alex'?!!av20Sheets.extra:!!av20Sheets.style;if(k==='length')return !!av20Sheets[['maya','sofia','rio'].includes(id)?'fhair':'mhair'];if(k==='accessory')return true;return true}
avatarEditor=function(){
 if(!AV20_HUMANS.includes(state.avatar))return oldAvatarEditorV12();
 const id=state.avatar,p=humanPrefs(id),fields=['skin','hair','length','style','outfit','bottom','shoes','accessory'].filter(k=>av20Available(id,k));if(!fields.includes(lookField))lookField='outfit';
 const options=options20(id,lookField);
 return '<div class="look-tabs look-tabs20">'+fields.map(k=>'<button class="ghost '+(lookField===k?'active-look':'')+'" onclick="setLookField(\''+k+'\')" aria-pressed="'+(lookField===k)+'">'+esc(label20(labels20[k]))+'</button>').join('')+'</div><div class="look-options options20">'+options.map((v,j)=>'<button class="look-option '+(p[lookField]===j?'selected':'')+'" aria-pressed="'+(p[lookField]===j)+'" aria-label="'+esc(v.startsWith('#')?label20(labels20[lookField])+' '+(j+1):v)+'" onclick="changeLook(\''+lookField+'\','+j+')">'+(v.startsWith('#')?'<i style="background:'+v+'"></i>':'<small>'+esc(v)+'</small>')+'</button>').join('')+'</div>'+(['style','length','accessory'].includes(lookField)?'<small class="muted">'+ui20('Fitted looks switch the complete rendering.','I look cambiano l’intero abbigliamento.','Фасон, длина волос и аксессуар — отдельные образы.')+'</small>':'')+'<button class="ghost full" onclick="resetLook()">'+ui20('Default appearance','Aspetto predefinito','Внешность по умолчанию')+'</button>'
};
changeLook=function(k,v){const id=state.avatar;if(!AV20_HUMANS.includes(id)||!av20Available(id,k)||!labels20[k])return;v=Number(v);if(!Number.isInteger(v)||v<0||v>=options20(id,k).length)return;const p=humanPrefs(id);if(['style','length','accessory'].includes(k)&&v){p.style=p.length=p.accessory=0}p[k]=v;state.looks ||= {};state.looks[id]=p;save();showAvatar()};
const oldQuestions20=questionSet;
questionSet=function(items){return oldQuestions20(items).filter(q=>q.kind!=='picture')};
const PRAISE20={en:'Well done! You did it!',it:'Bravissimo! Hai fatto un ottimo lavoro!',ru:'Молодец! Отличная работа!',es:'¡Muy bien! ¡Lo lograste!',fr:'Bravo ! Tu as réussi !',de:'Sehr gut! Das hast du toll gemacht!',pt:'Muito bem! Conseguiste!',zh:'太棒了！你做到了！',ar:'أحسنت! لقد نجحت!',hi:'बहुत बढ़िया! तुमने कर दिखाया!',ja:'よくできました！すばらしい！'};
const oldFinish20=finishScreen;
finishScreen=function(mode,n,total){
 const isTest=typeof total==='number'&&total>0&&['practice','checkpoint','review','labtest','alphabet','basictest','pathlisten','pathmaster','pathdialogue','memory'].includes(mode);
 let awarded=false;if(isTest&&n===total&&total>=5&&active?.parentId){const id=state.base+':'+state.target+':'+active.parentId+':'+active.groupId+':'+mode;state.perfect20 ||= {};if(!state.perfect20[id]){state.perfect20[id]=true;state.tickets20=(state.tickets20||0)+1;awarded=true;save()}}
 oldFinish20(mode,n,total);
 if(!isTest||n/total<.8)return;const node=app.querySelector?.('.result-center');if(node){const ticket=awarded?'<button class="secondary full" onclick="startWarm20()">'+ui20('Bonus unlocked · Warm up!','Bonus sbloccato · Riscaldati!','Бонус открыт · Согрей героя!')+'</button>':'';node.insertAdjacentHTML('beforeend','<div class="praise20"><strong dir="auto">'+esc(PRAISE20[state.target])+'</strong><button class="ghost" onclick="praise20()">🔊</button></div>'+ticket)}
 const target=state.target;setTimeout(()=>{if(page==='result'&&state.target===target)praise20()},850)
};
function praise20(){speak(PRAISE20[state.target]||PRAISE20.en,state.target)}
const oldMission20=missionCards;
missionCards=function(){return '<button class="mission-row" onclick="startWarm20()"><span class="mission-icon">❄️</span><span><strong>'+ui20('Warm up!','Riscaldati!','Согрей героя!')+'</strong><small>'+ui20('Guess studied words · tickets: ','Indovina parole studiate · biglietti: ','Угадывай изученные слова · билеты: ')+(state.tickets20||0)+'</small></span></button>'+oldMission20()};
function letters20(s){return typeof Intl.Segmenter==='function'?Array.from(new Intl.Segmenter(lang(state.target)[3],{granularity:'grapheme'}).segment(s),x=>x.segment):Array.from(s)}
function warmWords20(){return allItems().filter(i=>{const s=norm(t(i));return (state.known[key(i)]||state.studySeen[key(i)])&&/^\p{L}[\p{L}\p{M}]*$/u.test(s)&&letters20(s).length>=2&&letters20(s).length<=12})}
let warm20=null;
function startWarm20(){const pool=warmWords20();if(!(state.tickets20>0)||!pool.length){toast(ui20('Complete a perfect lesson and study some words to unlock this game.','Completa una lezione perfetta e studia parole per sbloccare il gioco.','Закончи урок без ошибок и выучи слова, чтобы открыть игру.'));return}
 const item=shuffle(pool)[0],answer=letters20(norm(t(item))),keys=shuffle([...new Set([...answer,...shuffle(pool).slice(0,18).flatMap(i=>letters20(norm(t(i)))).slice(0,30)])].slice(0,Math.max(answer.length,14)));
 warm20={item,answer,keys,guessed:[],wrong:0,done:false,win:false};state.tickets20--;save();showWarm20()
}
function warmGuess20(j){const g=warm20;if(!g||g.done||!g.keys[j]||g.guessed.includes(g.keys[j]))return;const v=g.keys[j];g.guessed.push(v);const correct=g.answer.includes(v);if(!correct)g.wrong++;playSound(correct?'correct':'wrong');g.win=g.answer.every(c=>g.guessed.includes(c));g.done=g.win||g.wrong>=5;if(g.win){xp(25);playSound('perfect')}showWarm20()}
function showWarm20(){const g=warm20;if(!g)return;const good=g.answer.filter(c=>g.guessed.includes(c)).length,ratio=good/g.answer.length;render('<div class="lesson-shell card stack warm20"><div class="between"><button class="ghost" onclick="showAvatar()">← '+l('back')+'</button><span class="tag">'+g.wrong+'/5</span></div><h1>'+ui20('Warm up!','Riscaldati!','Согрей героя!')+'</h1><div aria-hidden="true" class="snow20 '+(g.win?'warm-win20':g.wrong?'shiver20':'')+'"><i class="snowhead20"><b></b><b></b><em></em></i><i class="snowbody20"></i>'+(ratio>=.3?'<i class="snowscarf20"></i>':'')+(ratio>=.7?'<i class="snowhat20"></i>':'')+'</div><p dir="auto">'+esc(native(g.item))+'</p><div dir="auto" class="warm-word20">'+g.answer.map(c=>'<span>'+esc(g.done||g.guessed.includes(c)?c:'·')+'</span>').join('')+'</div>'+(g.done?'<h2>'+ui20(g.win?'Wonderful! +25 XP':'Try again next time',g.win?'Bravissimo! +25 XP':'Riprova',g.win?'Отлично! +25 XP':'Попробуй ещё раз')+'</h2><button class="secondary" onclick="speak(t(warm20.item))">🔊 '+l('listen')+'</button><button class="primary" onclick="showAvatar()">'+l('continue')+'</button>':'<div class="warm-keys20">'+g.keys.map((c,j)=>'<button class="secondary" onclick="warmGuess20('+j+')" '+(g.guessed.includes(c)?'disabled':'')+'>'+esc(c)+'</button>').join('')+'</div>')+'</div>','warm20')}
/* Additional complete, aligned context phrases: no machine-generated nonsense distractors. */
const EXTRA20={
 family:`My cousin lives nearby.|Mio cugino abita qui vicino.|Мой двоюродный брат живёт рядом.|Mi primo vive cerca.|Mon cousin habite près d'ici.|Mein Cousin wohnt in der Nähe.|O meu primo mora perto.|我的表兄住在附近。|ابن عمي يسكن بالقرب مني.|मेरा चचेरा भाई पास में रहता है।|いとこは近くに住んでいます。
My niece is five years old.|Mia nipote ha cinque anni.|Моей племяннице пять лет.|Mi sobrina tiene cinco años.|Ma nièce a cinq ans.|Meine Nichte ist fünf Jahre alt.|A minha sobrinha tem cinco anos.|我的侄女五岁了。|عمر ابنة أخي خمس سنوات.|मेरी भतीजी पाँच साल की है।|姪は五歳です。
My nephew goes to school.|Mio nipote va a scuola.|Мой племянник ходит в школу.|Mi sobrino va a la escuela.|Mon neveu va à l'école.|Mein Neffe geht zur Schule.|O meu sobrinho vai à escola.|我的侄子上学。|ابن أخي يذهب إلى المدرسة.|मेरा भतीजा स्कूल जाता है।|甥は学校に通っています。
I have two grandchildren.|Ho due nipoti.|У меня двое внуков.|Tengo dos nietos.|J'ai deux petits-enfants.|Ich habe zwei Enkelkinder.|Tenho dois netos.|我有两个孙辈。|لدي حفيدان.|मेरे दो पोते-पोतियाँ हैं।|孫が二人います。
My stepbrother is older than me.|Il mio fratellastro è più grande di me.|Мой сводный брат старше меня.|Mi hermanastro es mayor que yo.|Mon demi-frère est plus âgé que moi.|Mein Stiefbruder ist älter als ich.|O meu irmão postiço é mais velho do que eu.|我的继兄比我大。|أخي غير الشقيق أكبر مني.|मेरा सौतेला भाई मुझसे बड़ा है।|義理の兄は私より年上です。
This is my mother's sister.|Questa è la sorella di mia madre.|Это сестра моей мамы.|Esta es la hermana de mi madre.|Voici la sœur de ma mère.|Das ist die Schwester meiner Mutter.|Esta é a irmã da minha mãe.|这是我妈妈的姐姐或妹妹。|هذه أخت أمي.|ये मेरी माँ की बहन हैं।|こちらは母の姉妹です。
We visit our grandparents on Sundays.|La domenica andiamo a trovare i nostri nonni.|По воскресеньям мы навещаем бабушку и дедушку.|Visitamos a nuestros abuelos los domingos.|Nous rendons visite à nos grands-parents le dimanche.|Sonntags besuchen wir unsere Großeltern.|Visitamos os nossos avós aos domingos.|我们星期天去看望祖父母。|نزور أجدادنا أيام الأحد.|हम रविवार को अपने दादा-दादी से मिलने जाते हैं।|日曜日に祖父母を訪ねます。
My aunt has a daughter.|Mia zia ha una figlia.|У моей тёти есть дочь.|Mi tía tiene una hija.|Ma tante a une fille.|Meine Tante hat eine Tochter.|A minha tia tem uma filha.|我姑妈有一个女儿。|لعمتي ابنة.|मेरी चाची की एक बेटी है।|叔母には娘がいます。
My parents live in another city.|I miei genitori vivono in un'altra città.|Мои родители живут в другом городе.|Mis padres viven en otra ciudad.|Mes parents vivent dans une autre ville.|Meine Eltern wohnen in einer anderen Stadt.|Os meus pais vivem noutra cidade.|我的父母住在另一个城市。|والداي يعيشان في مدينة أخرى.|मेरे माता-पिता दूसरे शहर में रहते हैं।|両親は別の町に住んでいます。
We have a big family.|Abbiamo una famiglia numerosa.|У нас большая семья.|Tenemos una familia grande.|Nous avons une grande famille.|Wir haben eine große Familie.|Temos uma família grande.|我们有一个大家庭。|لدينا عائلة كبيرة.|हमारा परिवार बड़ा है।|私たちは大家族です。`,
 greetings:`Good morning, how are you today?|Buongiorno, come stai oggi?|Доброе утро, как ты сегодня?|Buenos días, ¿cómo estás hoy?|Bonjour, comment vas-tu aujourd'hui ?|Guten Morgen, wie geht es dir heute?|Bom dia, como estás hoje?|早上好，你今天好吗？|صباح الخير، كيف حالك اليوم؟|सुप्रभात, आज आप कैसे हैं?|おはようございます。今日は元気ですか？
I'm fine, thank you.|Sto bene, grazie.|У меня всё хорошо, спасибо.|Estoy bien, gracias.|Je vais bien, merci.|Mir geht es gut, danke.|Estou bem, obrigado.|我很好，谢谢。|أنا بخير، شكرًا.|मैं ठीक हूँ, धन्यवाद।|元気です、ありがとう。
And how are you?|E tu come stai?|А ты как?|¿Y tú cómo estás?|Et toi, comment vas-tu ?|Und wie geht es dir?|E tu, como estás?|你呢？|وأنت، كيف حالك؟|और आप कैसे हैं?|あなたは元気ですか？
I'm a little tired today.|Oggi sono un po' stanco.|Сегодня я немного устал.|Hoy estoy un poco cansado.|Je suis un peu fatigué aujourd'hui.|Ich bin heute ein bisschen müde.|Hoje estou um pouco cansado.|我今天有点累。|أنا متعب قليلًا اليوم.|मैं आज थोड़ा थका हूँ।|今日は少し疲れています。
Nice to see you again.|Che piacere rivederti.|Рад снова тебя видеть.|Me alegra verte de nuevo.|Content de te revoir.|Schön, dich wiederzusehen.|É bom voltar a ver-te.|很高兴再次见到你。|سعيد برؤيتك مرة أخرى.|आपसे फिर मिलकर खुशी हुई।|また会えてうれしいです。
Have a nice weekend!|Buon fine settimana!|Хороших выходных!|¡Buen fin de semana!|Bon week-end !|Schönes Wochenende!|Bom fim de semana!|周末愉快！|عطلة نهاية أسبوع سعيدة!|आपका सप्ताहांत अच्छा हो!|よい週末を！
See you on Monday.|Ci vediamo lunedì.|Увидимся в понедельник.|Nos vemos el lunes.|À lundi.|Bis Montag.|Até segunda-feira.|星期一见。|أراك يوم الاثنين.|सोमवार को मिलते हैं।|月曜日に会いましょう。
Say hello to your family.|Saluta la tua famiglia.|Передавай привет своей семье.|Saluda a tu familia de mi parte.|Salue ta famille de ma part.|Grüß deine Familie von mir.|Cumprimenta a tua família por mim.|替我向你的家人问好。|سلّم لي على عائلتك.|अपने परिवार को मेरा नमस्कार कहना।|ご家族によろしく伝えてください。
Welcome to our home.|Benvenuto a casa nostra.|Добро пожаловать к нам домой.|Bienvenido a nuestra casa.|Bienvenue chez nous.|Willkommen bei uns zu Hause.|Bem-vindo à nossa casa.|欢迎来到我们家。|أهلًا وسهلًا في بيتنا.|हमारे घर में आपका स्वागत है।|我が家へようこそ。
Thank you for coming.|Grazie di essere venuto.|Спасибо, что пришёл.|Gracias por venir.|Merci d'être venu.|Danke, dass du gekommen bist.|Obrigado por teres vindo.|谢谢你来。|شكرًا على حضورك.|आने के लिए धन्यवाद।|来てくれてありがとう。`,
 shopping:`Do you have this in blue?|Ce l'ha in blu?|У вас есть это синего цвета?|¿Lo tiene en azul?|Vous l'avez en bleu ?|Haben Sie das in Blau?|Tem isto em azul?|这款有蓝色的吗？|هل لديكم هذا باللون الأزرق؟|क्या यह नीले रंग में है?|これの青はありますか？
Can I try on these trousers?|Posso provare questi pantaloni?|Можно примерить эти брюки?|¿Puedo probarme estos pantalones?|Puis-je essayer ce pantalon ?|Kann ich diese Hose anprobieren?|Posso experimentar estas calças?|我可以试穿这条裤子吗？|هل يمكنني تجربة هذا البنطال؟|क्या मैं ये पतलून पहनकर देख सकता हूँ?|このズボンを試着できますか？
The shoes are too small.|Le scarpe sono troppo piccole.|Туфли слишком маленькие.|Los zapatos son demasiado pequeños.|Les chaussures sont trop petites.|Die Schuhe sind zu klein.|Os sapatos são demasiado pequenos.|鞋子太小了。|الحذاء صغير جدًا.|जूते बहुत छोटे हैं।|靴が小さすぎます。
I need a larger size.|Mi serve una taglia più grande.|Мне нужен размер побольше.|Necesito una talla más grande.|Il me faut une taille plus grande.|Ich brauche eine größere Größe.|Preciso de um tamanho maior.|我需要大一号。|أحتاج إلى مقاس أكبر.|मुझे एक बड़ा साइज़ चाहिए।|もっと大きいサイズが必要です。
Where is the fitting room?|Dov'è il camerino?|Где примерочная?|¿Dónde está el probador?|Où est la cabine d'essayage ?|Wo ist die Umkleidekabine?|Onde fica o provador?|试衣间在哪里？|أين غرفة القياس؟|ट्रायल रूम कहाँ है?|試着室はどこですか？
This dress fits me well.|Questo vestito mi sta bene.|Это платье мне хорошо подходит.|Este vestido me queda bien.|Cette robe me va bien.|Dieses Kleid passt mir gut.|Este vestido fica-me bem.|这条裙子很合身。|هذا الفستان يناسبني جيدًا.|यह पोशाक मुझे अच्छी तरह फिट आती है।|このワンピースはぴったりです。
How much is the jacket?|Quanto costa la giacca?|Сколько стоит куртка?|¿Cuánto cuesta la chaqueta?|Combien coûte la veste ?|Wie viel kostet die Jacke?|Quanto custa o casaco?|这件夹克多少钱？|كم سعر السترة؟|जैकेट की कीमत कितनी है?|このジャケットはいくらですか？
Can I pay by card?|Posso pagare con la carta?|Можно оплатить картой?|¿Puedo pagar con tarjeta?|Puis-je payer par carte ?|Kann ich mit Karte bezahlen?|Posso pagar com cartão?|我可以刷卡吗？|هل يمكنني الدفع بالبطاقة؟|क्या मैं कार्ड से भुगतान कर सकता हूँ?|カードで払えますか？
I'd like a receipt, please.|Vorrei lo scontrino, per favore.|Мне нужен чек, пожалуйста.|Quisiera el recibo, por favor.|Je voudrais un ticket, s'il vous plaît.|Ich hätte gern den Kassenbon, bitte.|Queria o recibo, por favor.|请给我小票。|أريد الإيصال من فضلك.|कृपया मुझे रसीद दीजिए।|レシートをお願いします。
I'll take this one.|Prendo questo.|Я возьму это.|Me llevo este.|Je prends celui-ci.|Ich nehme das hier.|Levo este.|我就买这个。|سآخذ هذا.|मैं यह वाला लूँगा।|これにします。`
};
const COL20=['en','it','ru','es','fr','de','pt','zh','ar','hi','ja'];
const phraseGroups20=Object.fromEntries(Object.entries(EXTRA20).map(([id,rows])=>[id,rows.split('\n').map((line,j)=>{const a=line.split('|');if(a.length!==11)throw Error('V20 invalid locale row '+id+j);return {id:id+'-context20-'+j,icon:'',text:Object.fromEntries(COL20.map((l,k)=>[l,a[k]]))}})]));
const oldCourse20=availableCourse,courseCache20=new WeakMap();
availableCourse=function(){
 const old=oldCourse20();if(courseCache20.has(old))return courseCache20.get(old);
 const newer=old.map(c=>{const added=(phraseGroups20[c.id]||[]).filter(i=>!c.items.some(x=>norm(x.text.en)===norm(i.text.en)));if(!added.length)return c;return {...c,items:[...c.items,...added],added15:[...(c.added15||[]),...batches15(added,'v20-context',phraseNames15,'content',10)]}});
 courseCache20.set(old,newer);return newer
};
