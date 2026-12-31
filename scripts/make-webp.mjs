import { readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.join(process.cwd(), "public/photos");
const out = path.join(dir, "webp");
await mkdir(out, { recursive: true });
const files = (await readdir(dir)).filter((f) => f.endsWith(".jpg"));
for (const file of files) {
  const stem = file.replace(/\.jpg$/, "");
  for (const w of [480, 900, 1400]) {
    await sharp(path.join(dir, file))
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(out, `${stem}-${w}.webp`));
  }
}
console.log(`webp: ${files.length} photos x 3 sizes`);
