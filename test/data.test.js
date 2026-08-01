const assert = require("node:assert");
const { WORDS } = require("../src/data.js");

const EXPECTED = { it: 35, exam: 40, daily: 25 };

const ids = new Set();
for (const w of WORDS) {
  for (const k of ["id", "word", "ipa", "pos", "cat", "meaning"]) {
    assert.ok(typeof w[k] === "string" && w[k].length > 0, w.id + ": missing " + k);
  }
  assert.ok(["it", "exam", "daily"].includes(w.cat), w.id + ": bad cat");
  assert.ok(!ids.has(w.id), "duplicate id: " + w.id);
  ids.add(w.id);
  if (w.note !== undefined) {
    assert.ok(typeof w.note === "string" && w.note.length > 0, w.id + ": empty note");
  }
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
