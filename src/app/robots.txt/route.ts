import { CONTENT_SIGNAL } from "@/lib/agent/discovery";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const searchAgents = [
  "OAI-SearchBot", "ChatGPT-User", "Claude-SearchBot", "Claude-User",
  "PerplexityBot", "Perplexity-User", "Bingbot",
];

export function GET() {
  const body = [
    "User-Agent: *",
    `Content-Signal: ${CONTENT_SIGNAL}`,
    "Allow: /",
    "Disallow: /api/",
    "",
    ...searchAgents.map((agent) => `User-Agent: ${agent}`),
    "Allow: /",
    "Disallow: /api/",
    "",
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
