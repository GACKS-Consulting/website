import type { TocItem } from "@/components/blog/table-of-contents";

// Shared between the rendered article and the JSON-LD on the page, so the FAQ
// rich result can never drift from what a reader actually sees.

export const toc: TocItem[] = [
  { id: "a-different-game", label: "Ranking in Mauritius is a different game" },
  { id: "scope-your-data", label: "Why your dashboard says zero" },
  { id: "position-tracking", label: "Reading position tracking properly" },
  { id: "keyword-strategy", label: "Choosing keywords in a small market" },
  { id: "competitor-analysis", label: "Competitor analysis that means something" },
  { id: "backlinks", label: "Authority and referring domains" },
  { id: "technical-health", label: "Site health: 0 errors, 241 warnings" },
  { id: "ai-search", label: "AI search: the new zero" },
  { id: "local-signals", label: "Local signals that actually move Mauritius" },
  { id: "toolstack", label: "The tools we actually use" },
  { id: "ninety-day-plan", label: "A 90-day plan" },
  { id: "faq", label: "Frequently asked questions" },
];

export const faqs = [
  {
    question: "How long does SEO take to work in Mauritius?",
    answer:
      "Faster than in a large market, because the competition is thinner. Technical fixes and on-page work usually show movement in Google.mu within four to eight weeks. Ranking top three for a genuinely commercial term typically takes three to six months, and holding it depends on whether you keep publishing. The site in this article moved from position 78 to 24 on one keyword in a single week after a technical pass — that speed is normal here and unheard of in the UK or the US.",
  },
  {
    question: "Why does Semrush say my site has no traffic when I rank on Google?",
    answer:
      "Almost always because the dashboard is scoped to the United States. Root-domain metrics like Authority Score, Semrush Rank and Organic Traffic default to a US database, and a Mauritian business is invisible in it by definition. Switch the database to Mauritius and set up Position Tracking against google.mu before you judge anything. The site in this article shows an Authority Score of 7 and zero US organic traffic while ranking second and third on Google.mu.",
  },
  {
    question: "Do I need a .mu domain to rank in Mauritius?",
    answer:
      "No. A .mu domain is a mild positive local signal but it is nowhere near decisive, and a .com with a Mauritius-targeted Google Business Profile, local content, MUR pricing and local backlinks will outrank a neglected .mu every time. If you already have a .com with history, keep it. If you are starting fresh and only sell locally, .mu is a reasonable choice.",
  },
  {
    question: "How much does SEO cost for a Mauritian business?",
    answer:
      "Less than most people expect, because the work is smaller — you are competing against a few dozen local sites rather than a few thousand. A one-off technical audit and fix pass is the sensible starting point, followed by a monthly retainer covering content and link acquisition. We quote against the specific keyword set after looking at your position tracking, not from a package sheet.",
  },
  {
    question: "Is competitor analysis worth doing in a market this small?",
    answer:
      "It is more useful here, not less. With a handful of real competitors you can map every one of them — authority score, referring domains, backlink profile, monthly visits, which keywords they own — and find the gaps in an afternoon. In a large market that exercise is guesswork. In Mauritius it is close to a complete picture of the playing field.",
  },
  {
    question: "Should I worry about ChatGPT and Google AI Overviews yet?",
    answer:
      "Worry is the wrong word, but you should measure it. AI visibility for most Mauritian businesses is currently zero across ChatGPT, Gemini, AI Overviews and AI Mode — including well-ranking sites. That is an opportunity rather than a problem: the same things that earn citations (clear structured answers, real expertise, schema markup, being quoted elsewhere) also help classic rankings, so you are not choosing between them.",
  },
];
