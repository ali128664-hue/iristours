/**
 * registry.ts — every guide (published and scheduled) plus the publish rule.
 *
 * SCHEDULING: a guide goes live automatically on its `date` at 1 AM Pakistan
 * time (PUBLISH_HOUR_PK). Until then it is hidden everywhere: blog list, homepage,
 * sitemap, related links, and its own URL returns 404. Pages that list
 * guides refresh every 15 minutes, so no new deploy is needed on the day.
 */

import type { Guide } from "./types";
import part1 from "./part1";
import part2 from "./part2";
import part3 from "./part3";
import part4 from "./part4";
import part5 from "./part5";
import part6 from "./part6";
import part7 from "./part7";
import part8 from "./part8";
import part9 from "./part9";
import part10 from "./part10";
import part11 from "./part11";
import part12 from "./part12";
import part13 from "./part13";
import part14 from "./part14";
import part15 from "./part15";
import part16 from "./part16";
import part17 from "./part17";
import part18 from "./part18";
import part19 from "./part19";
import dec13Release from "./dec13-release";
import dec14Release from "./dec14-release";
import dec15Release from "./dec15-release";
import dec20Release from "./dec20-release";
import dec20NightRelease from "./dec20-night-release";
import dec21Masala from "./dec21-masala";
import dec22Release from "./dec22-release";
import dec31Release from "./dec31-release";
import jan2027a from "./jan2027-a";
import jan2027b from "./jan2027-b";
import jan2027c from "./jan2027-c";

/** Every guide, including ones scheduled for future dates */
export const ALL_GUIDES: Guide[] = [
  ...part1, ...part2, ...part3, ...part4, ...part5, ...part6, ...part7, ...part8,
  ...part9, ...part10, ...part11, ...part12, ...part13, ...part14, ...part15, ...part16, ...part17, ...part18, ...part19, ...dec13Release, ...dec14Release, ...dec15Release, ...dec20Release, ...dec20NightRelease, ...dec21Masala, ...dec22Release,
  ...dec31Release,
  ...jan2027a, ...jan2027b, ...jan2027c,
];

/** Today's date in Pakistan (UTC+5) as YYYY-MM-DD */
export function todayPK(): string {
  return new Date(Date.now() + 5 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** Guides go live at this hour, Pakistan time */
const PUBLISH_HOUR_PK = 1;

/** Latest guide date that is live now (moves to the new day at PUBLISH_HOUR_PK) */
function publishDayPK(): string {
  return new Date(Date.now() + (5 - PUBLISH_HOUR_PK) * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function isPublished(g: Pick<Guide, "date">): boolean {
  return g.date <= publishDayPK();
}

/** Published guides only (call it each time; the answer changes at 1 AM) */
export function publishedGuides(): Guide[] {
  const day = publishDayPK();
  return ALL_GUIDES.filter((g) => g.date <= day);
}

/** False for a /blog/<slug> link whose guide is still scheduled */
export function isBlogLinkLive(href: string): boolean {
  const m = href.match(/^\/blog\/([^/?#]+)/);
  if (!m) return true;
  const g = ALL_GUIDES.find((x) => x.slug === m[1]);
  return !g || isPublished(g);
}
