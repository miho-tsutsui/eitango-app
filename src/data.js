const WORDS = [
  // ============ IT系 (35語) ============
  {
    id: "deprecate", word: "deprecate", ipa: "/ˈdeprəkeɪt/", pos: "動詞", cat: "it",
    meaning: "非推奨にする、「もう使わんといて」って宣言する",
    note: "obsolete との違い: deprecated は『非推奨やけどまだ動く』（移行期間中）。obsolete は『もう時代遅れで使われへん』（終わってる）。deprecated → obsolete の順に進んでいくイメージや。",
    examples: [
      { en: "This API was deprecated three years ago, but our whole business still depends on it.", ja: "このAPI、3年前に非推奨になったのに、うちのビジネス全部がまだ依存してるんよな。" },
      { en: "My boss deprecated Friday meetings, and morale instantly doubled.", ja: "上司が金曜会議を廃止宣言したら、士気が一瞬で倍になった。" },
      { en: "I want to deprecate my alarm clock, but my job disagrees.", ja: "目覚まし時計を非推奨にしたいんやけど、仕事がそれを許してくれへん。" },
    ],
  },
  {
    id: "latency", word: "latency", ipa: "/ˈleɪtənsi/", pos: "名詞", cat: "it",
    meaning: "遅延、反応までのタイムラグ",
    examples: [
      { en: "Users complain about 100ms of latency, then wait 10 minutes in line for coffee.", ja: "ユーザーは100ミリ秒の遅延に文句言うくせに、コーヒーには10分並ぶんよな。" },
      { en: "The latency between my salary and my spending is about three hours.", ja: "給料が入ってから使い切るまでの遅延時間、だいたい3時間です。" },
      { en: "Our server latency spikes every day at noon, exactly when everyone opens the lunch menu app.", ja: "うちのサーバー、毎日正午に遅延が跳ね上がる。みんなが弁当アプリ開く時間や。" },
    ],
  },
  {
    id: "redundant", word: "redundant", ipa: "/rɪˈdʌndənt/", pos: "形容詞", cat: "it",
    meaning: "冗長な、余分な（ITでは「予備がある」という良い意味にも）",
    note: "verbose と混同注意。redundant は『同じもんがダブってて余分』。verbose は『言葉数が多すぎ』。ITでは redundant が『予備系がある＝ええこと』に化けるのが面白いとこ。イギリス英語やと be made redundant で『解雇される』の意味もある。",
    examples: [
      { en: "We keep redundant backups because trusting a single hard drive is like trusting a single umbrella in a typhoon.", ja: "バックアップは冗長化しとく。ハードディスク1台を信じるのは、台風に傘1本で挑むようなもんやから。" },
      { en: "His speech was so redundant that he said the same thing three times, three times.", ja: "彼のスピーチは冗長すぎて、同じことを3回、3回言うてた。" },
      { en: "My meeting today was redundant: it was a meeting about scheduling the next meeting.", ja: "今日の会議は完全に冗長やった。次の会議の日程を決める会議やってん。" },
    ],
  },
  {
    id: "scalable", word: "scalable", ipa: "/ˈskeɪləbl/", pos: "形容詞", cat: "it",
    meaning: "規模を増やしても耐えられる、ユーザーやデータが増えてもちゃんと動く",
    examples: [
      { en: "The startup said their system was scalable, then it crashed when 50 users logged in.", ja: "「うちのシステムは利用者が何人増えても大丈夫です」って言うてたスタートアップ、ユーザー50人で落ちた。" },
      { en: "Grandma's curry recipe is perfectly scalable: it feeds four people or forty.", ja: "ばあちゃんのカレーのレシピは人数が増えても完璧に対応できる。4人分でも40人分でも作れるんや。" },
      { en: "My excuse for being late is not scalable; I can only use 'train delay' twice a week.", ja: "遅刻の言い訳は回数を増やしていかれへん。「電車遅延」が使えるのは週2回までや。" },
    ],
  },
  {
    id: "vulnerability", word: "vulnerability", ipa: "/ˌvʌlnərəˈbɪləti/", pos: "名詞", cat: "it",
    meaning: "脆弱性、突かれたらアカン弱点",
    examples: [
      { en: "The security team found a vulnerability: the admin password was 'admin'.", ja: "セキュリティチームが脆弱性を発見。管理者パスワードが「admin」やった。" },
      { en: "Showing vulnerability isn't weakness, unless it's your server doing it.", ja: "弱さを見せるのは悪いことちゃう。サーバーがやったら大問題やけど。" },
      { en: "My biggest vulnerability is the convenience store dessert shelf after 10 p.m.", ja: "私の最大の脆弱性は、夜10時以降のコンビニスイーツ棚です。" },
    ],
  },
  {
    id: "authenticate", word: "authenticate", ipa: "/ɔːˈθentɪkeɪt/", pos: "動詞", cat: "it",
    meaning: "認証する、本人かどうか確かめる",
    note: "authorize（認可する）と混同注意（IT頻出）。authenticate＝認証は『あなたが本人か』の確認。authorize＝認可は『あなたにその権限があるか』の確認。ログインが認証、管理者ページに入れるかが認可や。",
    examples: [
      { en: "The app asked me to authenticate with my face, but it rejected me before my morning coffee.", ja: "アプリに顔認証求められたけど、朝のコーヒー前の顔は本人と認められへんかった。" },
      { en: "You need to authenticate twice to see your own money, but scammers only need one phone call.", ja: "自分の金を見るのに2段階認証が要るのに、詐欺師は電話1本でええんかい。" },
      { en: "My dog authenticates visitors by smell. It's biometric security, technically.", ja: "うちの犬は匂いで来客を認証する。あれも一応、生体認証や。" },
    ],
  },
  {
    id: "encrypt", word: "encrypt", ipa: "/ɪnˈkrɪpt/", pos: "動詞", cat: "it",
    meaning: "暗号化する、読まれへん形に変換する",
    examples: [
      { en: "Always encrypt customer data, unless you enjoy being on the news.", ja: "顧客データは必ず暗号化しよう。ニュースに出たいなら別やけど。" },
      { en: "My doctor's handwriting is so bad it's basically encrypted.", ja: "うちの医者の字、汚すぎて実質暗号化されてる。" },
      { en: "Teenagers encrypt their conversations with slang that expires every three months.", ja: "10代の会話は3ヶ月で期限切れになるスラングで暗号化されてる。" },
    ],
  },
  {
    id: "refactor", word: "refactor", ipa: "/ˌriːˈfæktər/", pos: "動詞", cat: "it",
    meaning: "リファクタリングする、動きは変えずに中身をきれいに書き直す",
    examples: [
      { en: "I refactored my code so beautifully that it stopped working.", ja: "コードを美しく書き直して整理したら、動かんくなった。" },
      { en: "She refactored her closet: same clothes, but now she can actually find them.", ja: "彼女はクローゼットの中身を整理し直した。服は同じやのに、ちゃんと見つかるようになった。" },
      { en: "Every programmer says 'we'll refactor it later.' Later never comes.", ja: "プログラマーはみんな「後で書き直してきれいにする」って言う。その「後で」は永遠に来おへん。" },
    ],
  },
  {
    id: "concurrency", word: "concurrency", ipa: "/kənˈkʌrənsi/", pos: "名詞", cat: "it",
    meaning: "並行処理、同時にいくつも処理すること",
    note: "simultaneous との違い: concurrent（並行）は『期間が重なって進む』でCPUが高速に切り替えてるだけでもOK。simultaneous（同時）は『まったく同じ瞬間』。ITの並行処理はだいたい前者や。",
    examples: [
      { en: "Concurrency bugs are fun: the code works every time except when it matters.", ja: "並行処理のバグは最高や。大事なとき以外は毎回ちゃんと動くねん。" },
      { en: "Cooking three dishes at once is concurrency. Burning all three is also concurrency.", ja: "3品同時に料理するのは並行処理。3品同時に焦がすのも並行処理。" },
      { en: "My brain has no concurrency: if I talk while walking, I stop walking.", ja: "私の脳には並行処理機能がない。歩きながら喋ると、足が止まる。" },
    ],
  },
  {
    id: "throughput", word: "throughput", ipa: "/ˈθruːpʊt/", pos: "名詞", cat: "it",
    meaning: "処理能力、単位時間あたりにさばける量",
    examples: [
      { en: "We doubled the server's throughput, and marketing immediately promised customers triple.", ja: "サーバーの処理能力を2倍にしたら、マーケが即座に客に3倍を約束しよった。" },
      { en: "The ramen shop's throughput is amazing: forty customers per hour, one grumpy chef.", ja: "あのラーメン屋の処理能力はすごい。1時間に40人さばく。店主は1人で不機嫌。" },
      { en: "My reading throughput is ten pages per hour; my book-buying throughput is ten books per month.", ja: "読む処理能力は1時間10ページ。買う処理能力は月10冊。そら積むわ。" },
    ],
  },
  {
    id: "mitigate", word: "mitigate", ipa: "/ˈmɪtɪɡeɪt/", pos: "動詞", cat: "it",
    meaning: "軽減する、被害をマシにする",
    note: "alleviate と混同注意。mitigate は『リスク・被害・影響』を対策で抑える（防災・IT障害系）。alleviate は『痛み・苦しみ』を和らげる（医療・感情系）。リスクの mitigate、苦しみの alleviate や。",
    examples: [
      { en: "We can't prevent all outages, but we can mitigate the damage with good backups.", ja: "障害はゼロにはできんけど、ちゃんとしたバックアップで被害は軽減できる。" },
      { en: "To mitigate Monday, I schedule nothing before 10 a.m.", ja: "月曜のダメージを軽減するため、午前10時までは何も予定を入れへん。" },
      { en: "Saying 'it's just a small bug' does not mitigate the fact that the site is down.", ja: "「ちっちゃいバグですよ」って言うても、サイトが落ちてる事実は軽減されへんで。" },
    ],
  },
  {
    id: "legacy", word: "legacy", ipa: "/ˈleɡəsi/", pos: "名詞", cat: "it",
    meaning: "遺産。ITでは「誰も触りたがらん古いシステム」のこと",
    note: "日本語の『レガシー（古いシステム）』は悪口寄りやけど、英語の legacy は本来『遺産・功績』でポジティブにも使う（leave a great legacy＝偉大な功績を残す）。文脈で顔が変わる単語や。",
    examples: [
      { en: "Our legacy system is older than the intern who has to maintain it.", ja: "うちのレガシーシステム、メンテ担当のインターンの子より年上やねん。" },
      { en: "Nobody knows how the legacy code works. The person who wrote it retired and moved to Hawaii.", ja: "そのレガシーコードの仕組みは誰も知らん。書いた人は退職してハワイにおる。" },
      { en: "He left a great legacy: documentation that actually matches the code.", ja: "彼は偉大な遺産を残した。コードと中身が一致してるドキュメントや。" },
    ],
  },
  {
    id: "integrate", word: "integrate", ipa: "/ˈɪntɪɡreɪt/", pos: "動詞", cat: "it",
    meaning: "統合する、組み合わせて一つにする",
    examples: [
      { en: "We integrated the new payment system in one week. We spent three months fixing it.", ja: "新しい決済システムを1週間で統合した。直すのに3ヶ月かかった。" },
      { en: "The hardest part of marriage is integrating two different dishwasher-loading philosophies.", ja: "結婚で一番難しいのは、食洗機への食器の入れ方という二つの流派を統合することや。" },
      { en: "My phone integrates with my car, my watch, and my fridge, but not with my printer.", ja: "スマホは車とも時計とも冷蔵庫とも連携するのに、プリンターとだけは仲良うできへん。" },
    ],
  },
  {
    id: "allocate", word: "allocate", ipa: "/ˈæləkeɪt/", pos: "動詞", cat: "it",
    meaning: "割り当てる、リソースを配分する",
    examples: [
      { en: "The app allocated 2GB of memory to display a single button.", ja: "そのアプリ、ボタン1個表示するのにメモリ2GB割り当てよった。" },
      { en: "I allocated my entire bonus to 'savings' and then reallocated it to sushi.", ja: "ボーナス全額を「貯金」に割り当てて、その後「寿司」に再割り当てした。" },
      { en: "The project manager allocated two days for a task that takes two weeks. Classic.", ja: "PMが2週間かかるタスクに2日を割り当てた。様式美やね。" },
    ],
  },
  {
    id: "parse", word: "parse", ipa: "/pɑːrs/", pos: "動詞", cat: "it",
    meaning: "解析する、文字列を読み解いて分解する",
    examples: [
      { en: "The program failed to parse the date because someone typed 'yesterday-ish'.", ja: "誰かが日付欄に「昨日くらい」って入力したせいで、プログラムが日付を解析できんかった。" },
      { en: "I can't parse my boss's one-word replies. Does 'OK.' mean approval or rage?", ja: "上司の一言返信が解読できへん。「OK.」は承認なんか、怒ってんのか。" },
      { en: "Trying to parse my toddler's story: subject unknown, verb missing, ending is a scream.", ja: "2歳児の話を解読してみる。主語不明、動詞欠落、結末は絶叫。" },
    ],
  },
  {
    id: "retrieve", word: "retrieve", ipa: "/rɪˈtriːv/", pos: "動詞", cat: "it",
    meaning: "取り出す、取ってくる、（データを）取得する",
    examples: [
      { en: "The database retrieves a million records in one second, but my brain can't retrieve one name at a party.", ja: "データベースは1秒で100万件取得できるのに、俺の脳はパーティーで名前1個も取り出せへん。" },
      { en: "I tried to retrieve my deleted files. The recycle bin was already empty. So was my soul.", ja: "消したファイルを復元しようとした。ゴミ箱は空やった。俺の魂もな。" },
      { en: "Golden retrievers were literally named for retrieving. Best job title ever.", ja: "ゴールデンレトリバーの名前は文字通り「取ってくる係」。史上最高の役職名や。" },
    ],
  },
  {
    id: "compile", word: "compile", ipa: "/kəmˈpaɪl/", pos: "動詞", cat: "it",
    meaning: "コンパイルする、まとめ上げる／機械語に変換する",
    examples: [
      { en: "My code compiled on the first try, so now I'm suspicious something is very wrong.", ja: "コードが一発でコンパイル通った。逆に何かがおかしい気がして怖い。" },
      { en: "While the project compiles, developers pretend to work by sword-fighting with rulers.", ja: "コンパイル待ちの間、開発者は定規でチャンバラして働いてるフリをする。" },
      { en: "She compiled a list of every restaurant that has wronged her. It's a long list.", ja: "彼女は自分を裏切ったレストランのリストを編纂した。めっちゃ長いリストや。" },
    ],
  },
  {
    id: "iterate", word: "iterate", ipa: "/ˈɪtəreɪt/", pos: "動詞", cat: "it",
    meaning: "繰り返す、少しずつ改善しながら回す",
    examples: [
      { en: "We iterate on the design every week, which means the logo has been changed 47 times.", ja: "毎週デザインの改良を繰り返してる。つまりロゴは47回変わった。" },
      { en: "My diet plan iterates monthly: version 12 now allows ramen on days ending in 'y'.", ja: "ダイエット計画は毎月改訂を繰り返してる。バージョン12では曜日名に「曜日」が付く日はラーメンOKになった。" },
      { en: "Babies iterate on walking: fall, adjust, fall again, ship it anyway.", ja: "赤ちゃんは歩行の改善を繰り返す。転ぶ、調整、また転ぶ、それでもリリース。" },
    ],
  },
  {
    id: "asynchronous", word: "asynchronous", ipa: "/eɪˈsɪŋkrənəs/", pos: "形容詞", cat: "it",
    meaning: "非同期の、返事を待たずに次へ進む",
    examples: [
      { en: "Our team is asynchronous: I send a message at 9 a.m. and get a thumbs-up at midnight.", ja: "うちのチームは非同期や。朝9時にメッセージ送ったら、深夜0時にいいねが返ってくる。" },
      { en: "Asynchronous code is great: everything happens eventually, in an order nobody predicted.", ja: "非同期処理は最高や。全部いつかは実行される。誰も予想せえへん順番でな。" },
      { en: "My cat's affection is asynchronous. I call her now; she responds within 3 to 5 business days.", ja: "うちの猫の愛情は非同期です。今呼んでも、返事は3〜5営業日以内。" },
    ],
  },
  {
    id: "fallback", word: "fallback", ipa: "/ˈfɔːlbæk/", pos: "名詞", cat: "it",
    meaning: "代替手段、アカンかったとき用の逃げ道",
    examples: [
      { en: "If the payment API dies, our fallback is a very apologetic error message.", ja: "決済APIが死んだときの代替手段は、めっちゃ謝ってるエラーメッセージです。" },
      { en: "My career fallback plan is opening a curry shop. Every engineer has one.", ja: "キャリアの保険はカレー屋開業や。エンジニアはみんな一個持ってる。" },
      { en: "When the projector failed, the fallback was drawing the slides on a whiteboard. Badly.", ja: "プロジェクターが壊れたときの代替手段は、スライドをホワイトボードに手描きすることやった。下手くそに。" },
    ],
  },
  {
    id: "robust", word: "robust", ipa: "/roʊˈbʌst/", pos: "形容詞", cat: "it",
    meaning: "頑丈な、ちょっとやそっとでは壊れへん",
    examples: [
      { en: "The system is so robust it survived a typhoon, a blackout, and the intern's first deploy.", ja: "このシステムは頑丈すぎて、台風と停電とインターンの初デプロイを生き延びた。" },
      { en: "Nokia phones from 2003 are more robust than most modern relationships.", ja: "2003年のノキアの携帯は、現代の大半の人間関係より頑丈や。" },
      { en: "We need a robust excuse for missing the deadline. 'The dog ate the server' won't work twice.", ja: "締切に間に合わへん頑丈な言い訳が要る。「犬がサーバー食べた」は2回は使えん。" },
    ],
  },
  {
    id: "verbose", word: "verbose", ipa: "/vərˈboʊs/", pos: "形容詞", cat: "it",
    meaning: "冗長な、言葉数が多すぎる（ログの「詳細モード」もこれ）",
    note: "redundant と混同注意。verbose は『words が多い』＝長ったらしい。redundant は『同じ内容が重複してる』。800語のメールは verbose、同じ会議が2回あるのは redundant や。",
    examples: [
      { en: "I enabled verbose logging and the log file is now larger than the application.", ja: "詳細ログを有効にしたら、ログファイルがアプリ本体よりデカくなった。" },
      { en: "His verbose email said in 800 words what 'yes' would have covered.", ja: "彼の冗長なメールは、「はい」の一言で済む内容を800語で説明してた。" },
      { en: "My grandmother's LINE messages are verbose: three paragraphs, two stamps, one recipe.", ja: "ばあちゃんのLINEは冗長や。3段落、スタンプ2個、レシピ1件。" },
    ],
  },
  {
    id: "ambiguous", word: "ambiguous", ipa: "/æmˈbɪɡjuəs/", pos: "形容詞", cat: "it",
    meaning: "曖昧な、どっちとも取れる",
    note: "vague と混同注意。ambiguous は『解釈が2通り以上できる』曖昧さ（仕様書がこれやと事故る）。vague は『具体性がなくてぼんやり』。『あとで話そう』は vague、『先生と親を respect してる（どっちを？）』は ambiguous や。",
    examples: [
      { en: "The spec was ambiguous, so we built the wrong feature with great confidence.", ja: "仕様書が曖昧やったから、間違った機能を自信満々で作り上げた。" },
      { en: "'Let's talk later' is the most ambiguous phrase in any office.", ja: "「あとで話そう」はオフィスで最も曖昧なフレーズや。" },
      { en: "Her reply 'sounds fun haha' is ambiguous enough to mean yes, no, or goodbye forever.", ja: "「楽しそうやねw」という返信は曖昧すぎて、OKか、NOか、永遠のさよならか分からん。" },
    ],
  },
  {
    id: "workaround", word: "workaround", ipa: "/ˈwɜːrkəraʊnd/", pos: "名詞", cat: "it",
    meaning: "回避策、根本解決やないけどとりあえず動く方法",
    examples: [
      { en: "The workaround was 'restart it every morning.' That was five years ago. We still do it.", ja: "回避策は「毎朝再起動する」やった。あれから5年、まだやってる。" },
      { en: "Duct tape is not a repair; it's a workaround with commitment issues.", ja: "ガムテープは修理ちゃう。責任感のない回避策や。" },
      { en: "My workaround for cooking is calling it 'assembling' and buying everything pre-made.", ja: "料理の回避策として、全部出来合いを買ってきて「盛り付け」と呼んでる。" },
    ],
  },
  {
    id: "bottleneck", word: "bottleneck", ipa: "/ˈbɑːtlnek/", pos: "名詞", cat: "it",
    meaning: "ボトルネック、全体の速度を決めてまう一番遅いとこ",
    examples: [
      { en: "We optimized everything, then found the bottleneck was one SQL query written in 2015.", ja: "全部最適化した結果、ボトルネックは2015年に書かれたSQL1本やと判明した。" },
      { en: "The bottleneck of every family trip is one person who 'just needs five more minutes'.", ja: "家族旅行のボトルネックは、毎回「あと5分だけ」って言う一人や。" },
      { en: "Our office bottleneck is the single microwave at 12:05 p.m.", ja: "うちのオフィスのボトルネックは、12時5分の電子レンジ1台や。" },
    ],
  },
  {
    id: "dependency", word: "dependency", ipa: "/dɪˈpendənsi/", pos: "名詞", cat: "it",
    meaning: "依存関係、それが無いと動かへんもの",
    examples: [
      { en: "Our app has 1,400 dependencies, and one of them is maintained by a student during exam week.", ja: "うちのアプリの依存パッケージは1400個。うち1個は試験週間中の学生がメンテしてる。" },
      { en: "I deleted one dependency and 47 things broke. It was 'left-pad' all over again.", ja: "依存を1個消したら47箇所壊れた。left-pad事件の再来や。" },
      { en: "Coffee is not a habit; it's a production dependency for my brain.", ja: "コーヒーは習慣ちゃう。俺の脳の本番環境依存や。" },
    ],
  },
  {
    id: "persistent", word: "persistent", ipa: "/pərˈsɪstənt/", pos: "形容詞", cat: "it",
    meaning: "永続的な、しつこく残り続ける／粘り強い",
    examples: [
      { en: "The data is persistent: it survives restarts. The bug is also persistent: it survives everything.", ja: "データは永続的で、再起動しても残る。バグも永続的で、何をしても残る。" },
      { en: "Be persistent: I applied to that company three times before they hired me.", ja: "粘り強くいこう。あの会社、3回応募してやっと採用されてん。" },
      { en: "The most persistent thing in my life is the one notification badge I refuse to open.", ja: "人生で一番永続的なもんは、開く気のない通知バッジの「1」や。" },
    ],
  },
  {
    id: "validate", word: "validate", ipa: "/ˈvælɪdeɪt/", pos: "動詞", cat: "it",
    meaning: "検証する、正しいかチェックする",
    note: "verify と混同注意（IT頻出）。validate は『形式・ルールに合ってるか』のチェック（メールの形式か、必須項目が埋まってるか）。verify は『事実として正しいか』の確認（そのメアドが実在するか）。入力チェックは validate や。",
    examples: [
      { en: "Always validate user input, because someone will absolutely type their name as an emoji.", ja: "入力チェックは絶対やろう。名前欄に絵文字入れてくる人は必ずおるから。" },
      { en: "The form validated my email but happily accepted my birth year as 3024.", ja: "そのフォーム、メールは検証したのに、生まれ年3024年はニコニコ受け付けよった。" },
      { en: "My therapist validates my feelings; my compiler invalidates my confidence.", ja: "セラピストは私の気持ちを認めてくれる。コンパイラは私の自信を否定してくる。" },
    ],
  },
  {
    id: "provision", word: "provision", ipa: "/prəˈvɪʒn/", pos: "動詞", cat: "it",
    meaning: "（サーバーなどを）準備する、支給する",
    examples: [
      { en: "We can provision a hundred servers in minutes, but getting a new office chair takes three months.", ja: "サーバー100台は数分で用意できるのに、新しい椅子の支給には3ヶ月かかる。" },
      { en: "The cloud auto-provisions resources at 3 a.m., along with a surprise invoice.", ja: "クラウドは午前3時に自動でリソースを増やしてくれる。サプライズ請求書と一緒にな。" },
      { en: "Mom provisions our fridge like she's preparing for a six-month siege.", ja: "母は6ヶ月の籠城戦に備えるみたいに冷蔵庫に食料を備蓄する。" },
    ],
  },
  {
    id: "escalate", word: "escalate", ipa: "/ˈeskəleɪt/", pos: "動詞", cat: "it",
    meaning: "上にあげる、エスカレする／深刻化する",
    examples: [
      { en: "The ticket escalated from 'minor issue' to 'CEO is calling' in twenty minutes.", ja: "そのチケット、20分で「軽微な問題」から「CEOから電話」に発展した。" },
      { en: "If the customer says the magic word 'lawyer', escalate immediately.", ja: "客が魔法の言葉「弁護士」を口にしたら、即上に報告やで。" },
      { en: "It started as a debate about tabs vs. spaces and escalated into two teams not sharing snacks.", ja: "タブ派スペース派論争から始まって、お菓子を分け合わへん2大派閥に発展した。" },
    ],
  },
  {
    id: "troubleshoot", word: "troubleshoot", ipa: "/ˈtrʌblʃuːt/", pos: "動詞", cat: "it",
    meaning: "問題の原因を探って解決する",
    examples: [
      { en: "Step one of troubleshooting: turn it off and on. Step two: there is rarely a step two.", ja: "トラブルシューティングの手順1、再起動する。手順2、手順2まで行くことはほぼない。" },
      { en: "I troubleshot the Wi-Fi for an hour. The cable was unplugged. We don't talk about it.", ja: "1時間かけてWi-Fiを調査した。ケーブルが抜けてた。この話はもうせんとこ。" },
      { en: "Parents troubleshoot crying babies with a checklist: fed? changed? tired? recently updated?", ja: "親は泣く赤ちゃんをチェックリストで切り分ける。ミルク済み？おむつ済み？眠い？最近アップデートした？" },
    ],
  },
  {
    id: "optimize", word: "optimize", ipa: "/ˈɑːptɪmaɪz/", pos: "動詞", cat: "it",
    meaning: "最適化する、一番ええ状態にする",
    examples: [
      { en: "I spent six hours optimizing a script that runs once a year and saves four seconds.", ja: "年1回しか動かへんスクリプトの最適化に6時間かけて、4秒短縮した。" },
      { en: "She optimized her commute so precisely that she boards the exact car nearest the exit stairs.", ja: "彼女は通勤を最適化しすぎて、階段に一番近い車両のドア位置まで把握してる。" },
      { en: "You can optimize for speed or for cost, and management will always request both.", ja: "速度かコスト、どっちかに最適化できる。経営陣は常に両方を要求してくるけどな。" },
    ],
  },
  {
    id: "streamline", word: "streamline", ipa: "/ˈstriːmlaɪn/", pos: "動詞", cat: "it",
    meaning: "効率化する、無駄を削いでスッキリさせる",
    examples: [
      { en: "We streamlined the approval process from nine steps to seven. Champagne was opened.", ja: "承認プロセスを9段階から7段階に効率化した。シャンパンが開けられた。" },
      { en: "The new tool streamlined our workflow by adding only three new logins.", ja: "新ツールのおかげでワークフローが効率化された。増えたログイン画面はたったの3つや。" },
      { en: "I streamlined my morning: I sleep in my gym clothes. Zero prep time.", ja: "朝を効率化した。ジャージのまま寝る。準備時間ゼロや。" },
    ],
  },
  {
    id: "deteriorate", word: "deteriorate", ipa: "/dɪˈtɪriəreɪt/", pos: "動詞", cat: "it",
    meaning: "劣化する、どんどん悪くなる",
    note: "diminish との違い: deteriorate は『質・状態』が悪化する。diminish は『量・程度』が減る。関係が deteriorate（悪化）、情熱が diminish（減退）や。",
    examples: [
      { en: "Server performance deteriorated slowly, so nobody noticed until it took a minute to load the login page.", ja: "サーバー性能がじわじわ劣化して、ログイン画面に1分かかるまで誰も気づかんかった。" },
      { en: "The meeting deteriorated from 'quarterly strategy' into an argument about the office thermostat.", ja: "会議は「四半期戦略」からオフィスのエアコン設定温度をめぐる口論に劣化した。" },
      { en: "My handwriting deteriorated so much that even I can't parse my shopping list.", ja: "字が劣化しすぎて、自分の買い物メモが自分でも解読できへん。" },
    ],
  },
  {
    id: "obsolete", word: "obsolete", ipa: "/ˌɑːbsəˈliːt/", pos: "形容詞", cat: "it",
    meaning: "時代遅れの、もう使われへんくなった",
    note: "deprecate との違い: obsolete は『完全に廃れた』最終形態。deprecated は『非推奨（まだ使えるけどやめとき）』の段階や。",
    examples: [
      { en: "My phone became obsolete the moment I finished paying for it.", ja: "分割払いが終わった瞬間、スマホが時代遅れになった。" },
      { en: "Fax machines are obsolete everywhere, except in every Japanese office.", ja: "ファックスは世界中で時代遅れや。日本のオフィス以外ではな。" },
      { en: "The tutorial I followed was obsolete: every button it mentioned no longer exists.", ja: "参考にしたチュートリアルが古すぎて、書いてあるボタンが一個も存在せえへん。" },
    ],
  },
  // ============ 大学受験レベル (40語) ============
  {
    id: "alleviate", word: "alleviate", ipa: "/əˈliːvieɪt/", pos: "動詞", cat: "exam",
    meaning: "和らげる、（痛み・問題を）軽くする",
    note: "mitigate と混同注意。alleviate は『痛み・ストレス・貧困』みたいな苦しみを和らげる。mitigate は『リスク・被害』を対策で軽くする。頭痛薬は alleviate、防波堤は mitigate や。",
    examples: [
      { en: "The new cache alleviated the server load, and the ops team finally slept.", ja: "新しいキャッシュがサーバー負荷を和らげて、運用チームはやっと眠れた。" },
      { en: "Nothing alleviates Monday stress like realizing it's actually Sunday.", ja: "「今日ほんまは日曜やん」って気づく瞬間ほど月曜のストレスを和らげるもんはない。" },
      { en: "To alleviate my guilt about skipping the gym, I walked to the fridge twice.", ja: "ジムをサボった罪悪感を和らげるために、冷蔵庫まで2往復した。" },
    ],
  },
  {
    id: "inevitable", word: "inevitable", ipa: "/ɪnˈevɪtəbl/", pos: "形容詞", cat: "exam",
    meaning: "避けられへん、必然の",
    examples: [
      { en: "A system crash during the big demo was inevitable; we just didn't know it yet.", ja: "大事なデモ中のシステムクラッシュは必然やった。俺らがまだ知らんかっただけで。" },
      { en: "It's inevitable: the moment you wash your car, it rains.", ja: "洗車した瞬間に雨が降る。これはもう避けられへん運命や。" },
      { en: "Death, taxes, and someone replying-all to a company-wide email are inevitable.", ja: "死と税金と、全社メールに全員返信するやつ。この3つは避けられへん。" },
    ],
  },
  {
    id: "profound", word: "profound", ipa: "/prəˈfaʊnd/", pos: "形容詞", cat: "exam",
    meaning: "深い、深遠な",
    examples: [
      { en: "The senior engineer said something profound: 'All code is legacy code the moment it ships.'", ja: "ベテランエンジニアが深いこと言うてた。「コードはリリースした瞬間、全部レガシーや」って。" },
      { en: "At 2 a.m., every idea feels profound. At 9 a.m., it's a note that says 'app but for dogs'.", ja: "深夜2時はどんなアイデアも深遠に感じる。朝9時に見ると「犬用のアプリ」ってメモだけが残ってる。" },
      { en: "The movie had a profound effect on him: he cried, then bought a motorcycle.", ja: "その映画は彼に深い影響を与えた。泣いて、そのあとバイクを買うた。" },
    ],
  },
  {
    id: "deliberate", word: "deliberate", ipa: "/dɪˈlɪbərət/", pos: "形容詞", cat: "exam",
    meaning: "意図的な、わざとの／慎重な",
    note: "2つの顔に注意: 形容詞『意図的な・慎重な』（発音: ディリバレット）と、動詞『じっくり検討する』（発音: ディリバレイト）で読み方が変わる。わざとの deliberate mistake、陪審員が deliberate（評議する）。",
    examples: [
      { en: "The slow rollout was deliberate: we wanted to find bugs before all users did.", ja: "リリースをゆっくり進めたのは意図的や。全ユーザーより先にバグを見つけたかったんでな。" },
      { en: "His typo was deliberate; 'ASAP' became 'ASAP (after my vacation)'.", ja: "彼の誤字はわざとや。「大至急」が「大至急（休暇明けに）」になってた。" },
      { en: "She made a deliberate choice to sit far from the birthday cake. It lasted nine minutes.", ja: "彼女は慎重にケーキから遠い席を選んだ。その決意は9分もった。" },
    ],
  },
  {
    id: "subtle", word: "subtle", ipa: "/ˈsʌtl/", pos: "形容詞", cat: "exam",
    meaning: "微妙な、かすかな、それとない",
    note: "発音注意: subtle の b は読まへん（サトル）。日本語の『微妙（ビミョー＝イマイチ）』とは違って、『気づきにくいほど繊細』という意味で、褒め言葉にもなる（subtle flavor＝繊細な味わい）。",
    examples: [
      { en: "The bug was subtle: everything worked unless the user's name contained an apostrophe.", ja: "そのバグは微妙やった。名前にアポストロフィが入ってる人以外は全部動くねん。" },
      { en: "My hint was subtle: I sent him the watch's product page, price, and my wrist size.", ja: "私のヒントはさりげなかった。腕時計の商品ページと値段と手首のサイズを送っただけ。" },
      { en: "There's a subtle difference between 'done' and 'done, but don't touch it'.", ja: "「完成」と「完成やけど触らんといて」の間には微妙な違いがある。" },
    ],
  },
  {
    id: "coherent", word: "coherent", ipa: "/koʊˈhɪrənt/", pos: "形容詞", cat: "exam",
    meaning: "筋の通った、一貫性のある",
    examples: [
      { en: "Write a coherent commit message, not just 'fixed stuff' seventeen times.", ja: "筋の通ったコミットメッセージを書こう。「いろいろ直した」を17連発はアカン。" },
      { en: "Before coffee, I am not a coherent person; I am a collection of grunts.", ja: "コーヒー前の私は筋の通った人間ちゃう。うめき声の集合体や。" },
      { en: "Her argument was so coherent that everyone in the meeting quietly changed their opinion.", ja: "彼女の主張は一貫しすぎてて、会議の全員がこっそり意見を変えた。" },
    ],
  },
  {
    id: "plausible", word: "plausible", ipa: "/ˈplɔːzəbl/", pos: "形容詞", cat: "exam",
    meaning: "もっともらしい、ありえそうな",
    note: "feasible と混同注意。plausible は『ほんまっぽいか』（説明・言い訳に真実味があるか）。feasible は『やれるか』（技術・予算・時間的に実行可能か）。言い訳は plausible、計画は feasible や。",
    examples: [
      { en: "The AI gave a plausible answer that was completely wrong, delivered with full confidence.", ja: "AIはもっともらしい答えを完全に間違えたまま、自信満々で出してきた。" },
      { en: "'The train was delayed' is plausible; 'a hawk stole my badge' needs evidence.", ja: "「電車遅延」はありえそうやけど、「タカに社員証を盗まれた」は証拠が要るで。" },
      { en: "His excuse was plausible until his mom commented on the beach photo.", ja: "彼の言い訳はもっともらしかった。母親がビーチ写真にコメントするまではな。" },
    ],
  },
  {
    id: "feasible", word: "feasible", ipa: "/ˈfiːzəbl/", pos: "形容詞", cat: "exam",
    meaning: "実現可能な、やろうと思えばやれる",
    note: "plausible と混同注意。feasible は『実行できるか』の話（feasibility study＝実現可能性調査）。plausible は『信じられそうか』の話。やれそうなら feasible、ほんまっぽいなら plausible。",
    examples: [
      { en: "The plan is technically feasible, which is engineer-speak for 'painful but possible'.", ja: "その計画は「技術的には実現可能」。エンジニア語で「つらいけど、できなくはない」の意味や。" },
      { en: "Is it feasible to finish by Friday? Yes, if Friday means next month's Friday.", ja: "金曜までに終わるかって？可能ですよ、その金曜が来月の金曜を指すなら。" },
      { en: "Cooking for eight guests is feasible; enjoying the party while doing it is not.", ja: "8人分の料理は実現可能や。作りながらパーティーを楽しむのは不可能や。" },
    ],
  },
  {
    id: "tedious", word: "tedious", ipa: "/ˈtiːdiəs/", pos: "形容詞", cat: "exam",
    meaning: "退屈で面倒くさい、単調でうんざりする",
    examples: [
      { en: "Manually testing all 200 forms is tedious, which is why we automate — someday.", ja: "200個のフォームを手動テストするのは苦行や。せやから自動化する。いつかな。" },
      { en: "The paperwork for the new job was so tedious I briefly reconsidered employment itself.", ja: "入社手続きの書類が面倒すぎて、一瞬「働くこと自体」を考え直した。" },
      { en: "Untangling earphones was the most tedious task of the 2010s. Kids will never know.", ja: "イヤホンのコードほどきは2010年代最大の苦行やった。今の子は知らんやろな。" },
    ],
  },
  {
    id: "meticulous", word: "meticulous", ipa: "/məˈtɪkjələs/", pos: "形容詞", cat: "exam",
    meaning: "几帳面な、細部までめっちゃ丁寧な",
    examples: [
      { en: "She's meticulous about code reviews: she once found a typo in a comment inside deleted code.", ja: "彼女のコードレビューは几帳面すぎる。削除済みコードのコメントの誤字を見つけたことがある。" },
      { en: "He's meticulous about his desk, which is why touching his stapler requires written permission.", ja: "彼は机に関して几帳面や。ホッチキス触るには書面での許可が要る。" },
      { en: "My meticulous travel plan collapsed at item one: 'wake up at 5 a.m.'", ja: "私の緻密な旅行計画は項目1「朝5時起床」で崩壊した。" },
    ],
  },
  {
    id: "resilient", word: "resilient", ipa: "/rɪˈzɪliənt/", pos: "形容詞", cat: "exam",
    meaning: "打たれ強い、へこんでも立ち直る",
    examples: [
      { en: "A resilient system doesn't avoid failure; it recovers before anyone tweets about it.", ja: "強靭なシステムは障害を避けるんやなくて、誰かがSNSに書く前に復旧するんや。" },
      { en: "Kids are resilient: they cry for ten seconds, then ask for ice cream.", ja: "子どもは打たれ強い。10秒泣いたら、アイス要求してくる。" },
      { en: "My houseplant is resilient; it has survived three vacations and my watering schedule.", ja: "うちの観葉植物は強靭や。3回の旅行と俺の水やりスケジュールを生き延びた。" },
    ],
  },
  {
    id: "versatile", word: "versatile", ipa: "/ˈvɜːrsətl/", pos: "形容詞", cat: "exam",
    meaning: "万能な、何でもこなせる",
    examples: [
      { en: "Python is versatile: it does web, AI, and ruining your weekend with dependency errors.", ja: "Pythonは万能や。Webも、AIも、依存関係エラーで週末を潰すこともできる。" },
      { en: "A versatile employee can present to executives and also fix the printer.", ja: "万能な社員は役員にプレゼンもできるし、プリンターも直せる。" },
      { en: "Soy sauce is the most versatile item in my kitchen; it has saved a hundred dishes.", ja: "醤油はうちの台所で一番の万能選手や。100品を救ってきた。" },
    ],
  },
  {
    id: "scrutinize", word: "scrutinize", ipa: "/ˈskruːtənaɪz/", pos: "動詞", cat: "exam",
    meaning: "じっくり調べる、細かくチェックする",
    examples: [
      { en: "The security team scrutinized every line of the new payment code. Twice.", ja: "セキュリティチームは新しい決済コードを全行、じっくり精査した。2回もな。" },
      { en: "My mom scrutinized my girlfriend's Instagram back to 2014 in one evening.", ja: "母は彼女のインスタを一晩で2014年まで遡って精査しよった。" },
      { en: "Nobody scrutinizes a receipt like a dad who just paid for a family dinner.", ja: "家族の外食代を払った直後の父親ほど、レシートを精査する人間はおらん。" },
    ],
  },
  {
    id: "undermine", word: "undermine", ipa: "/ˌʌndərˈmaɪn/", pos: "動詞", cat: "exam",
    meaning: "こっそり弱らせる、土台からじわじわ崩す",
    note: "hinder との違い: undermine は under（下）＋ mine（掘る）＝内側からじわじわ崩す。自信・信頼・権威みたいな『見えんもん』を崩すときはこっち。hinder は正面から進行を妨げる方や。",
    examples: [
      { en: "Skipping code reviews slowly undermines the whole project's quality.", ja: "コードレビューをサボると、プロジェクト全体の品質がじわじわ蝕まれていく。" },
      { en: "Nothing undermines a diet like a coworker who brings donuts 'just because'.", ja: "「なんとなく」でドーナツ持ってくる同僚ほどダイエットを崩壊させるもんはない。" },
      { en: "He tried to undermine my confidence, but my confidence was already at 3%, so joke's on him.", ja: "彼は俺の自信を削ろうとしたけど、もともと3%しかなかったから残念やったな。" },
    ],
  },
  {
    id: "hinder", word: "hinder", ipa: "/ˈhɪndər/", pos: "動詞", cat: "exam",
    meaning: "妨げる、邪魔する",
    note: "undermine との違い: hinder は進行を『直接邪魔して遅らせる』（渋滞・騒音・遅いビルド）。undermine は『土台からこっそり弱らせる』。反対語は facilitate（促進する）で、セットで覚えるとお得や。",
    examples: [
      { en: "Slow build times hinder development more than any difficult bug.", ja: "ビルドの遅さは、どんな難しいバグよりも開発を妨げる。" },
      { en: "The cat on my keyboard actively hinders my remote work.", ja: "キーボードの上の猫が、リモートワークを積極的に妨害してくる。" },
      { en: "His fear of looking silly hindered him from asking the one question everyone had.", ja: "アホに見られる恐怖が、みんなが聞きたかった唯一の質問を彼にさせへんかった。" },
    ],
  },
  {
    id: "facilitate", word: "facilitate", ipa: "/fəˈsɪlɪteɪt/", pos: "動詞", cat: "exam",
    meaning: "促進する、スムーズに進むよう手助けする",
    note: "hinder（妨げる）の反対語。『〜しやすくする・円滑にする』で、make easier のかしこまり版。会議の『ファシリテーター』はこの単語から来てるんや。",
    examples: [
      { en: "The new chat tool was supposed to facilitate communication; now we have 47 unread channels.", ja: "新しいチャットツールはコミュニケーション促進のはずやった。今、未読チャンネルが47個ある。" },
      { en: "A good moderator facilitates the meeting; a great one ends it early.", ja: "ええ司会は会議を円滑に進める。最高の司会は会議を早く終わらせる。" },
      { en: "Karaoke facilitates team bonding, whether the team wants it or not.", ja: "カラオケはチームの結束を促進する。チームが望んでるかどうかは別として。" },
    ],
  },
  {
    id: "comprehensive", word: "comprehensive", ipa: "/ˌkɑːmprɪˈhensɪv/", pos: "形容詞", cat: "exam",
    meaning: "包括的な、全部カバーしてる",
    examples: [
      { en: "We wrote comprehensive documentation, and it was read by a comprehensive total of two people.", ja: "包括的なドキュメントを書いた。読んだ人数は、合計しても包括的に2人やった。" },
      { en: "Her comprehensive travel spreadsheet includes backup plans for the backup plans.", ja: "彼女の包括的な旅行スプレッドシートには、予備プランの予備プランまで載ってる。" },
      { en: "The insurance is comprehensive: it covers everything except the thing that happened to you.", ja: "その保険は包括的や。あなたに起きたこと以外、全部カバーしてる。" },
    ],
  },
  {
    id: "adequate", word: "adequate", ipa: "/ˈædɪkwət/", pos: "形容詞", cat: "exam",
    meaning: "十分な、まあ足りてる（ギリギリ感あり）",
    note: "enough / sufficient との温度差に注意。adequate は『必要最低限は満たしてる』で、褒め言葉としては最弱クラス。『adequate なプレゼンやったね』は実質ダメ出しや。",
    examples: [
      { en: "The server has adequate memory, meaning it crashes only during important demos.", ja: "サーバーのメモリは「十分」や。つまり、大事なデモ中にしか落ちへん。" },
      { en: "'Adequate' is the worst compliment: 'How was my presentation?' 'It was adequate.'", ja: "「十分やったよ」は最悪の褒め言葉や。「プレゼンどうやった？」「まあ、十分ちゃう」て。" },
      { en: "One umbrella is adequate for two people only in romance movies.", ja: "傘1本で2人が「十分」なんは、恋愛映画の中だけや。" },
    ],
  },
  {
    id: "arbitrary", word: "arbitrary", ipa: "/ˈɑːrbətreri/", pos: "形容詞", cat: "exam",
    meaning: "恣意的な、根拠なしに適当に決めた",
    examples: [
      { en: "The 80-character line limit feels arbitrary until you see code on a split screen.", ja: "1行80文字制限は恣意的に見えるけど、画面分割した瞬間に納得する。" },
      { en: "The dress code is arbitrary: sandals are banned, but that one guy's Hawaiian shirts are fine.", ja: "ドレスコードが恣意的すぎる。サンダルは禁止やのに、あの人のアロハシャツはOKなんかい。" },
      { en: "My cat's rules are arbitrary: the red blanket is beloved on Monday and evil by Thursday.", ja: "うちの猫のルールは恣意的や。赤い毛布、月曜は最愛やのに木曜には敵になってる。" },
    ],
  },
  {
    id: "notorious", word: "notorious", ipa: "/noʊˈtɔːriəs/", pos: "形容詞", cat: "exam",
    meaning: "悪名高い、悪い意味で有名な",
    note: "famous と混同注意。両方『有名』やけど、notorious は『悪いことで有名』限定。良い意味のつもりで使うと事故る。famous のダークサイド版と覚えてな。",
    examples: [
      { en: "That module is notorious: every engineer who touched it has a story and a scar.", ja: "あのモジュールは悪名高い。触ったエンジニア全員に、語り草と傷跡がある。" },
      { en: "The station's west exit is notorious for making everyone late to their first date.", ja: "あの駅の西口は、初デートの待ち合わせを全滅させることで悪名高い。" },
      { en: "My uncle is notorious for starting every story with 'back in my day'.", ja: "うちのおじさんは、全ての話を「わしの若い頃はな」で始めることで悪名高い。" },
    ],
  },
  {
    id: "reluctant", word: "reluctant", ipa: "/rɪˈlʌktənt/", pos: "形容詞", cat: "exam",
    meaning: "気が進まへん、渋々な",
    examples: [
      { en: "The team was reluctant to deploy on Friday. The team was right.", ja: "チームは金曜デプロイに気が進まんかった。チームは正しかった。" },
      { en: "I'm reluctant to open emails with subjects like 'Quick question' — it's never quick.", ja: "「ちょっとした質問」って件名のメールは開く気がせえへん。ちょっとで済んだためしがない。" },
      { en: "The cat gave a reluctant high-five for a treat, then judged me for an hour.", ja: "猫はおやつ欲しさに渋々ハイタッチして、その後1時間、俺を軽蔑の目で見てた。" },
    ],
  },
  {
    id: "thrive", word: "thrive", ipa: "/θraɪv/", pos: "動詞", cat: "exam",
    meaning: "めっちゃ栄える、すくすく育つ",
    examples: [
      { en: "Startups thrive on chaos, caffeine, and the founder's unshakable delusion.", ja: "スタートアップはカオスとカフェインと、創業者の揺るがぬ思い込みで繁栄する。" },
      { en: "Some people thrive under pressure; I thrive under a blanket.", ja: "プレッシャーの下で輝く人もおる。私は毛布の下で輝くタイプや。" },
      { en: "The rumor thrived in the office chat faster than any official announcement ever has.", ja: "その噂は、どんな公式発表よりも速く社内チャットで繁栄した。" },
    ],
  },
  {
    id: "diminish", word: "diminish", ipa: "/dɪˈmɪnɪʃ/", pos: "動詞", cat: "exam",
    meaning: "減る、少しずつ小さくなる",
    note: "deteriorate との違い: diminish は『量・程度・勢い』が減る（数字が下がるイメージ）。deteriorate は『質・状態』が悪くなる。お菓子の量は diminish、会議の空気は deteriorate や。",
    examples: [
      { en: "My enthusiasm for the project diminished with every 'small additional requirement'.", ja: "「ちょっとした追加要件」のたびに、プロジェクトへの情熱が減っていった。" },
      { en: "The snacks at the meeting diminished at a rate science cannot explain.", ja: "会議のお菓子は、科学では説明できへん速度で減っていった。" },
      { en: "Time diminishes most pains, except stepping on a LEGO. That memory is forever.", ja: "時間は大抵の痛みを減らしてくれる。レゴを踏んだ痛み以外はな。あれは一生もんや。" },
    ],
  },
  {
    id: "compensate", word: "compensate", ipa: "/ˈkɑːmpənseɪt/", pos: "動詞", cat: "exam",
    meaning: "埋め合わせる、補償する",
    examples: [
      { en: "Good error messages can't fix a crash, but they compensate by preserving the user's sanity.", ja: "ええエラーメッセージはクラッシュを直されへんけど、ユーザーの正気を保つことで埋め合わせてくれる。" },
      { en: "He compensated for forgetting the anniversary with a cake, flowers, and visible panic.", ja: "彼は記念日を忘れた埋め合わせに、ケーキと花束と、隠しきれへんパニックを持ってきた。" },
      { en: "No amount of money can compensate for sitting through a four-hour meeting with no agenda.", ja: "アジェンダなしの4時間会議に耐えたことは、どんな金額でも補償されへん。" },
    ],
  },
  {
    id: "endeavor", word: "endeavor", ipa: "/ɪnˈdevər/", pos: "名詞", cat: "exam",
    meaning: "努力、真剣な取り組み",
    examples: [
      { en: "Rewriting the legacy system is a noble endeavor that has defeated three generations of engineers.", ja: "レガシーシステムの書き直しは、3世代のエンジニアを敗北させてきた気高い取り組みや。" },
      { en: "My endeavor to wake up at 5 a.m. lasted exactly one motivational video.", ja: "朝5時起きへの挑戦は、モチベーション動画1本分しか続かんかった。" },
      { en: "Human endeavor put people on the moon, yet my printer still can't find the Wi-Fi.", ja: "人類の努力は月に人を送ったのに、うちのプリンターは未だにWi-Fiを見つけられへん。" },
    ],
  },
  {
    id: "conceive", word: "conceive", ipa: "/kənˈsiːv/", pos: "動詞", cat: "exam",
    meaning: "思いつく、心に思い描く",
    note: "perceive と綴り・音の混同注意。conceive は con（心の中に）＋ ceive（受け取る）＝『思いつく・構想する』。perceive は per（通して）＋ ceive ＝『知覚する』。receive・deceive も同じ ceive ファミリーや。",
    examples: [
      { en: "The feature was conceived at 3 a.m. and it shows.", ja: "その機能は深夜3時に思いつかれた。そして、それが如実に表れてる。" },
      { en: "I cannot conceive of a world where the last slice of pizza goes unclaimed.", ja: "ピザの最後の一切れが誰にも取られへん世界なんて、想像もでけへん。" },
      { en: "She conceived the entire business plan in the bath and pitched it with wet hair.", ja: "彼女は風呂で事業計画の全てを構想し、濡れ髪のままプレゼンした。" },
    ],
  },
  {
    id: "distinguish", word: "distinguish", ipa: "/dɪˈstɪŋɡwɪʃ/", pos: "動詞", cat: "exam",
    meaning: "区別する、見分ける",
    examples: [
      { en: "A good monitoring system distinguishes between 'weird but fine' and 'call everyone now'.", ja: "ええ監視システムは「変やけど大丈夫」と「今すぐ全員呼べ」を区別してくれる。" },
      { en: "I cannot distinguish between my twin coworkers, so I greet both as 'hey!'", ja: "双子の同僚を見分けられへんから、どっちにも「おっす！」で通してる。" },
      { en: "Only my grandmother can distinguish real designer bags from fakes at ten meters.", ja: "ブランドバッグの本物と偽物を10メートル先から見分けられるのは、うちのばあちゃんだけや。" },
    ],
  },
  {
    id: "exaggerate", word: "exaggerate", ipa: "/ɪɡˈzædʒəreɪt/", pos: "動詞", cat: "exam",
    meaning: "大げさに言う、盛る",
    examples: [
      { en: "The progress report exaggerated slightly: '90% done' meant the folder had been created.", ja: "進捗報告はちょい盛りやった。「90%完了」はフォルダを作ったという意味やった。" },
      { en: "Fishermen exaggerate fish size; engineers exaggerate how close they are to finishing.", ja: "釣り人は魚のサイズを盛る。エンジニアは「あとちょっとで終わる」を盛る。" },
      { en: "I'm not exaggerating: the line for that pancake shop wrapped around two blocks.", ja: "盛ってへんて。あのパンケーキ屋の行列、2ブロック巻いてたんやから。" },
    ],
  },
  {
    id: "inherent", word: "inherent", ipa: "/ɪnˈhɪrənt/", pos: "形容詞", cat: "exam",
    meaning: "本来備わってる、切り離されへん性質の",
    examples: [
      { en: "Risk is inherent in every deploy; that's why we invented blaming the network.", ja: "デプロイにはリスクが本質的に付きもんや。せやから「ネットワークのせい」という文化が発明された。" },
      { en: "There's an inherent contradiction in buying a gym membership to feel healthy without going.", ja: "「通わんでも健康な気分になれるから」でジム会員になるのは、本質的に矛盾しとる。" },
      { en: "Cats have an inherent talent for sitting on exactly the document you need.", ja: "猫には「今まさに必要な書類の上に座る」という生まれ持った才能がある。" },
    ],
  },
  {
    id: "preliminary", word: "preliminary", ipa: "/prɪˈlɪmɪneri/", pos: "形容詞", cat: "exam",
    meaning: "予備的な、本番前の",
    examples: [
      { en: "The preliminary test results looked great, which historically means nothing.", ja: "予備テストの結果は最高やった。歴史的に見て、それは何の意味も持たへんけどな。" },
      { en: "Our preliminary budget meeting needs a preliminary meeting. Send help.", ja: "予備予算会議のための予備会議が必要になった。誰か助けて。" },
      { en: "My preliminary research on the restaurant involved reading 200 reviews for a 900-yen lunch.", ja: "900円のランチのために、事前調査としてレビューを200件読んだ。" },
    ],
  },
  {
    id: "simultaneous", word: "simultaneous", ipa: "/ˌsaɪmlˈteɪniəs/", pos: "形容詞", cat: "exam",
    meaning: "同時の、いっぺんに起こる",
    note: "concurrent と混同注意。simultaneous は『まったく同じ瞬間』（同時通訳＝simultaneous interpretation）。concurrent は『期間がかぶって並行』。ピッタリ同時なら simultaneous や。",
    examples: [
      { en: "Simultaneous edits to the same file: the origin story of every merge conflict.", ja: "同じファイルへの同時編集。それが全マージコンフリクトの始まりの物語や。" },
      { en: "The simultaneous arrival of two pizzas and zero guests was my finest planning error.", ja: "ピザ2枚が同時に届いて客はゼロ。俺の人生最高の計画ミスやった。" },
      { en: "She can hold simultaneous conversations on three chat apps while nodding in a meeting.", ja: "彼女は会議で頷きながら、3つのチャットアプリで同時に会話できる。" },
    ],
  },
  {
    id: "skeptical", word: "skeptical", ipa: "/ˈskeptɪkl/", pos: "形容詞", cat: "exam",
    meaning: "懐疑的な、ほんまかいなと疑ってる",
    note: "suspicious との違い: skeptical は『証拠あるん？』と根拠を求める健全な疑い（科学者の姿勢）。suspicious は『こいつ怪しい』という不信感。疑い方の品が違うんや。",
    examples: [
      { en: "Be skeptical of any estimate that ends in 'it should be easy'.", ja: "「簡単なはずです」で終わる見積もりには懐疑的になった方がええ。" },
      { en: "I'm skeptical of restaurants with photos of every dish and 40 pages of menu.", ja: "全料理に写真付きでメニューが40ページある店は、ちょっと疑ってまう。" },
      { en: "The dog remains skeptical of the vacuum cleaner after seven years of peaceful coexistence.", ja: "7年も平和に共存してるのに、犬はいまだに掃除機を疑ってる。" },
    ],
  },
  {
    id: "vague", word: "vague", ipa: "/veɪɡ/", pos: "形容詞", cat: "exam",
    meaning: "ぼんやりした、はっきりせえへん",
    note: "ambiguous と混同注意。vague は『情報が足りんくてぼんやり』（そもそもはっきり言うてない）。ambiguous は『文ははっきりしてるのに複数の意味に取れる』。ぼやけ写真が vague、だまし絵が ambiguous のイメージや。",
    examples: [
      { en: "The bug report was vague: 'it doesn't work sometimes, in some places, for some people.'", ja: "バグ報告が曖昧すぎる。「たまに、どこかで、誰かにとって動かへん」て。" },
      { en: "His vague answer 'we'll see' has a 100% historical conversion rate to 'no'.", ja: "彼の曖昧な「考えとくわ」は、歴史上100%の確率で「ノー」に変換されてきた。" },
      { en: "I have a vague memory of agreeing to run a marathon at last night's party.", ja: "昨日の飲み会でマラソン出場に同意したような、ぼんやりした記憶がある。" },
    ],
  },
  {
    id: "contradict", word: "contradict", ipa: "/ˌkɑːntrəˈdɪkt/", pos: "動詞", cat: "exam",
    meaning: "矛盾する、否定する",
    examples: [
      { en: "The documentation contradicts the code, and the code contradicts the developer's memory.", ja: "ドキュメントはコードと矛盾し、コードは開発者の記憶と矛盾してる。" },
      { en: "'I'm not angry,' she said, in a tone that contradicted every word.", ja: "「怒ってへんよ」と彼女は言うた。全単語と矛盾するトーンでな。" },
      { en: "My fitness app and my bathroom scale contradict each other, so I trust neither.", ja: "フィットネスアプリと体重計が矛盾してるから、どっちも信用せんことにした。" },
    ],
  },
  {
    id: "imply", word: "imply", ipa: "/ɪmˈplaɪ/", pos: "動詞", cat: "exam",
    meaning: "ほのめかす、暗に意味する",
    note: "infer と混同注意（試験頻出）。imply は話し手が『ほのめかす』（発信側）。infer は聞き手が『推測して読み取る』（受信側）。上司が imply して、部下が infer する。方向が真逆や。",
    examples: [
      { en: "'Works on my machine' implies the problem is now officially yours.", ja: "「俺の環境では動くけど」は、問題が正式にあなたのもんになったことを暗に意味する。" },
      { en: "Her 'do whatever you want' implied that I should absolutely not do whatever I want.", ja: "彼女の「好きにしたら」は、絶対に好きにしたらアカンことをほのめかしてた。" },
      { en: "The waiter clearing our plates at 8:55 implied the shop closes at 9.", ja: "8時55分に皿を下げにくる店員は、9時閉店を暗に伝えてる。" },
    ],
  },
  {
    id: "speculate", word: "speculate", ipa: "/ˈspekjəleɪt/", pos: "動詞", cat: "exam",
    meaning: "推測する、憶測でものを言う",
    note: "guess との違い: speculate は『根拠が薄いまま、あれこれ理屈をこねて推測する』ちょいかしこまった単語。金融では『投機する』の意味にもなる（speculator＝投機家）。",
    examples: [
      { en: "Without logs, we can only speculate why the server restarted itself at 4 a.m.", ja: "ログがなかったら、サーバーが午前4時に勝手に再起動した理由は憶測するしかない。" },
      { en: "The whole office speculated about the mystery meeting; it was about the fridge-cleaning schedule.", ja: "オフィス全体が謎の会議について憶測してた。冷蔵庫掃除の当番決めやった。" },
      { en: "Economists speculate about markets with the same accuracy as my weather app.", ja: "経済学者の市場予測の精度は、うちの天気アプリと同レベルや。" },
    ],
  },
  {
    id: "substantial", word: "substantial", ipa: "/səbˈstænʃl/", pos: "形容詞", cat: "exam",
    meaning: "かなりの、相当な",
    examples: [
      { en: "A substantial part of programming is staring at code you wrote and asking 'why?'", ja: "プログラミングのかなりの部分は、自分の書いたコードを見つめて「なんで？」と問うことや。" },
      { en: "The raise was substantial enough to upgrade from instant noodles to slightly better instant noodles.", ja: "昇給はかなりのもんやった。カップ麺から、ちょっとええカップ麺に格上げできる程度には。" },
      { en: "She made a substantial contribution to the project: she found the missing semicolon.", ja: "彼女はプロジェクトに多大な貢献をした。行方不明のセミコロンを見つけたんや。" },
    ],
  },
  {
    id: "tremendous", word: "tremendous", ipa: "/trəˈmendəs/", pos: "形容詞", cat: "exam",
    meaning: "とてつもない、ものすごい",
    examples: [
      { en: "The refactoring took tremendous effort, and users noticed absolutely nothing. Perfect.", ja: "リファクタリングにはとてつもない労力がかかった。そしてユーザーは何一つ気づかへん。完璧や。" },
      { en: "A tremendous amount of my salary transforms into coffee and convenience store snacks.", ja: "給料のとてつもない割合が、コーヒーとコンビニのお菓子に変換されてる。" },
      { en: "The toddler produced a tremendous noise upon learning that broccoli exists.", ja: "その幼児はブロッコリーの存在を知り、とてつもない音量を発生させた。" },
    ],
  },
  {
    id: "abandon", word: "abandon", ipa: "/əˈbændən/", pos: "動詞", cat: "exam",
    meaning: "捨てる、放り出す、断念する",
    examples: [
      { en: "We abandoned the old framework, but its config files still haunt the repository.", ja: "古いフレームワークは捨てたのに、その設定ファイルが今もリポジトリに亡霊のように残ってる。" },
      { en: "I abandoned my cart when I saw the shipping cost exceeded the item price.", ja: "送料が商品価格を超えてるのを見て、カートを放棄した。" },
      { en: "Never abandon a dream; just put it in the backlog like everything else.", ja: "夢は捨てたらアカン。他の全部と同じようにバックログに入れとくんや。" },
    ],
  },
  {
    id: "perceive", word: "perceive", ipa: "/pərˈsiːv/", pos: "動詞", cat: "exam",
    meaning: "知覚する、〜やと受け取る",
    note: "conceive と綴り・音の混同注意。perceive は外の情報を『感じ取る・〜やと受け取る』（入ってくる方向）。conceive は頭の中で『思い描く・思いつく』（生み出す方向）。",
    examples: [
      { en: "Users perceive a fast loading screen as trustworthy, even if the app is held together with tape.", ja: "読み込みが速いだけで、ユーザーはそのアプリを信頼できると知覚する。中身がテープで補強されててもな。" },
      { en: "I perceive 'five-minute favor' as a trap, based on extensive field experience.", ja: "豊富な実戦経験に基づき、「5分だけお願い」は罠やと認識してる。" },
      { en: "Dogs perceive the mailman as a daily invader who is heroically repelled every time.", ja: "犬は郵便屋さんを「毎日撃退に成功してる侵略者」として知覚してる。" },
    ],
  },
  // ============ 日常会話・熟語 (25語) ============
  {
    id: "as long as", word: "as long as", ipa: "/əz lɔːŋ əz/", pos: "熟語", cat: "daily",
    meaning: "〜しさえすれば、〜という条件を満たしてる間は【条件】",
    note: "「条件」を表す方。『〜しさえすれば』『〜の状態が続く間は』で、if（もし〜なら）に近い。As long as the tests pass ＝ テストが通ってさえいれば。もともと時間の長さ（〜する間ずっと）から来てるイメージや。「範囲」を表す as far as と混同注意！",
    examples: [
      { en: "As long as the tests pass, I don't ask how the code works. Some mysteries deserve respect.", ja: "テストが通ってる限り、コードの仕組みは聞かへん。敬意を払うべき謎もあるんや。" },
      { en: "You can borrow my charger as long as you return it, unlike the last three people.", ja: "返してくれるんやったら充電器貸すで。前の3人とは違うことを祈るわ。" },
      { en: "As long as there's free food, our whole team will attend any meeting.", ja: "タダ飯がある限り、うちのチームはどんな会議にも全員出席する。" },
    ],
  },
  {
    id: "as far as", word: "as far as", ipa: "/əz fɑːr əz/", pos: "熟語", cat: "daily",
    meaning: "〜の範囲では、〜の届く限りでは【範囲】",
    note: "「範囲」を表す方。『私の知る限り＝私の知識の範囲では』みたいに、知識や視界がどこまで届くかを区切る。as far as I know（私の知る限り）が鉄板フレーズ。もともと距離（どこまで遠く）から来てるイメージや。「条件」を表す as long as と混同注意！",
    examples: [
      { en: "As far as I know, nobody has ever read page two of the terms of service.", ja: "私の知る限り、利用規約の2ページ目を読んだ人類はおらん。" },
      { en: "As far as the customer is concerned, the app is broken if the button is slightly blue.", ja: "客からしたら、ボタンの青がちょっと違うだけで「アプリが壊れてる」ことになる。" },
      { en: "As far as my mom is concerned, I am the best engineer in the world.", ja: "母に関する限り、俺は世界一のエンジニアや。" },
    ],
  },
  {
    id: "come across", word: "come across", ipa: "/kʌm əˈkrɔːs/", pos: "熟語", cat: "daily",
    meaning: "偶然見つける、出くわす／〜という印象を与える",
    note: "run into と混同注意。come across は『物・情報をたまたま見つける』が得意（古い写真・変なコメント）。人にばったり会うなら run into が定番や。おまけに come across as 〜 で『〜という印象を与える』の意味もある。",
    examples: [
      { en: "I came across a comment in our code that just says 'sorry'.", ja: "うちのコードで「ごめん」とだけ書かれたコメントに出くわした。" },
      { en: "She came across an old photo and spent the next three hours in 2009.", ja: "彼女は古い写真を偶然見つけて、そのまま3時間、2009年に住んでた。" },
      { en: "He comes across as serious, but his ringtone is an anime opening.", ja: "彼は真面目な印象を与えるけど、着信音はアニメのOPや。" },
    ],
  },
  {
    id: "run into", word: "run into", ipa: "/rʌn ˈɪntuː/", pos: "熟語", cat: "daily",
    meaning: "ばったり会う／（問題に）ぶち当たる",
    note: "come across と混同注意。run into は『人にばったり会う』と『問題にドンとぶつかる』が得意。走ってて衝突するイメージや。物や情報を偶然見つけるなら come across の出番。",
    examples: [
      { en: "We ran into a problem: the 'quick fix' from 2019 was holding up the entire system.", ja: "問題にぶち当たった。2019年の「応急処置」がシステム全体を支えてたんや。" },
      { en: "I ran into my boss at the gym, and now we both know we only go in January.", ja: "ジムで上司にばったり会うた。お互い1月しか来おへんことがバレた。" },
      { en: "You always run into your ex when you look your absolute worst. It's a law of physics.", ja: "元カレ・元カノには人生最悪の見た目のときに限ってばったり会う。物理法則や。" },
    ],
  },
  {
    id: "put off", word: "put off", ipa: "/pʊt ɔːf/", pos: "熟語", cat: "daily",
    meaning: "先延ばしにする、延期する",
    note: "procrastinate との違い: put off は『会議を金曜に延期する』みたいに具体的な何かをズラす行為（目的語が要る）。procrastinate は『やるべきことをダラダラ後回しにする癖』そのもの。ちなみに put off には『引かせる・うんざりさせる』の意味もある。",
    examples: [
      { en: "We put off updating the server for two years; the server put off working entirely.", ja: "サーバー更新を2年先延ばしにしたら、サーバーは動くこと自体を先延ばしにしよった。" },
      { en: "I put off replying to the message so long that now I have to pretend I never saw it.", ja: "返信を先延ばしにしすぎて、もう「見てへんかった」ことにするしかない。" },
      { en: "Don't put off till tomorrow what you can put off till next week.", ja: "明日に延ばせることは、来週に延ばせるんちゃうか。" },
    ],
  },
  {
    id: "figure out", word: "figure out", ipa: "/ˈfɪɡjər aʊt/", pos: "熟語", cat: "daily",
    meaning: "理解する、解決策を見つけ出す",
    note: "sort out との違い: figure out は頭の中で『理解する・答えを突き止める』（謎解き系）。sort out は手を動かして『整理して解決する』（片付け系）。バグの原因を figure out して、コードを sort out するイメージや。",
    examples: [
      { en: "It took three engineers a full day to figure out the bug was a missing comma.", ja: "エンジニア3人が丸1日かけて突き止めたバグの原因は、カンマ1個の欠落やった。" },
      { en: "I finally figured out the TV remote, and then my family bought a new TV.", ja: "やっとテレビのリモコンを理解した頃に、家族が新しいテレビを買うてきた。" },
      { en: "Adulthood is pretending you've figured out what you want to be when you grow up.", ja: "大人とは、「将来何になりたいか、もう分かってる」フリをすることや。" },
    ],
  },
  {
    id: "catch up", word: "catch up", ipa: "/kætʃ ʌp/", pos: "熟語", cat: "daily",
    meaning: "追いつく／近況を語り合う",
    examples: [
      { en: "I took one day off and spent three days catching up on messages about my day off.", ja: "1日休んだら、その休みに関するメッセージに追いつくのに3日かかった。" },
      { en: "Let's catch up soon! — a sentence that schedules nothing and promises everything.", ja: "「今度ゆっくり話そうや！」— 何も予定せず全てを約束する魔法の一文。" },
      { en: "My sleep schedule is trying to catch up with a debt from 2018.", ja: "俺の睡眠スケジュールは2018年からの借金を返済しようとしてる。" },
    ],
  },
  {
    id: "end up", word: "end up", ipa: "/end ʌp/", pos: "熟語", cat: "daily",
    meaning: "結局〜になる、最終的に行き着く",
    note: "turn out と混同注意。end up は『（紆余曲折の末）最終的に〜の状態になる』で、主語の行き着く結末（end up buying a rice cooker＝結局炊飯器を買った）。turn out は『蓋を開けたら〜と判明』で、事実が明らかになる方や。",
    examples: [
      { en: "We planned a five-minute fix and ended up rewriting half the module at midnight.", ja: "5分で直す予定が、結局深夜にモジュール半分を書き直すハメになった。" },
      { en: "Every group chat about dinner ends up with someone saying 'anything is fine' and rejecting everything.", ja: "晩ご飯のグループチャットは、結局「なんでもええよ」って言いながら全部却下する人で終わる。" },
      { en: "I went to buy shampoo and ended up with a rice cooker. The sale was that good.", ja: "シャンプー買いに行って、結局炊飯器を買って帰った。それくらいセールが強かった。" },
    ],
  },
  {
    id: "turn out", word: "turn out", ipa: "/tɜːrn aʊt/", pos: "熟語", cat: "daily",
    meaning: "結果的に〜やと判明する",
    note: "end up と混同注意。turn out は『実は〜やったと判明する』（It turned out to be a robot＝正体はロボットやった）。end up は自分が最終的にどうなったか。『判明』の turn out、『結末』の end up で覚えてな。",
    examples: [
      { en: "The 'server issue' turned out to be a cleaning robot unplugging the router every night.", ja: "「サーバー障害」の正体は、毎晩ルーターの電源を抜くお掃除ロボットやと判明した。" },
      { en: "It turns out the restaurant everyone raves about requires a reservation from the previous year.", ja: "みんなが絶賛するあの店、去年から予約が要ると判明した。" },
      { en: "My 'allergy to mornings' turned out to be staying up until 3 a.m. Who knew.", ja: "俺の「朝アレルギー」の正体は、深夜3時まで起きてることやと判明した。まさかやで。" },
    ],
  },
  {
    id: "make sense", word: "make sense", ipa: "/meɪk sens/", pos: "熟語", cat: "daily",
    meaning: "筋が通る、納得できる",
    examples: [
      { en: "The code makes sense only if you read it while listening to the original developer's playlist.", ja: "そのコードは、書いた本人のプレイリストを聴きながら読んで初めて筋が通る。" },
      { en: "Does it make sense to line up two hours for lunch? Yes, if you post a photo.", ja: "ランチに2時間並ぶのは筋が通ってるか？写真を投稿するなら通ってる。" },
      { en: "Her explanation made perfect sense until anyone asked a question.", ja: "彼女の説明は完璧に筋が通ってた。誰かが質問するまではな。" },
    ],
  },
  {
    id: "in the long run", word: "in the long run", ipa: "/ɪn ðə lɔːŋ rʌn/", pos: "熟語", cat: "daily",
    meaning: "長い目で見れば、最終的には",
    examples: [
      { en: "Writing tests feels slow, but in the long run it's cheaper than apologizing to customers.", ja: "テストを書くのは遅く感じるけど、長い目で見れば客に謝り倒すより安上がりや。" },
      { en: "In the long run, the expensive shoes were cheaper than five pairs of cheap ones.", ja: "長い目で見たら、高い靴のほうが安物5足より安かった。" },
      { en: "In the long run, we're all just legacy systems with feelings.", ja: "長い目で見れば、俺らはみんな感情を持ったレガシーシステムなんや。" },
    ],
  },
  {
    id: "on the same page", word: "on the same page", ipa: "/ɑːn ðə seɪm peɪdʒ/", pos: "熟語", cat: "daily",
    meaning: "認識が一致してる、同じ理解でいる",
    examples: [
      { en: "The kickoff confirmed we were all on the same page. The page was blank.", ja: "キックオフで全員の認識が一致してることを確認した。その認識は白紙やった。" },
      { en: "My wife and I are on the same page about the thermostat: we both think we're right.", ja: "エアコンの設定温度について、嫁と俺の認識は一致してる。「自分が正しい」という認識がな。" },
      { en: "Before we argue, let's make sure we're on the same page about which argument this is.", ja: "口喧嘩を始める前に、これがどの喧嘩の続きなんかだけ認識合わせしとこか。" },
    ],
  },
  {
    id: "take for granted", word: "take ~ for granted", ipa: "/teɪk fər ˈɡræntɪd/", pos: "熟語", cat: "daily",
    meaning: "当たり前やと思う、ありがたみを忘れる",
    examples: [
      { en: "We took the Wi-Fi for granted until the outage revealed nobody remembers how offices worked before.", ja: "Wi-Fiを当たり前や思うてたけど、障害が起きて「昔のオフィスってどう機能してたん？」て全員なった。" },
      { en: "Don't take autosave for granted; a whole generation lost essays learning that lesson.", ja: "自動保存を当たり前と思うなよ。それを学ぶために一世代分のレポートが犠牲になったんや。" },
      { en: "I took my knees for granted for thirty years. They have since filed a complaint.", ja: "30年間、膝を当たり前やと思って生きてきた。先日、膝から苦情が入った。" },
    ],
  },
  {
    id: "procrastinate", word: "procrastinate", ipa: "/proʊˈkræstɪneɪt/", pos: "動詞", cat: "daily",
    meaning: "やるべきことを後回しにする",
    note: "put off との違い: procrastinate は後回しにする『癖・行動』で目的語なしで使える（I procrastinate a lot）。put off は具体的な予定を延期する（put off the meeting）。SNSでもめっちゃ見かける頻出単語や。",
    examples: [
      { en: "I procrastinated on the report by reorganizing my desktop icons into color-coded folders.", ja: "レポートを後回しにして、デスクトップのアイコンを色別フォルダに整理してた。" },
      { en: "She procrastinates so professionally that she cleans the whole house before every deadline.", ja: "彼女の現実逃避はプロ級で、締切前には必ず家中がピカピカになる。" },
      { en: "I was going to stop procrastinating today, but I'll start tomorrow.", ja: "今日から後回しグセをやめようと思ってたけど、それは明日から始めるわ。" },
    ],
  },
  {
    id: "hilarious", word: "hilarious", ipa: "/hɪˈleriəs/", pos: "形容詞", cat: "daily",
    meaning: "めっちゃおもろい、爆笑もんの",
    examples: [
      { en: "The error message was hilarious: 'Something went wrong. We are as confused as you are.'", ja: "エラーメッセージがおもろすぎた。「何かがおかしいです。我々もあなたと同じくらい混乱しています」て。" },
      { en: "He thinks his dad jokes are hilarious; his daughter's eye-rolls say otherwise.", ja: "彼は自分の親父ギャグを爆笑もんやと思ってる。娘の白目がすべてを物語ってるけどな。" },
      { en: "It's hilarious how the printer knows exactly when you're in a hurry.", ja: "プリンターがこっちの急いでるタイミングを完璧に把握してるの、もはやおもろいわ。" },
    ],
  },
  {
    id: "awkward", word: "awkward", ipa: "/ˈɔːkwərd/", pos: "形容詞", cat: "daily",
    meaning: "気まずい、ぎこちない",
    note: "2つの顔がある: ①場面が『気まずい』（awkward silence＝気まずい沈黙）②動きや扱いが『ぎこちない・不器用』（awkward dance＝ぎこちないダンス）。日本語の『キョドる』感覚に一番近い英単語や。",
    examples: [
      { en: "The awkward silence after 'any questions?' in an online meeting can last a lifetime.", ja: "オンライン会議の「質問ある人？」の後の気まずい沈黙、あれ体感で一生や。" },
      { en: "We both went in for a handshake, switched to a bow, and ended in an awkward wave.", ja: "お互い握手にいって、お辞儀に切り替えて、最終的に気まずい手の振り合いで終わった。" },
      { en: "It's awkward when you wave back at someone who was waving at the person behind you.", ja: "自分に手を振ってると思って振り返したら、後ろの人宛てやったときの気まずさよ。" },
    ],
  },
  {
    id: "overwhelmed", word: "overwhelmed", ipa: "/ˌoʊvərˈwelmd/", pos: "形容詞", cat: "daily",
    meaning: "いっぱいいっぱいの、圧倒されてる",
    examples: [
      { en: "New hires get overwhelmed by our onboarding: 47 tools, 12 passwords, one broken wiki.", ja: "新人はうちのオンボーディングに圧倒される。ツール47個、パスワード12個、壊れたWiki1個。" },
      { en: "I'm overwhelmed by streaming services: 40,000 shows and nothing to watch.", ja: "サブスクに圧倒されてる。4万本もあるのに観るもんがない。" },
      { en: "The first day at the gym, I was overwhelmed by machines that all look like medieval traps.", ja: "ジム初日、中世の罠にしか見えんマシン群に圧倒された。" },
    ],
  },
  {
    id: "binge-watch", word: "binge-watch", ipa: "/bɪndʒ wɑːtʃ/", pos: "動詞", cat: "daily",
    meaning: "一気見する、イッキ観する",
    examples: [
      { en: "I said 'one episode', and then the sun came up.", ja: "「1話だけ」って言うたのに、気づいたら朝日が昇ってた。" },
      { en: "We binge-watched the whole series to 'have context' for the five-minute finale everyone was discussing.", ja: "みんなが話題にしてる5分のラストシーンを理解するために、シリーズ全話を一気見した。" },
      { en: "My plan to sleep early was defeated by the phrase 'next episode in 5 seconds'.", ja: "早寝計画は「5秒後に次のエピソード」という文字列に敗北した。" },
    ],
  },
  {
    id: "sort out", word: "sort out", ipa: "/sɔːrt aʊt/", pos: "熟語", cat: "daily",
    meaning: "整理する、問題を解決する",
    note: "figure out との違い: sort out は『ごちゃごちゃを整理して解決する』で行動寄り。figure out は『考えて解明する』で頭脳寄り。イギリス英語で特によう使われる表現や。",
    examples: [
      { en: "Before we add features, let's sort out why the login page catches fire on Tuesdays.", ja: "新機能の前に、なんでログインページが毎週火曜に燃えるんかを解決しよか。" },
      { en: "I need a weekend to sort out my life, and another weekend to recover from that.", ja: "人生を整理する週末と、その疲れから回復する週末が要る。" },
      { en: "The two departments finally sorted out their differences over one legendary karaoke night.", ja: "その2つの部署は、伝説のカラオケの一夜で長年の対立を解消した。" },
    ],
  },
  {
    id: "show up", word: "show up", ipa: "/ʃoʊ ʌp/", pos: "熟語", cat: "daily",
    meaning: "現れる、姿を見せる",
    examples: [
      { en: "The bug only shows up in production, never in front of the person who can fix it.", ja: "そのバグは本番でしか現れへん。直せる人の前では絶対に姿を見せへん。" },
      { en: "Half of success is just showing up; the other half is showing up on time.", ja: "成功の半分は「顔を出すこと」。残り半分は「時間通りに顔を出すこと」や。" },
      { en: "My motivation shows up right after the deadline passes.", ja: "俺のやる気は、締切が過ぎた直後に現れる。" },
    ],
  },
  {
    id: "mess up", word: "mess up", ipa: "/mes ʌp/", pos: "熟語", cat: "daily",
    meaning: "やらかす、しくじる",
    examples: [
      { en: "I messed up the database migration, which is why we now have a folder called 'DO NOT TOUCH'.", ja: "DB移行をやらかした結果、「絶対触るな」フォルダが誕生した。" },
      { en: "Everyone messes up; professionals just have better rollback plans.", ja: "誰でもやらかす。プロは切り戻し手順がうまいだけや。" },
      { en: "I messed up and called my teacher 'mom'. Twenty years later, I still think about it.", ja: "先生を「お母さん」と呼んでもうた。20年経った今でも布団の中で思い出す。" },
    ],
  },
  {
    id: "give it a shot", word: "give it a shot", ipa: "/ɡɪv ɪt ə ʃɑːt/", pos: "熟語", cat: "daily",
    meaning: "試しにやってみる、いっちょやったろか",
    examples: [
      { en: "Never used this framework before, but I'll give it a shot. What's the worst that could happen?", ja: "このフレームワーク使ったことないけど、いっちょやったるか。最悪でも何が起きるっちゅうねん。" },
      { en: "Karaoke in English? Fine, I'll give it a shot, but I choose the song.", ja: "英語でカラオケ？ええよ、やったるわ。ただし選曲権はこっちや。" },
      { en: "I gave online dating a shot; my honest bio 'I nap competitively' got three likes.", ja: "マッチングアプリを試してみた。正直に「昼寝がガチ」と書いたら、いいねが3つ来た。" },
    ],
  },
  {
    id: "behind schedule", word: "behind schedule", ipa: "/bɪˈhaɪnd ˈskedʒuːl/", pos: "熟語", cat: "daily",
    meaning: "予定より遅れてる",
    examples: [
      { en: "The project is two weeks behind schedule, which is actually a record for us.", ja: "プロジェクトは2週間の遅れ。うちのチームとしては新記録の早さや。" },
      { en: "My life plan is roughly ten years behind schedule, but the roadmap is solid.", ja: "人生計画はだいたい10年遅れてるけど、ロードマップはしっかりしてるから。" },
      { en: "The train being thirty seconds behind schedule made national news. Only in Japan.", ja: "電車が30秒遅れて全国ニュースになる。日本だけやろ、これ。" },
    ],
  },
  {
    id: "call it a day", word: "call it a day", ipa: "/kɔːl ɪt ə deɪ/", pos: "熟語", cat: "daily",
    meaning: "今日はここまでにする、切り上げる",
    examples: [
      { en: "The build passed on the first try, so we decided to call it a day before fate noticed.", ja: "ビルドが一発で通ったから、運命に気づかれる前に今日は終わりにした。" },
      { en: "After assembling the furniture with three screws left over, we called it a day.", ja: "ネジが3本余った状態で家具を組み終えて、今日はここまでとした。" },
      { en: "My brain calls it a day around 3 p.m.; the rest is autopilot.", ja: "俺の脳は毎日15時ごろに営業終了する。それ以降は自動運転や。" },
    ],
  },
  {
    id: "hang in there", word: "hang in there", ipa: "/hæŋ ɪn ðer/", pos: "熟語", cat: "daily",
    meaning: "踏ん張る、くじけんと頑張る",
    examples: [
      { en: "The server is hanging in there with 99% memory usage, like a true professional.", ja: "サーバーはメモリ使用率99%で踏ん張ってる。真のプロや。" },
      { en: "Hang in there — the weekend is only five business days away.", ja: "踏ん張れ。週末まであと、たったの5営業日や。" },
      { en: "To everyone studying English: hang in there, the words eventually stick.", ja: "英語を勉強してるみんな、くじけんと続けてな。単語はいつか頭に定着するから。" },
    ],
  },
];

if (typeof module !== "undefined") module.exports = { WORDS };
