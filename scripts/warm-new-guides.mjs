/**
 * warm-new-guides.mjs — make a newly scheduled guide show up straight away.
 *
 * Guides go live at 1 AM Pakistan time (src/data/guides/registry.ts), but a
 * cached page is only rebuilt after someone opens it. This opens each page
 * that lists guides twice: the first visit starts the rebuild, the second
 * gets the fresh copy. Then it opens the newest guides from the sitemap.
 * Runs from .github/workflows/daily-indexing.yml. Never fails the job.
 */

const SITE = process.env.SITE_URL || "https://iristours.net";
const PAGES = ["/", "/blog", "/sitemap", "/sitemap.xml", "/blog-sitemap/sitemap.xml", "/llms.txt"];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(path) {
  try {
    const res = await fetch(SITE + path, { headers: { "User-Agent": "IrisTours-Warm/1.0" } });
    const text = await res.text();
    console.log(`${res.status} ${path}`);
    return text;
  } catch (e) {
    console.warn(`failed ${path}: ${e.message}`);
    return "";
  }
}

for (const p of PAGES) await open(p);
await wait(Number(process.env.WARM_WAIT_MS || 15000));
let xml = "";
for (const p of PAGES) {
  const text = await open(p);
  if (p.startsWith("/blog-sitemap")) xml = text;
}
const newest = [...xml.matchAll(/<loc>([^<]+\/blog\/[^<]+)<\/loc>/g)].slice(0, 3).map((m) => new URL(m[1]).pathname);
// Twice here too: a page opened before its date first answers with its old 404
for (const p of newest) await open(p);
await wait(5000);
for (const p of newest) await open(p);
console.log("Newest guide:", newest[0] || "not found");
