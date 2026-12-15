import { NextRequest, NextResponse } from "next/server";
import { CONTENT_SIGNAL, DISCOVERY_LINKS, homepageMarkdown } from "@/lib/agent/discovery";

function explicitlyPrefersMarkdown(accept: string | null): boolean {
  if (!accept) return false;
  const offers = accept.toLowerCase().split(",").map((item) => {
    const [media, ...params] = item.split(";").map((part) => part.trim());
    const quality = params.find((part) => /^q\s*=/.test(part));
    const q = quality === undefined ? 1 : Number(quality.split("=")[1]);
    return { media, q: Number.isFinite(q) && q >= 0 && q <= 1 ? q : 0 };
  });
  const quality = (media: string) => Math.max(-1, ...offers.filter((x) => x.media === media).map((x) => x.q));
  const markdown = quality("text/markdown");
  return markdown > 0 && markdown >= quality("text/html");
}

export function proxy(request: NextRequest) {
  if (["GET", "HEAD"].includes(request.method) && !request.headers.has("rsc") && explicitlyPrefersMarkdown(request.headers.get("accept"))) {
    return new NextResponse(request.method === "HEAD" ? null : homepageMarkdown(), {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Content-Signal": CONTENT_SIGNAL,
        "Link": DISCOVERY_LINKS,
        "Vary": "Accept",
        // Don't risk an edge cache giving Markdown to ordinary visitors.
        "Cache-Control": "private, no-store",
      },
    });
  }
  const response = NextResponse.next();
  response.headers.append("Vary", "Accept");
  response.headers.set("Link", DISCOVERY_LINKS);
  return response;
}

export const config = { matcher: "/" };
