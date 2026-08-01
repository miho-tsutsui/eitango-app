// ===== 保存 (localStorage ラッパー) =====
const store = (() => {
  let mem = { weak: [], stats: { correct: 0, total: 0 } };
  const load = (key, fallback) => {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) { return fallback; }
  };
  const save = (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode等では保存なし */ }
  };
  mem.weak = load("eitango.weak", []);
  mem.stats = load("eitango.stats", { correct: 0, total: 0 });
  return {
    weak: () => new Set(mem.weak),
    isWeak: (id) => mem.weak.includes(id),
    toggleWeak(id) {
      mem.weak = mem.weak.includes(id) ? mem.weak.filter((x) => x !== id) : mem.weak.concat([id]);
      save("eitango.weak", mem.weak);
    },
    addWeak(id) {
      if (!mem.weak.includes(id)) { mem.weak = mem.weak.concat([id]); save("eitango.weak", mem.weak); }
    },
    stats: () => ({ ...mem.stats }),
    addResult(ok) {
      mem.stats = { correct: mem.stats.correct + (ok ? 1 : 0), total: mem.stats.total + 1 };
      save("eitango.stats", mem.stats);
    },
  };
})();

// ===== 発音 (Web Speech API) =====
const canSpeak = "speechSynthesis" in window;
function speak(text, rate) {
  if (!canSpeak) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = rate || 0.95;
  speechSynthesis.speak(u);
}

function bindSpeakButtons(rootEl) {
  rootEl.querySelectorAll(".speak-btn").forEach((b) => {
    b.addEventListener("click", () => speak(b.dataset.say, b.dataset.slow ? 0.55 : undefined));
  });
}

// ===== タブ切替 =====
const CAT_LABEL = { it: "IT系", exam: "受験", daily: "日常・熟語" };
document.querySelectorAll("#tabs button").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("active", b === btn));
    ["cards", "quiz", "wall"].forEach((t) => {
      document.getElementById("view-" + t).hidden = t !== btn.dataset.tab;
    });
  });
});

// ===== 単語帳画面 =====
let filterCat = "all";
let weakOnly = false;
let cardIndex = 0;
let cardOrder = WORDS; // シャッフルON時はランダム順の配列に差し替わる
let shuffleOn = false;

