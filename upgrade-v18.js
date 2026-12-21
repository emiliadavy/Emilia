/* V18: Japanese as both source and target; stable card and profile IDs. */
(()=>{
const saved=typeof RAW18!=='undefined'?RAW18:readState();
const jaNames=['英語','イタリア語','ロシア語','スペイン語','フランス語','ドイツ語','ポルトガル語','中国語（普通話）','アラビア語','ヒンディー語','日本語'];
const names=['Japanese','Giapponese','Японский','Japonés','Japonais','Japanisch','Japonês','日语','اليابانية','जापानी'];
for(let j=0;j<LANGS.length;j++){let id=LANGS[j][0];if(EXTRA_LANG_NAMES[id])EXTRA_LANG_NAMES[id].push(names[j]);if(LANG_LABELS[id])LANG_LABELS[id].ja=names[j]}
EXTRA_LANG_NAMES.ja=jaNames;EXTRA_LEVELS.ja=['初級','初中級','中級','中上級','上級'];
LANGS.push(['ja','日本語','🇯🇵','ja-JP']);
UI.ja={...UI.en,learn:'学習',words:'単語帳',progress:'進捗',settings:'設定',welcome:'自信を持って会話しよう',subtitle:'言語・レベル・テーマを選び、学習して練習しましょう。',base:'母語',target:'学びたい言語',level:'レベル',choose:'コースを選ぶ',start:'学習を始める',change:'コースを変更',topics:'学習テーマ',all:'全レベル',continue:'続ける',back:'戻る',exit:'レッスンを終了',study:'学習',studyDesc:'イラスト・翻訳・発音付きカード',practice:'練習',practiceDesc:'翻訳・リスニング・穴埋め・語順',match:'ペアを作る',matchDesc:'単語と意味を合わせる',reading:'読解',readingDesc:'短い文章と問題',speaking:'発話',speakingDesc:'聞いて繰り返し、録音する',review:'復習',reviewDesc:'間違えた単語を復習する',listen:'聞く',listenSlow:'ゆっくり',next:'次へ',correct:'正解！',wrong:'もう一度',check:'確認',finish:'終了',alphabet:'文字',done:'完了',answer:'答え',today:'今日',streak:'連続学習',points:'ポイント',search:'検索',noSpeech:'音声読み上げに対応していません',voiceMissing:'音声を利用できません'};
for(const c of COURSE){const a=JA_TOPICS18[c.id];if(!a||a.words.length!==c.items.length)throw Error('V18 Japanese alignment: '+c.id);c.names={...c.names,ja:a.title};c.items.forEach((i,j)=>i.text.ja=a.words[j]);}
for(const [id,rows] of Object.entries(BANK15)){const a=JA_BANK18[id];if(!a||a.length!==rows.length)throw Error('V18 bank alignment: '+id);rows.forEach((i,j)=>i.text.ja=a[j]);}
// Repair legacy partial rows only when the English and at least two other translations match.
const all=[...COURSE.flatMap(c=>c.items),...Object.values(BANK15).flat()];
for(const row of ALIGNED18){if(row.length!==7)throw Error('V18 alignment '+row[0]);for(const i of all.filter(i=>i.text.en===row[0]))['es','de','pt','zh','ar','hi'].forEach((code,j)=>{if(!i.text[code])i.text[code]=row[j+1]})}
const valid=all.filter(full15), exact=new Map();
for(const i of valid){const k=norm(i.text.en);if(!exact.has(k))exact.set(k,[]);exact.get(k).push(i)}
for(const i of all.filter(i=>!full15(i))){const candidates=exact.get(norm(i.text.en))||[];const j=candidates.find(j=>['it','ru','fr'].filter(l=>i.text[l]&&norm(i.text[l])===norm(j.text[l])).length>=2);if(j)for(const [code] of LANGS)if(!i.text[code])i.text[code]=j.text[code];}
const copy={parts:'パート',listening:'リスニング',discussion:'自由会話',answerOut:'自分の言葉で答える',answered:'答えました',speaking:'声に出して話す',mastery:'総合テスト',dialogue:'実践会話',lessons:'レッスン',completed:'完了',due:'記憶の庭',dueNow:'復習の時間',notDue:'復習の時間になったら戻りましょう。',reply:'自然な返事を選ぶ',preview:'ウォームアップ',cards:'新しい表現'};
for(const [key,value] of Object.entries(copy))PATH_COPY[key].push(value);
wordNames15.ja='単語と表現';phraseNames15.ja='文脈で学ぶフレーズ';recapNames15.ja='関連語彙';recapPhraseNames15.ja='関連フレーズ';drillNames15.ja='文章チャレンジ';
const prof={title:'プロフィール',name:'名前',unnamed:'プロフィール',create:'プロフィールを作成',edit:'名前を変更',switch:'プロフィール切替',local:'この端末のみ。クラウド同期は未接続です。',keep:'現在の進捗は元のプロフィールに保存されます。',save:'保存',active:'使用中',error:'保存できませんでした。進捗は変更されていません。',blank:'名前を入力してください。'};
for(const [k,v] of Object.entries(prof))profileText16[k]+='|'+v;
const extra={'One world. Many voices.':'一つの世界、さまざまな声。','Foundations':'基礎','Letters, sounds and numbers.':'文字・音・数字','Numbers':'数字','Sounds':'発音','Listen and identify':'聞いて選ぶ','What do you hear?':'何と聞こえますか？','Choose the natural reply':'自然な返事を選ぶ','Phrases in context':'文脈のフレーズ','Words & expressions':'単語と表現','Ordinal numbers':'序数','Cardinal numbers':'基数','Your course':'あなたのコース','Self-study':'自主学習','Daily challenge':'毎日のチャレンジ','My profile':'プロフィール'};
for(const [k,v] of Object.entries(extra))(EXTRA_COPY[k]??={}).ja=v;
const scen={
 introductions:[['あなたの名前はアンナです。','マリアといいます。','ソフィアといいます。','ローラといいます。'],['出身はイタリアです。','スペイン出身です。','ドイツ出身です。','フランス出身です。'],['話せるのは英語です。','フランス語を話します。','ドイツ語を話します。','スペイン語を話します。'],['趣味は音楽を聴くことです。','読書が好きです。','サッカーをするのが好きです。','絵を描くのが好きです。']],
 greetings:[['今日は元気です。','疲れています。','具合が悪いです。','心配です。']],
 travel:[['ホテルまで徒歩5分です。','徒歩10分です。','徒歩20分です。','徒歩30分です。'],['信号を右に曲がります。','信号を左に曲がってください。','まっすぐ進んでください。','ロータリーで右に曲がってください。']],
 workmeeting:[['提案に全面的に賛成です。','その提案に反対です。','考える時間が必要です。','費用が心配です。']],
 'v14-personal-details':[['姓はロッシです。','姓はビアンキです。','姓はヴェルディです。','姓はコスタです。'],['年齢は12歳です。','13歳です。','11歳です。','20歳です。']]
};
for(const [id,ss] of Object.entries(SCENARIOS14))ss.forEach((s,j)=>{const a=scen[id]?.[j];if(a){s.clue.ja=a[0];s.options.forEach((o,k)=>o.ja=a[k+1]);}});
const oldWords=wordsOf;wordsOf=function(s,code){if(code==='ja'&&typeof Intl.Segmenter==='function')return Array.from(new Intl.Segmenter('ja',{granularity:'word'}).segment(s)).filter(x=>x.isWordLike).map(x=>x.segment);return oldWords(s,code)};
decks15.clear();v14Indexes.clear();for(const k of Object.keys(deCourseCache))delete deCourseCache[k];
if(saved.base==='ja'||saved.target==='ja'){state.base=saved.base;state.target=saved.target;levelFilter=state.level=saved.level||'A1'}
const oldGroup=groupTitle;groupTitle=function(g){if(state.base==='ja'&&!g.names?.ja){return g.type==='content'?'単語と表現'+(g.id.match(/\d+$/)?.[0]?' '+g.id.match(/\d+$/)[0]:''):(copy[g.type]||oldGroup(g))}return oldGroup(g)};
})();
/* Japanese foundations: kana, voiced kana, contracted syllables, reading,
   elementary kanji and large cardinal / ordinal numbers. */
