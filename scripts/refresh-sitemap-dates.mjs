import { execFileSync } from "node:child_process";
import { writeFileSync } from "node:fs";

// Run in a full Git checkout after committing edits to the tracked page/data sources.
const git = (...args) => execFileSync("git", args, { encoding: "utf8" }).trim();
if (git("rev-parse", "--is-shallow-repository") !== "false") {
  throw new Error("Sitemap date snapshots require full Git history.");
}
const page = (route) => `src/app${route}/page.tsx`;
const sources = {
  "/": [page(""), "src/components/home"],
  "/fleet": [page("/fleet"), "src/data/fleet.json"],
  "/fuel-prices-pakistan": [page("/fuel-prices-pakistan")],
  "/areas": [page("/areas"), "src/data/serviceAreas.json"],
  "/blog": [page("/blog")],
  "/about": [page("/about")],
  "/contact": [page("/contact")],
  "/faq": [page("/faq")],
  "/gallery": [page("/gallery")],
  "/sitemap": [page("/sitemap")],
  "/privacy-policy": [page("/privacy-policy")],
  "/services": [page("/services")],
  "/services/airport-transfer": [page("/services/airport-transfer")],
  "/services/wedding-cars": [page("/services/wedding-cars")],
  "/services/corporate-rentals": [page("/services/corporate-rentals")],
  "/tours": [page("/tours"), "src/data/tours.json"],
  "/fleet/*": [page("/fleet/[slug]"), "src/data/fleet.json"],
  "/tours/*": [page("/tours/[slug]"), "src/data/tours.json"],
  "/areas/*": [page("/areas/[slug]"), "src/data/serviceAreas.json"],
};
const dates = Object.fromEntries(Object.entries(sources).map(([route, paths]) => {
  const date = git("--literal-pathspecs", "log", "-1", "--format=%cs", "--", ...paths);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`No tracked date for ${route}`);
  return [route, date];
}));
writeFileSync("src/data/sitemapDates.json", JSON.stringify(dates, null, 2) + "\n");
