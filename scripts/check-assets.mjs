import { access, mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, "public");
const OUTPUT_DIR = path.join(ROOT, "src", "lib", "generated");
const OUTPUT_PATH = path.join(OUTPUT_DIR, "assets-manifest.json");

async function exists(relPath) {
  try {
    await access(path.join(PUBLIC_DIR, relPath));
    return true;
  } catch {
    return false;
  }
}

async function listProjectScreenshots() {
  const dir = path.join(PUBLIC_DIR, "projects");
  try {
    const entries = await readdir(dir, { withFileTypes: true });
    return entries
      .filter((e) => e.isFile() && /\.(png|jpe?g|webp|avif)$/i.test(e.name))
      .map((e) => `/projects/${e.name}`);
  } catch {
    return [];
  }
}

async function main() {
  const manifest = {
    hasCvPdf: await exists("cv.pdf"),
    hasPhoto: await exists("photo.jpg"),
    hasPhotoCutout: await exists("photo-cutout.png"),
    hasHeroFallback: await exists("hero-fallback.jpg"),
    projectScreenshots: await listProjectScreenshots(),
  };

  await mkdir(OUTPUT_DIR, { recursive: true });
  await writeFile(OUTPUT_PATH, JSON.stringify(manifest, null, 2) + "\n", "utf8");
  console.log("[check-assets] Assets manifest:", JSON.stringify(manifest));
}

main();
