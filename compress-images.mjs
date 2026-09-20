// compress-images.mjs
import sharp from "sharp";
import { readdir, mkdir } from "fs/promises";
import path from "path";

const SRC_DIR = "./app/assets";
const OUT_DIR = "./app/assets-compressed";
const MAX_WIDTH = 2000;

// Files that are small decorative/UI elements — safe to compress harder
const LOW_PRIORITY = [
  "lashes.png",
  "heartelem.png",
  "reviewelem.png",
  "tlogo.png",
  "tlogo2.png",
  "logo.png",
];

async function run() {
  await mkdir(OUT_DIR, { recursive: true });
  const files = await readdir(SRC_DIR);

  for (const file of files) {
    if (!/\.(jpe?g|png)$/i.test(file)) continue;

    const inputPath = path.join(SRC_DIR, file);
    const outputPath = path.join(OUT_DIR, file);
    const isLowPriority = LOW_PRIORITY.includes(file);
    const quality = isLowPriority ? 70 : 85;

    const pipeline = sharp(inputPath).resize({
      width: MAX_WIDTH,
      withoutEnlargement: true,
    });

    if (/\.jpe?g$/i.test(file)) {
      await pipeline.jpeg({ quality, mozjpeg: true }).toFile(outputPath);
    } else {
      await pipeline.png({ quality }).toFile(outputPath);
    }

    console.log(`Compressed (${quality}): ${file}`);
  }
}

run();