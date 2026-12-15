// Run against a production build, e.g. node scripts/check-agent-readiness.mjs http://localhost:3000.
import assert from "node:assert/strict";
const base = new URL(process.argv[2] ?? "http://localhost:3000");
const origin = "https://iristours.net";
const cardPath = "/.well-known/mcp/server-card.json";
const get = (path, options) => fetch(new URL(path, base), options);
const canonicalPath = (url) => new URL(url).pathname;

const html = await get("/", { headers: { Accept: "text/html" } });
assert.equal(html.status, 200);
assert.match(html.headers.get("content-type") ?? "", /^text\/html/);
assert.match(html.headers.get("vary") ?? "", /\bAccept\b/i);
assert.match(html.headers.get("link") ?? "", /<\/llms\.txt>/);
const htmlText = await html.text();
const readSchema = (text) => [...text.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
  .map((match) => JSON.parse(match[1]));
const types = (nodes) => nodes.flatMap((node) => node["@type"]);
const nodes = readSchema(htmlText);
const business = nodes.find((node) => node["@id"] === origin);
assert(business && Array.isArray(business.sameAs) && business.sameAs.length >= 2);
assert(business.name && business.address && business.telephone);
for (const type of ["LocalBusiness", "WebSite", "WebPage", "FAQPage"]) assert(types(nodes).includes(type), type);
assert.equal(nodes.find((x) => x["@type"] === "WebSite").publisher["@id"], business["@id"]);
assert.equal(nodes.find((x) => x["@type"] === "WebPage").about["@id"], business["@id"]);
for (const [path, type] of [["/fleet/toyota-fortuner", "Service"], ["/blog/staff-shuttle-route-lahore", "BlogPosting"]]) {
  const response = await get(path);
  assert.equal(response.status, 200, path);
  assert(types(readSchema(await response.text())).includes(type), type);
}
console.log("JSON-LD: homepage identity and three content routes parsed");

const markdown = await get("/", { headers: { Accept: "text/markdown" } });
assert.equal(markdown.status, 200);
assert.match(markdown.headers.get("content-type") ?? "", /^text\/markdown/);
assert.match(markdown.headers.get("vary") ?? "", /\bAccept\b/i);
const markdownText = await markdown.text();
assert.match(markdownText, /^# Iris Tours/);
assert.equal(await (await get("/index.md")).text(), markdownText);
const head = await get("/", { method: "HEAD", headers: { Accept: "text/markdown" } });
assert.equal(head.status, 200);
assert.match(head.headers.get("content-type") ?? "", /^text\/markdown/);
assert.equal(await head.text(), "");
for (const accept of ["*/*", "text/markdown;q=0", "text/html;q=1, text/markdown;q=0.5"]) {
  assert.match((await get("/", { headers: { Accept: accept } })).headers.get("content-type") ?? "", /^text\/html/);
}
console.log("Markdown: GET, HEAD, equivalent direct URL, Vary and q-value fallback passed");

const robots = await get("/robots.txt");
assert.equal(robots.status, 200);
const robotsText = await robots.text();
assert.match(robotsText, /^Content-Signal: search=yes, ai-train=no$/m);
assert.match(robotsText, /Disallow: \/api\//);
const llms = await get("/llms.txt");
assert.equal(llms.status, 200);
const llmsText = await llms.text();
assert.match(llmsText, /^# Iris Tours\n\n> /);
for (const path of ["/fleet", "/services", "/contact", "/sitemap.xml", cardPath]) {
  assert(llmsText.includes(`](${origin}${path})`), path);
}

const index = await (await get("/sitemap.xml")).text();
const sitemaps = [...index.matchAll(/<sitemap>\s*<loc>([^<]+)<\/loc>\s*<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>\s*<\/sitemap>/g)];
assert.equal(sitemaps.length, 6);
let entries = 0;
for (const [, url] of sitemaps) {
  const response = await get(canonicalPath(url));
  assert.equal(response.status, 200);
  const xml = await response.text();
  const rows = [...xml.matchAll(/<url>\s*([\s\S]*?)<\/url>/g)];
  assert(rows.length);
  for (const [, row] of rows) {
    const date = row.match(/<lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod>/)?.[1];
    assert(date && Number.isFinite(Date.parse(date)), row);
  }
  entries += rows.length;
}
console.log(`robots, llms.txt and sitemap: ${entries} dated entries across ${sitemaps.length} dated groups`);

const cardResponse = await get(cardPath);
assert.equal(cardResponse.status, 200);
const card = await cardResponse.json();
assert.equal(card.transport.endpoint, `${origin}/mcp`);
assert.deepEqual(card.capabilities, { tools: {} });
assert.equal((await get("/mcp")).status, 405);
const call = (method, params, extras = {}) => get("/mcp", {
  method: "POST",
  headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream", ...extras },
  body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
});
const initialized = await (await call("initialize", {
  protocolVersion: "2025-11-25", capabilities: {}, clientInfo: { name: "iris-check", version: "1" },
})).json();
assert.equal(initialized.result.protocolVersion, "2025-11-25");
const listing = await (await call("tools/list", {})).json();
assert.deepEqual(listing.result.tools, card.tools);
for (const tool of listing.result.tools) {
  assert.equal(tool.annotations.readOnlyHint, true);
  const result = await (await call("tools/call", { name: tool.name, arguments: {} })).json();
  assert(result.result.content[0].text.includes(origin));
}
const bad = await (await call("tools/call", { name: listing.result.tools[0].name, arguments: { extra: true } })).json();
assert.equal(bad.error.code, -32602);
assert.equal((await call("tools/list", {}, { Origin: "https://example.invalid" })).status, 403);
console.log("MCP: card, initialize, list, both read-only calls, validation and origin check passed");
