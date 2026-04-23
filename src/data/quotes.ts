export interface Quote {
  text: string
  source: string
  character: string
  translation: string
}

export const quotes: Quote[] = [
  // One Piece
  { text: "海賊王に、俺はなる！", source: "ワンピース", character: "モンキー・D・ルフィ", translation: "I'm going to become the King of the Pirates!" },
  { text: "人の夢は終わらねぇ！", source: "ワンピース", character: "モンキー・D・ルフィ", translation: "A man's dream will never die!" },
  { text: "俺の仲間が笑ってくれれば、それでいいんだ", source: "ワンピース", character: "モンキー・D・ルフィ", translation: "As long as my friends are smiling, that's enough for me." },
  { text: "痛いはずだ…だが、俺は負けん！", source: "ワンピース", character: "ロロノア・ゾロ", translation: "It should hurt... but I won't lose!" },
  { text: "海賊王に俺はなるって言ったらな、お前はずっと立派な仲間だって言ってくれるんだ", source: "ワンピース", character: "シャンクス", translation: "When I say I'll become King of the Pirates, you'll tell me I had fine crewmates." },
  { text: "〇〇に生まれたから〇〇だと思い込むな", source: "ワンピース", character: "シロノア・ロー", translation: "Don't assume you're something just because you were born as it." },

  // Naruto
  { text: "俺はあきらめないってばよ！それが俺の忍道だ！", source: "ナルト", character: "うずまきナルト", translation: "I never give up! That's my ninja way!" },
  { text: "仲間のために命を捨てられるのが本当の力じゃ", source: "ナルト", character: "はたけカカシ", translation: "Being able to give up your life for your comrades is true strength." },
  { text: "生きている意味なんてない。ただ、生きているだけだ", source: "ナルト", character: "うちはイタチ", translation: "There is no meaning to living. One simply exists." },
  { text: "世界を変える仕掛けがあるとするなら、それは笑顔だ", source: "ナルト", character: "自来也", translation: "If there's something that can change the world, it's a smile." },
  { text: "夜明け前が一番暗い", source: "ナルト", character: "波風ミナト", translation: "The darkest hour is just before the dawn." },
  { text: "他人の痛みが分からない奴に、正義なんて語る資格はない！", source: "ナルト", character: "ペイン", translation: "Those who don't understand others' pain have no right to speak of justice!" },
  { text: "カカシ先生はいつもそう言ってたんだ…「規則を破る奴はゴミだ。でも仲間を大切にしない奴は、それ以下のゴミだ」って", source: "ナルト", character: "うちはオビト", translation: "Kakashi-sensei always used to say... 'Those who break the rules are trash. But those who abandon their comrades are worse than trash.'" },

  // Attack on Titan
  { text: "進め。これが、戦争だ", source: "進撃の巨人", character: "エレン・イェーガー", translation: "Keep moving forward. This is war." },
  { text: "選択を。俺の目的のために、あんたの命を選ぶんだ", source: "進撃の巨人", character: "エレン・イェーガー", translation: "Make a choice. For the sake of my goal, choose your life." },
  { text: "戦わねぇと勝てねぇだろ。俺の人生は地獄だ。でも、俺は戦って、生き残る。そして、この地獄を終わらせる！", source: "進撃の巨人", character: "エレン・イェーガー", translation: "You can't win if you don't fight. My life is hell. But I'll fight, survive, and end this hell!" },
  { text: "私が泣く時はいつかって？……あんたが死ぬ時だよ、ジージャン", source: "進撃の巨人", character: "ミカサ・アッカーマン", translation: "When will I cry? ...When you die, old man." },
  { text: "貴様らが生きているという事実が……私を怒らせている！", source: "進撃の巨人", character: "リヴァイ", translation: "The very fact that you exist... angers me!" },
  { text: "人の命は重いって……俺は思ってるんだ。だからこそ、軽々しく死なせるわけにはいかないんだ！", source: "進撃の巨人", character: "エルヴィン・スミス", translation: "Human lives are heavy... that's what I believe. That's exactly why I can't let them die so easily!" },
  { text: "人類は誇り高いんだ。誇りを捨てた人類に、未来なんてない！", source: "進撃の巨人", character: "エルヴィン・スミス", translation: "Humanity is proud. There is no future for humanity that has abandoned its pride!" },

  // My Hero Academia
  { text: " PLUS ULTRA！", source: "僕のヒーローアカデミア", character: "オールマイト", translation: "PLUS ULTRA!" },
  { text: "曲がりなりにも、俺は君たちを育てる。「Plus Ultra」──限界を越えていけ！", source: "僕のヒーローアカデミア", character: "オールマイト", translation: "In my own way, I will raise you. 'Plus Ultra' - go beyond your limits!" },
  { text: "己を信じろ。それが、ヒーローの原点だ", source: "僕のヒーローアカデミア", character: "オールマイト", translation: "Believe in yourself. That is the origin of a hero." },
  { text: "俺は最高のヒーローになる！", source: "僕のヒーローアカデミア", character: "緑谷出久", translation: "I will become the greatest hero!" },
  { text: "勝てば官軍だ。負ければテロリスト", source: "僕のヒーローアカデミア", character: "爆豪勝己", translation: "Winners are justice. Losers are terrorists." },
  { text: "俺はNO.1になると決めたんだ！雄英に来たのはそのためだ！", source: "僕のヒーローアカデミア", character: "轟焦凍", translation: "I decided I'll become No.1! That's why I came to U.A.!" },

  // Demon Slayer
  { text: "頑張れ。頑張れ！", source: "鬼滅の刃", character: "竈門炭治郎", translation: "Do your best. Do your best!" },
  { text: "強い奴にだって、敵わない時はあるんだ", source: "鬼滅の刃", character: "不死川実弥", translation: "Even the strong have times when they can't win." },
  { text: "迷うな。怖がるな。走れ！", source: "鬼滅の刃", character: "煉獄杏寿郎", translation: "Don't hesitate. Don't be afraid. Run!" },
  { text: "俺が無双してやるよ！", source: "鬼滅の刃", character: "我妻善逸", translation: "I'll go all out!" },
  { text: "痛えな、このやろ……でも、気持ちええな……", source: "鬼滅の刃", character: "我妻善逸", translation: "It hurts, damn it... but it feels good..." },
  { text: "生きて。お前には生きてほしいんだよ", source: "鬼滅の刃", character: "冨岡義勇", translation: "Live. I want you to live." },

  // Jujutsu Kaisen
  { text: "天上天下、唯我独尊", source: "呪術廻戦", character: "五条悟", translation: "In heaven and earth, I alone am the honored one." },
  { text: "大丈夫だ。五条先生が最強だから", source: "呪術廻戦", character: "五条悟", translation: "It's fine. Because Gojo-sensei is the strongest." },
  { text: "お前をさらう", source: "呪術廻戦", character: "五条悟", translation: "I'll take you with me." },
  { text: "呪いで呪いを祓う", source: "呪術廻戦", character: "宿儺", translation: "A curse born from a curse." },
  { text: "その代償を背負える覚悟があるかい？", source: "呪術廻戦", character: "両面宿儺", translation: "Are you prepared to bear the price?" },

  // Dragon Ball
  { text: "おめえはオラの友達だからな！", source: "ドラゴンボール", character: "孫悟空", translation: "You're my friend!" },
  { text: "俺は超サイヤ人だ。お前ごときが勝てるわけがなかろう", source: "ドラゴンボール", character: "ベジータ", translation: "I am a Super Saiyan. There's no way you could beat me." },
  { text: "限界？そんなもの知るかよ！", source: "ドラゴンボール", character: "孫悟空", translation: "Limits? I don't know anything about those!" },
  { text: "泣くな。サイヤ人に涙は似合わん", source: "ドラゴンボール", character: "ベジータ", translation: "Don't cry. Tears don't suit a Saiyan." },

  // Bleach
  { text: "散れ、千本桜！", source: "BLEACH", character: "日番谷冬獅郎", translation: "Scatter, Senbonzakura!" },
  { text: "護廷十三隊、十番隊隊長、日番谷冬獅郎だ。相手はいつでも受けて立つ", source: "BLEACH", character: "日番谷冬獅郎", translation: "I am Toshiro Hitsugaya, captain of the 10th Division. I'm ready for any opponent." },
  { text: "俺の刀の名は……斬月だ", source: "BLEACH", character: "黒崎一護", translation: "The name of my blade... is Zangetsu." },
  { text: "鋭いな。花のような剣だ", source: "BLEACH", character: "山本元柳斎重国", translation: "Sharp. A sword like a flower." },

  // Hunter x Hunter
  { text: "オレはーまだ本気を出してないだけー！", source: "HUNTER×HUNTER", character: "ヒソカ", translation: "I'm just not serious yet!" },
  { text: "あたしは嘘つきだからね", source: "HUNTER×HUNTER", character: "ヒソカ", translation: "Because I'm a liar." },
  { text: "キルア、あとで", source: "HUNTER×HUNTER", character: "キルア=ゾルディック", translation: "See you later, Killua." },
  { text: "強さとは、意志の強さのことだ", source: "HUNTER×HUNTER", character: "キルア=ゾルディック", translation: "Strength is the strength of one's will." },
  { text: "君は私を越えたね", source: "HUNTER×HUNTER", character: "ネテロ", translation: "You have surpassed me." },

  // Fullmetal Alchemist
  { text: "等価交換！それが錬金術の基本だ！", source: "鋼の錬金術師", character: "エドワード・エルリック", translation: "Equivalent exchange! That's the basic principle of alchemy!" },
  { text: "だが断る", source: "鋼の錬金術師", character: "エドワード・エルリック", translation: "But I refuse." },
  { text: "軍人の三大美徳、知れ！ 顔を上げ、胸を張り、そして感謝しろ！", source: "鋼の錬金術師", character: "ロイ・マスタング", translation: "Know the three virtues of a soldier! Raise your head, puff out your chest, and be grateful!" },
  { text: "妹を……元の体に戻したいだけなんだ！", source: "鋼の錬金術師", character: "アルフォンス・エルリック", translation: "I just want to return my sister to her original body!" },
  { text: "ヒューズさんは……愛する人のために死んだんだ。最高のアルコール中毒だったよ", source: "鋼の錬金術師", character: "ロイ・マスタング", translation: "Hughes... died for the person he loved. He was the best drunk." },

  // Death Note
  { text: "俺は新世界の神になる", source: "DEATH NOTE", character: "夜神月", translation: "I will become the God of the New World." },
  { text: "俺に触れるな。聖なるお前が、俺に触れるな", source: "DEATH NOTE", character: "L", translation: "Don't touch me. You who are sacred, don't touch me." },
  { text: "人間は面白い生き物だな", source: "DEATH NOTE", character: "リューク", translation: "Humans are interesting creatures." },

  // Haikyuu
  { text: "飛べ！", source: "ハイキュー!!", character: "日向翔陽", translation: "Fly!" },
  { text: "頂点は見えた。だが、まだそこには立てない", source: "ハイキュー!!", character: "牛島若利", translation: "I could see the top. But I still can't stand there." },
  { text: "俺たちは強くなる。これがウシワカのバレーだ", source: "ハイキュー!!", character: "牛島若利", translation: "We will become stronger. This is Ushiwaka's volleyball." },
  { text: "繋がれば勝てる！", source: "ハイキュー!!", character: "影山飛雄", translation: "If we connect, we can win!" },

  // Slam Dunk
  { text: "やったぜ、コーチ！", source: "SLAM DUNK", character: "桜木花道", translation: "I did it, Coach!" },
  { text: "負けたくないな。認めるんだ、俺は……負けたくない！", source: "SLAM DUNK", character: "桜木花道", translation: "I don't want to lose. I admit it... I don't want to lose!" },
  { text: "バスケは俺たちが好きなだけだ。それ以上でもそれ以下でもない", source: "SLAM DUNK", character: "流川楓", translation: "We just love basketball. Nothing more, nothing less." },
  { text: "バスケを始めるのに遅すぎることはない", source: "SLAM DUNK", character: "安西光義", translation: "It's never too late to start basketball." },

  // Spy x Family
  { text: "ワクワク", source: "SPY×FAMILY", character: "アーニャ・フォージャー", translation: "Exciting! (Waku waku)" },
  { text: "この家族を守りたい", source: "SPY×FAMILY", character: "ロイド・フォージャー", translation: "I want to protect this family." },

  // Chainsaw Man
  { text: "普通の暮らしがしたい。トーストを食べて、パジャマで寝る。そんな人生がいい", source: "チェンソーマン", character: "デンジ", translation: "I want a normal life. Eating toast, sleeping in pajamas. That's the life I want." },
  { text: "人間なんてどうでもいい。でも、お前は別だ", source: "チェンソーマン", character: "デンジ", translation: "I don't care about humans. But you're different." },
  { text: "ゾンビだって……ゾンビだっていいんだよ！", source: "チェンソーマン", character: "パワー", translation: "Even a zombie... being a zombie is fine!" },

  // Blue Lock
  { text: "俺は世界一のストライカーになる！", source: "ブルーロック", character: "潔世一", translation: "I'll become the world's best striker!" },
  { text: "ボールは仲間じゃない。ボールは化学反応の触媒だ", source: "ブルーロック", character: "絵心甚八", translation: "The ball is not your teammate. The ball is a catalyst for chemical reactions." },

  // Frieren
  { text: "本当に大切なものなんて、気づいた時にはもう……手遅れなのがほとんどなんだよな", source: "葬送のフリーレン", character: "フリーレン", translation: "The things that truly matter... by the time you realize them, it's mostly too late." },
  { text: "旅の終わりに、景色が見える。景色を見るには、旅に出なきゃいけない", source: "葬送のフリーレン", character: "ヒンメル", translation: "At the end of the journey, you can see the scenery. To see the scenery, you must set out on a journey." },
  { text: "お前は、なんだかんだ言って優しいな", source: "葬送のフリーレン", character: "シュタルク", translation: "Despite what you say, you're kind." },
  { text: "勇者は自分が救われたんだ。フリーレンに", source: "葬送のフリーレン", character: "ヒンメル", translation: "The hero was saved. By Frieren." },

  // Blue Archive
  { text: "先生、今日もお疲れ様です", source: "ブルーアーカイブ", character: "生塩ノア", translation: "Sensei, thank you for your hard work today as well." },
  { text: "お任せください。セミナーの記録、完璧にまとめておきます", source: "ブルーアーカイブ", character: "生塩ノア", translation: "Leave it to me. I'll compile the seminar records perfectly." },

  // Steel Ball Run
  { text: "回れ！黄金の回転！", source: "ジョジョリオン", character: "ジャイロ・ツェペリ", translation: "Spin! Golden Spin!" },
  { text: "俺が……俺が望んだものは……ただ……", source: "ジョジョの奇妙な冒険", character: "ジャイロ・ツェペリ", translation: "What I wanted... was merely..." },

  // Vinland Saga
  { text: "本当の戦士は、剣を捨てるものだ", source: "ヴィンランド・サガ", character: "トルステン", translation: "A true warrior lays down his sword." },
  { text: "敵を憎んではいけない。誰もが傷ついているのだから", source: "ヴィンランド・サガ", character: "トルフィン", translation: "You must not hate your enemies. Everyone is wounded." },
  { text: "俺は……強くなるんだ", source: "ヴィンランド・サガ", character: "トルフィン", translation: "I will... become strong." },

  // Ghost in the Shell
  { text: "時として、生きていることが自分の意志でないことを思い出す。それがネットの海に浮かぶ時だ", source: "攻殻機動隊", character: "草薙素子", translation: "Sometimes I'm reminded that living is not my own will. That's when I float on the sea of the net." },

  // Evangelion
  { text: "逃げるな！", source: "エヴァンゲリオン", character: "葛城ミサト", translation: "Don't run away!" },
  { text: "残酷な天使の計画のように", source: "エヴァンゲリオン", character: "OPテーマ", translation: "Like a cruel angel's thesis." },
  { text: "俺がいる場所、ここが全てだ", source: "エヴァンゲリオン", character: "碇シンジ", translation: "Where I am, this is everything." },
  { text: "あんたバカぁ？", source: "エヴァンゲリオン", character: "綾波レイ", translation: "Are you stupid?" },
  { text: "明日のことを知りたいなら、まず今日の自分を知ることだ", source: "エヴァンゲリオン", character: "葛城ミサト", translation: "If you want to know about tomorrow, first know yourself today." },

  // Extra to reach 55+
  { text: "漢（おとこ）の修行に終わりはない！", source: "ワンピース", character: "サンジ", translation: "A man's training never ends!" },
  { text: "俺は覚悟が決まってる。もう二度と、あんなふうにはさせない", source: "ワンピース", character: "ナミ", translation: "I've made up my mind. I'll never let that happen again." },
  { text: "一歩踏み出す勇気さえあれば、道は開ける", source: "フェアリーテイル", character: "ナツ", translation: "If you have the courage to take one step, the path will open." },
  { text: "美食は正義だ。秩序は秩序、正義は正義。そして美食はそれらを遥かに超える！", source: "トリコ", character: "トリコ", translation: "Gourmet is justice. Order is order, justice is justice. And gourmet far surpasses them!" },
  { text: "人が人を信じられるのは、どれくらいの距離までか……答えは出ない", source: "東京喰種", character: "金木研", translation: "How far can a person believe in another... the answer never comes." },
]
