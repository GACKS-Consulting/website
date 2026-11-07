export type Faq = { question: string; answer: string };

// No prices here: every project gets a fixed quote instead.
export const homeFaq: Faq[] = [
  {
    question: "How much does a website cost?",
    answer:
      "It depends on what you need: the number of pages, an online store, payments and integrations. Tell us about your project and we send a fixed quote in rupees before any work begins, with hosting and care priced alongside it.",
  },
  {
    question: "How long does it take?",
    answer:
      "Most websites launch in two to three weeks once we have your content. Custom software is planned in phases, and each phase has its own timeline agreed up front.",
  },
  {
    question: "Do you host and maintain it?",
    answer:
      "Yes. We host, update and look after what we build, and you can reach us on WhatsApp when something needs changing.",
  },
  {
    question: "Can I accept online payments?",
    answer:
      "Yes. We integrate local payment providers such as MIPS into online stores. The integration is quoted separately, and provider fees are charged by the provider.",
  },
  {
    question: "What is Asteli, and who is it for?",
    answer:
      "Asteli is our shop software: an online store, point of sale, inventory, orders, deliveries and invoicing in one system. It's built for Mauritian shops that sell both in-store and online.",
  },
  {
    question: "Do you work with larger companies?",
    answer:
      "Yes. For groups and enterprises we build custom platforms, starting with discovery, then delivering in phases with a pilot before a full rollout.",
  },
  {
    question: "Who owns the website, the software and the data?",
    answer:
      "Your website and your data are yours. Our software products, like Asteli and Reservli, stay ours: you use them as a customer and your systems connect to them through our API. Ownership for custom projects is set out in each contract.",
  },
  {
    question: "Do you work outside Mauritius?",
    answer:
      "Yes. Most of our clients are in Mauritius, and we also work remotely with businesses in the UAE and across Africa.",
  },
];
