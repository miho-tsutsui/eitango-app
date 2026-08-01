# 英単語アプリ「単語帳」Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** iPhoneロック画面用の単語カード画像生成 + 4択クイズ + 発音 + 苦手管理を備えた単一HTML英単語アプリを作り、Claude Artifactとして公開する。

**Architecture:** ソースは `src/` に分割（テンプレートHTML / CSS / データ / 純ロジック / UI）。`node build.js` が単一の `dist/index.html` に結合する。クイズ選択肢生成・苦手優先出題などの純ロジックは Node の素の `node:assert` でテストする。UI・音声・canvas はブラウザで手動確認。

**Tech Stack:** 素のHTML/CSS/JS（フレームワーク・npm依存なし）、Node.js（ビルド+テスト実行のみ）、Web Speech API、Canvas API、localStorage。

## Global Constraints

- 最終成果物は外部リソースを一切参照しない単一HTML（ArtifactのCSPに適合）。
- 単語データは計100語: cat "it"=35 / "exam"=40 / "daily"=25。各語に例文3つ以上+和訳。訳は関西弁OK・おもしろ路線。レベルは高校以上（easy語彙禁止）。
- localStorage キーは `eitango.weak`（苦手ID配列）と `eitango.stats`（`{correct, total}`）。
- 壁紙画像は 1179×2556 PNG。主要テキストは y=1200 より下（ロック画面の時計を避ける）。
- ライト/ダークテーマ両対応（`prefers-color-scheme` + `:root[data-theme]` 上書き）。
- 音声は `speechSynthesis`（en-US）。非対応環境では🔊を `disabled` にする。
- コミットメッセージ末尾に `Co-Authored-By: Claude Fable 5 <noreply@anthropic.com>`。

---

### Task 1: ビルドスクリプトと骨組み

**Files:**
- Create: `build.js`
- Create: `src/template.html`
- Create: `src/style.css`
- Create: `src/data.js`（空配列で開始）
- Create: `src/logic.js`（空で開始）
- Create: `src/app.js`（空で開始）
- Test: `test/build.test.js`

**Interfaces:**
- Consumes: なし
- Produces: `node build.js` → `dist/index.html` を生成。`src/template.html` 内のトークン `/*__CSS__*/` `/*__DATA__*/` `/*__LOGIC__*/` `/*__APP__*/` が各ファイル内容に置換される。

- [ ] **Step 1: 失敗するテストを書く**

`test/build.test.js`:
```js
const assert = require("node:assert");
const { execSync } = require("node:child_process");
const fs = require("node:fs");
const path = require("node:path");

const root = path.join(__dirname, "..");
execSync("node build.js", { cwd: root });
const html = fs.readFileSync(path.join(root, "dist", "index.html"), "utf8");

assert.ok(html.includes("<title>単語帳</title>"), "title missing");
assert.ok(!html.includes("__CSS__"), "CSS token not replaced");
assert.ok(!html.includes("__DATA__"), "DATA token not replaced");
assert.ok(!html.includes("__LOGIC__"), "LOGIC token not replaced");
assert.ok(!html.includes("__APP__"), "APP token not replaced");
console.log("build.test.js OK");
```

- [ ] **Step 2: テストが失敗することを確認**

Run: `node test/build.test.js`
Expected: FAIL（`build.js` が存在しないため execSync がエラー）

- [ ] **Step 3: 最小実装**

`build.js`:
```js
const fs = require("node:fs");
const path = require("node:path");

const src = (f) => fs.readFileSync(path.join(__dirname, "src", f), "utf8");
let html = src("template.html")
  .replace("/*__CSS__*/", () => src("style.css"))
  .replace("/*__DATA__*/", () => src("data.js"))
  .replace("/*__LOGIC__*/", () => src("logic.js"))
  .replace("/*__APP__*/", () => src("app.js"));

fs.mkdirSync(path.join(__dirname, "dist"), { recursive: true });
fs.writeFileSync(path.join(__dirname, "dist", "index.html"), html);
console.log("built dist/index.html (" + html.length + " bytes)");
```

