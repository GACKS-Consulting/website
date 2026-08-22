export type Proposal = {
  uuid: string;
  client: string;
  project: string;
  preparedOn: string;
  validUntil: string;
  contactName: string;
  overview: string;
  investment: string;
  recurringFee: string;
  delivery: string;
  lineItems: { name: string; detail: string; price: string }[];
};

export const sampleProposalUuid =
  "7c8c50f4-4de3-4a91-96f7-72eeb8d39b10";

const proposals: Record<string, Proposal> = {
  [sampleProposalUuid]: {
    uuid: sampleProposalUuid,
    client: "Vantellis Concierge",
    project: "Digital concierge platform",
    preparedOn: "22 August 2026",
    validUntil: "5 September 2026",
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
};

export function getProposal(uuid: string) {
  return proposals[uuid];
}

export function getProposalUuids() {
  return Object.keys(proposals);
}
