# Iris Tours agent discovery

- The homepage emits a first-party business node, WebSite and WebPage alongside its existing FAQ schema. Fleet and blog markup refer to the same business identity.
- `/llms.txt` is a Markdown link directory. `/index.md` is a compact, maintained representation of the public homepage/business rather than a full HTML-to-Markdown conversion.
- GET and HEAD on `/` support explicit `Accept: text/markdown`; normal browsers continue to receive HTML. Markdown requests at the root bypass shared caching, and both variants advertise discovery links.
- The robots Content Signal expresses a preference, not access control. Search remains allowed and `/api/` remains disallowed.
- `/mcp` is stateless Streamable HTTP (2025-11-25 and 2025-06-18, JSON responses). The SEP-1649-style card is at `/.well-known/mcp/server-card.json`. No tool accepts bookings or data, checks availability, or sends messages.
- WebMCP registers the same read-only tools on supporting browsers via `document.modelContext`, with a legacy `navigator.modelContext` fallback. Unsupported browsers continue unchanged.

## Refreshing sitemap dates

Blog dates use explicit publication/update metadata, and fuel uses the notice effective date. Other URLs use checked-in Git-derived dates for the relevant page template and data. Related generated URLs share a source date where the record has no individual date. After a substantive update to one of those templates or datasets, commit it and run `node scripts/refresh-sitemap-dates.mjs` from a full checkout, then commit the refreshed snapshot. Do not replace date values with deploy time or hourly revalidation time.

## Testing

1. Run `npm run build`, `npm run typecheck`, then `npm run lint`.
2. Run the production server and `node scripts/check-agent-readiness.mjs http://localhost:3000`. Repeat on the live domain after an approved deployment to detect any host-specific response or cache behavior.
3. On a browser with WebMCP enabled, confirm the tool list and call each read-only tool.