`src/template.html`（骨組み。Artifact公開時は `file_path` にこのdist/index.htmlを渡すため、`<!doctype>`/`<html>`/`<head>`/`<body>` タグは書かない — 公開時にラップされる。ローカル確認でもこのままブラウザで開ける）:
```html
<title>単語帳</title>
<style>/*__CSS__*/</style>
<main>
  <nav id="tabs">
    <button data-tab="cards" class="active">📖 単語帳</button>
    <button data-tab="quiz">❓ クイズ</button>
    <button data-tab="wall">🖼 壁紙</button>
  </nav>
  <section id="view-cards"></section>
  <section id="view-quiz" hidden></section>
  <section id="view-wall" hidden></section>
</main>
<script>
/*__DATA__*/
/*__LOGIC__*/
/*__APP__*/
</script>
```

`src/style.css` は最小（後続タスクで拡充）:
```css
:root { --bg:#faf7f2; --fg:#1e1c18; --accent:#d95f2b; --card:#fff; }
@media (prefers-color-scheme: dark) { :root { --bg:#17161a; --fg:#efece6; --card:#232127; } }
:root[data-theme="dark"] { --bg:#17161a; --fg:#efece6; --card:#232127; }
:root[data-theme="light"] { --bg:#faf7f2; --fg:#1e1c18; --card:#fff; }
body { background:var(--bg); color:var(--fg); }
```

`src/data.js`:
```js
const WORDS = [];
```

`src/logic.js` と `src/app.js` は `// (later)` のコメント1行のみ。

- [ ] **Step 4: テストが通ることを確認**

Run: `node test/build.test.js`
Expected: `build.test.js OK`

- [ ] **Step 5: `.gitignore` に `dist/` を追加してコミット**

```bash
printf 'dist/\n' > .gitignore
git add .gitignore build.js src test
git commit -m "feat: add build script and app skeleton"
```

---

### Task 2: 純ロジック（シャッフル・4択生成・苦手優先出題）

**Files:**
- Create: `src/logic.js`（上書き）
- Test: `test/logic.test.js`

**Interfaces:**
- Consumes: `WORDS` の各要素 `{id, word, ipa, pos, cat, meaning, examples}`
- Produces:
  - `mulberry32(seed:number): () => number` — 決定的乱数
  - `shuffle(arr:Array, rand:()=>number): Array` — 新配列を返すFisher-Yates
  - `makeChoices(word, allWords, rand): {choices: string[4], answerIndex: number}` — 誤答は同カテゴリ優先、意味の重複なし
  - `pickQuizWords(words, weakIds:Set<string>, count:number, rand): word[]` — 苦手語を3倍の重みで抽選、重複なし
  - ブラウザ/Node両対応: 末尾に `if (typeof module !== "undefined") module.exports = { mulberry32, shuffle, makeChoices, pickQuizWords };`

- [ ] **Step 1: 失敗するテストを書く**

`test/logic.test.js`:
```js
const assert = require("node:assert");
const { mulberry32, shuffle, makeChoices, pickQuizWords } = require("../src/logic.js");

const mk = (id, cat) => ({ id, word: id, cat, meaning: "意味_" + id, examples: [] });
const words = [
  mk("a", "it"), mk("b", "it"), mk("c", "it"), mk("d", "it"), mk("e", "it"),
  mk("f", "exam"), mk("g", "exam"), mk("h", "daily"),
];

// shuffle: 元配列を壊さず、同シードで再現可能
{
  const arr = [1, 2, 3, 4, 5];
  const s1 = shuffle(arr, mulberry32(42));
  const s2 = shuffle(arr, mulberry32(42));
  assert.deepStrictEqual(arr, [1, 2, 3, 4, 5], "shuffle mutated input");
  assert.deepStrictEqual(s1, s2, "shuffle not deterministic");
  assert.deepStrictEqual([...s1].sort(), [1, 2, 3, 4, 5], "shuffle lost elements");
}

// makeChoices: 4択、正解を含む、重複なし、同カテゴリ優先
{
  const r = makeChoices(words[0], words, mulberry32(1));
  assert.strictEqual(r.choices.length, 4);
  assert.strictEqual(r.choices[r.answerIndex], "意味_a");
  assert.strictEqual(new Set(r.choices).size, 4, "duplicate choices");
  const distractors = r.choices.filter((c) => c !== "意味_a");
  const fromIt = distractors.filter((m) => ["意味_b", "意味_c", "意味_d", "意味_e"].includes(m));
  assert.strictEqual(fromIt.length, 3, "distractors should prefer same category");
}

// pickQuizWords: 件数・重複なし・苦手語が優先されやすい
{
  const picked = pickQuizWords(words, new Set(), 5, mulberry32(7));
  assert.strictEqual(picked.length, 5);
  assert.strictEqual(new Set(picked.map((w) => w.id)).size, 5, "duplicate picks");

  let weakHits = 0;
  const N = 500;
  for (let i = 0; i < N; i++) {
    const p = pickQuizWords(words, new Set(["h"]), 3, mulberry32(i));
    if (p.some((w) => w.id === "h")) weakHits++;
  }
  // 重みなしなら h が入る確率は 3/8=37.5%。3倍重みなら大幅に上がるはず
  assert.ok(weakHits / N > 0.6, "weak word not prioritized: " + weakHits / N);
}
console.log("logic.test.js OK");
```

