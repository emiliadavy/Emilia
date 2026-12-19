/* V12: a real multilingual course projection and ordered study sequence.
   Never fall back to another language when translations are absent. */
availableCourse=function(){
 return COURSE.flatMap(c=>{
  const items=c.items.filter(i=>i.text[state.target]&&i.text[state.base]);
  if(items.length===c.items.length)return [c];
  if(c.coverageExpanded&&items.length>=5)return [{...c,items,partial:true}];
  return [];
 })
};
const COURSE_SEQUENCE={
 A1:'greetings introductions countries family feelings body jobs school time calendar colors shapes actions home furniture bathroom breakfast food fruit animals petscare sports hobbies outdoors weather town directionsbasic transport phone',
 A2:'routine schedules friends weekend party shopping clothing supermarket cooking restaurant banking postoffice renting housework hotel airport travel directions publictransport vacation museum cinema weatherplans online makingcalls doctor pharmacy petsvet emergency education',
 B1:'experiences storytelling future learning educationfuture relationships emotions health fitness housing community cultural foodculture travelproblems personalfinance shoppingonline complaints technology socialmedia news media books creativity communication problem work jobinterview workmeeting customer environment',
 B2:'opinions conflict psychology careerchange remote leadership humanresources negotiation projectmanagement logistics financebusiness marketing consumer presentations publicspeaking innovation technology digitalrights ai media_literacy globalisation educationpolicy science sustainability urban transportpolicy travelculture artdesign literature timeproductivity socialissues equality',
 C1:'formal language critical rhetoric academicwriting evidence researchmethods philosophy ethics deepconversations literarycrit culturalanalysis diplomacy governance lawlanguage journalism migration healthsystems climatescience economics economicpolicy risk audit organisations strategy negotiationadvanced designthinking entrepreneurship cyberpolicy futures complexsystems'
};
function sequenceRank(c){const ids=COURSE_SEQUENCE[c.level]?.split(' ')||[];const j=ids.indexOf(c.id.replaceAll(' ','_'));return j<0?999:j}
levelTopics=function(){return availableCourse().filter(c=>c.level===levelFilter&&c.id!=='numbers').sort((a,b)=>sequenceRank(a)-sequenceRank(b))};
const previousPathGroupsV12=pathGroups;
pathGroups=function(c){
 const groups=previousPathGroupsV12(c),named=!!LESSON_GROUPS[c.id],content=groups.filter(g=>g.type==='content');
 if(!named){
  const first=['Key vocabulary','Vocabolario essenziale','Ключевые слова','Vocabulario esencial','Vocabulaire essentiel','Wichtige Wörter','Vocabulário essencial','核心词汇','المفردات الأساسية','मुख्य शब्दावली'];
  const second=['Words in context','Parole nel contesto','Выражения в контексте','Palabras en contexto','Mots en contexte','Wörter im Kontext','Palavras em contexto','情境表达','كلمات في السياق','संदर्भ में शब्द'];
  const concepts=['Core concepts','Concetti chiave','Ключевые понятия','Conceptos clave','Concepts clés','Kernbegriffe','Conceitos-chave','核心概念','المفاهيم الأساسية','मुख्य अवधारणाएँ'];
  const apply=['Language in action','Lingua in azione','Применение на практике','Lengua en acción','Langue en action','Sprache in der Praxis','Língua em ação','实际运用','اللغة في التطبيق','भाषा का प्रयोग'];
  const advanced=['B2','C1'].includes(c.level);
  content.forEach((g,j)=>{if(j<2)g.names=Object.fromEntries(LANGS.map((a,k)=>[a[0],(j===0?(advanced?concepts:first):(advanced?apply:second))[k]]))})
 }
 const rank={content:0,listening:1,dialogue:2,speaking:3,discussion:4,mastery:5};
 return groups.sort((a,b)=>rank[a.type]-rank[b.type])
};
startPractice=function(items=active.items,mode='practice'){
 practiceMode=mode;const target=mode==='practice'?sessionItems(items,state.practiceSeen):items.slice(0,SESSION_SIZE);
 const pool=items.length>=4?items:[...items,...allItems().filter(i=>!items.includes(i)).slice(0,4-items.length)];
 const bank=questionSet(pool),kinds=['picture','translate','reverse','listen','definition','cloze','order','type','dictation'];
 const selected=[],used=new Set();
 // One exercise per card; choose a diversity of recognition and production tasks.
 for(const kind of ['picture','order','cloze','dictation','definition','type','listen','reverse','translate']){
  const q=bank.find(x=>x.kind===kind&&target.includes(x.item)&&!used.has(x.item.id));if(q){selected.push(q);used.add(q.item.id)}
 }
 for(const i of target)if(!used.has(i.id)){const q=bank.find(x=>x.item===i);if(q)selected.push(q)}
 questions=selected.sort((a,b)=>kinds.indexOf(a.kind)-kinds.indexOf(b.kind)).slice(0,SESSION_SIZE);qi=score=0;if(questions.length)showQuestion()
};
/* Real rendered garments: no flat vector accessory overlay. The atlas contains four full
   renderings for each person. Recolor only matching material pixels, with smooth edge
   weighting, retaining their luminance, shadows, stitching and original identity. */