function visibleWords() {
  return cardOrder.filter((w) =>
    (filterCat === "all" || w.cat === filterCat) && (!weakOnly || store.isWeak(w.id))
  );
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function speakBtn(text) {
  const t = esc(text).replace(/"/g, "&quot;");
  const dis = canSpeak ? "" : "disabled";
  return `<button class="speak-btn" data-say="${t}" title="発音" ${dis}>🔊</button>` +
    `<button class="speak-btn" data-say="${t}" data-slow="1" title="ゆっくり発音" ${dis}>🐢</button>`;
}

function renderCard() {
  const words = visibleWords();
  const cardEl = document.getElementById("word-card");
  const posEl = document.getElementById("card-pos");
  if (words.length === 0) {
    cardEl.innerHTML = `<p class="empty">該当する単語がないで。絞り込みを変えてみてな。</p>`;
    posEl.textContent = "0 / 0";
    return;
  }
  if (cardIndex >= words.length) cardIndex = 0;
  if (cardIndex < 0) cardIndex = words.length - 1;
  const w = words[cardIndex];
  const weak = store.isWeak(w.id);
  cardEl.innerHTML = `
    <div class="card-head">
      <span class="badge badge-${w.cat}">${CAT_LABEL[w.cat]}</span>
      <button id="weak-toggle" class="weak-btn ${weak ? "on" : ""}" title="苦手マーク">${weak ? "⭐ 苦手" : "☆ 苦手にする"}</button>
    </div>
    <h2 class="word">${esc(w.word)} ${speakBtn(w.word)}</h2>
    <p class="ipa">${esc(w.ipa)} <span class="pos">${esc(w.pos)}</span></p>
    <p class="meaning">${esc(w.meaning)}</p>
    ${w.note ? `<p class="note">💡 ${esc(w.note)}</p>` : ""}
    <div class="examples">
      ${w.examples.map((ex) => `
        <div class="example">
          <p class="en">${esc(ex.en)} ${speakBtn(ex.en)}</p>
          <p class="ja">${esc(ex.ja)}</p>
        </div>`).join("")}
    </div>`;
  posEl.textContent = (cardIndex + 1) + " / " + words.length;
  cardEl.querySelector("#weak-toggle").addEventListener("click", () => { store.toggleWeak(w.id); renderCard(); });
  bindSpeakButtons(cardEl);
}

// dir: 1=次へ, -1=前へ。スライドアニメーション付きで移動する
function slideCard(dir) {
  cardIndex += dir;
  renderCard();
  const el = document.getElementById("word-card");
  el.classList.remove("slide-next", "slide-prev");
  void el.offsetWidth; // アニメーションを再発火させるためのreflow
  el.classList.add(dir > 0 ? "slide-next" : "slide-prev");
}

document.getElementById("prev-btn").addEventListener("click", () => slideCard(-1));
document.getElementById("next-btn").addEventListener("click", () => slideCard(1));

// カードを横スワイプで前後移動。最初の動きで横/縦を判定し、
// 横スワイプ中は縦スクロールを止める（passive:false + preventDefault が必要）
(() => {
  const cardEl = document.getElementById("word-card");
  let sx = 0, sy = 0, axis = null;
  const reset = () => {
    axis = null;
    cardEl.style.transform = "";
  };
  cardEl.addEventListener("touchstart", (e) => {
    sx = e.touches[0].clientX;
    sy = e.touches[0].clientY;
    axis = null;
  }, { passive: true });
  cardEl.addEventListener("touchmove", (e) => {
    const dx = e.touches[0].clientX - sx;
    const dy = e.touches[0].clientY - sy;
    if (!axis && (Math.abs(dx) > 10 || Math.abs(dy) > 10)) {
      axis = Math.abs(dx) > Math.abs(dy) ? "h" : "v";
    }
    if (axis === "h") {
      e.preventDefault();
      cardEl.style.transform = "translateX(" + dx * 0.4 + "px)";
    }
  }, { passive: false });
  cardEl.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - sx;
    const wasH = axis === "h";
    reset();
    if (wasH && Math.abs(dx) > 60) slideCard(dx < 0 ? 1 : -1);
  }, { passive: true });
  cardEl.addEventListener("touchcancel", reset, { passive: true });
})();

// PCでは矢印キーでも移動できる
document.addEventListener("keydown", (e) => {
  if (document.getElementById("view-cards").hidden) return;
  if (e.target.tagName === "SELECT" || e.target.tagName === "INPUT") return;
  if (e.key === "ArrowRight") slideCard(1);
  if (e.key === "ArrowLeft") slideCard(-1);
});
document.getElementById("filter-cat").addEventListener("change", (e) => { filterCat = e.target.value; cardIndex = 0; renderCard(); });
document.getElementById("filter-weak").addEventListener("change", (e) => { weakOnly = e.target.checked; cardIndex = 0; renderCard(); });
document.getElementById("shuffle-btn").addEventListener("click", (e) => {
  shuffleOn = !shuffleOn;
  cardOrder = shuffleOn ? shuffle(WORDS, Math.random) : WORDS;
  e.currentTarget.classList.toggle("on", shuffleOn);
  e.currentTarget.title = shuffleOn ? "シャッフル中（押すと元の順に戻る）" : "シャッフル";
  cardIndex = 0;
  renderCard();
});

renderCard();

// ===== クイズ画面 =====
const QUIZ_LEN = 10;
let quiz = null; // { words, index, correct }

function fmtTotalStats() {
  const s = store.stats();
  if (s.total === 0) return "累計成績: まだ記録なし";
  return `累計成績: ${s.correct} / ${s.total} 問正解（正解率 ${Math.round((s.correct / s.total) * 100)}%）`;
}

function showQuizPanel(name) {
  ["quiz-start", "quiz-question", "quiz-result"].forEach((id) => {
    document.getElementById(id).hidden = id !== name;
  });
}

function startQuiz() {
  quiz = {
    words: pickQuizWords(WORDS, store.weak(), QUIZ_LEN, Math.random),
    index: 0,
    correct: 0,
  };
  renderQuestion();
  showQuizPanel("quiz-question");
}

