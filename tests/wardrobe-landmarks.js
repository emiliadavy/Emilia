/* Image landmarks independently chosen from the original illustrations, not
 * from the generated mask. They catch semantic boundary errors (e.g. a collar
 * remaining purple, trousers changing with shoes or dark curls left behind).
 * This function is also run inside the real Chromium page in companions.py. */
(function testWardrobe(C){
 const marks=[
  {hair:[[189,30],[177,67],[155,88],[241,87]],outfit:[[181,86],[224,88]],bottom:[[200,160],[164,291],[222,291]],shoes:[[161,326],[223,326]],skin:[[200,58],[168,301],[220,301]]},
  {hair:[[199,31],[183,68],[165,88],[253,86]],outfit:[[195,88],[234,89]],bottom:[[217,164],[181,243],[244,243]],shoes:[[174,341],[237,338]],skin:[[212,58],[185,300],[222,300]]},
  {hair:[[199,29],[183,67],[165,87],[252,87]],outfit:[[185,99],[215,141],[174,245],[245,244]],shoes:[[175,340],[239,340]],skin:[[212,58],[185,300],[222,300]]},
  {hair:[[161,29],[177,17]],outfit:[[161,75],[203,79]],bottom:[[174,181],[144,288],[206,288]],shoes:[[141,320],[212,322]],skin:[[175,55],[153,55],[156,49]]},
  {hair:[[155,29],[149,49],[171,17]],outfit:[[155,76],[196,80]],bottom:[[175,180],[143,291],[198,291]],shoes:[[141,322],[204,322]],skin:[[169,55],[147,55]]},
  {hair:[[155,27],[150,47],[172,16]],outfit:[[155,76],[205,101],[168,205]],bottom:[[161,224],[143,284],[199,284]],shoes:[[141,322],[205,322]],skin:[[169,55],[173,64]]}
 ];
 const fields={hair:2,outfit:2,bottom:3,shoes:3};let landmarks=0,isolations=0,accessoryChecks=0;
 const diff=(a,b,k)=>Math.max(...[0,1,2].map(j=>Math.abs(a[k+j]-b[k+j])));
 for(let i=0;i<marks.length;i++){
  const id=i<3?'maya':'kai',p={...C.preferences(id),style:i%3},s=C.source(i);
  const original=C.recolor(s.art.data,s.mask.data,id,p);
  for(const [field,value] of Object.entries(fields)){
   if(!marks[i][field])continue;
   const next=C.recolor(s.art.data,s.mask.data,id,{...p,[field]:value});
   for(const [material,points] of Object.entries(marks[i]))for(const [x,y] of points){
    const d=diff(original,next,(y*360+x)*4);
    if(field===material){if(d<12)throw Error('Missed material landmark '+[i,field,x,y,d]);landmarks++}
    else {if(d!==0)throw Error('Cross-material landmark '+[i,field,material,x,y,d]);isolations++}
   }
  }
  for(const option of [1,2]){
   const layer=C.accessorySource(i,option).data,q={...p,accessory:option,scarf:0};
   const next=C.compositeAccessory(original,layer,id,q);
   const other=C.compositeAccessory(original,layer,id,{...q,scarf:3});
   let changed=0,shadeVariation=new Set();
   for(let k=0;k<layer.length;k+=4){
    const a=layer[k+3],y=Math.floor(k/4/360);
    if(a>200)shadeVariation.add(layer[k]*65536+layer[k+1]*256+layer[k+2]);
    if(diff(next,original,k)){if(!a||y>175)throw Error('Accessory escaped its cutout '+[i,option,k]);changed++}
    if(diff(next,other,k)&&(!a||option===1))throw Error('Scarf colour affects other pixels');
   }
   if(changed<800||shadeVariation.size<400)throw Error('Accessory is missing or flat '+[i,option,changed,shadeVariation.size]);
   accessoryChecks++;
  }
 }
 return {landmarks,isolations,accessoryChecks};
})
