// Script to copy POSTS.json to output directory
import * as fs from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function copyPosts() {
  const src = path.resolve(__dirname, 'POSTS.json');
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  const candidates = [envDir, '/output', './out'];
  for (const dir of candidates) {
    if (!dir) continue;
    try {
      const destDir = path.resolve(dir);
      fs.mkdirSync(destDir, { recursive: true });
      const dest = path.join(destDir, 'POSTS.json');
      fs.copyFileSync(src, dest);
      return;
    } catch (e) {
      // try next
    }
  }
}

copyPosts();
process.exit(0);