function renderQuestion() {
  const w = quiz.words[quiz.index];
  const { choices, answerIndex } = makeChoices(w, WORDS, Math.random);
  const el = document.getElementById("quiz-question");
  el.innerHTML = `
    <p class="quiz-progress">${quiz.index + 1} / ${quiz.words.length} 問目</p>
    <h2 class="word quiz-word">${esc(w.word)} ${speakBtn(w.word)}</h2>
    <p class="ipa">${esc(w.ipa)} <span class="pos">${esc(w.pos)}</span></p>
    <div class="choices">
      ${choices.map((c, i) => `<button class="choice-btn" data-i="${i}">${esc(c)}</button>`).join("")}
    </div>
    <div id="quiz-feedback"></div>`;
  bindSpeakButtons(el);
  el.querySelectorAll(".choice-btn").forEach((btn) => {
    btn.addEventListener("click", () => answerQuestion(w, btn, answerIndex, el));
  });
}

function answerQuestion(w, btn, answerIndex, el) {
  const picked = Number(btn.dataset.i);
  const ok = picked === answerIndex;
  el.querySelectorAll(".choice-btn").forEach((b) => {
    b.disabled = true;
    const i = Number(b.dataset.i);
    if (i === answerIndex) b.classList.add("correct");
    else if (i === picked) b.classList.add("wrong");
  });
  store.addResult(ok);
  if (ok) quiz.correct++;
  else store.addWeak(w.id);
  const ex = w.examples[0];
  const fb = document.getElementById("quiz-feedback");
  fb.innerHTML = `
    <p class="verdict ${ok ? "ok" : "ng"}">${ok ? "正解！ええ感じや🎉" : "残念！⭐苦手に追加しといたで"}</p>
    ${ok ? "" : `<div class="example review"><p class="en">${esc(ex.en)}</p><p class="ja">${esc(ex.ja)}</p></div>`}
    <button id="quiz-next-btn" class="primary-btn">${quiz.index + 1 >= quiz.words.length ? "結果を見る" : "次の問題 →"}</button>`;
  document.getElementById("quiz-next-btn").addEventListener("click", () => {
    quiz.index++;
    if (quiz.index >= quiz.words.length) renderQuizResult();
    else renderQuestion();
  });
}

function renderQuizResult() {
  const el = document.getElementById("quiz-result");
  const n = quiz.words.length;
  const c = quiz.correct;
  const cheer = c === n ? "全問正解！天才か！🏆" : c >= n * 0.7 ? "ええ調子や！💪" : "苦手を復習してリベンジや🔥";
  el.innerHTML = `
    <h2>結果発表</h2>
    <p class="quiz-score">${c} / ${n} 問正解</p>
    <p class="quiz-cheer">${cheer}</p>
    <p class="quiz-stats">${fmtTotalStats()}</p>
    <button id="quiz-again-btn" class="primary-btn">もう一回</button>`;
  document.getElementById("quiz-again-btn").addEventListener("click", startQuiz);
  showQuizPanel("quiz-result");
}

document.getElementById("quiz-start-btn").addEventListener("click", startQuiz);
document.getElementById("quiz-total-stats").textContent = fmtTotalStats();
document.querySelector('#tabs button[data-tab="quiz"]').addEventListener("click", () => {
  document.getElementById("quiz-total-stats").textContent = fmtTotalStats();
});
// クイズで苦手が増えた直後に単語帳へ戻ったとき表示を最新化する
document.querySelector('#tabs button[data-tab="cards"]').addEventListener("click", renderCard);

// ===== 壁紙メーカー =====
const WALL_W = 1179;
const WALL_H = 2556;
const wallCanvas = document.getElementById("wall-canvas");
const wallCtx = wallCanvas.getContext("2d");
let wallIndex = 0;
let wallTarget = "all";

function wallWords() {
  if (wallTarget === "weak") return WORDS.filter((w) => store.isWeak(w.id));
  if (wallTarget === "all") return WORDS;
  return WORDS.filter((w) => w.cat === wallTarget);
}

