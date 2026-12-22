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

const PATH = "/guides/threads-app-marketing";
const TITLE = "Threads App Marketing: How to Get iOS Users — Parth Vora";
const HEADLINE =
  "threads app marketing: how to get ios app users from threads";
const DESCRIPTION =
  "how to get ios app users from threads without ads: communities, replies, running accounts from outside the us, what converts to paid and what didn't work.";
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
const GPS_ESSAY = "/essays/most-founders-are-letting-the-gps";

// Each answer is shown on the page and mirrored word for word in the FAQ markup.
const faq = [
  {
    q: "do you need followers to get reach on threads?",
    a: "no. you post into a community and threads shows it to people who joined that community. 99.9% of the people who saw rahul's posts about mat didn't follow him.",
    sources: [
      {
        title: "12,000 users came from meta's twitter clone...",
        href: THREADS_ESSAY,
      },
    ],
  },
  {
    q: "should ai write your threads posts?",
    a: "not on its own. when we tested predictable ai copy for mat it didn't flop, it did nothing at all. i use ai for almost everything, but i decide which caption goes on which channel and what an app has to pass before it gets posted.",
    sources: [
      {
        title: "12,000 users came from meta's twitter clone...",
        href: THREADS_ESSAY,
      },
      {
        title: "most founders are letting the GPS drive them into a lake.",
        href: GPS_ESSAY,
      },
    ],
  },
];

const numbers = [
  {
    what: "mat on rahul's account, 90 days to september 2026: 829,760 views from 502,179 people, 12,000 users, $2,000 in revenue, zero ad spend.",
  },
  {
    what: "the first 28 days of that on threads: 1,400 users and $178.",
  },
  {
    what: "my six accounts, early october to late november 2026: 109 posts, about 1m views, 150 app store clicks. 2 to 21 followers each.",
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
      { name: "Threads app marketing", path: PATH },
    ])
  );
}

const heading =
  "text-sm font-medium text-muted uppercase tracking-widest mb-6";
const section = "mb-12 pt-6 border-t border-border";
const body = "text-[1.0625rem] leading-[1.75]";
const link =
  "underline underline-offset-2 hover:text-muted transition-colors";

