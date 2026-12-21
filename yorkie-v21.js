/* Go Easy 20.1 – Yorkie companion. Original art, same local profile and rewards. */
const YORKIE21='yorkie';
const YORKIE_NAMES21=['Yorkie','Yorkshire','Йоркшир'];
EXTRA_COPY.Yorkie={es:'Yorkshire',fr:'Yorkshire',de:'Yorkshire',pt:'Yorkshire',zh:'约克夏',ar:'يوركشاير',hi:'यॉर्कशायर',ja:'ヨークシャー'};
if(!PULSE_AVATARS.some(a=>a[0]===YORKIE21))PULSE_AVATARS.push([YORKIE21,YORKIE_NAMES21,'']);
const yorkiePreviousArt21=avatarArt;
avatarArt=function(id=state.avatar,gear=state.gear,extra=''){
 if(id!==YORKIE21)return yorkiePreviousArt21(id,gear,extra);
 const medals=Object.values(state.bonusWins||{}).filter(x=>x>=80).length;
 const frame=medals?' earned-frame frame-'+Math.min(4,medals):'';
 return '<span class="avatar-art avatar-v11 fixed-companion yorkie21 '+extra+frame+'" role="img" aria-label="'+esc(local(YORKIE_NAMES21))+'"></span>';
};
const yorkiePreviousEditor21=avatarEditor;
avatarEditor=function(){
 if(state.avatar!==YORKIE21)return yorkiePreviousEditor21();
 return '<div class="card companion-note">'+esc(ui20(
 'Your Yorkie keeps its signature purple bandana. Complete bonus missions to earn medals and frames.',
 'Il tuo Yorkshire mantiene la sua bandana viola. Completa le missioni bonus per ottenere medaglie e cornici.',
 'Йоркшир сохраняет свою фирменную фиолетовую бандану. Выполняй бонусные задания и получай медали и рамки.',
 'Tu Yorkshire conserva su pañuelo violeta. Completa las misiones para ganar medallas y marcos.',
 'Ton Yorkshire garde son bandana violet. Termine les missions pour gagner des médailles et des cadres.',
 'Dein Yorkshire behält sein violettes Halstuch. Verdiene Medaillen und Rahmen durch Bonusmissionen.',
 'O teu Yorkshire mantém a bandana roxa. Completa missões para ganhar medalhas e molduras.',
 '你的约克夏保留紫色头巾。完成奖励任务，赢取奖章和相框。',
 'يحتفظ يوركشاير بوشاحه الأرجواني. أكمل المهام الإضافية لكسب الميداليات والإطارات.',
 'तुम्हारा यॉर्कशायर अपना बैंगनी स्कार्फ रखता है। बोनस मिशन पूरे करके पदक और फ़्रेम कमाओ।',
 'ヨークシャーは紫のバンダナがトレードマーク。ボーナスミッションでメダルやフレームを獲得しよう。'
 ))+'</div>';
};
