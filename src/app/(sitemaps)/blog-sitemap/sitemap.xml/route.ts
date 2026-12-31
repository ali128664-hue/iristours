import { getGroup, urlsetXml, xmlResponse } from "@/lib/sitemaps";

// Regenerated every 15 minutes so scheduled blog posts appear on their date.
export const revalidate = 900;

/** /blog-sitemap/sitemap.xml */
export function GET() {
  return xmlResponse(urlsetXml(getGroup("blog").entries()));
}
