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
];

if (typeof module !== "undefined") module.exports = { WORDS };
