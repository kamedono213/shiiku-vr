// 種類ごとの、本当の飼い方。数字の出典は docs/出典.md(1種につき2つ以上)
// hot=あたたかい所 cool=すずしい所 hum=湿度 uv=紫外線(1弱い 2強い) meal=[子,大人]のエサの間かく(日) act=yoi(夕方と夜)/hiru(昼)
export const SP={
 leo:{id:'leo',hall:'hachu',name:'ヒョウモントカゲモドキ',en:'Eublepharis macularius',from:'パキスタン・アフガニスタンなど',size:'25cmくらい',life:'10〜20年',act:'yoi',alone:true,cage:[.9,.45,.42],
  hot:[28,32],cool:[24,26],hum:[30,40],uv:[1],sub:['soil'],lamp:true,meal:[1,2],food:'koorogi',n:[4,4],kg:[3,60],days:16,tame:35,hold:60,
  need:['sub','lamp','temp','uv','water','hideW','hideC','moss'],must:['sub','lamp','temp','water','hideC'],
  home:['かわいた 岩の土地に すんでいる','昼は 岩のすきまで ねて、夕方から 動きだす','日の当たる岩は 30℃くらい。岩のかげは 25℃くらい','朝と夕方の 弱い日ざしを あびる','しめった すきまに 入って、古い皮を ぬぐ'],
  acts:['nap','bask','hunt','eat','yawn','drink','shed','hand','adult']},
 bd:{id:'bd',hall:'hachu',name:'フトアゴヒゲトカゲ',en:'Pogona vitticeps',from:'オーストラリアの 内がわ',size:'45cmくらい',life:'10年くらい',act:'hiru',alone:true,cage:[1.1,.5,.46],hs:1.25,
  hot:[38,42],cool:[22,27],hum:[30,40],uv:[2],sub:['soil'],lamp:true,meal:[1,1],food:['koorogi','leaf'],n:[5,3],kg:[3,400],days:16,tame:30,hold:60,
  need:['sub','lamp','temp','uv','water','hideC','slate','wood'],must:['sub','lamp','temp','water','hideC'],
  home:['かわいた 林や さばくに すんでいる','昼に 動く。朝は 日なたで 体を あたためる','木のえだや 岩の上に のぼって 見はる','暑すぎる時は 口を あけたり、日かげや 土の中へ にげる','子どもは 虫を たくさん、大人は 葉っぱも よく食べる'],
  acts:['nap','bask','bob','wave','hunt','eat','drink','shed','hand','adult']},
 skink:{id:'skink',hall:'hachu',name:'アカメカブトトカゲ',en:'Tribolonotus gracilis',from:'ニューギニア島',size:'20cmくらい',life:'10年くらい',act:'yoi',alone:true,cage:[.9,.45,.42],
  hot:[26.5,29],cool:[23,26],hum:[70,90],uv:[1],sub:['coco'],lamp:true,meal:[1,2],food:'koorogi',n:[3,3],kg:[3,50],days:16,tame:999,hold:1,
  need:['sub','lamp','temp','uv','water','hideC','moss','leaf','hum'],must:['sub','lamp','temp','water','hideC'],
  home:['あつくて しめった森の 水べに すんでいる','落ち葉や ヤシがらの下に かくれている','夕方から 動く','おどろくと かたまって 動かない。こわいと 声を出す','手に のるのは 苦手。のせるなら ほんの 少しだけ'],
  acts:['nap','freeze','squeak','hunt','eat','drink','soak','shed','hand','adult']},
 bp:{id:'bp',hall:'hachu',name:'ボールパイソン',en:'Python regius',from:'西アフリカ・中央アフリカ',size:'1〜1.5m',life:'20〜30年',act:'yoi',alone:true,snake:true,cage:[1.1,.52,.44],hs:1.42,
  hot:[30,33],cool:[24,27],hum:[50,80],uv:[1],sub:['coco','soil'],lamp:true,meal:[5,9],gap:2,food:'mouse',n:[1,1],kg:[60,1500],days:16,tame:35,hold:60,
  need:['sub','lamp','temp','uv','water','hideW','hideC','wood','hum'],must:['sub','lamp','temp','water','hideC'],
  home:['草原や 林に すんでいる','昼は ほかの動物の 巣あなの中で 休み、夜に 動く','こわい時は 頭を中に入れて ボールみたいに 丸くなる','えさは 何日かに 1回。まるごと のみこむ','どくは ない'],
  acts:['nap','ball','tongue','hunt','gulp','drink','shed','hand','adult']},
 ham:{id:'ham',hall:'gessi',name:'ゴールデンハムスター',en:'Mesocricetus auratus',from:'シリア・トルコの さかい',size:'15cmくらい',life:'2〜3年',act:'yoi',alone:true,cage:[1.1,.55,.42],
  hot:[18,21],hum:[30,60],sub:['paper'],meal:[1,1],food:'pellet',n:[3,3],kg:[25,130],days:14,tame:35,hold:60,
  need:['sub','temp','water','house','wheel','sand','tunnel'],must:['sub','temp','water','house'],
  home:['かわいた 草地や 畑の 地面に トンネルを ほって くらす','昼は 巣で ねて、夜に えさを さがして 長い きょりを 走る','見つけた えさは ほおぶくろに 入れて 巣へ 運ぶ','大人は 1匹で くらす。いっしょにすると けんかになる'],
  acts:['nap','wheel','cheek','sand','stand','groom','drink','hand','adult']},
 gp:{id:'gp',hall:'gessi',name:'モルモット',en:'Cavia porcellus',from:'南アメリカ（昔から 人が 飼ってきた）',size:'25cmくらい',life:'5〜8年',act:'hiru',alone:false,mates:1,cage:[1.1,.58,.42],hs:1.35,
  hot:[17,21],hum:[30,60],sub:['paper'],meal:[1,1],food:'pap',n:[4,4],kg:[100,1000],days:14,tame:25,hold:60,
  need:['sub','temp','water','house','hay','tunnel'],must:['sub','temp','water','house','hay'],
  home:['なかまの テンジクネズミは 南アメリカの 草地で 群れで くらす','なかまがいないと さびしがる。だから 2匹で 飼う','歯が ずっと のびる。かたい 干し草を かんで けずる','うれしいと ぴょんと はねる'],
  acts:['nap','hay','eat','pop','duo','groom','drink','hand','adult']},
 chin:{id:'chin',hall:'gessi',name:'チンチラ',en:'Chinchilla lanigera',from:'チリの アンデス山脈',size:'25cmくらい',life:'10年より 長い',act:'yoi',alone:true,cage:[1.05,.56,.56],hs:1.25,
  hot:[12,20],hum:[30,50],sub:['paper'],meal:[1,1],food:'hay1',n:[3,3],kg:[50,550],days:16,tame:45,hold:60,
  need:['sub','temp','water','house','hay','sand','step'],must:['sub','temp','water','house','hay'],
  home:['さむくて かわいた 高い山の 岩場に すんでいる','岩から岩へ 高く とびうつる','毛が とても こくて ふわふわ。だから 暑さに 弱い','水では なく、細かい砂を あびて 毛を きれいにする'],
  acts:['nap','sand','jump','hay','stand','groom','drink','hand','adult']},
 rat:{id:'rat',hall:'gessi',name:'ファンシーラット',en:'Rattus norvegicus',from:'ドブネズミを 人が 飼いならした',size:'体 20cm ＋ しっぽ',life:'2〜3年',act:'yoi',alone:false,mates:1,cage:[1.05,.56,.56],hs:1.1,
  hot:[19,23],hum:[40,60],sub:['paper'],meal:[1,1],food:'broc',n:[3,3],kg:[40,400],days:14,tame:25,hold:60,
  need:['sub','temp','water','house','hide3','hammock','step'],must:['sub','temp','water','house'],
  home:['とても かしこくて、人の顔や 道を おぼえる','なかまと いっしょに くらす。だから 2匹で 飼う','のぼる・あなを ほる・かじるのが 大すき','夕方から 朝まで よく 動く。毛づくろいも 長い'],
  acts:['nap','hammock','jump','duo','stand','groom','eat','drink','hand','adult']}};
