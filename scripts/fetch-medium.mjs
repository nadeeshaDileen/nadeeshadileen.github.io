import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const WRITING_TS_PATH = path.join(ROOT, "content", "writing.ts");
const OUTPUT_DIR = path.join(ROOT, "src", "lib", "generated");
const OUTPUT_PATH = path.join(OUTPUT_DIR, "medium-posts.json");
const FEED_URL = "https://medium.com/feed/@nadeeshadileen";

function decodeEntities(text) {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&nbsp;/g, " ");
}

function stripHtml(html) {
  return decodeEntities(html)
    .replace(/<figure[\s\S]*?<\/figure>/gi, " ")
    .replace(/<pre[\s\S]*?<\/pre>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeUrl(rawUrl) {
  try {
    const u = new URL(rawUrl.trim());
    u.search = "";
    u.hash = "";
    return u.toString();
  } catch {
    return rawUrl.trim();
  }
}

function getPostId(url) {
  const clean = normalizeUrl(url);
  const match = clean.match(/-([a-f0-9]{10,16})\/?$/i) || clean.match(/\/p\/([a-f0-9]{10,16})\/?$/i);
  return match ? match[1].toLowerCase() : clean.toLowerCase();
}

function extractTag(block, tagName) {
  const escaped = tagName.replace(":", "\\:");
  const re = new RegExp(`<${escaped}[^>]*>([\\s\\S]*?)<\\/${escaped}>`, "i");
  const match = block.match(re);
  return match ? decodeEntities(match[1]).trim() : "";
}

function extractCategories(block) {
  const cats = [];
  const re = /<category[^>]*>([\s\S]*?)<\/category>/gi;
  let match;
  while ((match = re.exec(block)) !== null) {
    const val = decodeEntities(match[1]).trim();
    if (val && val !== "enerative-ai") cats.push(val);
  }
  return cats;
}

function parseRssItems(xml) {
  const items = [];
  const itemRe = /<item>([\s\S]*?)<\/item>/gi;
  let match;
  while ((match = itemRe.exec(xml)) !== null) {
    const block = match[1];
    const title = extractTag(block, "title");
    const rawLink = extractTag(block, "link");
    const url = normalizeUrl(rawLink);
    const pubDateRaw = extractTag(block, "pubDate");
    const contentEncoded = extractTag(block, "content:encoded") || extractTag(block, "description");
    const plain = stripHtml(contentEncoded);
    const excerpt = plain.length > 180 ? `${plain.slice(0, 177).trimEnd()}...` : plain;
    const categories = extractCategories(block);

    let publishedAt;
    if (pubDateRaw) {
      const d = new Date(pubDateRaw);
      if (!Number.isNaN(d.getTime())) {
        publishedAt = d.toISOString();
      }
    }

    if (title && url) {
      items.push({
        id: getPostId(url),
        title,
        url,
        publishedAt,
        excerpt: excerpt || undefined,
        categories: categories.length > 0 ? categories : undefined,
      });
    }
  }
  return items;
}

async function readFallbackPosts() {
  const source = await readFile(WRITING_TS_PATH, "utf8");
  const arrayMatch = source.match(/export const fallbackPosts[\s\S]*?=\s*(\[[\s\S]*?\n\]);/);
  if (!arrayMatch) return [];

  const posts = [];
  const objRe = /\{([\s\S]*?)\}/g;
  let m;
  while ((m = objRe.exec(arrayMatch[1])) !== null) {
    const body = m[1];
    const title = body.match(/title:\s*"([^"]+)"/)?.[1];
    const url = body.match(/url:\s*"([^"]+)"/)?.[1];
    const partMatch = body.match(/partNumber:\s*(\d+)/);
    const catsMatch = body.match(/categories:\s*\[([^\]]*)\]/);
    const categories = catsMatch
      ? [...catsMatch[1].matchAll(/"([^"]+)"/g)].map((x) => x[1])
      : undefined;

    if (title && url) {
      posts.push({
        id: getPostId(url),
        partNumber: partMatch ? Number(partMatch[1]) : undefined,
        title,
        url: normalizeUrl(url),
        categories,
      });
    }
  }
  return posts;
}

async function main() {
  const fallbackPosts = await readFallbackPosts();
  let rssItems = [];
  let fetchedLive = false;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 6000);
    const res = await fetch(FEED_URL, {
      signal: controller.signal,
      headers: {
        "User-Agent": "nadeeshaDileen.github.io-build/1.0",
        Accept: "application/rss+xml, application/xml, text/xml",
      },
    });
    clearTimeout(timer);

    if (res.ok) {
      const xml = await res.text();
      rssItems = parseRssItems(xml);
      fetchedLive = rssItems.length > 0;
    } else {
      console.warn(`[fetch-medium] Feed returned HTTP ${res.status}; using fallback list.`);
    }
  } catch (err) {
    console.warn(`[fetch-medium] Could not fetch Medium feed (${err instanceof Error ? err.message : "unknown"}); using fallback list.`);
  }

  const byId = new Map();
  for (const fb of fallbackPosts) {
    byId.set(fb.id, { ...fb });
  }

  const extraPosts = [];
  for (const item of rssItems) {
    if (byId.has(item.id)) {
      const existing = byId.get(item.id);
      byId.set(item.id, {
        ...existing,
        title: item.title || existing.title,
        url: item.url || existing.url,
        publishedAt: item.publishedAt ?? existing.publishedAt,
        excerpt: item.excerpt ?? existing.excerpt,
        categories: item.categories ?? existing.categories,
      });
    } else {
      extraPosts.push(item);
    }
  }

  const seriesPosts = Array.from(byId.values());
  const payload = {
    fetchedLive,
    generatedAt: new Date().toISOString(),
    seriesPosts,
    extraPosts,
  };

  await mkdir(OUTPUT_DIR, { recursive: true });
  await writeFile(OUTPUT_PATH, JSON.stringify(payload, null, 2) + "\n", "utf8");
  console.log(
    `[fetch-medium] Wrote ${seriesPosts.length} series posts + ${extraPosts.length} additional posts (live=${fetchedLive}).`
  );
}

main();
