const assert=require('node:assert/strict'),fs=require('node:fs');
const P=require('../placement260.js');
const bank=JSON.parse(fs.readFileSync('gate236.js','utf8').split('const bank=')[1].split(',copy=')[0]);
const codes=['en','ru','it','de','fr','es','pt','zh','ja','hi','ar'];
assert.deepEqual(Object.keys(P.typed).sort(),codes.slice().sort());
assert.deepEqual(Object.keys(bank).sort(),codes.slice().sort());
let pairs=0,combinations=0;
for(const base of codes){
 assert.equal(P.labels[base].length,6);
 for(const target of codes){
  if(base===target)continue;
  pairs++;
  assert.equal(bank[target].length,20);
  for(let band=0;band<5;band++){
   combinations++;
   for(let slot=0;slot<2;slot++){
    const row=P.row(target,band,slot);
    assert.ok(row[0].includes('___')&&row.length>=2);
    for(const answer of row.slice(1))assert.ok(P.written(target,band,slot,answer));
    assert.equal(P.written(target,band,slot,''),false);
    assert.equal(P.written(target,band,slot,'zzzzzzzz'),false);
   }
   for(let mc=0;mc<=4;mc++)for(let written=0;written<=2;written++){
    assert.equal(P.passes(band,6,mc+written,written),mc+written>=5&&written>=(band>=2?2:1));
   }
   assert.equal(P.passes(band,4,4,0),false);
   assert.equal(P.passes(band,6,4,0),false);
  }
 }
}
assert.equal(pairs,110);assert.equal(combinations,550);
assert.equal(P.recommendation(-1),'A1');
assert.equal(P.recommendation(0),'A1');
assert.equal(P.recommendation(1),'A2');
assert.equal(P.recommendation(4),'C1');
assert.ok(P.written('hi',0,0,'हूं')&&P.written('hi',0,0,'हूँ'));
assert.ok(P.written('ar',0,0,'طَالِبَة'));
assert.ok(!P.written('fr',0,0,'est'));
assert.ok(!P.written('fr',3,0,'partir'));
console.log('PASS: 110 directions, 550 level combinations, 110 written prompts, all feasible grading patterns and accepted variants.');
