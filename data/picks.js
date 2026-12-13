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
  {date:"2026-12-10", id:"qJ7avUkFkk4", pickType:"勉強", title:"How to Get a Film Look in DaVinci Resolve — No LUTs, No Plugins", channel:"Mediabee Color Lab", length:"9:02", list:"tutorial", kind:["ビハインド・メイキング"], region:"海外", look:"実写", award:"", why:"LUTやプラグインを使わず、DaVinci Resolveの標準機能でフィルムルックを作る解説です（9:02、英語）。3つの手順にまとめているので、手元のライブやMVの素材ですぐ試せそうです。", watch:["フィルムらしさを作る3つの手順","LUTに頼らない色の組み立て方"], note:""},

  {date:"2026-12-11", id:"x6_mbnsh6VU", pickType:"受賞", title:"GENER8ION - STORM starring Yung Lean", channel:"GENER8ION、Yung Lean", length:"7:35", list:"ref", kind:["MV"], region:"海外", look:"", award:"UK Music Video Awards 2026 Video of the Year ほか計5部門（監督：Romain Gavras）", why:"UKMVA 2026で、5部門を受賞して年間最優秀に選ばれたMVです（7:35、監督：Romain Gavras）。7分半と長めなので、長い曲を映像でどう持たせているかを、構成の面から見る参考になりそうです。", watch:["7分半を持たせる構成と展開", "最優秀に選ばれた映像の見せ場"], note:"受賞内容はDazed Digitalの記事で確認。"},
  {date:"2026-12-11", id:"LppbWNVq2JU", pickType:"好み", title:"ONE OK ROCK - \"Fever\" Special Live Performance Video", channel:"ONE OK ROCK", length:"4:15", list:"ref", kind:["VJ・ライブ映像"], region:"日本", look:"実写", award:"", why:"カリフォルニアの砂漠を舞台に、4人が風景の中で演奏するライブ映像です（4:15、監督：Dean Bradshaw）。物語や派手な加工に頼らず、バンドの演奏そのものを見せる作りなので、ライブ撮影やバンドMVの参考になりそうです。", watch:["砂漠の風景とバンドの配置のしかた", "演奏に入るまでの導入の見せ方"], note:"同じチャンネルに、ビハインド・ザ・シーンズ（2:15）もあります。"},
  {date:"2026-12-11", id:"uddDszxbULE", pickType:"勉強", title:"Why your concert footage looks bad! (UGLY HIGHLIGHTS!)", channel:"NOIR GRADE", length:"8:15", list:"tutorial", kind:["ビハインド・メイキング"], region:"海外", look:"実写", award:"", why:"ライブ映像のハイライトが汚く見える理由を扱った解説です（8:15、英語）。タイトルから、ステージ照明の白飛びの扱いが中心になりそうです。ライブ素材の色を整える手がかりとして見ておくとよさそうです。", watch:["ハイライトが汚く見える原因", "DaVinci Resolveでの直し方（動画で確認してください）"], note:"内容はタイトルと長さのみ確認しています。"},
  {date:"2026-12-12", id:"riCP9x31Kuk", pickType:"受賞", title:"Doechii - Anxiety", channel:"Doechii", length:"4:12", list:"ref", kind:["MV"], region:"海外", look:"", award:"第68回グラミー賞（2026）最優秀ミュージックビデオ賞", why:"2026年のグラミー賞で、最優秀ミュージックビデオ賞に選ばれた作品です（4:12）。4分強の短さで、賞を取った映像が何を見せ場にしているかを確認しやすそうです。MVの構成や見せ方の基準として見ておくとよさそうです。", watch:["受賞作の画づくりと見せ場", "4分強に収めた構成のしかた"], note:"受賞内容はGRAMMY.comの発表で確認。監督などのクレジットは未確認です。"},
  {date:"2026-12-12", id:"EcsYSMmCDaM", pickType:"好み", title:"Olivia Dean - Man I Need (Live) - Spotify Live Room", channel:"Spotify、Olivia Dean", length:"3:15", list:"ref", kind:["VJ・ライブ映像"], region:"海外", look:"実写", award:"Webby Awards 2026 ミュージックビデオ部門 Honoree", why:"スタジオ形式のライブ演奏を収めた映像です（3:15）。Webby Awards 2026のミュージックビデオ部門でHonoreeに挙げられています。演奏そのものを見せる撮り方や、カメラの動きの量を見る参考になりそうです。", watch:["演奏を見せるカメラの距離と動き", "3分強のカット割りのテンポ"], note:"Webbyの掲載で受賞区分を確認。撮影・編集のクレジットは未確認です。"},
  {date:"2026-12-12", id:"9yCLUu6EiFE", pickType:"勉強", title:"DaVinci Resolve 18で低照度フッテージをカラーグレーディングする方法 | チュートリアル", channel:"Moonbow", length:"7:46", list:"tutorial", kind:["ビハインド・メイキング"], region:"日本", look:"実写", award:"", why:"暗い場所で撮った素材をDaVinci Resolveでグレーディングする解説です（7:46、日本語）。ライブハウスのような暗い現場の素材に近い話になりそうです。ノイズや暗部の扱いを見直す手がかりになりそうです。", watch:["暗部の持ち上げ方", "Resolveでの具体的な手順（動画で確認してください）"], note:"内容はタイトルと長さのみ確認しています。Resolve 18の画面です。"},
  {date:"2026-12-13", id:"x6_mbnsh6VU", pickType:"受賞", title:"GENER8ION - STORM starring Yung Lean", channel:"GENER8ION、Yung Lean", length:"7:35", list:"ref", kind:["MV"], region:"海外", look:"実写", award:"UK Music Video Awards 2026 Video of the Year（監督：Romain Gavras）", why:"UK Music Video Awards 2026で年間最優秀作（Video of the Year）に選ばれたMVです（7:35）。監督はRomain Gavrasと報じられています。7分強の長さで、構成の組み方や人物の撮り方を見る参考になりそうです。", watch:["7分半を飽きさせない構成の運び", "人物と動きの撮り方"], note:"Dazedの受賞者一覧で受賞と監督を確認。映像の中身の描写は未確認です。"},
  {date:"2026-12-13", id:"rSuLpRvjqtQ", pickType:"好み", title:"Max Cooper - Chrysalis (Official Video by Andy Lomas)", channel:"Max Cooper", length:"4:58", list:"ref", kind:["アート・実験映像","MV"], region:"海外", look:"CG", award:"", why:"Max Cooperの公式MVで、映像はAndy Lomasさんが手がけています（4:58）。3日前に公開された新しい作品です。音のリズムと映像の変化をどう合わせているかを見る参考になりそうです。", watch:["音の展開と映像の変化の合わせ方", "抽象的な形の動かし方"], note:"タイトルのクレジットと長さのみ確認しています。表現手法（CG）は題名からの推測を含みます。"},
  {date:"2026-12-13", id:"r72sctO3QlU", pickType:"勉強", title:"ザラザラの映像ノイズを除去する方法！【DaVinci Resolve】", channel:"Kazumu / DaVinci Resolve", length:"7:59", list:"tutorial", kind:["ビハインド・メイキング"], region:"日本", look:"実写", award:"", why:"DaVinci Resolveで映像のザラつき（ノイズ）を取る方法の解説です（7:59、日本語）。暗いライブ会場の素材など、ノイズが出やすい撮影の後処理を見直す手がかりになりそうです。", watch:["ノイズ除去の設定項目", "かけすぎたときの画の変化（動画で確認してください）"], note:"内容はタイトルと長さのみ確認しています。公開は4年前なので、いまのResolveの画面と違う可能性があります。"}
];
