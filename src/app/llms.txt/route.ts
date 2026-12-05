import { getEssays } from "@/lib/content";
import {
  HOME_DESCRIPTION,
  PERSON_LOCATION,
  PERSON_NAME,
  absoluteUrl,
  essayUrl,
  isoDate,
  plainText,
} from "@/lib/site";

// Same as the essays pages, so new Substack essays show up.
export const revalidate = 86400;

// Sentences from the about section on the home page.
const ABOUT = [
  "i started trading the indian stock market at 17.",
  "built a trading community with 150k+ members.",
  "in 2021 i left traditional markets to go full time into crypto.",
  "since then i have worked across growth, partnerships, and experiments in the ecosystem.",
  "i am interested in how markets, incentives, and internet communities reshape power.",
  "these days i build small iphone apps.",
];

export async function GET() {
  const essays = await getEssays();

  const lines = [
    "# parth vora",
    "",
    `> Personal site of ${PERSON_NAME}, ${PERSON_LOCATION}: ${HOME_DESCRIPTION}`,
    "",
    ABOUT.join(" "),
    "",
    "## pages",
    "",
    `- [home](${absoluteUrl("/")}): about parth, what he is building and what he has worked on`,
    `- [about](${absoluteUrl("/about")}): who parth vora is, what he does now, where he started and what he has worked on`,
    `- [essays](${absoluteUrl("/essays")}): longer thoughts on crypto, markets, the internet, and life`,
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
