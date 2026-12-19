// Copies the POSTS.json post list to /output/POSTS.json or ./out/POSTS.json.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const source = path.join(__dirname, "POSTS.json");
const targets = ["/output/POSTS.json", path.join(__dirname, "out", "POSTS.json")];

let copied = false;
let lastErr: unknown = null;

for (const target of targets) {
  try {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(source, target);
    console.log(`POSTS.json disalin ke ${target}`);
    copied = true;
    break;
  } catch (err) {
    lastErr = err;
  }
}

if (!copied) {
  console.error("Gagal menyalin POSTS.json ke semua target:", lastErr);
}

process.exit(0);
