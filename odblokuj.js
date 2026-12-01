#!/usr/bin/env node
// Odblokowuje kod warsztatu:  docker compose run --rm odblokuj HASŁO
// (albo, jeśli masz Node.js:  node odblokuj.js HASŁO)
const fs = require("fs"), path = require("path"), zlib = require("zlib"), crypto = require("crypto");
const password = (process.argv[2] || "").trim().toUpperCase();
if (!password) { console.error("Podaj hasło:  docker compose run --rm odblokuj HASŁO"); process.exit(1); }
const dir = __dirname;
const buf = fs.readFileSync(path.join(dir, "mentormatch.enc"));
const salt = buf.subarray(5, 21), iv = buf.subarray(21, 33), tag = buf.subarray(33, 49), data = buf.subarray(49);
let bundle;
try {
  const key = crypto.scryptSync(password, salt, 32, { N: 2 ** 15, r: 8, p: 1, maxmem: 64 * 1024 * 1024 });
  const d = crypto.createDecipheriv("aes-256-gcm", key, iv);
  d.setAuthTag(tag);
  bundle = JSON.parse(zlib.gunzipSync(Buffer.concat([d.update(data), d.final()])).toString("utf8"));
} catch (e) {
  console.error("❌ Złe hasło. Sprawdź, czy przepisałaś je dokładnie (z myślnikami).");
  process.exit(1);
}
for (const [rel, b64] of Object.entries(bundle)) {
  const p = path.join(dir, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, Buffer.from(b64, "base64"));
}
console.log("✅ Kod odblokowany (" + Object.keys(bundle).length + " plików).");
console.log("   Teraz uruchom:  docker compose up --build");
console.log("   i otwórz:       http://localhost:3000");
