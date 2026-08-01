const WORDS = [
  // ============ IT系 (35語) ============
  {
    id: "deprecate", word: "deprecate", ipa: "/ˈdeprəkeɪt/", pos: "動詞", cat: "it",
    meaning: "非推奨にする、「もう使わんといて」って宣言する",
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
      { en: "The latency between my salary and my spending is about three hours.", ja: "給料が入ってから使うまでのレイテンシ、だいたい3時間です。" },
      { en: "Our server latency spikes every day at noon, exactly when everyone opens the lunch menu app.", ja: "うちのサーバー、毎日正午に遅延が跳ね上がる。みんなが弁当アプリ開く時間や。" },
    ],
  },
  {
    id: "redundant", word: "redundant", ipa: "/rɪˈdʌndənt/", pos: "形容詞", cat: "it",
    meaning: "冗長な、余分な（ITでは「予備がある」という良い意味にも）",
    examples: [
      { en: "We keep redundant backups because trusting a single hard drive is like trusting a single umbrella in a typhoon.", ja: "バックアップは冗長化しとく。ハードディスク1台を信じるのは、台風に傘1本で挑むようなもんやから。" },
      { en: "His speech was so redundant that he said the same thing three times, three times.", ja: "彼のスピーチは冗長すぎて、同じことを3回、3回言うてた。" },
      { en: "My meeting today was redundant: it was a meeting about scheduling the next meeting.", ja: "今日の会議は完全に冗長やった。次の会議の日程を決める会議やってん。" },
    ],
  },
  {
    id: "scalable", word: "scalable", ipa: "/ˈskeɪləbl/", pos: "形容詞", cat: "it",
    meaning: "拡張できる、規模を増やしても耐えられる",
    examples: [
      { en: "The startup said their system was scalable, then it crashed when 50 users logged in.", ja: "「うちのシステムはスケーラブルです」って言うてたスタートアップ、ユーザー50人で落ちた。" },
      { en: "Grandma's curry recipe is perfectly scalable: it feeds four people or forty.", ja: "ばあちゃんのカレーのレシピは完璧にスケーラブルや。4人分でも40人分でも作れる。" },
      { en: "My excuse for being late is not scalable; I can only use 'train delay' twice a week.", ja: "遅刻の言い訳はスケールせえへん。「電車遅延」は週2回までや。" },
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
      { en: "I refactored my code so beautifully that it stopped working.", ja: "コードを美しくリファクタリングしたら、動かんくなった。" },
      { en: "She refactored her closet: same clothes, but now she can actually find them.", ja: "彼女はクローゼットをリファクタリングした。服は同じやのに、ちゃんと見つかるようになった。" },
      { en: "Every programmer says 'we'll refactor it later.' Later never comes.", ja: "プログラマーはみんな「後でリファクタリングする」って言う。その「後で」は永遠に来おへん。" },
    ],
  },
  {
    id: "concurrency", word: "concurrency", ipa: "/kənˈkʌrənsi/", pos: "名詞", cat: "it",
    meaning: "並行処理、同時にいくつも処理すること",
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
      { en: "The ramen shop's throughput is amazing: forty customers per hour, one grumpy chef.", ja: "あのラーメン屋のスループットはすごい。1時間に40人、店主は1人で不機嫌。" },
      { en: "My reading throughput is ten pages per hour; my book-buying throughput is ten books per month.", ja: "読書スループットは1時間10ページ。積読スループットは月10冊。" },
    ],
  },
  {
    id: "mitigate", word: "mitigate", ipa: "/ˈmɪtɪɡeɪt/", pos: "動詞", cat: "it",
    meaning: "軽減する、被害をマシにする",
    examples: [
      { en: "We can't prevent all outages, but we can mitigate the damage with good backups.", ja: "障害はゼロにはできんけど、ちゃんとしたバックアップで被害は軽減できる。" },
      { en: "To mitigate Monday, I schedule nothing before 10 a.m.", ja: "月曜のダメージを軽減するため、午前10時までは何も予定を入れへん。" },
      { en: "Saying 'it's just a small bug' does not mitigate the fact that the site is down.", ja: "「ちっちゃいバグですよ」って言うても、サイトが落ちてる事実は軽減されへんで。" },
    ],
  },
  {
    id: "legacy", word: "legacy", ipa: "/ˈleɡəsi/", pos: "名詞", cat: "it",
    meaning: "遺産。ITでは「誰も触りたがらん古いシステム」のこと",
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
      { en: "The program failed to parse the date because someone typed 'yesterday-ish'.", ja: "誰かが日付欄に「昨日くらい」って入力したせいで、パースが失敗した。" },
      { en: "I can't parse my boss's one-word replies. Does 'OK.' mean approval or rage?", ja: "上司の一言返信がパースできへん。「OK.」は承認なんか、怒ってんのか。" },
      { en: "Trying to parse my toddler's story: subject unknown, verb missing, ending is a scream.", ja: "2歳児の話をパースしてみる。主語不明、動詞欠落、結末は絶叫。" },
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
      { en: "We iterate on the design every week, which means the logo has been changed 47 times.", ja: "毎週デザインをイテレーションしてる。つまりロゴは47回変わった。" },
      { en: "My diet plan iterates monthly: version 12 now allows ramen on days ending in 'y'.", ja: "ダイエット計画は毎月イテレーションしてる。バージョン12では曜日名に「曜日」が付く日はラーメンOKになった。" },
      { en: "Babies iterate on walking: fall, adjust, fall again, ship it anyway.", ja: "赤ちゃんは歩行をイテレーションする。転ぶ、調整、また転ぶ、それでもリリース。" },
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
      { en: "If the payment API dies, our fallback is a very apologetic error message.", ja: "決済APIが死んだときのフォールバックは、めっちゃ謝ってるエラーメッセージです。" },
      { en: "My career fallback plan is opening a curry shop. Every engineer has one.", ja: "キャリアのフォールバックはカレー屋開業や。エンジニアはみんな一個持ってる。" },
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
    examples: [
      { en: "I enabled verbose logging and the log file is now larger than the application.", ja: "詳細ログを有効にしたら、ログファイルがアプリ本体よりデカくなった。" },
      { en: "His verbose email said in 800 words what 'yes' would have covered.", ja: "彼の冗長なメールは、「はい」の一言で済む内容を800語で説明してた。" },
      { en: "My grandmother's LINE messages are verbose: three paragraphs, two stamps, one recipe.", ja: "ばあちゃんのLINEは冗長や。3段落、スタンプ2個、レシピ1件。" },
    ],
  },
  {
    id: "ambiguous", word: "ambiguous", ipa: "/æmˈbɪɡjuəs/", pos: "形容詞", cat: "it",
    meaning: "曖昧な、どっちとも取れる",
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
      { en: "The ticket escalated from 'minor issue' to 'CEO is calling' in twenty minutes.", ja: "そのチケット、20分で「軽微な問題」から「CEOから電話」にエスカレートした。" },
      { en: "If the customer says the magic word 'lawyer', escalate immediately.", ja: "客が魔法の言葉「弁護士」を口にしたら、即エスカレやで。" },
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
    examples: [
      { en: "Server performance deteriorated slowly, so nobody noticed until it took a minute to load the login page.", ja: "サーバー性能がじわじわ劣化して、ログイン画面に1分かかるまで誰も気づかんかった。" },
      { en: "The meeting deteriorated from 'quarterly strategy' into an argument about the office thermostat.", ja: "会議は「四半期戦略」からオフィスのエアコン設定温度をめぐる口論に劣化した。" },
      { en: "My handwriting deteriorated so much that even I can't parse my shopping list.", ja: "字が劣化しすぎて、自分の買い物メモが自分でもパースできへん。" },
    ],
  },
  {
    id: "obsolete", word: "obsolete", ipa: "/ˌɑːbsəˈliːt/", pos: "形容詞", cat: "it",
    meaning: "時代遅れの、もう使われへんくなった",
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
    examples: [
      { en: "The slow rollout was deliberate: we wanted to find bugs before all users did.", ja: "リリースをゆっくり進めたのは意図的や。全ユーザーより先にバグを見つけたかったんでな。" },
      { en: "His typo was deliberate; 'ASAP' became 'ASAP (after my vacation)'.", ja: "彼の誤字はわざとや。「大至急」が「大至急（休暇明けに）」になってた。" },
      { en: "She made a deliberate choice to sit far from the birthday cake. It lasted nine minutes.", ja: "彼女は慎重にケーキから遠い席を選んだ。その決意は9分もった。" },
    ],
  },
  {
    id: "subtle", word: "subtle", ipa: "/ˈsʌtl/", pos: "形容詞", cat: "exam",
    meaning: "微妙な、かすかな、それとない",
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
    examples: [
      { en: "The AI gave a plausible answer that was completely wrong, delivered with full confidence.", ja: "AIはもっともらしい答えを完全に間違えたまま、自信満々で出してきた。" },
      { en: "'The train was delayed' is plausible; 'a hawk stole my badge' needs evidence.", ja: "「電車遅延」はありえそうやけど、「タカに社員証を盗まれた」は証拠が要るで。" },
      { en: "His excuse was plausible until his mom commented on the beach photo.", ja: "彼の言い訳はもっともらしかった。母親がビーチ写真にコメントするまではな。" },
    ],
  },
  {
    id: "feasible", word: "feasible", ipa: "/ˈfiːzəbl/", pos: "形容詞", cat: "exam",
    meaning: "実現可能な、やろうと思えばやれる",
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
    examples: [
      { en: "Skipping code reviews slowly undermines the whole project's quality.", ja: "コードレビューをサボると、プロジェクト全体の品質がじわじわ蝕まれていく。" },
      { en: "Nothing undermines a diet like a coworker who brings donuts 'just because'.", ja: "「なんとなく」でドーナツ持ってくる同僚ほどダイエットを崩壊させるもんはない。" },
      { en: "He tried to undermine my confidence, but my confidence was already at 3%, so joke's on him.", ja: "彼は俺の自信を削ろうとしたけど、もともと3%しかなかったから残念やったな。" },
    ],
  },
  {
    id: "hinder", word: "hinder", ipa: "/ˈhɪndər/", pos: "動詞", cat: "exam",
    meaning: "妨げる、邪魔する",
    examples: [
      { en: "Slow build times hinder development more than any difficult bug.", ja: "ビルドの遅さは、どんな難しいバグよりも開発を妨げる。" },
      { en: "The cat on my keyboard actively hinders my remote work.", ja: "キーボードの上の猫が、リモートワークを積極的に妨害してくる。" },
      { en: "His fear of looking silly hindered him from asking the one question everyone had.", ja: "アホに見られる恐怖が、みんなが聞きたかった唯一の質問を彼にさせへんかった。" },
    ],
  },
  {
    id: "facilitate", word: "facilitate", ipa: "/fəˈsɪlɪteɪt/", pos: "動詞", cat: "exam",
    meaning: "促進する、スムーズに進むよう手助けする",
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
    examples: [
      { en: "Simultaneous edits to the same file: the origin story of every merge conflict.", ja: "同じファイルへの同時編集。それが全マージコンフリクトの始まりの物語や。" },
      { en: "The simultaneous arrival of two pizzas and zero guests was my finest planning error.", ja: "ピザ2枚が同時に届いて客はゼロ。俺の人生最高の計画ミスやった。" },
      { en: "She can hold simultaneous conversations on three chat apps while nodding in a meeting.", ja: "彼女は会議で頷きながら、3つのチャットアプリで同時に会話できる。" },
    ],
  },
  {
    id: "skeptical", word: "skeptical", ipa: "/ˈskeptɪkl/", pos: "形容詞", cat: "exam",
    meaning: "懐疑的な、ほんまかいなと疑ってる",
    examples: [
      { en: "Be skeptical of any estimate that ends in 'it should be easy'.", ja: "「簡単なはずです」で終わる見積もりには懐疑的になった方がええ。" },
      { en: "I'm skeptical of restaurants with photos of every dish and 40 pages of menu.", ja: "全料理に写真付きでメニューが40ページある店は、ちょっと疑ってまう。" },
      { en: "The dog remains skeptical of the vacuum cleaner after seven years of peaceful coexistence.", ja: "7年も平和に共存してるのに、犬はいまだに掃除機を疑ってる。" },
    ],
  },
  {
    id: "vague", word: "vague", ipa: "/veɪɡ/", pos: "形容詞", cat: "exam",
    meaning: "ぼんやりした、はっきりせえへん",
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
    examples: [
      { en: "'Works on my machine' implies the problem is now officially yours.", ja: "「俺の環境では動くけど」は、問題が正式にあなたのもんになったことを暗に意味する。" },
      { en: "Her 'do whatever you want' implied that I should absolutely not do whatever I want.", ja: "彼女の「好きにしたら」は、絶対に好きにしたらアカンことをほのめかしてた。" },
      { en: "The waiter clearing our plates at 8:55 implied the shop closes at 9.", ja: "8時55分に皿を下げにくる店員は、9時閉店を暗に伝えてる。" },
    ],
  },
  {
    id: "speculate", word: "speculate", ipa: "/ˈspekjəleɪt/", pos: "動詞", cat: "exam",
    meaning: "推測する、憶測でものを言う",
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
    examples: [
      { en: "Users perceive a fast loading screen as trustworthy, even if the app is held together with tape.", ja: "読み込みが速いだけで、ユーザーはそのアプリを信頼できると知覚する。中身がテープで補強されててもな。" },
      { en: "I perceive 'five-minute favor' as a trap, based on extensive field experience.", ja: "豊富な実戦経験に基づき、「5分だけお願い」は罠やと認識してる。" },
      { en: "Dogs perceive the mailman as a daily invader who is heroically repelled every time.", ja: "犬は郵便屋さんを「毎日撃退に成功してる侵略者」として知覚してる。" },
    ],
  },
];

if (typeof module !== "undefined") module.exports = { WORDS };
