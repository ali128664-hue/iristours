import { SITE_URL } from "@/lib/site";

export const CONTENT_SIGNAL = "search=yes, ai-train=no";
export const DISCOVERY_LINKS = [
  '</llms.txt>; rel="describedby"; type="text/plain"',
  '</index.md>; rel="alternate"; type="text/markdown"',
  '</.well-known/mcp/server-card.json>; rel="service-desc"; type="application/json"',
].join(", ");

export const KEY_PAGES = [
  ["Home", "/", "Overview of car rental, trips and booking enquiries."],
  ["Cars and rates", "/fleet", "Browse the fleet and published rental rates."],
  ["Car rental services", "/services", "Overview of chauffeur-driven rental services."],
  ["Airport transfers", "/services/airport-transfer", "Airport pickup and drop-off enquiries."],
  ["Wedding cars", "/services/wedding-cars", "Wedding transport and guest travel."],
  ["Corporate rentals", "/services/corporate-rentals", "Transport for businesses and staff."],
  ["Tours", "/tours", "Explore northern Pakistan tour options."],
  ["Service areas", "/areas", "Cities and neighborhoods served."],
  ["Travel guides", "/blog", "Car rental and trip planning guides."],
  ["Pakistan fuel prices", "/fuel-prices-pakistan", "Published fuel-price tracker and trip calculator."],
  ["About Iris Tours", "/about", "Company information."],
  ["Frequently asked questions", "/faq", "General rental and booking questions."],
  ["Contact Iris Tours", "/contact", "Official contact channels for quotes and availability."],
  ["XML sitemap", "/sitemap.xml", "Search-engine sitemap index."],
] as const;

export const keyPageLinks = () => KEY_PAGES.map(
  ([title, path, summary]) => `- [${title}](${SITE_URL}${path}) — ${summary}`
).join("\n");

export function homepageMarkdown(): string {
  return `# Iris Tours — Car rental in Lahore

> Iris Tours provides chauffeur-driven car rental and transport for airport transfers, weddings, corporate travel and outstation trips in Pakistan.

Compare cars and published rates on the fleet pages. Confirm availability and the final quote with Iris Tours; reading this page does not reserve a vehicle.

## Key pages
${keyPageLinks()}

## Agent resources
- [Site directory](${SITE_URL}/llms.txt)
- [Read-only MCP server card](${SITE_URL}/.well-known/mcp/server-card.json)
`;
}
