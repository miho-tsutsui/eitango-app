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
