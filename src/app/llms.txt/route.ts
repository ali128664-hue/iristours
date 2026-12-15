import fleetData from "@/data/fleet.json";
import { getPostCards } from "@/data/guides";
import { keyPageLinks } from "@/lib/agent/discovery";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

const label = (value: string) => value.replace(/[\\[\]]/g, "\\$&");

export function GET() {
  const fleet = fleetData.map((car) => `- [${label(car.name)}](${SITE_URL}/fleet/${car.slug}): ${car.seats} seats.`).join("\n");
  const guides = getPostCards().map((post) => `- [${label(post.title)}](${SITE_URL}/blog/${post.slug})`).join("\n");
  const output = `# Iris Tours

> Chauffeur-driven car rental and transport from Lahore, Pakistan, including airport transfers, weddings, corporate travel and outstation trips.

Published prices are indicative. Use the contact page to confirm quotes and availability.

## Key pages
${keyPageLinks()}

## Fleet
${fleet}

## Agent resources
- [Homepage in Markdown](${SITE_URL}/index.md)
- [Read-only MCP server card](${SITE_URL}/.well-known/mcp/server-card.json)

## Optional
${guides}
`;

  return new Response(output, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
