/** Narrow data regression for the ambiguous aunt card, independent of browser. */
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync('upgrade-v20.js','utf8');
const start=source.indexOf('const EXTRA20=');
const end=source.indexOf('\n', source.indexOf('const phraseGroups20=',start));
assert.ok(start>=0&&end>start);
const data=vm.runInNewContext(source.slice(start,end)+'\n({COL20,phraseGroups20})');
const expected={
 en:"My father's sister has a daughter.",it:"La sorella di mio padre ha una figlia.",
 ru:"У сестры моего отца есть дочь.",es:"La hermana de mi padre tiene una hija.",
 fr:"La sœur de mon père a une fille.",de:"Die Schwester meines Vaters hat eine Tochter.",
 pt:"A irmã do meu pai tem uma filha.",zh:"我姑妈有一个女儿。",ar:"لعمتي ابنة.",
 hi:"मेरी बुआ की एक बेटी है।",ja:"父の姉妹には娘がいます。"
};
const cards=Object.values(data.phraseGroups20).flat();
const card=cards.find(i=>i.text.en===expected.en);
assert.ok(card);
assert.ok(card.id.startsWith('family-'));
assert.equal(data.COL20.length,11);
let checked=0;
for(const base of data.COL20)for(const target of data.COL20){
 if(base===target)continue;
 assert.equal(card.text[base],expected[base]);
 assert.equal(card.text[target],expected[target]);
 checked++;
}
assert.equal(checked,110);
assert.ok(!cards.some(i=>i.text.en==='My aunt has a daughter.'));
assert.ok(!fs.readFileSync('depth-v15.js','utf8').includes("if(k==='my aunt has a daughter'"));
console.log('PASS: shared family card uses consistent data across 110 directed pairs');
