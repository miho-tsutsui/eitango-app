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
function speak(text) {
  if (!canSpeak) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.95;
  speechSynthesis.speak(u);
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

function visibleWords() {
  return WORDS.filter((w) =>
    (filterCat === "all" || w.cat === filterCat) && (!weakOnly || store.isWeak(w.id))
  );
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function speakBtn(text) {
  return `<button class="speak-btn" data-say="${esc(text).replace(/"/g, "&quot;")}" ${canSpeak ? "" : "disabled"}>🔊</button>`;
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
    <div class="examples">
      ${w.examples.map((ex) => `
        <div class="example">
          <p class="en">${esc(ex.en)} ${speakBtn(ex.en)}</p>
          <p class="ja">${esc(ex.ja)}</p>
        </div>`).join("")}
    </div>`;
  posEl.textContent = (cardIndex + 1) + " / " + words.length;
  cardEl.querySelector("#weak-toggle").addEventListener("click", () => { store.toggleWeak(w.id); renderCard(); });
  cardEl.querySelectorAll(".speak-btn").forEach((b) => b.addEventListener("click", () => speak(b.dataset.say)));
}

document.getElementById("prev-btn").addEventListener("click", () => { cardIndex--; renderCard(); });
document.getElementById("next-btn").addEventListener("click", () => { cardIndex++; renderCard(); });
document.getElementById("filter-cat").addEventListener("change", (e) => { filterCat = e.target.value; cardIndex = 0; renderCard(); });
document.getElementById("filter-weak").addEventListener("change", (e) => { weakOnly = e.target.checked; cardIndex = 0; renderCard(); });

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
  el.querySelectorAll(".speak-btn").forEach((b) => b.addEventListener("click", () => speak(b.dataset.say)));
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