// 英語はスペース区切り、日本語は1文字ずつ折り返す
function wrapText(ctx, text, maxWidth) {
  const tokens = [];
  for (const chunk of text.split(" ")) {
    if (/^[\x20-\x7e]+$/.test(chunk)) tokens.push({ t: chunk, sp: true });
    else for (const ch of chunk) tokens.push({ t: ch, sp: false });
  }
  const lines = [];
  let line = "";
  for (const tok of tokens) {
    const candidate = line === "" ? tok.t : (tok.sp ? line + " " + tok.t : line + tok.t);
    if (ctx.measureText(candidate).width > maxWidth && line !== "") {
      lines.push(line);
      line = tok.t;
    } else {
      line = candidate;
    }
  }
  if (line !== "") lines.push(line);
  return lines;
}

function drawWallpaper(ctx, w) {
  const grad = ctx.createLinearGradient(0, 0, 0, WALL_H);
  grad.addColorStop(0, "#1a1f3c");
  grad.addColorStop(1, "#2d1f3c");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, WALL_W, WALL_H);
  ctx.textAlign = "center";
  const cx = WALL_W / 2;
  const maxW = WALL_W - 140;
  const jp = '-apple-system, "Hiragino Sans", sans-serif';

  // 時計エリア(上部)を避け、カテゴリ表示は控えめに
  ctx.fillStyle = "rgba(255,255,255,0.45)";
  ctx.font = "500 40px " + jp;
  ctx.fillText("📖 " + CAT_LABEL[w.cat], cx, 1150);

  // 単語
  ctx.fillStyle = "#ffffff";
  let wordSize = 110;
  ctx.font = "700 " + wordSize + "px " + jp;
  while (ctx.measureText(w.word).width > maxW && wordSize > 56) {
    wordSize -= 6;
    ctx.font = "700 " + wordSize + "px " + jp;
  }
  ctx.fillText(w.word, cx, 1360);

  // IPA + 品詞
  ctx.fillStyle = "rgba(255,255,255,0.6)";
  ctx.font = "400 54px " + jp;
  ctx.fillText(w.ipa + "  ·  " + w.pos, cx, 1450);

  // 意味
  ctx.fillStyle = "#ffd97a";
  ctx.font = "700 64px " + jp;
  let y = 1590;
  for (const line of wrapText(ctx, w.meaning, maxW).slice(0, 3)) {
    ctx.fillText(line, cx, y);
    y += 84;
  }

  // 例文 (1つ目)
  const ex = w.examples[0];
  y = Math.max(y + 60, 1830);
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.font = "400 48px " + jp;
  for (const line of wrapText(ctx, ex.en, maxW).slice(0, 4)) {
    ctx.fillText(line, cx, y);
    y += 64;
  }
  y += 24;
  ctx.fillStyle = "rgba(255,255,255,0.55)";
  ctx.font = "400 44px " + jp;
  for (const line of wrapText(ctx, ex.ja, maxW).slice(0, 4)) {
    ctx.fillText(line, cx, y);
    y += 60;
  }

  // 苦手バッジ
  if (store.isWeak(w.id)) {
    ctx.fillStyle = "#e6a817";
    ctx.font = "700 52px " + jp;
    ctx.fillText("⭐ 苦手", cx, 2450);
  }
}

// JPEGにするのはサイズ対策: 全100枚を1回の共有シートでまとめて渡せるようにする
const WALL_TYPE = "image/jpeg";
const WALL_QUALITY = 0.92;

function fileName(w) {
  return "tango_" + w.id.replace(/[^a-z0-9]+/gi, "_") + ".jpg";
}

function renderWallPreview() {
  const words = wallWords();
  const posEl = document.getElementById("wall-pos");
  if (words.length === 0) {
    wallCtx.fillStyle = "#1a1f3c";
    wallCtx.fillRect(0, 0, WALL_W, WALL_H);
    wallCtx.fillStyle = "rgba(255,255,255,0.6)";
    wallCtx.textAlign = "center";
    wallCtx.font = '400 56px -apple-system, "Hiragino Sans", sans-serif';
    wallCtx.fillText("該当する単語がないで", WALL_W / 2, 1300);
    posEl.textContent = "0 / 0";
    return;
  }
  if (wallIndex >= words.length) wallIndex = 0;
  if (wallIndex < 0) wallIndex = words.length - 1;
  drawWallpaper(wallCtx, words[wallIndex]);
  posEl.textContent = (wallIndex + 1) + " / " + words.length;
}