export const IDS=Object.keys(SP),HALL={hachu:{id:'hachu',name:'爬虫類館',col:'#8fe08a',L:['leo','bd','skink','bp']},gessi:{id:'gessi',name:'齧歯類館',col:'#ffc86a',L:['ham','gp','chin','rat']}};
// 材料。kind=何の役目か、r=場所をとる広さ、top=天井のレールに付ける物
export const PARTS={
 soil:{name:'土と砂',kind:'sub',col:0xb08a58},chip:{name:'木のチップ',kind:'sub',col:0xc99a5e},paper:{name:'紙のチップ',kind:'sub',col:0xe9e2d4},coco:{name:'ヤシがらの土',kind:'sub',col:0x5e3f28},
 cave:{name:'岩のかくれ家',kind:'hide',r:.1},moss:{name:'しめったかくれ家',kind:'moss',r:.09},dish:{name:'水入れ',kind:'water',r:.06},slate:{name:'平たい石',kind:'rock',r:.09},wood:{name:'流木',kind:'wood',r:.1},
 leaf:{name:'落ち葉',kind:'leaf',r:.08},house:{name:'木の家',kind:'hide',r:.1},tunnel:{name:'トンネル',kind:'tunnel',r:.09},wheel:{name:'回し車',kind:'wheel',r:.115},sand:{name:'砂あび',kind:'sand',r:.085},hay:{name:'干し草',kind:'hay',r:.065},step:{name:'木の台',kind:'step',r:.095},bottle:{name:'給水びん',kind:'water',r:.03,wall:1},hammock:{name:'ハンモック',kind:'hammock',top:1},
 cush:{name:'クッション',kind:'cush',r:.13},gate:{name:'おでかけケース',kind:'gate',r:.13},
 lamp:{name:'あたためるライト',kind:'lamp',top:1},uv1:{name:'弱い紫外線ライト',kind:'uv',top:1,lv:1},uv2:{name:'強い紫外線ライト',kind:'uv',top:1,lv:2}};