- [ ] **Step 2: テストが失敗することを確認**

Run: `node test/logic.test.js`
Expected: FAIL（exportsが空）

- [ ] **Step 3: 実装**

`src/logic.js`:
```js
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffle(arr, rand) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function makeChoices(word, allWords, rand) {
  const others = allWords.filter((w) => w.id !== word.id && w.meaning !== word.meaning);
  const same = others.filter((w) => w.cat === word.cat);
  const rest = others.filter((w) => w.cat !== word.cat);
  const pool = shuffle(same, rand).concat(shuffle(rest, rand));
  const distractors = [];
  for (const w of pool) {
    if (distractors.length >= 3) break;
    if (!distractors.includes(w.meaning)) distractors.push(w.meaning);
  }
  const choices = shuffle(distractors.concat([word.meaning]), rand);
  return { choices, answerIndex: choices.indexOf(word.meaning) };
}

function pickQuizWords(words, weakIds, count, rand) {
  const pool = words.map((w) => ({ w, weight: weakIds.has(w.id) ? 3 : 1 }));
  const picked = [];
  while (picked.length < count && pool.length > 0) {
    const total = pool.reduce((s, p) => s + p.weight, 0);
    let r = rand() * total;
    let idx = 0;
    for (let i = 0; i < pool.length; i++) {
      r -= pool[i].weight;
      if (r <= 0) { idx = i; break; }
    }
    picked.push(pool[idx].w);
    pool.splice(idx, 1);
  }
  return picked;
}

if (typeof module !== "undefined") {
  module.exports = { mulberry32, shuffle, makeChoices, pickQuizWords };
}
```

- [ ] **Step 4: テストが通ることを確認**

Run: `node test/logic.test.js` と `node test/build.test.js`
Expected: 両方 OK

- [ ] **Step 5: コミット**

```bash
git add src/logic.js test/logic.test.js
git commit -m "feat: add quiz logic (shuffle, choices, weak-weighted picking)"
```

---

### Task 3: データ検証スクリプト + IT系35語

**Files:**
- Modify: `src/data.js`（全置換）
- Test: `test/data.test.js`

**Interfaces:**
- Consumes: なし
- Produces: `WORDS`（グローバル定数、Node では `module.exports = { WORDS }`）。各要素:
  ```js
  {
    id: "deprecate",          // 一意。単語そのもの（小文字、スペースはそのまま）
    word: "deprecate",
    ipa: "/ˈdeprəkeɪt/",
    pos: "動詞",              // 動詞|名詞|形容詞|副詞|熟語
    cat: "it",                // "it" | "exam" | "daily"
    meaning: "非推奨にする、「もう使わんといて」って宣言する",
    examples: [
      { en: "This API was deprecated three years ago, but our whole business still depends on it.", ja: "このAPI、3年前に非推奨になったのに、うちのビジネス全部がまだ依存してるんよな。" },
      { en: "My boss deprecated Friday meetings, and morale instantly doubled.", ja: "上司が金曜会議を廃止宣言したら、士気が一瞬で倍になった。" },
      { en: "I want to deprecate my alarm clock, but my job disagrees.", ja: "目覚まし時計を非推奨にしたいけど、仕事がそれを許してくれへん。" }
    ]
  }
  ```
- `src/data.js` 末尾に `if (typeof module !== "undefined") module.exports = { WORDS };`

- [ ] **Step 1: 検証テストを書く**

