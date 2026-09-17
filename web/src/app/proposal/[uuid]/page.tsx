import { VivekEcommerceProposal } from "@/components/proposal/vivek-ecommerce-proposal";
import { AzharGroupProposal } from "@/components/proposal/azhar-group-proposal";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProposalActions } from "@/components/proposal/proposal-actions";
import { ProposalReveal } from "@/components/proposal/proposal-reveal";
import { UmarCatalogueProposal } from "@/components/proposal/umar-catalogue-proposal";
import { ClothingShopProposal } from "@/components/proposal/clothing-shop-proposal";
import { azharProposalUuid, getProposal, getProposalUuids, umarProposalUuid, vivekProposalUuid } from "@/lib/proposals";

type PageProps = {
  params: Promise<{ uuid: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getProposalUuids().map((uuid) => ({ uuid }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { uuid } = await params;
  const proposal = getProposal(uuid);

  return {
    title: proposal ? `Proposal for ${proposal.client}` : "Proposal",
    description: proposal?.overview,
    robots: { index: false, follow: false, nocache: true },
    referrer: "no-referrer",
  };
}

const websiteScope = [
  "Custom website design aligned with the Vantellis brand",
  "Home page with company story, testimonials and contact details",
  "Services overview and individual service detail pages",
  "Responsive experience across mobile, tablet and desktop",
  "Booking / concierge request form with status-ready data capture",
  "Dedicated MIPS online payment page",
  "Website copywriting for the agreed launch pages",
  "Technical SEO setup and page metadata",
  "Google Search Console and Google Analytics setup",
];

const backOfficeScope = [
  "Booking and request management",
  "Customer profiles and history",
  "Service catalogue management",
  "Quotations and invoice records",
  "Payment tracking and request status",
  "Role-based user access",
];

const phases = [
  {
    number: "01",
    name: "Align",
    timing: "Days 1–2",
    detail: "Confirm the final scope, collect content, map the booking flow and open discussions with MIPS.",
  },
  {
    number: "02",
    name: "Design",
    timing: "Days 3–5",
    detail: "Present the visual direction and key website and dashboard screens.",
  },
  {
    number: "03",
    name: "Build",
    timing: "Days 6–10",
    detail: "Develop the approved website, back office and booking journey.",
  },
  {
    number: "04",
    name: "Core launch",
    timing: "Days 11–12",
    detail: "Test, refine and prepare the website and back office for launch.",
  },
  {
    number: "05",
    name: "MIPS",
    timing: "Week 2–3",
    detail: "Complete the payment integration after the approach is confirmed with the MIPS team.",
  },
];

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-7 space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-6 text-[#353535]">
          <span
            aria-hidden
            className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#1b46f4] text-[11px] font-bold text-white"
          >
            ✓
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <p className="font-geist text-xs font-bold tracking-[0.2em] text-[#1b46f4] uppercase">
      {number} — {children}
    </p>
  );
}

export default async function ProposalPage({ params }: PageProps) {
  const { uuid } = await params;
  const proposal = getProposal(uuid);

  if (!proposal) notFound();

  if (proposal.uuid === azharProposalUuid) {
    return <AzharGroupProposal proposal={proposal} />;
  }

  if (proposal.uuid === vivekProposalUuid) {
    return <VivekEcommerceProposal proposal={proposal} />;
  }

  if (proposal.uuid === "f2b3c6a1-8e94-4d70-a25c-619d7e4b830f") {
    return <ClothingShopProposal proposal={proposal} />;
  }

  if (proposal.uuid === umarProposalUuid) {
    return <UmarCatalogueProposal proposal={proposal} />;
  }

  return (
    <article data-proposal-page className="proposal-page overflow-hidden bg-[#f4f4f1] pt-[69px] text-[#111]">
      <section className="bg-[#111] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <p className="font-geist text-xs font-bold tracking-[0.22em] text-[#ffe733] uppercase">
            Digital proposal · {proposal.project}
          </p>
          <h1 className="mt-8 max-w-5xl font-serif text-[clamp(3.5rem,8vw,7.8rem)] leading-[0.86] tracking-[-0.04em]">
            A proposal for
            <br />
            <span className="text-[#ffe733]">Vantellis Concierge.</span>
          </h1>
          <p className="mt-10 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
            {proposal.overview}
          </p>

          <div className="proposal-summary mt-16 grid border-y border-white/15 sm:grid-cols-3">
            {[
              ["Once-off investment", proposal.investment],
              ["Ongoing", proposal.recurringFee],
              ["Delivery", proposal.delivery],
            ].map(([label, value], index) => (
              <div
                key={label}
                className={`py-6 sm:border-t-0 sm:px-7 ${index > 0 ? "border-t border-white/15 sm:border-l" : "sm:pl-0"}`}
              >
                <p className="font-geist text-xs tracking-[0.14em] text-white/45 uppercase">{label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{value}</p>
              </div>
            ))}
          </div>
        </ProposalReveal>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <SectionLabel number="01">The situation</SectionLabel>
            <h2 className="mt-5 font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl">
              What we
              <br />
              understood
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-[#555]">
            <p>
              Vantellis is building a premium concierge company. The digital experience needs to feel as considered as the service itself: modern, discreet and effortless from the first visit.
            </p>
            <p>
              Today, the opportunity is bigger than a brochure website. Enquiries, bookings, quotations, invoices and payments need one clear operational flow so the team can respond quickly without losing the personal touch.
            </p>
            <p className="font-semibold text-[#111]">
              The result should give clients confidence and give the Vantellis team control.
            </p>
          </div>
        </ProposalReveal>

      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <SectionLabel number="02">The proposal</SectionLabel>
          <div className="mt-5 grid gap-10 lg:grid-cols-2 lg:gap-24">
            <h2 className="font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl">
              One elegant
              <br />
              <span className="italic text-[#1b46f4]">connected system.</span>
            </h2>
            <div className="max-w-xl self-end space-y-5 text-lg leading-8 text-[#555]">
              <p>
                <a
                  href="https://mips.mu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1b46f4] underline decoration-[#1b46f4]/30 underline-offset-4 hover:decoration-[#1b46f4]"
                >
                  MIPS
                </a>{" "}
                is an online payments platform used by Mauritian businesses to accept payments through channels such as cards, QR and mobile money, with tools for monitoring transactions.
              </p>
              <p>
                We’ll design and build a premium website connected to a tailored operational back office, then integrate MIPS into the client payment journey.
              </p>
              <p className="border-l-2 border-[#ffe733] pl-5 text-base leading-7">
                MIPS integration requires a discussion with the MIPS team to validate the payment setup and technical approach. The website and back office can be completed in two weeks; MIPS may require a third week depending on their confirmation.
              </p>
            </div>
          </div>

          <div className="proposal-benefits mt-16 grid gap-px overflow-hidden border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Make the right first impression", "A calm, premium visual direction positions Vantellis at the level its clients expect."],
              ["02", "Turn interest into a clear request", "A structured booking form captures what the team needs before the first call."],
              ["03", "Run the work from one place", "Bookings, customers, services, quotes and invoices stay connected behind the scenes."],
              ["04", "Close the loop with payment", "MIPS gives clients a familiar, secure path to pay online when the request is confirmed."],
            ].map(([number, title, detail]) => (
              <div key={number} className="min-h-72 bg-[#f4f4f1] p-7">
                <p className="font-geist text-xs font-bold tracking-[0.2em] text-[#1b46f4]">{number}</p>
                <h3 className="mt-12 text-xl font-bold leading-6 tracking-[-0.025em]">{title}</h3>
                <p className="mt-4 text-[15px] leading-6 text-[#666]">{detail}</p>
              </div>
            ))}
          </div>
        </ProposalReveal>
      </section>

      <section className="proposal-scope px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <SectionLabel number="03">Scope</SectionLabel>
          <h2 className="mt-5 max-w-3xl font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl">
            What’s included,
            <br />
            <span className="italic">precisely.</span>
          </h2>

          <div className="proposal-scope-grid mt-14 grid gap-4 lg:grid-cols-2">
            <div className="border border-black/10 bg-white p-7 sm:p-10">
              <p className="text-xs font-bold tracking-[0.16em] text-[#1b46f4] uppercase">Client-facing website</p>
              <CheckList items={websiteScope} />
            </div>
            <div className="border border-black/10 bg-[#111] p-7 text-white sm:p-10">
              <p className="text-xs font-bold tracking-[0.16em] text-[#ffe733] uppercase">Operations back office</p>
              <ul className="mt-7 space-y-4">
                {backOfficeScope.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-6 text-white/75">
                    <span aria-hidden className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#ffe733] text-[11px] font-bold text-[#111]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="proposal-domain mt-4 border-l-4 border-[#ffe733] bg-[#111] p-7 text-white sm:flex sm:items-center sm:justify-between sm:gap-12 sm:p-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.16em] text-[#ffe733] uppercase">Domain required</p>
              <p className="mt-4 text-[15px] leading-6 text-white/70">
                A domain must be purchased for the website. GACKS can handle the purchase and technical setup on Vantellis’ behalf; the domain registration cost is paid by the client.
              </p>
            </div>
            <div className="mt-7 min-w-72 divide-y divide-white/15 border-y border-white/15 sm:mt-0">
              <div className="flex items-center justify-between gap-6 py-3">
                <div>
                  <span className="block font-geist text-sm text-white/70">vantelisconciergerie.com</span>
                  <a
                    href="https://www.namecheap.com/domains/registration/results/?domain=vantelisconciergerie.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-semibold text-[#ffe733] hover:underline"
                  >
                    View on Namecheap ↗
                  </a>
                </div>
                <span className="font-bold">US$11.28</span>
              </div>
              <div className="flex items-center justify-between gap-6 py-3">
                <div>
                  <span className="block font-geist text-sm text-white/70">vantelisconciergerie.mu</span>
                  <a
                    href="https://register.mu/cart.php?a=add&domain=register&query=vantelisconciergerie.mu"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-block text-xs font-semibold text-[#ffe733] hover:underline"
                  >
                    View on Register.mu ↗
                  </a>
                </div>
                <span className="font-bold">US$64</span>
              </div>
            </div>
          </div>
        </ProposalReveal>
      </section>

      <section className="proposal-delivery bg-[#1b46f4] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <p className="font-geist text-xs font-bold tracking-[0.2em] text-[#ffe733] uppercase">04 — Delivery</p>
          <div className="mt-5 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h2 className="font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl">
              Two weeks to build.
              <br />
              <span className="italic text-[#ffe733]">A third for MIPS, if needed.</span>
            </h2>
            <p className="max-w-md text-base leading-7 text-white/70">
              The website and back office are scheduled for completion within two weeks. Because MIPS must confirm the payment setup directly, the full payment-enabled launch may extend into week three.
            </p>
          </div>

          <div className="relative mt-16">
            <div
              aria-hidden
              className="absolute top-5 right-[10%] left-[10%] hidden h-px bg-white/30 lg:block"
            />

            <ol className="proposal-timeline grid lg:grid-cols-5 lg:gap-4">
              {phases.map((phase, index) => (
                <li
                  key={phase.number}
                  className="relative grid grid-cols-[48px_1fr] gap-4 pb-9 last:pb-0 lg:block lg:pb-0"
                >
                  {index < phases.length - 1 ? (
                    <span
                      aria-hidden
                      className="absolute top-10 bottom-0 left-[19px] w-px bg-white/30 lg:hidden"
                    />
                  ) : null}

                  <span className="relative z-10 grid size-10 place-items-center rounded-full border border-[#ffe733] bg-[#1b46f4] font-geist text-xs font-bold text-[#ffe733] lg:mx-auto">
                    {phase.number}
                  </span>

                  <div className="rounded-sm border border-white/15 bg-white/[0.07] p-5 lg:mt-7 lg:min-h-64">
                    <p className="font-geist text-xs font-bold tracking-[0.12em] text-[#ffe733] uppercase">
                      {phase.timing}
                    </p>
                    <h3 className="mt-5 text-xl font-bold tracking-[-0.025em]">
                      {phase.name}
                    </h3>
                    <p className="mt-4 text-sm leading-6 text-white/65">
                      {phase.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </ProposalReveal>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div>
            <SectionLabel number="05">Investment</SectionLabel>
            <h2 className="mt-5 font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl">
              Clear scope.
              <br />
              <span className="italic text-[#1b46f4]">Clear price.</span>
            </h2>
            <p className="mt-7 max-w-md text-base leading-7 text-[#666]">
              A 50% deposit secures the project. The remaining 50% is due on approval before launch. The monthly service begins when the website goes live.
            </p>
          </div>

          <div>
            <div className="divide-y divide-black/10 border-y border-black/10">
              {proposal.lineItems.map((item) => (
                <div key={item.name} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:gap-8">
                  <div>
                    <h3 className="font-bold tracking-[-0.02em]">{item.name}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#777]">{item.detail}</p>
                  </div>
                  <p className="text-lg font-bold sm:text-right">{item.price}</p>
                </div>
              ))}
              <div className="flex items-end justify-between gap-8 py-7">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-[#1b46f4] uppercase">Total project investment</p>
                  <p className="mt-2 text-sm text-[#777]">One-time project fee. Excludes third-party fees and VAT, if applicable.</p>
                </div>
                <p className="whitespace-nowrap text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{proposal.investment}</p>
              </div>
            </div>

            <div className="proposal-monthly-service mt-8 bg-[#1b46f4] p-6 text-white sm:p-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-[#ffe733] uppercase">One combined monthly service</p>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">
                    Hosting, SSL, backups, maintenance, minor updates and the MIPS monthly provider fee are paid together to GACKS. We handle payment to MIPS, so Vantellis receives one monthly bill rather than making two separate payments.
                  </p>
                </div>
                <a
                  href="https://mips.mu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-sm font-bold text-[#ffe733] hover:underline"
                >
                  Visit MIPS ↗
                </a>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                <div className="border border-white/15 bg-white p-5 text-[#111]">
                  <p className="text-sm font-bold">Local payment plan</p>
                  <p className="mt-3 text-xl font-bold tracking-[-0.02em]">Approx. Rs 1,700 / month</p>
                  <p className="mt-1 text-sm text-[#666]">Includes GACKS hosting and MIPS monthly fee, plus approximately 1–2% per online transaction</p>
                </div>
                <div className="border border-white/15 bg-white p-5 text-[#111]">
                  <p className="text-sm font-bold">International payment plan</p>
                  <p className="mt-3 text-xl font-bold tracking-[-0.02em]">Approx. Rs 2,500 / month</p>
                  <p className="mt-1 text-sm text-[#666]">Includes GACKS hosting and MIPS monthly fee, plus approximately 2–3% per online transaction</p>
                </div>
              </div>
              <p className="mt-5 text-xs leading-5 text-white/60">
                MIPS pricing and transaction rates are provisional and will be revalidated with MIPS at the earliest opportunity.
              </p>
            </div>
          </div>
        </ProposalReveal>
      </section>

      <section className="bg-[#111] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <p className="font-geist text-xs font-bold tracking-[0.2em] text-[#ffe733] uppercase">The next step</p>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="max-w-4xl font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl lg:text-8xl">
                Let’s make Vantellis feel
                <span className="italic text-[#ffe733]"> exceptional.</span>
              </h2>
              <p className="mt-8 max-w-2xl text-base leading-7 text-white/60">
                Approving this proposal confirms the scope and pricing. We’ll then issue the deposit invoice and book the discovery session.
              </p>
            </div>
            <ProposalActions />
          </div>

          <div className="mt-20 flex flex-col gap-3 border-t border-white/15 pt-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
            <p>GACKS Consulting · Mauritius · info@gacksconsulting.com</p>
            <p>Private proposal · Ref {proposal.uuid.slice(0, 8).toUpperCase()}</p>
          </div>
        </ProposalReveal>
      </section>
    </article>
  );
}