// 見られた動き(観察日記)
export const ACT={nap:['おひるね','かくれ家の中で まるくなって ねている'],bask:['ひなたぼっこ','あたたかい所で おなかを つけて あたたまる'],hunt:['しっぽを ふる','えものを ねらう時、しっぽの先を ふるわせる'],eat:['もぐもぐ','食べたあとに 舌で 口のまわりを なめる'],yawn:['あくび','大きな口を あけて のびをする'],drink:['水を なめる','舌で 水を すくって のむ'],shed:['だっぴ','古い皮を ぬいで、自分で 食べてしまう'],hand:['手に のった','下から そっと。手の上を 歩く'],adult:['大人に なった','大きく りっぱに 育った'],
 bob:['頭を ふる','頭を 上下に ふって「ここは ぼくの場所」と 知らせる'],wave:['うでを ふる','前足を 上げて ゆっくり 回す。「なにも しないよ」の あいさつ'],freeze:['かたまる','おどろくと、ぴたっと 動かなくなる'],squeak:['なく','こわい時に 声を出す。トカゲでは めずらしい'],soak:['水に 入る','あさい水に 体を つける'],ball:['ボール','こわい時は 頭をかくして 丸くなる'],tongue:['舌を ちろちろ','舌で においを 集める'],gulp:['まるのみ','あごを 大きく あけて、かまずに のみこむ'],
 wheel:['回し車','夜の間 たくさん 走る'],cheek:['ほおぶくろ','えさを ほおに つめて 巣へ 運ぶ'],sand:['砂あび','細かい砂の上で ころがって 毛を きれいにする'],stand:['立ち上がる','後ろ足で 立って まわりを 見る'],groom:['毛づくろい','前足で 顔を あらう'],hay:['干し草','長い草を むしゃむしゃ'],pop:['ぴょんぴょん','うれしいと 空中で 体を ひねって はねる'],duo:['なかよし','なかまと くっついて すごす'],jump:['とびのる','台の上へ ひょいと とぶ'],hammock:['ハンモック','つるした ぬのの上で ひるね']};
