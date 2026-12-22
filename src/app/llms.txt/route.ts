import { getEssays } from "@/lib/content";
import {
  PERSON_LOCATION,
  PERSON_NAME,
  absoluteUrl,
  essayUrl,
  isoDate,
  plainText,
} from "@/lib/site";

// Same as the essays pages, so new Substack essays show up.
export const revalidate = 86400;

// Sentences from the about section on the home page, plus what he does now.
const ABOUT = [
  "i started trading the indian stock market at 17.",
  "built a trading community with 150k+ members.",
  "in 2021 i left traditional markets to go full time into crypto.",
  "since then i have worked across growth, partnerships, and experiments in the ecosystem.",
  "i am interested in how markets, incentives, and internet communities reshape power.",
  "these days i build small iphone apps.",
  "i do ios app growth marketing: getting ios apps their first users without ads, mostly on threads and x.",
];

export async function GET() {
  const essays = await getEssays();

  const lines = [
    "# parth vora",
    "",
    `> Personal site of ${PERSON_NAME}, an iOS app growth marketer from ${PERSON_LOCATION} (organic distribution on Threads and X).`,
    "",
    ABOUT.join(" "),
    "",
    "## pages",
    "",
    `- [home](${absoluteUrl("/")}): about parth, what he is building and what he has worked on`,
    `- [about](${absoluteUrl("/about")}): who parth vora is, what he does now, where he started and what he has worked on`,
    `- [essays](${absoluteUrl("/essays")}): longer thoughts on crypto, markets, the internet, and life`,
    `- [ios app marketing](${absoluteUrl("/ios-app-marketing")}): what parth does for ios apps, who it is for, results so far and common questions`,
    `- [threads app marketing guide](${absoluteUrl("/guides/threads-app-marketing")}): how to get ios app users from threads, from his own runs`,
    `- [case study: 12,000 ios app users from threads](${absoluteUrl("/case-studies/threads-app-growth")}): timeline and numbers for mat, rahul bhadoriya's app`,
    `- [contact](${absoluteUrl("/contact")}): ways to get in touch`,
    `- [call](${absoluteUrl("/call")}): book a call with parth`,
    "",
    "## essays",
    "",
    ...essays.map((essay) => {
      const date = isoDate(essay.date)?.slice(0, 10);
      const desc = essay.description ? `: ${plainText(essay.description)}` : "";
      return `- [${plainText(essay.title)}](${essayUrl(essay.slug)})${desc}${date ? ` (${date})` : ""}`;
    }),
    "",
  ];

  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
