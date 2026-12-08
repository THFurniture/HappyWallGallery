import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const publicDir = path.join(root, "public");
const sourcesDir = path.join(root, "assets", "image-sources");
const artDir = path.join(sourcesDir, "ART");
const ogDir = path.join(root, "public", "og");
const maxBytes = 150 * 1024;
const targetBytes = 145 * 1024;
const imageExtensions = new Set([".jpg", ".jpeg", ".png"]);

sharp.cache(false);

const ogSources = [
  ["home.jpg", "ART/RONAN ART/ronan-blue-gold-wave-full.webp"],
  ["artists.jpg", "ART/NOEMI ART/noemi-coastal-posts-full.webp"],
  ["inspired.jpg", "ART/MARZI ART/marzi-gold-botanical-canopy.webp"],
  ["contact.jpg", "ART/NOEMI ART/noemi-panoramic-gold-horizon.webp"],
  ["artist-marzi.jpg", "ART/MARZI ART/marzi-gold-floral-study.webp"],
  ["artist-naser.jpg", "ART/NASER ART/naser-blue-glass-panel-suite.webp"],
  ["artist-noemi.jpg", "ART/NOEMI ART/noemi-gold-mineral-bloom.webp"],
  ["artist-ronan.jpg", "ART/RONAN ART/ronan-aqua-storm-break-full.webp"],
];

const standaloneImages = [["logos/logo.png", "logos/logo.webp"]];

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const fullPath = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(fullPath) : fullPath;
    }),
  );

  return files.flat();
}

async function fileSize(file) {
  return (await fs.stat(file)).size;
}

async function encodeWebp(input, output, { width, height, fit, background } = {}) {
  const metadata = await sharp(input).metadata();
  const sourceMax = Math.max(metadata.width ?? 1200, metadata.height ?? 1200);
  const maxDimensions = [1600, 1400, 1200, 1000, 850, 700, 560, 420].filter((size) => size <= sourceMax);
  const presets = (width && height)
    ? [74, 66, 58, 50, 42, 34, 28].map((quality) => ({ quality }))
    : maxDimensions.flatMap((maxDimension) =>
        [76, 66, 56, 46, 36, 28].map((quality) => ({ maxDimension, quality })),
      );

  for (const preset of presets) {
    let pipeline = sharp(input, { failOn: "none" }).rotate();

    if (width && height) {
      pipeline = pipeline.resize({ width, height, fit, background });
    } else {
      pipeline = pipeline.resize({
        width: preset.maxDimension,
        height: preset.maxDimension,
        fit: "inside",
        withoutEnlargement: true,
      });
    }

    const buffer = await pipeline.webp({ quality: preset.quality, effort: 4 }).toBuffer();

    if (buffer.length <= targetBytes) {
      await fs.writeFile(output, buffer);
      return buffer.length;
    }
  }

  const fallback = await sharp(input, { failOn: "none" })
    .rotate()
    .resize(width ? { width, height, fit, background } : { width: 360, height: 360, fit: "inside" })
    .webp({ quality: 20, effort: 4 })
    .toBuffer();

  await fs.writeFile(output, fallback);
  return fallback.length;
}

async function encodeJpeg(input, output, { width, height, fit } = {}) {
  for (const quality of [82, 76, 70, 64, 58, 52, 46, 40, 34]) {
    const buffer = await sharp(input, { failOn: "none" })
      .rotate()
      .resize({ width, height, fit })
      .jpeg({ quality, mozjpeg: true })
      .toBuffer();

    if (buffer.length <= targetBytes) {
      await fs.writeFile(output, buffer);
      return buffer.length;
    }
  }

  const fallback = await sharp(input, { failOn: "none" })
    .rotate()
    .resize({ width, height, fit })
    .jpeg({ quality: 30, mozjpeg: true })
    .toBuffer();

  await fs.writeFile(output, fallback);
  return fallback.length;
}

async function optimizeArtImages() {
  const files = (await walk(artDir)).filter((file) => imageExtensions.has(path.extname(file).toLowerCase()));
  const results = [];

  for (const input of files) {
    const relativeOutput = path.relative(sourcesDir, input).replace(/\.(jpe?g|png)$/i, ".webp");
    const output = path.join(publicDir, relativeOutput);
    await fs.mkdir(path.dirname(output), { recursive: true });
    const before = await fileSize(input);
    const after = await encodeWebp(input, output);

    if (after > maxBytes) {
      throw new Error(`${path.relative(root, output)} is ${(after / 1024).toFixed(1)} KB`);
    }

    results.push({ input, output, before, after });
    console.log(`${results.length}/${files.length} ${path.relative(root, output)} ${(after / 1024).toFixed(1)} KB`);
  }

  return results;
}

async function buildOgImages() {
  await fs.mkdir(ogDir, { recursive: true });
  const results = [];

  for (const [name, source] of ogSources) {
    const input = path.join(root, "public", source);
    const output = path.join(ogDir, name);
    const after = await encodeJpeg(input, output, {
      width: 1200,
      height: 630,
      fit: "cover",
    });

    if (after > maxBytes) {
      throw new Error(`${path.relative(root, output)} is ${(after / 1024).toFixed(1)} KB`);
    }

    results.push({ output, after });
  }

  return results;
}

async function optimizeStandaloneImages() {
  const results = [];

  for (const [inputName, outputName] of standaloneImages) {
    const input = path.join(sourcesDir, inputName);
    const output = path.join(publicDir, outputName);
    await fs.mkdir(path.dirname(output), { recursive: true });
    const after = await encodeWebp(input, output);

    if (after > maxBytes) {
      throw new Error(`${path.relative(root, output)} is ${(after / 1024).toFixed(1)} KB`);
    }

    results.push({ output, after });
  }

  return results;
}

const artResults = await optimizeArtImages();
const ogResults = await buildOgImages();
const standaloneResults = await optimizeStandaloneImages();
const largest = [
  ...artResults.map(({ output, after }) => ({ file: output, bytes: after })),
  ...ogResults.map(({ output, after }) => ({ file: output, bytes: after })),
  ...standaloneResults.map(({ output, after }) => ({ file: output, bytes: after })),
]
  .sort((a, b) => b.bytes - a.bytes)
  .slice(0, 10);

console.log(
  `Optimized ${artResults.length} ART images, created ${ogResults.length} OG images, and optimized ${standaloneResults.length} standalone image.`,
);
console.log("Largest outputs:");
for (const item of largest) {
  console.log(`${path.relative(root, item.file)} ${(item.bytes / 1024).toFixed(1)} KB`);
}