// 種類ごとに ちがう説明
export const ACT2={leo:{adult:'しまもようが はん点に かわった'},bd:{bask:'口を あけて、体が 暑くなりすぎないようにする',nap:'夜は かくれ家で ねむる'},skink:{hand:'じっと かたまる。声を 出したら 下ろしてあげよう',shed:'古い皮を ぬぐ。しめり気が あると きれいに ぬげる',eat:'ピンセットの虫を ぱくっ'},bp:{shed:'皮は 1本に つながって ぬげる',nap:'せまい かくれ家で 丸くなる'},gp:{eat:'赤い パプリカ。ビタミンCを 食べ物から とる'},rat:{eat:'前足で 持って 食べる'}};
// 分かった事(合わせると 本に書かれる)
export const KNOW={leo:{sub:'土に砂をまぜた 平らな床。目のこまかい砂だけだと、食べて おなかに つまることがある',lamp:'あたたかい所は ケースのはしに作る。反対がわは すずしいまま。自分で 行き来して 体温をかえる',temp:'あたたかい所は 28〜32℃。すずしい所は 24〜26℃',uv:'弱い紫外線をあびると、骨を強くする ビタミンDが 体の中で できる',water:'水は 毎日 とりかえる',hideW:'あたたかい所の かくれ家で、おなかを あたためて 食べた物を こなす',hideC:'すずしい所にも かくれ家。かくれられると 安心する',moss:'しめったこけの かくれ家。皮を きれいに ぬげる'},
 bd:{sub:'土と砂の床。ほるのが 好き',lamp:'ライトは ケースのはし。反対がわは すずしいまま',temp:'日なたは 38〜42℃。とても あつい。すずしい所は 22〜26℃',uv:'強い紫外線ライト。昼に 動くトカゲは たくさん いる',water:'水は 毎日 とりかえる',hideC:'すずしい所に かくれ家',slate:'平たい石。ライトの下に おくと、おなかも あたたまる',wood:'のぼれる木。高い所から 見はる'},
 skink:{sub:'ヤシがらの土は 水を ためて しめり気を たもつ',lamp:'あたためすぎない。はしに 弱い ライト',temp:'あたたかい所でも 27〜28℃。森の かげの 温度',uv:'弱い紫外線で じゅうぶん',water:'水べの 生き物。体が つかる 水入れ',hideC:'かくれ家が ないと 落ちつかない',moss:'しめった こけの かくれ家',leaf:'落ち葉の下に もぐって すごす',hum:'しめり気は 70%より 上。きりふきで たもつ'},
 bp:{sub:'ヤシがらや 土の床。しめり気を たもてる',lamp:'ライトは ケースのはし。反対がわは すずしく',temp:'あたたかい所は 32℃くらい。すずしい所は 24〜26℃',uv:'弱い紫外線ライト',water:'水入れに 体ごと 入る事も ある',hideW:'体が ぴったり入る せまい かくれ家が 安心',hideC:'すずしい がわにも 1つ',wood:'ずっしり した木。のぼったり 皮を ぬぐ時に こすったりする',hum:'しめり気は 50〜60%。皮を ぬぐ前は もっと 高く'},
 ham:{sub:'紙の床材を 25cmより 深く しくと、トンネルを ほれる',temp:'18〜21℃。さむすぎると 冬眠のように なってしまう',water:'給水びんの水は 毎日 とりかえる',house:'まっくらな 巣の 家。昼は ここで ねむる',wheel:'はばの広い 回し車。直径は 30cmより 大きい物。せなかが まっすぐに なる',sand:'砂あびで 毛の あぶらを おとす',tunnel:'せまい トンネルを 通るのが 好き'},
 gp:{sub:'やわらかい 紙の床材。足のうらを まもる',temp:'17〜20℃が ちょうどいい。暑さに 弱い',water:'水は 毎日 とりかえる',house:'こわがりなので、かくれる家が いる',hay:'干し草は いつでも たっぷり。歯と おなかの ために いちばん 大切',tunnel:'かくれる所は 動物の数より 1つ多く'},
 chin:{sub:'紙の床材。足のうらを まもる',temp:'10〜20℃。27℃を こえると とても あぶない',water:'給水びんの水は 毎日 とりかえる',house:'昼に ねむる 木の家',hay:'干し草が 主食。歯が のびすぎない',sand:'細かい砂で 週に 2〜3回 10分くらい あびる',step:'とびのる 木の台。高い所が 好き'},
 rat:{sub:'紙の床材。ほこりの多い 木くずは 鼻に よくない',temp:'19〜23℃。日の当たる所は さける',water:'給水びんは 朝と夕方に たしかめる',house:'昼に ねむる 家',hide3:'かくれる所は 動物の数より 1つ多く。2匹なら 3つ',hammock:'ハンモックで くっついて ねる',step:'のぼって あそぶ'}};
