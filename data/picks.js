// Claudeが毎日提案する映像。date の日になると「今日の3本」に出て、ライブラリにも入ります。
// pickType: "受賞" | "好み" | "勉強"  / why: なぜ見てほしいか / watch: 見どころ / award: 受賞歴
window.PICKS = [
  {date:"2026-12-07", id:"a8dgNdJVluc", pickType:"受賞", title:"サカナクション / 怪獣 -Music Video-", channel:"サカナクション", list:"ref", kind:["MV"], region:"日本", look:"実写",
   award:"MUSIC AWARDS JAPAN 2026 最優秀ミュージックビデオ作品賞（監督：田中裕介）",
   why:"今年の国内MVの頂点にいる1本です。田中監督はツアーのライブ演出も手がけていて、MVとライブ映像が地続きになっています。バンドのライブ撮影やMV監督をしているあなたの参考になりそうです。",
   watch:["MVの見せ場が、ライブ演出の発想とどうつながっているか","見終えたら、同じ監督が撮影の裏側を語る解説動画も見てください（明日出します）"],
   note:"受賞コメントで田中監督は、MV自体に光が当たることに意義があると語っています。"},
  {date:"2026-12-07", id:"HQJMzTpckPo", pickType:"受賞", title:"Coinbase「Your Way Out」（延長版）", channel:"Coinbase", list:"ref", kind:["CM"], region:"海外", look:"実写",
   award:"Cannes Lions 2026 フィルムクラフト部門 グランプリ（監督：Oscar Hudson／MJZ、制作：Isle of Any）",
   why:"広告映像の技術賞で今年の最高賞です。審査員は「ディレクションに注目が集まった」と語っています。手作りのクラフトが評価された年の代表作で、CMの作り込みの水準が分かります。",
   watch:["画面の質感とセットの作り込み","カットの割り方とテンポ"],
   note:"撮影の裏側と監督の解説動画があるので、明日以降の提案で出します。"},
  {date:"2026-12-07", id:"htQBS2Ikz6c", pickType:"受賞", title:"ROSALÍA - Berghain (Official Video) feat. Björk & Yves Tumor", channel:"ROSALÍA", list:"ref", kind:["MV"], region:"海外", look:"実写",
   award:"Hollywood Music Video Awards 2026 ミュージックビデオ・オブ・ザ・イヤー／最優秀監督賞（監督：Nicolás Méndez、制作：CANADA）",
   why:"自分が普段見ない海外MVの最前線として見てほしい1本です。世界観の作り方と、音楽との合わせ方を見てください。",
   watch:["アート面のこだわりと、画の統一感","音の展開に合わせた画面の切り替え"],
   note:""},

  {date:"2026-12-08", id:"pxL8vzRZvKc", pickType:"勉強", title:"Behind the Scenes: Coinbase「Your Way Out」Oscars ad", channel:"", list:"tutorial", kind:["ビハインド・メイキング"], region:"海外", look:"実写",
   award:"昨日のCoinbase CM（Cannes Lions 2026 フィルムクラフト グランプリ）の裏側",
   why:"昨日見たCMが、どう作られたかを確認できます。完成品とセットで見ると、演出の意図が分かります。",
   watch:["セットの規模と作り方","撮影現場の動き方"],note:""},
  {date:"2026-12-08", id:"gakE7Bionbc", pickType:"好み", title:"「怪獣」と「夜の踊り子」、あのMV映像の意味を田中監督と山口一郎が解説！", channel:"", list:"tutorial", kind:["ビハインド・メイキング"], region:"日本", look:"実写",
   award:"昨日の「怪獣」MVの監督・田中裕介さんが語る裏側",
   why:"24時間を超える徹夜ロケの現場や、CMとMVの作り方の違い、監督の初期衝動まで話しています。MV監督として動くあなたの参考になりそうです。",
   watch:["CMとMVの作り方の違い","徹夜ロケの現場の話"],note:""},

  {date:"2026-12-10", id:"iQYXy_czQVg", pickType:"受賞", title:"American Football - Bad Moons [OFFICIAL MUSIC VIDEO]", channel:"American Football", length:"8:13", list:"ref", kind:["MV"], region:"海外", look:"実写", award:"UK Music Video Awards 2026 最優秀ロック／オルタナティブビデオ（新人部門）（監督：Alex Acy & Rémi Belleville）", why:"少年から大人になる不安定な時期を、スローモーションのモンタージュで描いたバンドMVです（8:13）。曲は途中で静かな展開から激しい展開に変わるので、長尺の曲を映像でどう持たせるかの参考になりそうです。", watch:["曲調が切り替わるところで、画がどう変わるか","スローモーション中心で8分を持たせる構成"], note:""},
  {date:"2026-12-10", id:"W9xYEIdUSuA", pickType:"好み", title:"リュックと添い寝ごはん / 風は山から [Music Video]", channel:"リュックと添い寝ごはん", length:"3:55", list:"ref", kind:["MV"], region:"日本", look:"実写", award:"", why:"夕暮れの屋外で演奏するバンドを、16mmフィルムでノーカット一発撮りしたMVです（3:55、監督：MOTO、撮影：Ryo Hirai）。バンド撮影とフィルムの質感の両方で、あなたの仕事に近い参考になりそうです。", watch:["カットを割らずに、メンバーをどう見せるか","夕暮れの光とフィルムの色の出方"], note:"クレジットのロケ地は稲城市のくじら橋です。"},
  {date:"2026-12-10", id:"qJ7avUkFkk4", pickType:"勉強", title:"How to Get a Film Look in DaVinci Resolve — No LUTs, No Plugins", channel:"Mediabee Color Lab", length:"9:02", list:"tutorial", kind:["ビハインド・メイキング"], region:"海外", look:"実写", award:"", why:"LUTやプラグインを使わず、DaVinci Resolveの標準機能でフィルムルックを作る解説です（9:02、英語）。3つの手順にまとめているので、手元のライブやMVの素材ですぐ試せそうです。", watch:["フィルムらしさを作る3つの手順","LUTに頼らない色の組み立て方"], note:""}
];
