import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const outputDirectory = path.resolve("src/assets/occasions");
const allowed = new Set(["nikah", "walima", "aqiqah", "corporate"]);
const variants = [
  { width: 320, height: 240, budget: 16 * 1024 },
  { width: 640, height: 480, budget: 44 * 1024 },
  { width: 1280, height: 960, budget: 120 * 1024 },
];
const inputs = process.argv.slice(2);
if (!inputs.length)
  throw new Error(
    "Usage: node scripts/optimize-occasion-images.mjs nikah=<source.png> walima=<source.png> aqiqah=<source.png> corporate=<source.png>",
  );
await mkdir(outputDirectory, { recursive: true });
const manifestPath = path.join(outputDirectory, "manifest.json");
let manifest = { purpose: "AI-generated illustrative event imagery", images: {} };
try {
  manifest = JSON.parse(await readFile(manifestPath, "utf8"));
} catch {
  /* First export. */
}
for (const input of inputs) {
  const divider = input.indexOf("=");
  const kind = input.slice(0, divider);
  const source = input.slice(divider + 1);
  if (divider < 1 || !allowed.has(kind))
    throw new Error("Use an occasion name and source file path.");
  manifest.images[kind] = [];
  for (const variant of variants) {
    let buffer;
    let quality = 70;
    for (const candidate of [70, 66, 62, 58, 54, 50, 46, 42]) {
      quality = candidate;
      buffer = await sharp(source)
        .rotate()
        .resize(variant.width, variant.height, {
          fit: "cover",
          position: "centre",
          withoutEnlargement: true,
        })
        .webp({ quality, effort: 6 })
        .toBuffer();
      if (buffer.length <= variant.budget) break;
    }
    if (buffer.length > variant.budget)
      throw new Error(`${kind} ${variant.width}px exceeds its image budget.`);
    const filename = `${kind}-${variant.width}.webp`;
    await writeFile(path.join(outputDirectory, filename), buffer);
    manifest.images[kind].push({
      file: filename,
      width: variant.width,
      height: variant.height,
      bytes: buffer.length,
      quality,
    });
    console.log(
      `${filename}: ${(buffer.length / 1024).toFixed(1)} KiB (${variant.width}x${variant.height}, q${quality})`,
    );
  }
}
await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
