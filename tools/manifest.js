// Writes play/<id>/manifest.json: the content number and minApp from the game's version.json,
// and every file with its SHA-256. The Android app compares it with its own copy to decide
// whether to download new game files.   node tools/manifest.js <play folder>
const fs = require("fs"), path = require("path"), crypto = require("crypto");
const dir = process.argv[2];
const v = JSON.parse(fs.readFileSync(path.join(dir, "version.json"), "utf8"));
if (!(v.content > 0)) throw new Error("version.json needs a content number");
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name), rel = path.relative(dir, p).split(path.sep).join("/");
    if (e.isDirectory()) walk(p);
    else if (rel !== "manifest.json") files.push({ path: rel, size: fs.statSync(p).size, sha256: crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex") });
  }
})(dir);
fs.writeFileSync(path.join(dir, "manifest.json"), JSON.stringify({ content: v.content, minApp: v.minApp || 0, files }, null, 1));
console.log(`manifest: content ${v.content}, ${files.length} files`);
