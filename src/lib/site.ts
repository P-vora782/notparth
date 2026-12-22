import type { Metadata } from "next";
import type { Essay } from "./content";

export const SITE_URL = "https://notparth.com";
export const SITE_NAME = "parth";
export const HOME_UPDATED = "2026-12-22";

export const PERSON_NAME = "Parth Vora";
export const PERSON_LOCATION = "Ahmedabad, India";
export const HOME_DESCRIPTION = "based in ahmedabad, building for the world.";
// For search engines and link previews; HOME_DESCRIPTION is the visible line.
export const SEARCH_TITLE = "parth vora — ios app growth marketer";
export const SEARCH_DESCRIPTION =
  "parth vora is an ios app growth marketer from ahmedabad, india. organic distribution on threads and x: 12,000 users for one app in 90 days with zero ad spend.";
export const PROFILES = [
  "https://x.com/parthvora",
  "https://www.threads.com/@notparthhhhh",
  "https://www.linkedin.com/in/vora-parth",
  "https://github.com/P-vora782",
  "https://t.me/parthvora",
  "https://0xparthvora.substack.com",
];

export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PERSON_ID = `${SITE_URL}/#person`;

type JsonLd = Record<string, unknown>;

// The root opengraph-image is not inherited once a page sets its own openGraph.
const OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${SITE_NAME} — ${HOME_DESCRIPTION}`,
};

/** Decode the HTML entities Substack leaves in titles and descriptions. */
export function plainText(text: string): string {
  return text
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&");
}

/** Canonical, Open Graph and Twitter metadata for a page other than home. */
export function pageMetadata({
  title,
  description,
  path,
  publishedTime,
}: {
  title: string;
  description?: string;
  path: string;
  publishedTime?: string;
}): Metadata {
  return {
    alternates: { canonical: path },
    openGraph: {
      ...(publishedTime
        ? { type: "article" as const, publishedTime, authors: [PERSON_NAME] }
        : { type: "website" as const }),
      siteName: SITE_NAME,
      title,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@parthvora",
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

export function absoluteUrl(path: string): string {
  return path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}

export function essayUrl(slug: string): string {
  return absoluteUrl(`/essays/${slug}`);
}

/** Essay dates may be ISO strings or Date objects (gray-matter); normalise to ISO. */
export function isoDate(date: unknown): string | undefined {
  if (!date) return undefined;
  const d = new Date(date as string);
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString();
}

export function websiteLd(): JsonLd {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: SITE_NAME,
    url: absoluteUrl("/"),
  };
}

export function personLd(): JsonLd {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: PERSON_NAME,
    url: absoluteUrl("/"),
    jobTitle: "iOS App Growth Marketer",
    description:
      "iOS app growth marketer from Ahmedabad, India, who gets iOS apps their first users through organic distribution on Threads and X.",
    knowsAbout: [
      "iOS app marketing",
      "iOS app growth",
      "Threads marketing",
      "organic app distribution",
      "UGC app marketing",
    ],
    homeLocation: { "@type": "Place", name: PERSON_LOCATION },
    sameAs: PROFILES,
  };
}

function personRef(): JsonLd {
  return { "@type": "Person", "@id": PERSON_ID, name: PERSON_NAME };
}

export function breadcrumbLd(items: { name: string; path: string }[]): JsonLd {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function graph(...nodes: JsonLd[]): JsonLd {
  return { "@context": "https://schema.org", "@graph": nodes };
}

/** Serialise JSON-LD safely for a <script> tag. */
export function jsonLdString(data: JsonLd): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function homeLd(): JsonLd {
  return graph(
    websiteLd(),
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: absoluteUrl("/"),
      name: "parth vora",
      dateModified: HOME_UPDATED,
      isPartOf: { "@id": WEBSITE_ID },
      mainEntity: { "@id": PERSON_ID },
    },
    personLd()
  );
}

export function essaysLd(essays: Essay[]): JsonLd {
  const url = absoluteUrl("/essays");
  return graph(
    {
      "@type": "CollectionPage",
      "@id": `${url}#page`,
      url,
      name: "essays",
      isPartOf: { "@id": WEBSITE_ID },
      author: personRef(),
      mainEntity: {
        "@type": "ItemList",
        itemListElement: essays.map((essay, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: essayUrl(essay.slug),
          name: plainText(essay.title),
        })),
      },
    },
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Essays", path: "/essays" },
    ])
  );
}

export function essayLd(essay: Essay): JsonLd {
  const url = essayUrl(essay.slug);
  const date = isoDate(essay.date);
  return graph(
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: plainText(essay.title),
      description: plainText(essay.description) || undefined,
      datePublished: date,
      dateModified: date,
      author: personRef(),
      publisher: personRef(),
      mainEntityOfPage: url,
      url,
      isPartOf: { "@id": WEBSITE_ID },
    },
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Essays", path: "/essays" },
      { name: plainText(essay.title), path: `/essays/${essay.slug}` },
    ])
  );
}

export function contactLd(): JsonLd {
  const url = absoluteUrl("/contact");
  return graph(
    {
      "@type": "ContactPage",
      "@id": `${url}#page`,
      url,
      name: "contact",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
    },
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Contact", path: "/contact" },
    ])
  );
}

export function callLd(): JsonLd {
  const url = absoluteUrl("/call");
  return graph(
    {
      "@type": "WebPage",
      "@id": `${url}#page`,
      url,
      name: "book a call",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
    },
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Call", path: "/call" },
    ])
  );
}
