export type Proposal = {
  uuid: string;
  client: string;
  project: string;
  preparedOn: string;
  contactName: string;
  overview: string;
  investment: string;
  recurringFee: string;
  delivery: string;
  lineItems: { name: string; detail: string; price: string }[];
};

export const sampleProposalUuid =
  "7c8c50f4-4de3-4a91-96f7-72eeb8d39b10";

export const umarProposalUuid =
  "c15d5b8e-4d0b-4d42-b11a-4e9e0b8f61a4";

export const vivekProposalUuid = "d63a249e-851c-4f07-b392-6e4c81a907bd";

export const azharProposalUuid = "a9f6d2c8-73b1-4e50-9c24-8d17f0b63a95";

const proposals: Record<string, Proposal> = {
  [azharProposalUuid]: {
    uuid: azharProposalUuid,
    client: "Mr Azhar Hingun",
    project: "Company software & group accounting platform",
    preparedOn: "17 September 2026",
    contactName: "Mr Azhar Hingun",
    overview:
      "Software adapted to each company's daily operations, connected to a custom central platform for an overall view of accounting and business performance across your group.",
    investment: "Custom development fee for the central platform",
    recurringFee: "Software licences per company",
    delivery: "Phased rollout, to be agreed after discovery",
    lineItems: [
      {
        name: "Company software licences",
        detail: "Licensed variants of GACKS base software, selected and configured for each company's sector and agreed workflows.",
        price: "To be scoped per company",
      },
      {
        name: "Custom group platform",
        detail: "Bespoke development of the central accounting and analytics platform, including the agreed connections to company systems.",
        price: "Separate custom development fee",
      },
    ],
  },
  [vivekProposalUuid]: {
    uuid: vivekProposalUuid,
    client: "Vivek Gokhool",
    project: "Ecommerce store & back office",
    preparedOn: "11 September 2026",
    contactName: "Vivek Gokhool",
    overview: "A complete ecommerce storefront and practical back office to showcase your products, manage orders and accept online payments through MIPS. The ecommerce package starts at Rs 19,500, with MIPS integration at Rs 10,000 separately.",
    investment: "From Rs 29,500",
    recurringFee: "From Rs 1,000 / month",
    delivery: "Up to one month",
    lineItems: [
      {
        name: "Ecommerce website package",
        detail: "Custom responsive storefront, product catalogue, cart, checkout and included product and order management back office. Starting price; final scope agreed before work begins.",
        price: "From Rs 19,500",
      },
      {
        name: "MIPS payment integration",
        detail: "Separate one-time fee to integrate MIPS into the checkout. Provider and transaction charges are separate.",
        price: "Rs 10,000",
      },
    ],
  },
  "f2b3c6a1-8e94-4d70-a25c-619d7e4b830f": {
    uuid: "f2b3c6a1-8e94-4d70-a25c-619d7e4b830f",
    client: "Indian & Western Wear",
    project: "Clothing e-commerce website & back office",
    preparedOn: "7 September 2026",
    contactName: "+230 5762 3322",
    overview:
      "An online shop for ready-made Indian and Western wear, with a mobile-friendly storefront and a back office to manage products and orders. Target launch: before Diwali, subject to timely content and approvals.",
    investment: "Rs 19,500",
    recurringFee: "Rs 1,000 / month",
    delivery: "2–3 weeks",
    lineItems: [
      {
        name: "e-Commerce website package",
        detail: "Custom responsive storefront, product catalogue, cart, checkout and included product and order management back office.",
        price: "Rs 19,500",
      },
    ],
  },
  [sampleProposalUuid]: {
    uuid: sampleProposalUuid,
    client: "Vantellis Concierge",
    project: "Digital concierge platform",
    preparedOn: "22 August 2026",
    contactName: "Vantellis team",
    overview:
      "A refined client-facing website and a practical back office that take Vantellis from first enquiry to confirmed, paid concierge request in one connected flow.",
    investment: "Rs 29,500",
    recurringFee: "From Rs 1,700 / month",
    delivery: "2–3 weeks",
    lineItems: [
      {
        name: "e-Commerce website package",
        detail: "Responsive website, e-commerce integrations and included back office",
        price: "Rs 19,500",
      },
      {
        name: "MIPS payment integration",
        detail: "Standalone online payment integration fee",
        price: "Rs 10,000",
      },
    ],
  },
  [umarProposalUuid]: {
    uuid: umarProposalUuid,
    client: "Umar",
    project: "Clothing catalogue website & CMS",
    preparedOn: "1 September 2026",
    contactName: "Umar",
    overview:
      "A modern clothing catalogue website with a simple, tailored back office, giving Umar full control of the products shown online.",
    investment: "Rs 19,500",
    recurringFee: "Rs 1,000 / month",
    delivery: "2–3 weeks",
    lineItems: [
      {
        name: "Product catalogue website + CMS",
        detail: "Custom responsive website and tailored product-management back office. No online checkout or payment gateway.",
        price: "Rs 19,500",
      },
    ],
  },
};

export function getProposal(uuid: string) {
  return proposals[uuid];
}

export function getProposalUuids() {
  return Object.keys(proposals);
}