const KANA18='あ:a い:i う:u え:e お:o か:ka き:ki く:ku け:ke こ:ko さ:sa し:shi す:su せ:se そ:so た:ta ち:chi つ:tsu て:te と:to な:na に:ni ぬ:nu ね:ne の:no は:ha ひ:hi ふ:fu へ:he ほ:ho ま:ma み:mi む:mu め:me も:mo や:ya ゆ:yu よ:yo ら:ra り:ri る:ru れ:re ろ:ro わ:wa を:o ん:n が:ga ぎ:gi ぐ:gu げ:ge ご:go ざ:za じ:ji ず:zu ぜ:ze ぞ:zo だ:da ぢ:ji づ:zu で:de ど:do ば:ba び:bi ぶ:bu べ:be ぼ:bo ぱ:pa ぴ:pi ぷ:pu ぺ:pe ぽ:po きゃ:kya きゅ:kyu きょ:kyo しゃ:sha しゅ:shu しょ:sho ちゃ:cha ちゅ:chu ちょ:cho にゃ:nya にゅ:nyu にょ:nyo ひゃ:hya ひゅ:hyu ひょ:hyo みゃ:mya みゅ:myu みょ:myo りゃ:rya りゅ:ryu りょ:ryo ぎゃ:gya ぎゅ:gyu ぎょ:gyo じゃ:ja じゅ:ju じょ:jo びゃ:bya びゅ:byu びょ:byo ぴゃ:pya ぴゅ:pyu ぴょ:pyo'.split(' ').map(x=>{const [a,b]=x.split(':');return [a,b,a]});
const kat18=s=>Array.from(s,c=>String.fromCharCode(c.charCodeAt(0)+96)).join('');
const KANJI18='一:いち 二:に 三:さん 四:よん 五:ご 六:ろく 七:なな 八:はち 九:きゅう 十:じゅう 百:ひゃく 千:せん 万:まん 円:えん 日:ひ 月:つき 火:ひ 水:みず 木:き 金:かね 土:つち 山:やま 川:かわ 田:た 人:ひと 口:くち 目:め 耳:みみ 手:て 足:あし 力:ちから 女:おんな 男:おとこ 子:こ 母:はは 父:ちち 友:とも 名:な 年:とし 時:とき 分:ふん 今:いま 朝:あさ 夜:よる 上:うえ 下:した 左:ひだり 右:みぎ 中:なか 外:そと 前:まえ 後:あと 大:おおきい 小:ちいさい 新:あたらしい 古:ふるい 高:たかい 安:やすい 白:しろ 黒:くろ 赤:あか 青:あお 花:はな 雨:あめ 空:そら 海:うみ 石:いし 魚:さかな 犬:いぬ 猫:ねこ 鳥:とり 本:ほん 車:くるま 駅:えき 道:みち 店:みせ 国:くに 学:がく 校:こう 先:さき 生:せい 食:しょく 飲:いん 見:みる 聞:きく 読:よむ 書:かく 話:はなす 行:いく 来:くる 休:やすむ 買:かう 帰:かえる 入:はいる 出:でる 立:たつ 座:すわる 作:つくる 言:いう 思:おもう'.split(' ').map(x=>{const [a,b]=x.split(':');return [a,b,b]});
const SOUND18=[['っ / ッ','kitte · double consonant','きって'],['ー','kōhī · long vowel','コーヒー'],['おう','gakkō · long o','がっこう'],['えい','sensei · long e','せんせい'],['ん','hon · nasal n','ほん'],['は','wa · topic particle','わたしは'],['へ','e · direction particle','とうきょうへ'],['を','o · object particle','みずを'],['し','shi','しお'],['ち','chi','ちず'],['つ','tsu','つき'],['ふ','fu','ふね'],['りゃ','rya','りゃく'],['ティ','ti','パーティー'],['ファ','fa','ファイル'],['ヴ','vu','ヴァイオリン']];
function jpNum18(n){if(n===0)return '零';const d='零一二三四五六七八九';if(n>=1e8)return jpNum18(Math.floor(n/1e8))+'億'+(n%1e8?jpNum18(n%1e8):'');if(n>=1e4)return jpNum18(Math.floor(n/1e4))+'万'+(n%1e4?jpNum18(n%1e4):'');let s='';for(const [v,u] of [[1000,'千'],[100,'百'],[10,'十']]){const k=Math.floor(n/v);if(k)s+=(k===1?'':d[k])+u;n%=v}return s+(n?d[n]:'')}
const VALUES18=[...Array.from({length:21},(_,i)=>i),21,25,30,36,47,50,58,69,72,80,83,94,99,100,101,110,125,200,300,400,500,600,700,800,900,999,1000,2000,3000,8000,10000,25000,100000,1000000,10000000,100000000,1000000000];
const JP_FOUND18={hiragana:KANA18,katakana:KANA18.map(([a,b])=>[kat18(a),b,kat18(a)]),kanji:KANJI18,sounds:SOUND18,numbers:VALUES18.map(n=>[String(n),jpNum18(n),jpNum18(n)]),ordinals:VALUES18.filter(n=>n>0).map(n=>['#'+n,n===1?'第一 / 一番目':jpNum18(n)+'番目',jpNum18(n)+'番目'])};
const labels18={hiragana:'ひらがな · Hiragana',katakana:'カタカナ · Katakana',kanji:'漢字 · Kanji',sounds:'発音 · '+(typeof lex==='function'?'Sounds':''),numbers:'数字 · 123',ordinals:'序数 · 1st'};
const oldBasicRows18=basicRows,oldBasics18=showBasics,oldAlphabet18=showAlphabet,oldQuiz18=startBasicQuiz,oldQuestion18=showBasicQuestion;
basicRows=function(){return state.target==='ja'?(JP_FOUND18[basicMode]||KANA18):oldBasicRows18()};
showAlphabet=function(p=0){return state.target==='ja'?showBasics('hiragana',p):oldAlphabet18(p)};
showBasics=function(mode=basicMode,p=0){if(state.target!=='ja'){if(!['alphabet','sounds','numbers','ordinals'].includes(mode))mode='numbers';return oldBasics18(mode,p)}
 stopVoice();active=null;basicMode=JP_FOUND18[mode]?mode:'hiragana';const rows=basicRows(),pages=Math.ceil(rows.length/6);basicPage=Math.max(0,Math.min(p,pages-1));const prev=Math.max(0,basicPage-1),next=Math.min(pages-1,basicPage+1);
 render('<div class="lesson-shell stack jp-found18"><button class="ghost" onclick="home()">← '+esc(l('back'))+'</button><h2>'+esc(lex('Japanese foundations','Basi del giapponese','Основы японского'))+'</h2><div class="jp-tabs18">'+Object.entries(labels18).map(([k,v])=>'<button class="secondary '+(k===basicMode?'selected':'')+'" onclick="showBasics(\''+k+'\',0)">'+esc(v)+'</button>').join('')+'</div><div class="basic-grid">'+rows.slice(basicPage*6,basicPage*6+6).map((r,j)=>'<button class="basic-tile" onclick="speakBasic('+(basicPage*6+j)+')"><strong>'+esc(r[0])+'</strong><span>'+esc(r[1])+'</span><i>♪</i></button>').join('')+'</div><div class="between"><button class="ghost" onclick="showBasics(basicMode,'+prev+')" '+(basicPage===0?'disabled':'')+'>‹</button><span>'+(basicPage+1)+' / '+pages+'</span><button class="ghost" onclick="showBasics(basicMode,'+next+')" '+(basicPage===pages-1?'disabled':'')+'>›</button></div><button class="primary full" onclick="startBasicQuiz()">'+esc(lex('Listen and identify','Ascolta e riconosci','Послушай и найди'))+' →</button></div>','basics')
};
startBasicQuiz=function(){if(state.target!=='ja')return oldQuiz18();const n=basicRows().length;basicQuiz=shuffle(Array.from({length:Math.min(6,n-basicPage*6)},(_,j)=>basicPage*6+j));basicIndex=basicScore=0;showBasicQuestion()};
showBasicQuestion=function(){if(state.target!=='ja')return oldQuestion18();basicLocked=false;const rows=basicRows(),a=basicQuiz[basicIndex],same=x=>norm(rows[x][2])===norm(rows[a][2])||norm(rows[x][1])===norm(rows[a][1]);const opts=shuffle([a,...shuffle(rows.map((_,j)=>j).filter(j=>j!==a&&!same(j))).slice(0,3)]);render('<div class="lesson-shell stack"><button class="ghost" onclick="showBasics(basicMode,basicPage)">← '+esc(l('back'))+'</button>'+bar(basicIndex,basicQuiz.length)+'<h2>'+esc(lex('What do you hear?','Cosa senti?','Что ты слышишь?'))+'</h2><button class="primary full" onclick="speakBasic('+a+')">🔊 '+esc(l('listen'))+'</button><div class="grid">'+opts.map(j=>'<button class="choice" data-basic="'+j+'" onclick="answerBasic('+j+')">'+esc(rows[j][0])+(basicMode==='kanji'?' · '+esc(rows[j][1]):'')+'</button>').join('')+'</div><p id="basicfeedback" aria-live="polite"></p><button id="basicnext" class="primary hidden" onclick="nextBasic()">'+esc(l('next'))+'</button></div>','basicquiz')};
(EXTRA_COPY['Japanese foundations']??={}).ja='日本語の基礎';
if(page==='welcome')showWelcome();
/* Japanese reader: connected mini-texts and matching comprehension checks.
   When there is no authored passage, use the actual study sentences instead
   of displaying a missing translation or a question about another passage. */
