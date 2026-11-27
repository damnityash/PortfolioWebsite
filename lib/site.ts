import { portfolio as p } from "@/lib/portfolio";

/** Public address of the site, used for canonical, sitemap and share links. */
export const siteUrl = p.siteUrl.replace(/\/+$/, "");
export const siteTitle = `${p.name} | ${p.role}`;

/** Summary cut at a word boundary, short enough for search results. */
export const siteDescription =
  p.summary.length <= 160 ? p.summary : `${p.summary.slice(0, 157).replace(/\s+\S*$/, "")}…`;
