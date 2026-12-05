import Link from "next/link";
import { getEssays } from "@/lib/content";
import { essaysLd, jsonLdString, pageMetadata } from "@/lib/site";

export const metadata = {
  title: "Essays — Parth",
  description: "Longer thoughts on crypto, markets, the internet, and life.",
  ...pageMetadata({
    title: "Essays — Parth",
    description: "Longer thoughts on crypto, markets, the internet, and life.",
    path: "/essays",
  }),
};

export const revalidate = 86400;

export default async function EssaysPage() {
  const essays = await getEssays();

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(essaysLd(essays)) }}
      />
      <Link
        href="/"
        className="text-sm text-muted hover:text-foreground transition-colors mb-8 inline-block"
      >
        &larr; parth
      </Link>

      <h1 className="text-3xl font-semibold tracking-tight mb-2">
        essays
      </h1>
      <p className="text-muted mb-12">
        longer thoughts on crypto, markets, the internet, and life.
      </p>

      <div className="flex flex-col">
        {essays.map((essay) => (
          <Link
            key={essay.slug}
            href={`/essays/${essay.slug}`}
            className="group block py-6 border-b border-border first:pt-0 last:border-0 -mx-4 px-4 rounded-lg hover:bg-foreground/[0.03] transition-colors"
          >
            <article>
              <time className="text-xs text-muted uppercase tracking-wider">
                {new Date(essay.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              <h2 className="text-xl font-semibold mt-2 group-hover:opacity-70 transition-opacity">
                {essay.title}
              </h2>
              <p className="text-muted mt-1.5 text-[0.9375rem] line-clamp-2">
                {essay.description}
              </p>
            </article>
          </Link>
        ))}
      </div>

      {essays.length === 0 && (
        <p className="text-muted">no essays yet. check back soon.</p>
      )}
    </div>
  );
}
