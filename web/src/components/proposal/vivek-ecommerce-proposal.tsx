import { ProposalActions } from "@/components/proposal/proposal-actions";
import { EmailPricing } from "@/components/proposal/email-pricing";
import { ProposalReveal } from "@/components/proposal/proposal-reveal";
import type { Proposal } from "@/lib/proposals";

const websiteScope = [
  "Custom ecommerce website design aligned with your brand",
  "Home, about and contact pages",
  "Product catalogue, categories and individual product pages",
  "Responsive experience across mobile, tablet and desktop",
  "Shopping cart and checkout with customer and delivery details",
  "MIPS checkout integration (Rs 10,000 separately)",
  "Website copywriting for the agreed launch pages",
  "Technical SEO setup and page metadata",
  "Google Search Console and Google Analytics setup",
];

const backOfficeScope = [
  "Order and fulfilment management",
  "Customer profiles and history",
  "Product catalogue, pricing and stock management",
  "Order and invoice records",
  "Payment tracking and order status",
  "Role-based user access",
];

const phases = [
  {
    number: "01",
    name: "Align",
    timing: "Week 1",
    detail: "Confirm the final scope, collect content, map the shopping and checkout flow and open discussions with MIPS.",
  },
  {
    number: "02",
    name: "Design",
    timing: "Weeks 1–2",
    detail: "Present the visual direction and key website and dashboard screens.",
  },
  {
    number: "03",
    name: "Build",
    timing: "Weeks 2–3",
    detail: "Develop the approved website, back office and shopping journey.",
  },
  {
    number: "04",
    name: "Test & refine",
    timing: "Week 4",
    detail: "Test, refine and prepare the website and back office for launch.",
  },
  {
    number: "05",
    name: "MIPS & launch",
    timing: "Week 4",
    detail: "Complete and test the payment integration following MIPS confirmation, then launch the store after final approval.",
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

export function VivekEcommerceProposal({ proposal }: { proposal: Proposal }) {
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
            <span className="text-[#ffe733]">{proposal.client}.</span>
          </h1>
          <p className="mt-10 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">
            {proposal.overview}
          </p>

          <div className="proposal-summary mt-16 grid border-y border-white/15 sm:grid-cols-3">
            {[
              ["Package starts at", "From Rs 19,500"],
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
              Vivek Gokhool is looking to build an ecommerce store where customers can discover products, browse with confidence and place orders through a clear, easy shopping experience.
            </p>
            <p>
              Products, stock, customers, orders and payments need to work together, with a practical back office to manage everyday sales.
            </p>
            <p className="font-semibold text-[#111]">
              The result should give customers confidence and give Vivek control of the store.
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
                will be integrated into the store checkout for online payments. The integration is a separate, one-time Rs 10,000 addition to the ecommerce package.
              </p>
              <p>
                We’ll design and build a responsive ecommerce storefront connected to a tailored back office, then integrate MIPS into the customer checkout journey.
              </p>
              <p className="border-l-2 border-[#ffe733] pl-5 text-base leading-7">
                MIPS integration requires a discussion with the MIPS team to validate the payment setup and technical approach. We allow up to one month for design, development, testing and launch, subject to timely content, feedback and MIPS confirmation.
              </p>
            </div>
          </div>

          <div className="proposal-benefits mt-16 grid gap-px overflow-hidden border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-4">
            {[
              ["01", "Make the right first impression", "A polished storefront presents your brand and products clearly across every device."],
              ["02", "Turn browsing into orders", "Product pages, a shopping cart and a clear checkout guide customers towards placing an order."],
              ["03", "Run the work from one place", "Products, stock, customers, orders and payment records stay connected behind the scenes."],
              ["04", "Close the loop with payment", "MIPS connects online payment to checkout so customers can complete their purchase."],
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

          <div className="proposal-domain mt-4 border-l-4 border-[#ffe733] bg-[#111] p-7 text-white sm:p-10">
            <p className="text-xs font-bold tracking-[0.16em] text-[#ffe733] uppercase">Domain &amp; launch content</p>
            <p className="mt-4 text-[15px] leading-6 text-white/70">A domain must be purchased for the store. GACKS can assist with purchase and technical setup; registration and renewal costs are paid separately by the client.</p>
            <p className="mt-4 text-[15px] leading-6 text-white/70">You provide branding, product photos, descriptions, prices and delivery information. We agree the initial product selection and store requirements before the build begins.</p>
          </div>
        </ProposalReveal>
      </section>

      <section className="proposal-delivery bg-[#1b46f4] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <p className="font-geist text-xs font-bold tracking-[0.2em] text-[#ffe733] uppercase">04 — Delivery</p>
          <div className="mt-5 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h2 className="font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl">
              Up to one month.
              <br />
              <span className="italic text-[#ffe733]">From planning to launch.</span>
            </h2>
            <p className="max-w-md text-base leading-7 text-white/70">
              Estimated delivery is up to one month from deposit, receipt of content and scope confirmation. The schedule covers design, development, testing and MIPS integration, with launch planned for week four. Timing depends on prompt feedback and MIPS approval.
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
              <div className="flex flex-wrap items-end justify-between gap-5 py-7">
                <div>
                  <p className="text-xs font-bold tracking-[0.14em] text-[#1b46f4] uppercase">Starting total with MIPS</p>
                  <p className="mt-2 text-sm text-[#777]">Rs 19,500 starting package + Rs 10,000 MIPS integration. Final pricing depends on the agreed scope. Excludes third-party fees and VAT, if applicable.</p>
                </div>
                <p className="whitespace-nowrap text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{proposal.investment}</p>
              </div>
            </div>

            <div className="proposal-monthly-service mt-8 bg-[#1b46f4] p-6 text-white sm:p-7">
              <p className="text-xs font-bold tracking-[0.14em] text-[#ffe733] uppercase">Monthly hosting &amp; maintenance</p>
              <p className="mt-5 text-3xl font-bold">{proposal.recurringFee}</p>
              <p className="mt-4 text-sm leading-6 text-white/75">Hosting, SSL, backups, maintenance and minor updates for the website and back office start at Rs 1,000 per month, beginning when the store goes live.</p>
              <p className="mt-4 text-sm leading-6 text-white/75">The monthly fee can scale with customer demand. Higher traffic, order volumes, storage or other usage that increases the load on our servers may require more server capacity and a higher monthly fee. Any adjustment will be discussed and agreed with you before it takes effect.</p>
              <p className="mt-4 text-sm leading-6 text-white/75">The Rs 10,000 MIPS fee covers integration. Any MIPS provider or transaction charges are separate from our Rs 1,000 monthly service and will be confirmed with MIPS before activation.</p>
            </div>
            <div className="mt-8 border border-black/10 bg-[#f4f4f1] p-6 sm:p-7">
              <h3 className="text-xs font-bold tracking-[0.14em] text-[#1b46f4] uppercase">Your code. Your store.</h3>
              <p className="mt-4 text-sm leading-7 text-[#555]">The website code belongs to Vivek Gokhool. If GACKS shuts down or stops providing hosting, we will give you the source code and project files so you can appoint another developer or hosting provider to host and maintain the store.</p>
            </div>
          </div>
        </ProposalReveal>
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <EmailPricing />
        </ProposalReveal>
      </section>

      <section className="bg-[#111] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <p className="font-geist text-xs font-bold tracking-[0.2em] text-[#ffe733] uppercase">The next step</p>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <h2 className="max-w-4xl font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl lg:text-8xl">
                Let’s get your store
                <span className="italic text-[#ffe733]"> ready for customers.</span>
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