document.getElementById("wall-target").addEventListener("change", (e) => {
  wallTarget = e.target.value;
  wallIndex = 0;
  renderWallPreview();
  document.getElementById("wall-gallery").innerHTML = "";
});
document.getElementById("wall-prev").addEventListener("click", () => { wallIndex--; renderWallPreview(); });
document.getElementById("wall-next").addEventListener("click", () => { wallIndex++; renderWallPreview(); });

// iPhoneでは共有シートの「画像を保存」で写真アプリに入る（blob画像の長押しでは保存できないため）
async function shareFiles(files) {
  if (!navigator.share) return { ok: false, why: "共有機能なし" };
  if (navigator.canShare && !navigator.canShare({ files })) return { ok: false, why: "ファイル共有非対応" };
  try {
    await navigator.share({ files });
    return { ok: true };
  } catch (e) {
    if (e && e.name === "AbortError") return { ok: true, aborted: true }; // キャンセルは成功扱い
    return { ok: false, why: (e && e.name) || "不明なエラー" };
  }
}

function downloadBlob(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}

function wallStatus(html) {
  document.getElementById("wall-status").innerHTML = html;
}

// claude.ai公式の保存API（Artifactはサンドボックス内で動くため、通常のダウンロードや共有は効かない）
function capDownloads() {
  return (window.claude && window.claude.downloads) || null;
}

async function capSave(name, blob) {
  try {
    await capDownloads().save({ filename: name, data: blob });
    return { ok: true };
  } catch (e) {
    return { ok: false, why: (e && e.code) || "unavailable" };
  }
}

const FILES_TO_PHOTOS_GUIDE =
  '<br>📷 写真アプリに入れるには: <b>「ファイル」アプリ →「ダウンロード」</b>を開く → 右上「…」→「選択」で画像を全部選ぶ → 共有ボタン → <b>「画像を保存」</b>やで。';

// 保存経路: ①OS共有シート → ②claude.ai保存API → ③通常ダウンロード。結果は必ず画面に出す。成功でtrue
let shareBusy = false;
async function saveWithFeedback(files, blobs) {
  const res = await shareFiles(files);
  if (res.ok) {
    if (res.aborted) { wallStatus("キャンセルしたみたいや。もう一回押したら再開できるで。"); return false; }
    wallStatus("共有シートで<b>「画像を保存」</b>を選んでな。写真アプリに入るで。");
    return true;
  }
  if (capDownloads()) {
    let saved = 0;
    for (const b of blobs) {
      wallStatus(`保存の確認ダイアログを出してるで… (${saved + 1} / ${blobs.length}枚目)`);
      let r = await capSave(b.name, b.blob);
      if (!r.ok && r.why === "rate_limited") {
        await new Promise((w) => setTimeout(w, 3000));
        r = await capSave(b.name, b.blob);
      }
      if (r.ok) { saved++; continue; }
      if (r.why === "declined") {
        wallStatus(saved > 0 ? `${saved}枚保存したところでやめたで。` + FILES_TO_PHOTOS_GUIDE : "保存をキャンセルしたみたいや。");
        return false;
      }
      wallStatus(`保存でエラーが出た（原因: ${r.why}）。${saved}枚は保存済みや。` + (saved > 0 ? FILES_TO_PHOTOS_GUIDE : ""));
      return false;
    }
    wallStatus(`✅ ${saved}枚保存できたで！iPhoneやと「ファイル」アプリの「ダウンロード」に入ってる。` + FILES_TO_PHOTOS_GUIDE);
    return true;
  }
  for (const b of blobs) {
    downloadBlob(b.blob, b.name);
    await new Promise((r) => setTimeout(r, 250));
  }
  wallStatus("ダウンロード保存にしたで（共有シート不可: " + res.why + "）。iPhoneなら「ファイル」アプリ →「ダウンロード」、PCならダウンロードフォルダに入ってる。");
  return false;
}