// 本物の 持ち方(出典は docs/出典.md)
export const HOLD={leo:['下から そっと すくって、体を 全部 ささえる','しっぽは つかまない。こわいと しっぽが 切れて おちることが ある。また はえるけれど、形は 前と ちがう','皮を ぬぐ時は そっと しておく','さわる前と あとに 手を あらう'],
 bd:['下から 手を 入れて、4本の足を 全部 ささえる','はじめは 10分くらい まで。食べた あとは さわらない','高い所から おとさない ように、ひざの 上や ゆかの 近くで','さわる前と あとに 手を あらう'],
 skink:['さわられるのは 苦手。持つと 体が かたまって うごかなく なる','こわい時は 声を 出す。声を 出すトカゲは めずらしい','だから 見て 楽しむのが いちばん。持つのは ほんの 少し','水や しめり気の ある 住みかに すぐ もどす'],
 bp:['両手で、体の まん中を ささえる。頭は つかまない','食べた あと 2日くらいは 持たない。えさを はき出して しまう ことが ある','皮を ぬぐ前は 目が よく 見えない。そっと しておく','こわいと 丸くなる。じっと 待つと 頭を 出す'],
 ham:['両手を おわんの 形に して、下から すくう','おちると けがを しやすい。ゆかや つくえの 近くで 持つ','ねている時に 急に さわらない。声を かけて 起きるのを 待つ'],
 gp:['1つの手を むねの 下に、もう1つの手を おしりの 下に','体に くっつけて、しっかり ささえる','おどろくと とびおりる ことが ある。低い所で 持つ','回し車は 使わない。背中を いためる ことが ある'],
 chin:['追いかけない。手を 出して、自分から 来るのを 待つ','毛を つかむと、そこの 毛が ごそっと ぬける。にげるための しくみ','持つ時は むねの 下と、しっぽの つけねを ささえる'],
 rat:['しっぽを つかまない。体を ぎゅっと しない','両手で すくうと 安心する','なれると 自分から 手や うでに のぼって くる']};
export const PLN={mat:'ひざの上',heya:'へやんぽ'};
// へやんぽ(部屋の さんぽ)の 本当の 話
export const SANPO={leo:['床は 体が ひえやすい。ひえる前に 帰る','小さな すきまに 入らないように 先に ふさぐ'],bd:['床は 体が ひえやすい。ひえる前に 帰る','日なたで 体を あたためる 動物。まどは しめておく'],skink:['へやんぽには 向いていない。すぐ 帰して あげよう','かわいた 部屋より、しめった 住みかが 好き'],bp:['ヘビは 部屋に はなさない方が よい と いう 考えも ある','出すなら 短く、ずっと 目を はなさない'],
 ham:['かならず 人が 見ている 時だけ','かいだんや 高い所、はさまる すきまを ふさぐ'],gp:['コードを かじると あぶない。先に しまう','すべらない 床と、かくれる 所を 作る'],chin:['毎日 部屋で 運動すると よい。コードや 家具を かじらないか 見る','暑さに 弱い。すずしい 部屋で'],rat:['毎日 1時間くらいは 外で 遊ばせたい','にげ出す 名人。すきまを ふさいでから']};
// 部品の台にならべる物
// その種類に 合わない物(台に出さない)。モルモットに 回し車は 背中に よくない
export const NOFIT={leo:['leaf','hammock'],bd:['moss','leaf'],skink:['hammock'],bp:['leaf','hammock'],ham:['hammock'],gp:['wheel','hammock','sand'],chin:[],rat:['sand']};
export const shelfOf=sp=>SHELF[SP[sp].hall].filter(k=>!NOFIT[sp].includes(k));
export const SHELF={hachu:['soil','coco','chip','leaf','cave','moss','dish','slate','wood','lamp','uv1','uv2','hammock'],gessi:['paper','chip','sand','hay','house','tunnel','wheel','bottle','wood','step','hammock']};