`test/data.test.js`:
```js
const assert = require("node:assert");
const { WORDS } = require("../src/data.js");

const EXPECTED = { it: 35, exam: 40, daily: 25 }; // Task 3時点: {it:35, exam:0, daily:0} → Task 5完了時にこの最終値へ

const ids = new Set();
for (const w of WORDS) {
  for (const k of ["id", "word", "ipa", "pos", "cat", "meaning"]) {
    assert.ok(typeof w[k] === "string" && w[k].length > 0, w.id + ": missing " + k);
  }
  assert.ok(["it", "exam", "daily"].includes(w.cat), w.id + ": bad cat");
  assert.ok(!ids.has(w.id), "duplicate id: " + w.id);
  ids.add(w.id);
  assert.ok(Array.isArray(w.examples) && w.examples.length >= 3, w.id + ": needs 3+ examples");
  for (const ex of w.examples) {
    assert.ok(ex.en && ex.ja, w.id + ": example missing en/ja");
  }
}
for (const [cat, n] of Object.entries(EXPECTED)) {
  const actual = WORDS.filter((w) => w.cat === cat).length;
  assert.strictEqual(actual, n, `cat ${cat}: expected ${n}, got ${actual}`);
}
console.log("data.test.js OK (" + WORDS.length + " words)");
```
Task 3 の時点では `EXPECTED` を `{ it: 35, exam: 0, daily: 0 }` にしておく。

- [ ] **Step 2: テストが失敗することを確認**

Run: `node test/data.test.js`
Expected: FAIL（it が 0 語）

- [ ] **Step 3: IT系35語のデータを書く**

対象単語（この35語をそのまま使う）: deprecate, latency, redundant, scalable, vulnerability, authenticate, encrypt, refactor, concurrency, throughput, mitigate, legacy, integrate, allocate, parse, retrieve, compile, iterate, asynchronous, fallback, robust, verbose, ambiguous, workaround, bottleneck, dependency, persistent, validate, provision, escalate, troubleshoot, optimize, streamline, deteriorate, obsolete

例文の作り方（全タスク共通ルール）:
- 各語3つ: ①IT/仕事あるある系 ②日常系 ③ボケ・あるあるオチ系
- 和訳は自然な日本語または関西弁。教科書調は禁止。
- meaning は簡潔な訳 + 補足ニュアンス（関西弁の説明可）。上のスキーマのdeprecateの例がトーンの基準。

- [ ] **Step 4: テストが通ることを確認**

Run: `node test/data.test.js`
Expected: `data.test.js OK (35 words)`

- [ ] **Step 5: コミット**

```bash
git add src/data.js test/data.test.js
git commit -m "feat: add data validation and 35 IT words"
```

---

### Task 4: 大学受験レベル40語

**Files:**
- Modify: `src/data.js`（WORDS に追記）
- Modify: `test/data.test.js`（EXPECTED を `{ it: 35, exam: 40, daily: 0 }` に）

**Interfaces:**
- Consumes: Task 3 のスキーマとトーン基準
- Produces: cat="exam" の40語

- [ ] **Step 1: EXPECTED を更新してテストが失敗することを確認**

Run: `node test/data.test.js`
Expected: FAIL（exam: expected 40, got 0）

- [ ] **Step 2: 40語のデータを書く**

対象単語（この40語をそのまま使う）: alleviate, inevitable, profound, deliberate, subtle, coherent, plausible, feasible, tedious, meticulous, resilient, versatile, scrutinize, undermine, hinder, facilitate, comprehensive, adequate, arbitrary, notorious, reluctant, thrive, diminish, compensate, endeavor, conceive, distinguish, exaggerate, inherent, preliminary, simultaneous, skeptical, vague, contradict, imply, speculate, substantial, tremendous, abandon, perceive

例文ルールは Task 3 と同じ（IT系例文も1つ混ぜてよい）。

- [ ] **Step 3: テストが通ることを確認**

Run: `node test/data.test.js`
Expected: `data.test.js OK (75 words)`

- [ ] **Step 4: コミット**

```bash
git add src/data.js test/data.test.js
git commit -m "feat: add 40 exam-level words"
```

---

### Task 5: 日常会話・熟語25語

**Files:**
- Modify: `src/data.js`（WORDS に追記）
- Modify: `test/data.test.js`（EXPECTED を最終値 `{ it: 35, exam: 40, daily: 25 }` に）

**Interfaces:**
- Consumes: Task 3 のスキーマとトーン基準
- Produces: cat="daily" の25語。熟語は `id` もそのまま（例: `id: "as long as"`）、pos は "熟語"

- [ ] **Step 1: EXPECTED を更新してテストが失敗することを確認**