document.getElementById("wall-save-btn").addEventListener("click", () => {
  const words = wallWords();
  if (words.length === 0) return;
  const w = words[wallIndex];
  wallCanvas.toBlob((blob) => {
    const name = fileName(w);
    saveWithFeedback([new File([blob], name, { type: WALL_TYPE })], [{ blob, name }]);
  }, WALL_TYPE, WALL_QUALITY);
});

const SHARE_CHUNK = 25;
let galleryImgs = [];
let galleryBusy = false;

document.getElementById("wall-gallery-btn").addEventListener("click", async () => {
  if (galleryBusy) return;
  const words = wallWords();
  const gallery = document.getElementById("wall-gallery");
  if (words.length === 0) { gallery.innerHTML = "<p class='quiz-note'>該当する単語がないで。</p>"; return; }
  galleryBusy = true;
  galleryImgs.forEach((x) => URL.revokeObjectURL(x.url));
  galleryImgs = [];
  gallery.innerHTML = "<p class='quiz-note'>生成中… 0 / " + words.length + "</p>";
  const off = document.createElement("canvas");
  off.width = WALL_W; off.height = WALL_H;
  const octx = off.getContext("2d");
  for (let i = 0; i < words.length; i++) {
    drawWallpaper(octx, words[i]);
    const blob = await new Promise((res) => off.toBlob(res, WALL_TYPE, WALL_QUALITY));
    galleryImgs.push({ url: URL.createObjectURL(blob), blob, w: words[i] });
    gallery.firstChild.textContent = "生成中… " + (i + 1) + " / " + words.length;
    await new Promise((r) => setTimeout(r, 0));
  }
  const total = galleryImgs.length;
  const chunks = [];
  for (let i = 0; i < total; i += SHARE_CHUNK) {
    chunks.push([i, Math.min(i + SHARE_CHUNK, total)]);
  }
  let buttons = `<button class="primary-btn save-chunk" data-from="0" data-to="${total}">📥 写真に保存（全${total}枚）</button>`;
  if (chunks.length > 1) {
    buttons += "<p class='quiz-note'>一括でうまくいかへんときは、こっちで少しずつ保存してな（保存できたボタンは✅になるで）:</p>" +
      chunks.map(([from, to]) =>
        `<button class="primary-btn secondary save-chunk" data-from="${from}" data-to="${to}">📥 ${from + 1}〜${to}枚目</button>`
      ).join("");
  }
  gallery.innerHTML =
    "<p class='quiz-note'>下のボタン → 共有シートで<b>「画像を保存」</b>を選ぶと写真アプリに入るで。画像を1枚だけ保存したいときは、その画像をタップしてな。</p>" +
    "<div class='wall-save-row'>" + buttons + "</div>" +
    galleryImgs.map((x, i) => `<img class="wall-thumb" src="${x.url}" data-i="${i}" alt="${esc(x.w.word)}">`).join("");
  gallery.querySelectorAll(".save-chunk").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if (shareBusy) return;
      shareBusy = true;
      btn.disabled = true;
      try {
        const slice = galleryImgs.slice(Number(btn.dataset.from), Number(btn.dataset.to));
        const ok = await saveWithFeedback(
          slice.map((x) => new File([x.blob], fileName(x.w), { type: WALL_TYPE })),
          slice.map((x) => ({ blob: x.blob, name: fileName(x.w) }))
        );
        if (ok) {
          btn.classList.add("done");
          btn.textContent = btn.textContent.replace("📥", "✅") + " 保存済み";
        }
      } finally {
        btn.disabled = false;
        shareBusy = false;
      }
    });
  });
  gallery.querySelectorAll(".wall-thumb").forEach((img) => {
    img.addEventListener("click", async () => {
      if (shareBusy) return;
      shareBusy = true;
      try {
        const x = galleryImgs[Number(img.dataset.i)];
        const name = fileName(x.w);
        await saveWithFeedback([new File([x.blob], name, { type: WALL_TYPE })], [{ blob: x.blob, name }]);
      } finally {
        shareBusy = false;
      }
    });
  });
  galleryBusy = false;
});

renderWallPreview();
