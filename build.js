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
