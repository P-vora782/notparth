import { getEssay, getEssays } from "@/lib/content";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { essayLd, isoDate, jsonLdString, pageMetadata } from "@/lib/site";

type Props = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 86400;

export async function generateStaticParams() {
  const essays = await getEssays();
  return essays.map((essay) => ({ slug: essay.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const essay = await getEssay(slug);
  if (!essay) return {};
  return {
    title: `${essay.title} — Parth`,
    description: essay.description,
    ...pageMetadata({
      title: `${essay.title} — Parth`,
      description: essay.description,
      path: `/essays/${essay.slug}`,
      publishedTime: isoDate(essay.date),
    }),
  };
}

export default async function EssayPage({ params }: Props) {
  const { slug } = await params;
  const essay = await getEssay(slug);
  if (!essay) notFound();

  return (
    <article>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(essayLd(essay)) }}
      />
      <Link
        href="/essays"
        className="text-sm text-muted hover:text-foreground transition-colors mb-8 inline-block"
      >
        &larr; essays
      </Link>

      <header className="mb-10">
        <time className="text-sm text-muted lowercase">
          {new Date(essay.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </time>
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight mt-2">
          {essay.title}
        </h1>
      </header>

      <div className="prose" dangerouslySetInnerHTML={{ __html: essay.html }} />

      <p className="text-sm text-muted mt-12 pt-8 border-t border-border">
        &larr;{" "}
        <Link
          href="/essays"
          className="underline underline-offset-2 hover:text-foreground transition-colors"
        >
          all essays
        </Link>{" "}
        &middot;{" "}
        <Link
          href="/about"
          className="underline underline-offset-2 hover:text-foreground transition-colors"
        >
          about parth
        </Link>{" "}
        &middot;{" "}
        <Link
          href="/ios-app-marketing"
          className="underline underline-offset-2 hover:text-foreground transition-colors"
        >
          ios app marketing
        </Link>
      </p>
    </article>
  );
}