Object.assign(UI.ja,{prev:'前へ',rightAnswer:'正しい答え',type:'入力する',translate:'翻訳する',translateTo:'翻訳してください',cloze:'空欄を埋める',order:'正しい語順に並べる',hear:'聞こえた表現を選ぶ',matchPrompt:'ペアを見つける',pick:'選択',reveal:'翻訳を表示',hide:'隠す',record:'録音',stop:'停止',playback:'再生',recordInfo:'録音はこの端末内だけで使用します。',micError:'マイクを利用できません。',complete:'レッスン完了！',lesson:'レッスン',items:'カード',activities:'練習',xp:'XP',days:'日',completed:'完了済み',accuracy:'正答率',empty:'まだありません',saved:'覚えた単語',alphabetDesc:'文字と発音',alphabetHint:'タップして聞く',alphabetPractice:'文字の練習',course:'コース',text:'短い文章',textHelp:'文章を読んで質問に答えましょう。',question:'質問',questionMeaning:'この表現の意味は？',retry:'もう一度',skip:'スキップ',mode:'モード',daily:'毎日の練習',remember:'覚えた',again:'もう一度',noReview:'復習する単語はありません。',levelHint:'レベルを選択',limited:'短いレッスン',install:'ホーム画面に追加',settingsIntro:'',speakPrompt:'聞いて声に出しましょう',example:'例',lessonContent:'学習内容',clear:'クリア',selected:'選択済み',premium:'',native:'母語',chooseLevel:'レベル選択',units:'テーマ',learnMore:'もっと学ぶ',audio:'音声',typing:'入力',definition:'意味',score:'スコア',recorded:'録音済み',self:'自主学習',grammar:'文法',onboarding:'コースを選ぶ',menu:'メニュー',practiceFirst:'まず練習しよう',word:'単語',wrongPair:'違う組み合わせです',contextual:'文脈で読む'});
const JP_READ18={
 greetings:['おはようございます！お元気ですか？元気です。ありがとうございます。また明日！','話し手の気分はどうですか？|元気|怒っている|疲れている'],
 introductions:['アンナといいます。イタリア出身です。ローマに住んでいます。外国語を勉強しています。','アンナはどこに住んでいますか？|ローマ|ベルリン|パリ'],
 numbers:['りんごが二つ、バナナが三本あります。かごは10ユーロです。','りんごはいくつありますか？|二つ|三つ|十個'],
 family:['私の家族は大家族です。母と父は兄と一緒に住んでいます。姉は近くに住んでいます。','近くに住んでいるのは誰ですか？|姉|祖父|子供'],
 animals:['犬を飼っています。友達は猫とうさぎを飼っています。私たちは動物が大好きです。','友達は何を飼っていますか？|猫とうさぎ|馬と魚|犬と鳥'],
 food:['朝食にはパンとチーズとりんごを食べます。コーヒーを飲みます。水も欲しいです。','朝食に何を飲みますか？|コーヒー|ジュース|お茶'],
 colors:['シャツは青く、靴は黒です。ジャケットが必要です。','靴は何色ですか？|黒|青|緑'],
 home:['窓のそばにいすがあります。鍵は台所にあります。鍵はどこですか？','鍵はどこにありますか？|台所|浴室|ベッドのそば'],
 hobbies:['土曜日は本を読んだり、音楽を聴いたりするのが好きです。自転車に乗るのも好きです。','土曜日は何をするのが好きですか？|読書と音楽|水泳と絵|サッカーとダンス'],
 outdoors:['太陽が輝いています。公園には木と花があります。散歩に行きましょう。','天気はどうですか？|晴れ|雨|雪'],
 time:['今日は月曜日です。明日は火曜日です。週末に友達と会いたいです。今何時ですか？','いつ友達と会いたいですか？|週末|今日|明日']
};
for(const [id,[s]] of Object.entries(JP_READ18))if(miniText[id])miniText[id].ja=s;
const oldReadText18=readingText,oldStartRead18=startReading;
readingText=function(code){if(state.base!=='ja'&&state.target!=='ja')return oldReadText18(code);if(miniText[active.id]?.ja)return miniText[active.id][code];return readingCardItems().map(i=>t(i,code)).join(' ')};
startReading=function(){if(state.base!=='ja'&&state.target!=='ja')return oldStartRead18();readReveal=false;readingDone=false;readingCorrect=0;readingIdx=0;readingItems=shuffle(readingCardItems()).slice(0,3);readingComprehension=JP_READ18[active.id]?(state.base==='ja'?JP_READ18[active.id][1].split('|'):['en','it','ru'].includes(state.base)?local(READING_Q[active.id]):null):null;readingItem=readingItems[0];readingOpts=readingComprehension?shuffle(readingComprehension.slice(1)):choices(active.items,readingItem,state.base);showReading()};
if(page==='welcome'&&state.base==='ja')showWelcome();
