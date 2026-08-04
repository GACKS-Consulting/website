import type { TocItem } from "@/components/blog/table-of-contents";

// Shared between the rendered article and the JSON-LD on the page, so the FAQ
// rich result can never drift from what a reader actually sees — Google treats
// that mismatch as a structured-data violation.

export const toc: TocItem[] = [
  { id: "the-13-dollar-test", label: "What USD 13.49 actually bought" },
  { id: "why-plumbing-decides-cost", label: "Why the plumbing decides your CPC" },
  { id: "meta-apis", label: "Pixel, CAPI, Events Manager, Marketing API" },
  { id: "events-manager-setup", label: "Setting up the dataset" },
  { id: "platform-setup", label: "WordPress, WooCommerce & PrestaShop" },
  { id: "add-to-cart", label: "Add to cart: the event that trains the algorithm" },
  { id: "event-match-quality", label: "Event match quality & deduplication" },
  { id: "leads-and-crm", label: "From add to cart to CRM" },
  { id: "reading-the-numbers", label: "Reading the numbers honestly" },
  { id: "mauritius-uae-africa", label: "Mauritius, the UAE & Africa" },
  { id: "rollout-plan", label: "A 30-day rollout plan" },
  { id: "faq", label: "Frequently asked questions" },
];

export const faqs = [
  {
    question:
      "Do I need both the Meta Pixel and the Conversions API on a WordPress site?",
    answer:
      "Yes. The Pixel runs in the browser and is blocked by ad blockers, Safari's tracking prevention and iOS privacy settings. The Conversions API sends the same events server-to-server from your host, which those blockers never see. Running both with a shared event_id lets Meta deduplicate the pair and keep whichever arrived, so you lose far fewer events than with either one alone.",
  },
  {
    question: "What is a good Event Match Quality score?",
    answer:
      "Meta scores each event 0–10 on how confidently it can match the event to a person. Below 5 is weak, 6–7 is workable, and 8+ is strong. You raise it by passing more hashed customer parameters — email, phone, first and last name, city, country, external_id, plus the fbp and fbc browser cookies. On WooCommerce and PrestaShop most of that already sits in the order object; it just has to be hashed and forwarded.",
  },
  {
    question: "How much should a business spend to test Meta Ads properly?",
    answer:
      "Budget is not the first constraint — tracking is. The dataset in this article recorded 392 clicks and 225 add-to-carts on USD 13.49 of spend because the events feeding it were clean. Once Pixel and Conversions API are both reporting and your priority events are set, USD 15–20 is enough to see whether the funnel converts; scaling spend before that just buys noise faster.",
  },
  {
    question: "What is the Meta Marketing API used for?",
    answer:
      "It is the programmatic interface to the ad account itself — creating campaigns, ad sets and creatives, adjusting budgets, and pulling reporting into your own dashboards or CRM. Events Manager and the Conversions API handle what happened on your website; the Marketing API handles what your ads do about it. Most businesses meet it through automated reporting and rules rather than by writing code themselves.",
  },
  {
    question:
      "Can you connect Meta Ads to my CRM so leads do not sit in an inbox?",
    answer:
      "Yes. Both website form submissions and Meta Lead Ads can be pushed straight into a CRM through the Marketing API or a workflow tool, with the campaign, ad set and ad name carried across as fields. Sales then works a pipeline instead of an inbox, and closed-won deals can be sent back to Meta as offline conversions so the algorithm optimises toward revenue rather than form fills.",
  },
  {
    question: "Does this work for stores in Mauritius, the UAE and Africa?",
    answer:
      "It is what we build most. Low CPMs across Mauritius, the UAE, Kenya, Nigeria and South Africa mean small budgets buy real reach, so the businesses that win are the ones whose tracking is accurate enough to learn from it. We handle multi-currency stores, Arabic and French audiences, and the WhatsApp-first follow-up habits customers in these markets expect.",
  },
];