Run: `node test/data.test.js`
Expected: FAIL（daily: expected 25, got 0）

- [ ] **Step 2: 25語のデータを書く**

対象（この25個をそのまま使う）: as long as, as far as, come across, run into, put off, figure out, catch up, end up, turn out, make sense, in the long run, on the same page, take ~ for granted, procrastinate, hilarious, awkward, overwhelmed, binge-watch, sort out, show up, mess up, give it a shot, behind schedule, call it a day, hang in there

- [ ] **Step 3: テスト一式が通ることを確認**

Run: `node test/data.test.js && node test/logic.test.js && node test/build.test.js`
Expected: すべて OK（100 words）

- [ ] **Step 4: コミット**

```bash
git add src/data.js test/data.test.js
git commit -m "feat: add 25 daily/idiom words (100 total)"
```

---

### Task 6: 単語帳画面UI

**Files:**
- Modify: `src/app.js`（全置換）
- Modify: `src/style.css`（拡充）
- Modify: `src/template.html`（view-cards の中身）

**Interfaces:**
- Consumes: `WORDS`, `shuffle`
- Produces:
  - `store` オブジェクト: `store.weak(): Set<string>` / `store.toggleWeak(id)` / `store.stats(): {correct,total}` / `store.addResult(ok:boolean)` — localStorage(`eitango.weak`, `eitango.stats`)ラッパー。localStorage例外時はメモリのみで動作。
  - `speak(text:string)` — `speechSynthesis` で en-US 読み上げ。`!("speechSynthesis" in window)` なら🔊ボタンに `disabled` を付ける。
  - `renderCard()` — 現在の絞り込み(`filterCat`: all|it|exam|daily / `weakOnly`: bool)と `cardIndex` に基づき描画。
  - タブ切替: `nav#tabs button` クリックで対応 `section` の `hidden` を切替。

- [ ] **Step 1: UI実装**

`view-cards` の構造:
```html
<section id="view-cards">
  <div class="filters">
    <select id="filter-cat">
      <option value="all">すべて</option>
      <option value="it">IT系</option>
      <option value="exam">受験</option>
      <option value="daily">日常・熟語</option>
    </select>
    <label><input type="checkbox" id="filter-weak"> ⭐苦手だけ</label>
  </div>
  <div class="card" id="word-card"><!-- renderCard() が描画 --></div>
  <div class="card-nav">
    <button id="prev-btn">← 前へ</button>
    <span id="card-pos">1 / 100</span>
    <button id="next-btn">次へ →</button>
  </div>
</section>
```

カード内は: カテゴリバッジ / 単語(h2) + 🔊 / IPA / 品詞 / 意味 / ⭐トグルボタン（苦手時は `.on` クラスで強調） / 例文3つ（各: 英文 + 🔊 + 和訳）。

- [ ] **Step 2: ビルドしてブラウザで手動確認**

Run: `node build.js` → `dist/index.html` をブラウザで開く。
確認: カード表示・前後移動・絞り込み・⭐トグル（リロード後も保持）・🔊で発音（PCで音が出ること）。

- [ ] **Step 3: 全テスト実行**

Run: `node test/build.test.js && node test/logic.test.js && node test/data.test.js`
Expected: すべて OK

- [ ] **Step 4: コミット**

```bash
git add src/app.js src/style.css src/template.html
git commit -m "feat: add word-card view with speech, weak marks, filters"
```

---

### Task 7: クイズ画面UI

**Files:**
- Modify: `src/app.js`（クイズ部分追加）
- Modify: `src/template.html`（view-quiz の中身）
- Modify: `src/style.css`

**Interfaces:**
- Consumes: `pickQuizWords`, `makeChoices`, `store`, `speak`。乱数は本番では `Math.random` を渡す。
- Produces: 10問1セッションのクイズフロー: `startQuiz()` → 各問 `renderQuestion()` → 選択肢クリックで正誤表示（正解=緑/誤答=赤 + 正解ハイライト）→ 誤答なら `store.toggleWeak` ではなく **必ず苦手に追加**（`store.addWeak(id)` を `store` に追加実装）→「次の問題」→ 終了画面（今回 n/10、累計正解率、もう一回ボタン）。

- [ ] **Step 1: UI実装**

view-quiz: 開始画面（「クイズを始める（10問）」ボタン + 累計正解率表示）/ 問題画面（進捗 `3/10`、単語 + 🔊、選択肢ボタン4つ）/ 結果画面。誤答時は例文1つ目も表示して復習できるようにする。

