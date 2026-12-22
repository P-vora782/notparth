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

const TITLE = "About Parth Vora";
const DESCRIPTION =
  "who parth vora is: an ios app growth marketer from ahmedabad, india. what he does now, where he started and what he has worked on.";
const UPDATED = "2026-12-22";

export const metadata = {
  title: TITLE,
  description: DESCRIPTION,
  ...pageMetadata({ title: TITLE, description: DESCRIPTION, path: "/about" }),
};

// Each answer is shown on the page and mirrored word for word in the FAQ markup.
const faq = [
  {
    q: "who is parth vora?",
    a: "i'm parth vora, an ios app growth marketer and builder from ahmedabad, india. i do ios app growth marketing, mostly on threads and x, and build small ios apps of my own. since 2021 i have worked in crypto across growth, partnerships and experiments.",
  },
  {
    q: "what does parth do now?",
    a: "i'm building kept, an iphone app with dose reminders for glp-1s and peptides, and its calculator site keptcalc.com. my first iphone app, backstory, a daily photo journal, has been on the app store since november 2026. i also run distribution for other people's apps.",
  },
  {
    q: "where did parth start?",
    a: "i was born and raised in ahmedabad. i started earning at 16, learning the stock markets first and then marketing and sales. i started trading the indian stock market at 17 and built a trading community with 150k+ members. i finished a btech in 2023.",
  },
  {
    q: "what is parth known for?",
    a: "ios app marketing without ads: getting ios apps their first users. with rahul bhadoriya i ran distribution for mat, his photo widget app, which got 12,000 users from threads in 90 days with zero ad spend. i also run six threads accounts from india that have crossed 1m impressions.",
  },
];

const work = [
  { when: "2026", what: "kept, backstory, keptcalc.com, yolo, ahmedabad.wiki" },
  { when: "2025–26", what: "wedefin, growth consultant" },
  { when: "2025", what: "asgardfi, growth associate. rookie fund, a memecoin trading fund" },
  { when: "2024", what: "interswap, marketing associate" },
  { when: "2023", what: "lumos labs, social media associate" },
  { when: "2022–23", what: "blockverse, growth and sales. handshake, a partnership tool for web3 brands" },
  { when: "2021", what: "left traditional markets to go full time into crypto" },
];

const writing = [
  {
    title: "12,000 users came from meta's twitter clone...",
    href: "/essays/12000-users-came-from-the-platformyou",
  },
  {
    title: "70% of mat's paid users come from one platform & it isn't x.",
    href: "/essays/70-of-mats-paid-users-come-from-one",
  },
  {
    title: "one agent is a slot machine",
    href: "/essays/one-agent-is-a-slot-machine",
  },
];

function aboutLd() {
  const url = absoluteUrl("/about");
  return graph(
    {
      "@type": "AboutPage",
      "@id": `${url}#page`,
      url,
      name: TITLE,
      description: DESCRIPTION,
      dateModified: UPDATED,
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": PERSON_ID },
      mainEntity: { "@id": PERSON_ID },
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
      { name: "About", path: "/about" },
    ])
  );
}

const heading =
  "text-sm font-medium text-muted uppercase tracking-widest mb-6";
const section = "mb-12 pt-6 border-t border-border";
const link =
  "underline underline-offset-2 hover:text-muted transition-colors";

export default function AboutPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(aboutLd()) }}
      />
      <Link
        href="/"
        className="text-sm text-muted hover:text-foreground transition-colors mb-8 inline-block"
      >
        &larr; parth
      </Link>

      <h1 className="text-3xl font-semibold tracking-tight mb-12">about</h1>

      {faq.map((item) => (
        <section key={item.q} className={section}>
          <h2 className={heading}>{item.q}</h2>
          <p className="text-[1.0625rem] leading-[1.75]">{item.a}</p>
        </section>
      ))}

      <section className={section}>
        <h2 className={heading}>what has parth worked on?</h2>
        <div className="space-y-3">
          {work.map((row) => (
            <div key={row.when} className="flex gap-4">
              <span className="w-16 shrink-0 text-sm text-muted tabular-nums pt-1">
                {row.when}
              </span>
              <span className="text-[1.0625rem] leading-[1.75]">
                {row.what}
              </span>
            </div>
          ))}
        </div>
        <p className="text-muted text-[0.9375rem] mt-6">
          the details are on the{" "}
          <Link href="/" className={link}>
            home page
          </Link>
          .
        </p>
      </section>

      <section className={section}>
        <h2 className={heading}>what does parth write about?</h2>
        <p className="text-[1.0625rem] leading-[1.75] mb-4">
          distribution, threads, ai agents, and what i learn while building.
        </p>
        <div className="space-y-2">
          {writing.map((item) => (
            <p key={item.href} className="text-[1.0625rem] leading-[1.75]">
              <Link href={item.href} className={link}>
                {item.title}
              </Link>
            </p>
          ))}
        </div>
        <p className="text-muted text-[0.9375rem] mt-6">
          <Link href="/essays" className={link}>
            all essays
          </Link>
          {" "}&middot;{" "}
          <Link href="/guides/threads-app-marketing" className={link}>
            guide to threads app marketing
          </Link>
          {" "}&middot;{" "}
          <Link href="/case-studies/threads-app-growth" className={link}>
            mat case study
          </Link>
          {" "}&middot;{" "}
          <Link href="/ios-app-marketing" className={link}>
            ios app marketing
          </Link>
        </p>
      </section>

      <section className={section}>
        <h2 className={heading}>where to find parth</h2>
        <p className="text-[1.0625rem] leading-[1.75]">
          <a
            href="https://x.com/parthvora"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            x
          </a>
          ,{" "}
          <a
            href="https://t.me/parthvora"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            telegram
          </a>
          ,{" "}
          <a
            href="https://0xparthvora.substack.com"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            substack
          </a>
          , or the{" "}
          <Link href="/contact" className={link}>
            contact page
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
