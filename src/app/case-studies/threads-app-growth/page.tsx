import Link from "next/link";
import {
  PERSON_ID,
  WEBSITE_ID,
  absoluteUrl,
  breadcrumbLd,
  graph,
  jsonLdString,
  pageMetadata,
} from "@/lib/site";

const PATH = "/case-studies/threads-app-growth";
const TITLE = "Case Study: 12,000 iOS App Users From Threads — Parth Vora";
const HEADLINE = "case study: 12,000 ios app users from threads in 90 days";
const DESCRIPTION =
  "how mat, rahul bhadoriya's ios photo widget app, got 12,000 users from threads in 90 days with zero ad spend: the timeline, numbers and lessons.";
const PUBLISHED = "2026-12-22";
const UPDATED = "2026-12-22";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...pageMetadata({
    title: TITLE,
    description: DESCRIPTION,
    path: PATH,
    publishedTime: PUBLISHED,
  }),
};

const THREADS_ESSAY = "/essays/12000-users-came-from-the-platformyou";
const PAID_ESSAY = "/essays/70-of-mats-paid-users-come-from-one";
const IOS_ESSAY = "/essays/android-has-70-of-the-phones-and";

const timeline = [
  { when: "jul 12", what: "rahul posts the launch on x. 600 users, 1 paid." },
  {
    when: "jul 15",
    what: "the same app goes on threads. 1,400 users and $178 in the first 28 days.",
  },
  {
    when: "jul–aug",
    what: "after the launch spike, almost six weeks of nothing.",
  },
  { when: "mid aug", what: "it picks up again and holds." },
  {
    when: "aug 19",
    what: "around 70% of mat's paid subscribers come from threads.",
  },
  {
    when: "aug 31",
    what: "a few hundred dollars a month on subscriptions.",
  },
  {
    when: "sep 23",
    what: "the last 90 days add up to 829,760 views from 502,179 people, 12,000 users and $2,000 in revenue.",
  },
];

const sources = [
  {
    title: "12,000 users came from meta's twitter clone...",
    href: THREADS_ESSAY,
  },
  {
    title: "70% of mat's paid users come from one platform & it isn't x.",
    href: PAID_ESSAY,
  },
  {
    title: "android has 70% of the phones and 30% of the money",
    href: IOS_ESSAY,
  },
];

function pageLd() {
  const url = absoluteUrl(PATH);
  return graph(
    {
      "@type": "Article",
      "@id": `${url}#article`,
      headline: HEADLINE,
      description: DESCRIPTION,
      datePublished: PUBLISHED,
      dateModified: UPDATED,
      author: { "@id": PERSON_ID },
      publisher: { "@id": PERSON_ID },
      mainEntityOfPage: url,
      url,
      isPartOf: { "@id": WEBSITE_ID },
    },
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "Threads app growth case study", path: PATH },
    ])
  );
}

const heading =
  "text-sm font-medium text-muted uppercase tracking-widest mb-6";
const section = "mb-12 pt-6 border-t border-border";
const body = "text-[1.0625rem] leading-[1.75]";
const link =
  "underline underline-offset-2 hover:text-muted transition-colors";

export default function ThreadsAppGrowthPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(pageLd()) }}
      />
      <Link
        href="/"
        className="text-sm text-muted hover:text-foreground transition-colors mb-8 inline-block"
      >
        &larr; parth
      </Link>

      <h1 className="text-3xl font-semibold tracking-tight mb-12">
        {HEADLINE}
      </h1>

      <section className={section}>
        <h2 className={heading}>what happened?</h2>
        <div className="space-y-4">
          <p className={body}>
            <a
              href="https://matwidget.com"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              mat
            </a>{" "}
            is an ios widget app by rahul bhadoriya. it turns your photos into
            cutouts on your home screen. rahul built it, and i ran its
            distribution with him.
          </p>
          <p className={body}>
            in 90 days it got 12,000 users from threads and made $2,000, from
            one account almost nobody followed. we spent nothing on ads.
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>what was the timeline?</h2>
        <div className="space-y-3">
          {timeline.map((row) => (
            <div key={row.when} className="flex gap-4">
              <span className="w-16 shrink-0 text-sm text-muted tabular-nums pt-1">
                {row.when}
              </span>
              <span className={body}>{row.what}</span>
            </div>
          ))}
        </div>
        <p className="text-muted text-[0.9375rem] mt-6">
          all in 2026. the last three rows are dated by the essay each number
          was published in.
        </p>
      </section>

      <section className={section}>
        <h2 className={heading}>what did we do?</h2>
        <div className="space-y-4">
          <p className={body}>
            we posted into communities instead of on the profile: build in
            public, apple, art threads and stickers. 99.9% of the people who saw
            the posts{" "}
            <Link href={THREADS_ESSAY} className={link}>
              didn&apos;t follow rahul
            </Link>
            .
          </p>
          <p className={body}>
            replies were half of it. the method was to find people posting home
            screens, aesthetic setups and cutout edits, and say one relevant
            thing with a picture. rahul&apos;s top 14 replies pulled roughly 190k views and his top
            4 posts roughly 180k.
          </p>
          <p className={body}>
            almost nothing went out without an image. it was mat on a real
            phone, the numbers, or a before and after.
          </p>
          <p className={body}>
            by august it was{" "}
            <Link href={PAID_ESSAY} className={link}>
              2 to 4 posts a day, plus replies
            </Link>
            . posts went out by hand, mostly in the evening in india, when his
            audience was most active.
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>what didn&apos;t work?</h2>
        <div className="space-y-4">
          <p className={body}>
            profile posts did worst, by a wide margin. scheduling apps
            couldn&apos;t pick a community, so everything sent through them
            landed on the profile too.
          </p>
          <p className={body}>
            predictable ai copy did nothing at all. reddit gave us one post with
            about a thousand impressions and no clean way to tell if anyone
            paid.
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>what did i learn?</h2>
        <div className="space-y-4">
          <p className={body}>
            the place that gives you users may not be the place that gives you
            paying ones. x had the early signs, and if we had picked one
            platform to go all in on,{" "}
            <Link href={PAID_ESSAY} className={link}>
              it would have been x
            </Link>
            .
          </p>
          <p className={body}>
            the flat middle is where people quit. the launch spike makes it feel
            like it&apos;s working and the silence after makes it feel like it
            stopped. neither was true.
          </p>
          <p className={body}>
            one post got 95k views and it didn&apos;t build the business.
            showing up for 90 days did.
          </p>
          <p className={body}>
            nobody had to be convinced to pay. when paid switched on there was
            no discount and no launch offer, and{" "}
            <Link href={IOS_ESSAY} className={link}>
              buying it was one tap
            </Link>
            .
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>where are the numbers from?</h2>
        <p className={`${body} mb-4`}>
          from the essays i wrote while it was happening.
        </p>
        <div className="space-y-2">
          {sources.map((item) => (
            <p key={item.href} className={body}>
              <Link href={item.href} className={link}>
                {item.title}
              </Link>
            </p>
          ))}
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>where to go next</h2>
        <p className={body}>
          the method is written out in the{" "}
          <Link href="/guides/threads-app-marketing" className={link}>
            guide to threads app marketing
          </Link>
          . if you have an app of your own, this is{" "}
          <Link href="/ios-app-marketing" className={link}>
            the ios app marketing i do
          </Link>
          .
        </p>
      </section>

      <p className="text-sm text-muted pt-8 border-t border-border">
        last updated december 2026
      </p>
    </div>
  );
}
