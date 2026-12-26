export type NewsItemPart = string | { text: string; href: string };

export interface NewsItem {
  date: string;
  parts: NewsItemPart[];
}

// Most recent first.
export const news: NewsItem[] = [
  {
    date: "2026-08-21",
    parts: [
      "We brought on ",
      { text: "Fletcher Kittredge", href: "https://kittredge.com/" },
      " as fractional CEO, with a plan to write a forkable recipe for any city or state that wants to try what we're doing.",
    ],
  },
  {
    date: "2026-08-20",
    parts: [
      "We hosted another small workshop with local Maine stakeholders, focused on the site, structure, and finances of the deal.",
    ],
  },
  {
    date: "2026-08-10",
    parts: [
      "Sam Merkatz presented an initial proof of concept for the ",
      { text: "Public AI Aquaculture", href: "https://aquaculture.publicai.co" },
      " project.",
    ],
  },
  {
    date: "2026-06-25",
    parts: [
      "We hosted our first stakeholder workshop at the Roux Institute in downtown Portland. Attendees included state legislators, prominent entrepreneurs, civil society, representatives from multiple state agencies including the Maine Connectivity Authority, and Bernstein Shur and other key Maine business leaders.",
    ],
  },
  {
    date: "2026-05-01",
    parts: [
      "We visited candidate sites and reviewed financing.",
    ],
  },
  {
    date: "2026-04-14",
    parts: [
      "The Maine Legislature passed a ",
      {
        text: "data center moratorium",
        href: "https://www.maine.gov/housedems/news/legislature-sends-bill-establishing-temporary-pause-data-centers-governors-desk",
      },
      " led by Rep. Melanie Sachs, covering facilities of 20 megawatts or more. Governor Mills ",
      {
        text: "vetoed it",
        href: "https://www.maine.gov/governor/mills/news/governor-mills-announces-decision-ld-307-2026-04-24",
      },
      " on April 24, 2026.",
    ],
  },
  {
    date: "2025-12-16",
    parts: [
      "The Lewiston City Council unanimously voted down a proposed AI data center at Bates Mill after public outcry. ",
      {
        text: "Read the Press Herald's coverage",
        href: "https://www.pressherald.com/2025/12/16/lewiston-votes-down-ai-data-center-project-after-public-outcry/",
      },
      ".",
    ],
  },
];
