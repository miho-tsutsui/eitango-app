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