export default function ThreadsAppMarketingPage() {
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
        <h2 className={heading}>how do you get ios app users from threads?</h2>
        <div className="space-y-4">
          <p className={body}>
            post into communities where your users already are, put an image on
            every post, reply to people as much as you post, and keep going when
            it goes quiet.
          </p>
          <p className={body}>
            that is how{" "}
            <a
              href="https://matwidget.com"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              mat
            </a>
            , rahul bhadoriya&apos;s ios photo widget app, got{" "}
            <Link href={THREADS_ESSAY} className={link}>
              12,000 users in 90 days
            </Link>{" "}
            with zero ad spend. i ran the distribution with him. everything here
            comes from that run and from six accounts i run from india.
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>why threads?</h2>
        <div className="space-y-4">
          <p className={body}>
            on x, your reach is mostly decided by who already follows you.
            threads works the other way. the post goes to the community first,
            so{" "}
            <Link href={THREADS_ESSAY} className={link}>
              an account with 700 followers
            </Link>{" "}
            can reach half a million people in three months.
          </p>
          <p className={body}>
            the second reason is who pays. rahul posted mat&apos;s launch on x
            on july 12 and got 600 users, 1 of them paid. three days later the
            same app went on threads and got{" "}
            <Link href={THREADS_ESSAY} className={link}>
              1,400 users and $178 in 28 days
            </Link>
            . x is still where i&apos;d go for feedback. everyone there is
            building something, so they download, poke around and send you a
            feature request.
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>where should you post?</h2>
        <div className="space-y-4">
          <p className={body}>
            in communities, not on your profile. profile posts were{" "}
            <Link href={THREADS_ESSAY} className={link}>
              the worst performing thing we tried
            </Link>
            , by a wide margin.
          </p>
          <p className={body}>
            pick one community for what the product is about, one for how
            it&apos;s built, and one for what it looks like. for mat that was
            build in public, apple, art threads and stickers. stickers sounds
            odd for an app until you remember mat makes cutouts of your photos.
          </p>
          <p className={body}>
            a good post in the wrong community does worse than a bad post in the
            right one.
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>what should you post?</h2>
        <div className="space-y-4">
          <p className={body}>
            something people can see. the product on a real phone, the numbers,
            a before and after. carousels worked well for mat, with the{" "}
            <Link href={THREADS_ESSAY} className={link}>
              product on the first slide and the revenue dashboard on the second
            </Link>
            . if there is no visual, there is no post yet.
          </p>
          <p className={body}>
            write like a person. rahul&apos;s launch post opened by saying he is
            a designer with 12 years of experience and his first ios app just
            went live. it had a random capital letter and no hook formula. it
            got 138 likes.
          </p>
          <p className={body}>
            post when your people are around. rahul&apos;s audience was most
            active from 8:30 to 11:30pm ist, heaviest on sunday, saturday and
            wednesday. check your own insights for yours.
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>do replies matter?</h2>
        <div className="space-y-4">
          <p className={body}>
            as much as posts. rahul&apos;s top 14 replies pulled{" "}
            <Link href={THREADS_ESSAY} className={link}>
              roughly 190k views
            </Link>
            . his top 4 posts pulled roughly 180k.
          </p>
          <p className={body}>
            find people posting things your app belongs next to. for mat that was
            home screens, aesthetic setups and cutout edits. then say one
            relevant thing and attach the picture, without a pitch. one reply
            that said &quot;missing mat here&quot; did 13k views.
          </p>
        </div>
      </section>

      {faq.map((item) => (
        <section key={item.q} className={section}>
          <h2 className={heading}>{item.q}</h2>
          <p className={body}>{item.a}</p>
          <p className="text-muted text-[0.9375rem] mt-6">
            from{" "}
            {item.sources.map((source, i) => (
              <span key={source.href}>
                {i > 0 && " and "}
                <Link href={source.href} className={link}>
                  {source.title}
                </Link>
              </span>
            ))}
          </p>
        </section>
      ))}

      <section className={section}>
        <h2 className={heading}>
          how do you run threads accounts from outside the us?
        </h2>
        <div className="space-y-4">
          <p className={body}>
            slowly. i run six from india and their views come mostly from the
            us. i wrote the setup up{" "}
            <a
              href="https://x.com/parthvora/status/2124473946385080499"
              target="_blank"
              rel="noopener noreferrer"
              className={link}
            >
              on x
            </a>{" "}
            in november 2026, in an article called &quot;how i run 6 us threads
            accounts from india&quot;.
          </p>
          <p className={body}>
            don&apos;t open the account straight on threads. i did that once and
            it got flagged, and it still asks for a phone number. now i make a
            facebook account and use it for a day or two, then instagram for a
            couple of days, and only then threads.
          </p>
          <p className={body}>
            then warm it up for at least a month before posting. per account per
            day that is at least 20 minutes, 10 likes and 5 to 6 replies, with
            the replies written by hand. i pick posts that already have good
            views or likes. it feels slow, and it made the biggest difference.
          </p>
          <p className={body}>
            after that it is two posts a day per account. i tested formats on my
            personal account first and copied what worked. posting alone reads
            as a ugc account, so the likes and replies by hand carry on.
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>what converts to paid?</h2>
        <div className="space-y-4">
          <p className={body}>
            for mat, showing up daily did. in august 2026{" "}
            <Link href={PAID_ESSAY} className={link}>
              around 70% of its paid subscribers
            </Link>{" "}
            came from threads. it wasn&apos;t one viral moment. it was 2 to 4
            posts a day plus replies.
          </p>
          <p className={body}>
            who sees it matters more than how many. the co-founder of glam up,
            an ai beauty app, wrote that cheap ugc-style posts on faceless
            beauty pages got real reach, but the audience was largely on android
            and{" "}
            <Link href={IOS_ESSAY} className={link}>
              barely converted to subscriptions
            </Link>
            .
          </p>
          <p className={body}>
            some of it isn&apos;t content at all. for one app, doubling the
            price, a 24-hour 50% off paywall and supporting ios 18 instead of
            only ios 26{" "}
            <Link href={GPS_ESSAY} className={link}>
              all moved users and revenue
            </Link>
            .
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>what didn&apos;t work?</h2>
        <div className="space-y-4">
          <p className={body}>
            scheduling apps, for mat. you couldn&apos;t pick a community through
            them, so{" "}
            <Link href={THREADS_ESSAY} className={link}>
              everything landed on the profile
            </Link>
            . on the six accounts i do schedule the posts, and keep the replies
            manual.
          </p>
          <p className={body}>
            chasing one viral post. a post with 95k views was great and it
            didn&apos;t build the business.
          </p>
          <p className={body}>
            reddit. one post got about a thousand impressions from a global
            audience, but we couldn&apos;t tell{" "}
            <Link href={PAID_ESSAY} className={link}>
              whether any of them paid
            </Link>
            . it was useful as a probe and never became a channel.
          </p>
          <p className={body}>
            stopping early would have been the worst one. mat had a spike at
            launch, then almost six weeks of nothing, then it picked up from mid
            august and held.
          </p>
        </div>
      </section>

      <section className={section}>
        <h2 className={heading}>what numbers should you expect?</h2>
        <p className={`${body} mb-4`}>
          i can only tell you what mine were.
        </p>
        <div className="space-y-3">
          {numbers.map((row) => (
            <p key={row.what} className={body}>
              {row.what}
            </p>
          ))}
        </div>
        <p className="text-muted text-[0.9375rem] mt-6">
          the mat numbers are from{" "}
          <Link href={THREADS_ESSAY} className={link}>
            the threads essay
          </Link>
          , the six-account numbers from my x article.
        </p>
      </section>

      <section className={section}>
        <h2 className={heading}>where to go next</h2>
        <p className={body}>
          the{" "}
          <Link href="/case-studies/threads-app-growth" className={link}>
            mat case study
          </Link>{" "}
          has the full timeline. if you want help with your own app, this is{" "}
          <Link href="/ios-app-marketing" className={link}>
            the ios app marketing i do
          </Link>
          . the rest of my writing is in{" "}
          <Link href="/essays" className={link}>
            essays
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
