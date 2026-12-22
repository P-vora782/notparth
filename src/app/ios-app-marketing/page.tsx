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

const PATH = "/ios-app-marketing";
const TITLE = "iOS App Marketing — Parth Vora";
const DESCRIPTION =
  "ios app marketing by parth vora: first users for ios apps without ads, mostly on threads and x. what the work is, who it is for, and the numbers so far.";
const UPDATED = "2026-12-22";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...pageMetadata({ title: TITLE, description: DESCRIPTION, path: PATH }),
};

// Each answer is shown on the page and mirrored word for word in the FAQ markup.
const faq = [
  {
    q: "why threads over x for paid users?",
    a: "mat's launch on x brought 600 users and 1 paid. three days later the same app went on threads and brought 1,400 users and $178 in the first 28 days. x is good for finding people who will try an app, threads is where people paid for this one.",
    source: {
      title: "12,000 users came from meta's twitter clone...",
      href: "/essays/12000-users-came-from-the-platformyou",
    },
  },
  {
    q: "does it need an ad budget?",
    a: "mat didn't have one. it got 12,000 users from threads in 90 days with zero ad spend. what it took was posting and replying daily, including almost six weeks when nothing seemed to move.",
    source: {
      title: "12,000 users came from meta's twitter clone...",
      href: "/essays/12000-users-came-from-the-platformyou",
    },
  },
  {
    q: "do you need a following first?",
    a: "no. threads shows a post to the people in the community you post it to, whether or not they know you. 99.9% of the people who saw rahul's posts about mat didn't follow him.",
    source: {
      title: "12,000 users came from meta's twitter clone...",
      href: "/essays/12000-users-came-from-the-platformyou",
    },
  },
  {
    q: "why ios first?",
    a: "in 2025 the app store took roughly 70% of what people spent on apps, while google play had nearly three times the downloads. on an iphone, paying is a face scan. so you find out sooner whether anyone will pay for the thing.",
    source: {
      title: "android has 70% of the phones and 30% of the money",
      href: "/essays/android-has-70-of-the-phones-and",
    },
  },
  {
    q: "can't ai bots do this?",
    a: "not alone. a founder i know gave their threads marketing to bots and got around 600k impressions in two months. i stepped in on the same app, impressions went up 5x, and almost all the users and revenue came after that. i didn't turn the bots off, i built the rules around them.",
    source: {
      title: "most founders are letting the GPS drive them into a lake.",
      href: "/essays/most-founders-are-letting-the-gps",
    },
  },
];

function pageLd() {
  const url = absoluteUrl(PATH);
  return graph(
    {
      "@type": "WebPage",
      "@id": `${url}#page`,
      url,
      name: TITLE,
      description: DESCRIPTION,
      dateModified: UPDATED,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": `${url}#service` },
    },
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: "iOS app marketing",
      serviceType: "iOS app marketing",
      description: DESCRIPTION,
      url,
      provider: { "@id": PERSON_ID },
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
    breadcrumbLd([
      { name: "Home", path: "/" },
      { name: "iOS app marketing", path: PATH },
    ])
  );
}

const heading =
  "text-sm font-medium text-muted uppercase tracking-widest mb-6";
const section = "mb-12 pt-6 border-t border-border";
const body = "text-[1.0625rem] leading-[1.75]";
const link =
  "underline underline-offset-2 hover:text-muted transition-colors";

export default function IosAppMarketingPage() {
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
        ios app marketing
      </h1>

      <section className={section}>
        <h2 className={heading}>what do i do?</h2>
        <p className={body}>
          i&apos;m parth vora, an ios app growth marketer from ahmedabad, india.
          i get ios apps their first users without ads, mostly on threads and
          x. i do it for founders who are shipping something and keep putting
          off the getting-users part.
        </p>
      </section>

      <section className={section}>
        <h2 className={heading}>what is the work?</h2>
        <div className="space-y-4">
          <p className={body}>
            threads. posting into communities where the app&apos;s users already
            are, with an image on almost every post, and replying to people as
            much as posting.
          </p>
          <p className={body}>
            x, instagram and reddit. one idea gets repackaged for each: a post
            on x, a reel on instagram, a text post on threads, a question on
            reddit. when one of them brings money, the effort goes there. i
            wrote about{" "}
            <Link
              href="/essays/70-of-mats-paid-users-come-from-one"
              className={link}
            >
              how that played out for mat
            </Link>
            .
          </p>
          <p className={body}>
            reels. with rahul bhadoriya i run an instagram account on{" "}
            <Link
              href="/essays/making-content-is-effortless-and"
              className={link}
            >
              a workflow of agents
            </Link>{" "}
            that finds ideas, writes scripts and makes the video. one reel sent
            300 users to mat&apos;s site in 24 hours.
          </p>
          <p className={body}>
            the app itself. on one app, doubling the price, running a 24-hour
            50% off paywall and opening it up from ios 26 to ios 18 all{" "}
            <Link
              href="/essays/most-founders-are-letting-the-gps"
              className={link}
            >
              moved users and revenue
            </Link>
            . none of those are content.
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>who is it for?</h2>
        <div className="space-y-4">
          <p className={body}>
            founders with a consumer ios app who want to find out whether people
            will pay for it, without buying ads.
          </p>
          <p className={body}>
            it fits less well if the app earns from ads, or is built for india,
            indonesia, brazil or most of africa. there,{" "}
            <Link
              href="/essays/android-has-70-of-the-phones-and"
              className={link}
            >
              starting on ios is the wrong call
            </Link>
            .
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>what has it done so far?</h2>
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
            is rahul bhadoriya&apos;s ios photo widget app. i ran its
            distribution with him. it got 12,000 users from threads in 90 days,
            829,760 views and $2,000 in revenue, with zero ad spend. the whole
            run is in the{" "}
            <Link href="/case-studies/threads-app-growth" className={link}>
              case study
            </Link>
            .
          </p>
          <p className={body}>
            i also run six threads accounts from india, three of them for mat.
            they started posting in early october 2026. by late november they
            had 109 posts, about 1m views, mostly from the us, and 150 app store
            clicks, with 2 to 21 followers each. the{" "}
            <Link href="/guides/threads-app-marketing" className={link}>
              threads guide
            </Link>{" "}
            covers how they are run.
          </p>
        </div>
      </section>

      {faq.map((item) => (
        <section key={item.q} className={section}>
          <h2 className={heading}>{item.q}</h2>
          <p className={body}>{item.a}</p>
          <p className="text-muted text-[0.9375rem] mt-6">
            from{" "}
            <Link href={item.source.href} className={link}>
              {item.source.title}
            </Link>
          </p>
        </section>
      ))}

      <section className={section}>
        <h2 className={heading}>where to go next</h2>
        <p className={body}>
          <Link href="/call" className={link}>
            book a call
          </Link>
          , or read the{" "}
          <Link href="/guides/threads-app-marketing" className={link}>
            guide to threads app marketing
          </Link>{" "}
          and the{" "}
          <Link href="/case-studies/threads-app-growth" className={link}>
            mat case study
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