const WARDROBE_CHOICES=[A11_ACCESS[0],A11_ACCESS[1],A11_ACCESS[2],A11_ACCESS[5]];
const wardrobePrefsOld=humanPrefs;
humanPrefs=function(id){const p=wardrobePrefsOld(id);p.accessory=p.accessory===5?5:([0,1,2].includes(p.accessory)?p.accessory:0);return p};
const wardrobeColumns={0:0,1:1,2:2,5:3};
let wardrobeImage=null,wardrobeReady=false;
const wardrobeCache=new Map();
const clampV12=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
function smoothV12(a,b,x){const t=clampV12((x-a)/(b-a));return t*t*(3-2*t)}
function hslV12(r,g,b){
 r/=255;g/=255;b/=255;const max=Math.max(r,g,b),min=Math.min(r,g,b),d=max-min,l=(max+min)/2;
 if(!d)return [0,0,l];const s=d/(1-Math.abs(2*l-1));let h=max===r?((g-b)/d)%6:max===g?(b-r)/d+2:(r-g)/d+4;return [((h*60+360)%360),s,l];
}
function rgbV12(h,s,l){const c=(1-Math.abs(2*l-1))*s,x=c*(1-Math.abs(((h/60)%2)-1)),m=l-c/2;let v=h<60?[c,x,0]:h<120?[x,c,0]:h<180?[0,c,x]:h<240?[0,x,c]:h<300?[x,0,c]:[c,0,x];return v.map(z=>Math.round((z+m)*255))}
function hexV12(z){return [1,3,5].map(i=>parseInt(z.slice(i,i+2),16))}
function hueWeightV12(h,center,width){const d=Math.abs(((h-center+540)%360)-180);return 1-smoothV12(width*.66,width,d)}
function paintV12(data,index,h,s,l,weight,color,brightness=0){
 if(weight<=.005)return;const [hh,ss,ll]=hslV12(...hexV12(color));
 const out=rgbV12(hh,clampV12(ss*(.7+s*.5)),clampV12(l+brightness));
 for(let k=0;k<3;k++)data[index+k]=Math.round(data[index+k]+(out[k]-data[index+k])*weight)
}
function shadeV12(data,index,h,s,l,weight,delta,sat=1){
 if(weight<=.005)return;const out=rgbV12(h,clampV12(s*sat),clampV12(l+delta*(.5+l*.5)));
 for(let k=0;k<3;k++)data[index+k]=Math.round(data[index+k]+(out[k]-data[index+k])*weight)
}
function wardrobeRaster(id,p){
 if(!wardrobeReady)return '';
 const key=id+':'+[p.accessory,p.outfit,p.skin,p.hair,p.shoes].join(',');if(wardrobeCache.has(key))return wardrobeCache.get(key);
 const n=320,canvas=document.createElement('canvas');canvas.width=canvas.height=n;const ctx=canvas.getContext('2d',{willReadFrequently:true});if(!ctx)return '';
 const cw=wardrobeImage.naturalWidth/4,ch=wardrobeImage.naturalHeight/2,col=wardrobeColumns[p.accessory]||0,row=id==='leo'?1:0;ctx.drawImage(wardrobeImage,col*cw,row*ch,cw,ch,0,0,n,n);
 const im=ctx.getImageData(0,0,n,n),d=im.data,maya=id==='maya';
 // The rows have slightly different positions; estimate the clothing centre from actual
 // jacket pixels in the raster instead of clipping the drawing to a guessed polygon.
 let cx=0,ct=0;
 for(let y=72;y<145;y++)for(let x=45;x<275;x++){const i=(y*n+x)*4,[h,s,l]=hslV12(d[i],d[i+1],d[i+2]);if(s>.23&&l>.16&&hueWeightV12(h,maya?285:183,maya?64:45)>.7){cx+=x;ct++}}
 cx=ct?cx/ct/n:.52;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){
  const i=(y*n+x)*4,[h,s,l]=hslV12(d[i],d[i+1],d[i+2]),u=x/n,v=y/n,dx=Math.abs(u-cx);
  if(l<.09||dx>.30)continue;
  const garment=hueWeightV12(h,maya?285:183,maya?68:50)*smoothV12(.10,.24,s)*smoothV12(.085,.18,l);
  const top=smoothV12(maya?.18:.14,maya?.24:.20,v)*(1-smoothV12(.465,.50,v));
  if(p.outfit&&humanPalette(id,'outfit')[p.outfit])paintV12(d,i,h,s,l,garment*top,humanPalette(id,'outfit')[p.outfit],p.outfit===5?-.035:0);
  // Skin coverage includes the face, neck, hands and ankles, not merely a face oval.
  // The warm scarf is excluded by the hand-zone and face-zone limits.
  const skinTone=hueWeightV12(h,23,29)*smoothV12(.12,.25,s)*smoothV12(.13,.25,l);
  const face=(1-smoothV12(.105,.155,dx))*smoothV12(.035,.06,v)*(1-smoothV12(p.accessory===2?.210:.255,p.accessory===2?.243:.292,v));
  const handWindow=smoothV12(.27,.30,v)*(1-smoothV12(.485,.525,v));const hands=handWindow*(1-smoothV12(.235,.275,dx))*(p.accessory===2?(dx>.115?1:1-smoothV12(.27,.32,v)):1);
  const ankle=smoothV12(.76,.80,v)*(1-smoothV12(.87,.91,v));
  if(p.skin!==1&&[0,2,3].includes(p.skin))shadeV12(d,i,h,s,l,skinTone*Math.max(face,hands,ankle),{0:.075,2:-.065,3:-.105}[p.skin],p.skin===0?.86:.93);
  const hairRegion=(1-smoothV12(maya?.275:.17,maya?.305:.195,v))*smoothV12(.003,.018,v)*(1-smoothV12(.23,.28,dx));
  const hairHue=hueWeightV12(h,22,45)*smoothV12(.03,.13,s)*(1-smoothV12(.35,.52,l));
  const faceExclusion=1-(1-smoothV12(maya?.105:.095,maya?.14:.13,dx))*smoothV12(maya?.043:.025,maya?.066:.044,v)*(1-smoothV12(maya?.25:.20,maya?.28:.23,v));
  if(p.hair!==1&&p.accessory!==5&&humanPalette(id,'hair')[p.hair])paintV12(d,i,h,s,l,hairRegion*hairHue*faceExclusion,humanPalette(id,'hair')[p.hair],p.hair===2?.055:p.hair===0||p.hair===3?-.035:0);
  const sole=smoothV12(.84,.875,v)*smoothV12(.16,.27,l)*(1-smoothV12(.22,.29,dx));
  if(p.shoes&&humanPalette(id,'shoes')[p.shoes])paintV12(d,i,h,s,l,sole,humanPalette(id,'shoes')[p.shoes],p.shoes===1?-.22:-.03)
 }
 ctx.putImageData(im,0,0);const url=canvas.toDataURL('image/webp',.88);wardrobeCache.set(key,url);if(wardrobeCache.size>100)wardrobeCache.delete(wardrobeCache.keys().next().value);return url
}
function wardrobeMarkup(id,p){const col=wardrobeColumns[p.accessory]||0,row=id==='leo'?1:0,url=wardrobeRaster(id,p);return '<span class="real-wardrobe" data-wardrobe-id="'+id+'" data-wardrobe-prefs="'+esc(JSON.stringify(p))+'" style="background-position:'+col*100/3+'% '+row*100+'%">'+(url?'<img alt="" src="'+url+'">':'')+'</span>'}
humanPortrait=function(id){return wardrobeMarkup(id,humanPrefs(id))};
if(typeof Image!=='undefined'){
 document.documentElement.style.setProperty('--wardrobe-atlas','url("'+WARDROBE_ATLAS+'")');
 wardrobeImage=new Image();wardrobeImage.onload=()=>{wardrobeReady=true;document.querySelectorAll('.real-wardrobe').forEach(el=>{const p=JSON.parse(el.dataset.wardrobePrefs);const url=wardrobeRaster(el.dataset.wardrobeId,p);if(url)el.innerHTML='<img alt="" src="'+url+'">'})};wardrobeImage.src=WARDROBE_ATLAS;
}
const oldChangeLookV12=changeLook;
changeLook=function(k,v){if(HUMAN_AVATARS.includes(state.avatar)&&k==='accessory'){const map=[0,1,2,5];const n=map[Number(v)];if(n===undefined)return;return oldChangeLookV12(k,n)}return oldChangeLookV12(k,v)};
const oldAvatarEditorV12=avatarEditor;
avatarEditor=function(){
 if(!HUMAN_AVATARS.includes(state.avatar))return oldAvatarEditorV12();
 const fields=['skin','hair','outfit','shoes','accessory'];if(!fields.includes(lookField))lookField='outfit';
 const p=humanPrefs(state.avatar),vs=lookField==='accessory'?WARDROBE_CHOICES:humanPalette(state.avatar,lookField);
 const actualIndex=lookField==='accessory'?[0,1,2,5].indexOf(p.accessory):p[lookField];
 return '<div class="look-tabs">'+fields.map(k=>'<button class="ghost '+(lookField===k?'active-look':'')+'" onclick="setLookField(\''+k+'\')" aria-pressed="'+(lookField===k)+'">'+esc(a11Text(A11_LABELS[k]))+'</button>').join('')+'</div><div class="look-options">'+vs.map((v,j)=>'<button class="look-option '+(actualIndex===j?'selected':'')+'" aria-pressed="'+(actualIndex===j)+'" aria-label="'+esc(lookField==='accessory'?a11Text(v.slice(1)):a11Text(A11_LABELS[lookField])+' '+(j+1))+'" onclick="changeLook(\''+lookField+'\','+j+')">'+(lookField==='accessory'?'<span>'+v[0]+'</span><small>'+esc(a11Text(v.slice(1)))+'</small>':'<i style="background:'+v+'"></i>')+'</button>').join('')+'</div><button class="ghost full" onclick="resetLook()">'+tr('Default appearance','Aspetto predefinito','Внешность по умолчанию')+'</button>'
};
/* A recommended next lesson is visible, but all lessons remain freely selectable. */
const showPathV12=showPath;
showPath=function(id,p=0){
 showPathV12(id,p);const c=findTopic(id);if(!c||!app.querySelector)return;
 const groups=pathGroups(c),next=groups.find(g=>!groupProgress(c,g).done);
 if(!next)return;
 const label=a11('Continue learning','Continua a imparare','Продолжить обучение','Continuar aprendiendo','Continuer à apprendre','Weiterlernen','Continuar aprendendo','继续学习','متابعة التعلم','सीखना जारी रखें');
 const btn=app.querySelector('button[onclick^="previewTopic"]');
 if(btn){btn.textContent=label+' → '+groupTitle(next);btn.onclick=()=>openPathGroup(id,next.id)}
 const index=groups.indexOf(next)-pathPage*3;
 if(index>=0&&index<3)app.querySelectorAll('.path-row')[index]?.classList.add('recommended-lesson')
};