- [ ] **Step 2: ビルドしてブラウザで手動確認**

Run: `node build.js` → ブラウザで10問解く。
確認: 誤答した単語に⭐が付く（単語帳画面で確認）・累計正解率が更新される・リロード後も保持。

- [ ] **Step 3: 全テスト実行**

Run: `node test/build.test.js && node test/logic.test.js && node test/data.test.js`
Expected: すべて OK

- [ ] **Step 4: コミット**

```bash
git add src/app.js src/template.html src/style.css
git commit -m "feat: add 4-choice quiz with weak-word priority and stats"
```

---

### Task 8: 壁紙メーカー画面

**Files:**
- Modify: `src/app.js`（壁紙部分追加）
- Modify: `src/template.html`（view-wall の中身)
- Modify: `src/style.css`

**Interfaces:**
- Consumes: `WORDS`, `store`, 絞り込み条件
- Produces:
  - `drawWallpaper(ctx, word)` — 1179×2556 の canvas に描画。レイアウト:
    - 背景: 縦グラデーション（濃紺 #1a1f3c → #2d1f3c、視認性重視でテキストは白系）
    - y=0〜1200 は時計エリアとして避け、装飾のみ（カテゴリ名を小さく y≈1150）
    - y≈1350: 単語（bold 110px, 中央揃え。長い熟語は88pxに縮小）
    - y≈1470: IPA（54px, 半透明白）
    - y≈1600: 意味（64px, 最大2行に折返し）
    - y≈1850〜: 例文1つ目 en（48px 折返し）+ ja（44px 折返し, 半透明）
    - 下端 y≈2450: `⭐苦手` バッジ（苦手語のみ）
    - テキスト折返しはヘルパー `wrapText(ctx, text, maxWidth): string[]` で実装
  - プレビュー（縮小表示）+「この1枚を保存」（`canvas.toBlob` → `<a download>`）
  - 「まとめて生成」: 対象（すべて/苦手のみ/カテゴリ別）を選び、1枚ずつ順に生成して連続ダウンロード（iOS Safariでは連続DLが制限されるため、**タップで1枚ずつ保存するギャラリーモード**も併設: 生成画像を`<img>`一覧表示 → 長押し保存の案内）
  - iOS設定手順ガイド（details要素で折りたたみ）: 写真に保存 → 設定>壁紙>写真シャッフル → アルバム選択 → 「ロック中に切替」

- [ ] **Step 1: UI実装**（上記仕様の通り）

- [ ] **Step 2: ビルドしてブラウザで手動確認**

Run: `node build.js` → ブラウザで確認。
確認: プレビューが崩れない（長い熟語 `take ~ for granted` で単語が枠内に収まる）・PNG保存できる・ギャラリーモードで画像が並ぶ。

- [ ] **Step 3: 全テスト実行**

Run: `node test/build.test.js && node test/logic.test.js && node test/data.test.js`
Expected: すべて OK

- [ ] **Step 4: コミット**

```bash
git add src/app.js src/template.html src/style.css
git commit -m "feat: add lock-screen wallpaper generator"
```

---

### Task 9: 仕上げとArtifact公開

**Files:**
- Modify: `src/style.css`（最終ポリッシュ）
- Modify: `src/template.html`

**Interfaces:**
- Consumes: 完成した dist/index.html
- Produces: Artifact URL（非公開）

- [ ] **Step 1: デザイン仕上げ**

artifact-design スキルを読み込んでから、スマホ幅(375px)前提でポリッシュ: タブバーは下部固定・タップ領域44px以上・カードにやわらかい影・アクセントカラー統一（--accent）・ダークテーマ確認。

- [ ] **Step 2: 全テスト + ビルド**

Run: `node test/build.test.js && node test/logic.test.js && node test/data.test.js && node build.js`
Expected: すべて OK

- [ ] **Step 3: Artifact公開**

Artifactツールで `dist/index.html` を公開（favicon: "📖", title: 単語帳）。

- [ ] **Step 4: コミット**

```bash
git add -A
git commit -m "feat: polish UI and publish artifact"
```

- [ ] **Step 5: ユーザー向け案内**

iPhoneでの使い方（URLを開く→共有→ホーム画面に追加、壁紙設定手順）を最終メッセージで案内する。
