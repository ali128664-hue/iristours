import { CONTENT_SIGNAL, DISCOVERY_LINKS, homepageMarkdown } from "@/lib/agent/discovery";

export const dynamic = "force-static";

export function GET() {
  return new Response(homepageMarkdown(), {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Content-Signal": CONTENT_SIGNAL,
      "Link": DISCOVERY_LINKS,
      "X-Robots-Tag": "noindex",
    },
  });
}
