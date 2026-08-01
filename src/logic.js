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
