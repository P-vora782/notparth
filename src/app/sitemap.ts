import type { MetadataRoute } from "next";
import { getEssays } from "@/lib/content";
import { HOME_UPDATED, absoluteUrl, essayUrl, isoDate } from "@/lib/site";

// Same as the essays pages, so new Substack essays show up.
export const revalidate = 86400;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const essays = await getEssays();
  const newest = essays[0] ? isoDate(essays[0].date) : undefined;

  return [
    { url: absoluteUrl("/"), lastModified: HOME_UPDATED },
    { url: absoluteUrl("/essays"), lastModified: newest ?? HOME_UPDATED },
    ...essays.map((essay) => ({
      url: essayUrl(essay.slug),
      lastModified: isoDate(essay.date),
    })),
    { url: absoluteUrl("/about"), lastModified: "2026-12-22" },
    { url: absoluteUrl("/ios-app-marketing"), lastModified: "2026-12-22" },
    { url: absoluteUrl("/guides/threads-app-marketing"), lastModified: "2026-12-22" },
    { url: absoluteUrl("/case-studies/threads-app-growth"), lastModified: "2026-12-22" },
    { url: absoluteUrl("/contact") },
    { url: absoluteUrl("/call") },
  ];
}
