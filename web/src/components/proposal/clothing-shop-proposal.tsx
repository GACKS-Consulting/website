import { ProposalActions } from "@/components/proposal/proposal-actions";
import { ProposalReveal } from "@/components/proposal/proposal-reveal";
import type { Proposal } from "@/lib/proposals";
import Image from "next/image";

const visualDirections = [
  { name: "Minimal editorial", file: "minimal-editorial", detail: "Clean white space, refined typography and understated fashion photography.", width: 1024, height: 1536 },
  { name: "Warm boutique", file: "warm-boutique", detail: "Soft neutrals, earthy accents and a welcoming boutique feel.", width: 1024, height: 1536 },
  { name: "Bold modern", file: "bold-modern", detail: "Strong typography, vibrant collections and a crisp, contemporary shop layout.", width: 864, height: 1821 },
] as const;

const storefrontScope = [
  "Custom design for your ready-made Indian and Western wear collections",
  "Home, shop, product, about and contact pages",
  "Product photos, descriptions, prices, sizes and colours",
  "Collection and category filtering for easy browsing",
  "Shopping cart and checkout to capture customer orders",
  "Delivery or collection options agreed during setup",
  "WhatsApp contact integration",
  "Responsive layouts for mobile, tablet and desktop",
  "SEO setup, page metadata and analytics / conversion tracking",
];

const backOfficeScope = [
  "Secure administrator login",
  "Add, edit, publish and remove products",
  "Manage product photos, prices, sizes and colours",
  "Organise Indian wear, Western wear and new arrivals",
  "Update stock availability",
  "View orders and customer contact details",
  "Update order and fulfilment status",
];

const phases = [
  ["01", "Align", "Confirm branding, collections, checkout preferences and delivery options. Collect product photos, prices and stock details."],
  ["02", "Design", "Agree the visual direction and approve the storefront, product pages and shopping journey."],
  ["03", "Build", "Develop the online shop and back office, configure checkout and add the agreed initial product selection."],
  ["04", "Launch", "Test browsing and ordering across devices, walk you through the back office and launch the shop."],
] as const;

function ScopeList({ items }: { items: string[] }) {
  return (
    <ul className="mt-7 space-y-4">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-6">
          <span aria-hidden className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-[#1b46f4] text-[11px] font-bold text-white">✓</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ClothingShopProposal({ proposal }: { proposal: Proposal }) {
  return (
    <article data-proposal-page className="proposal-page overflow-hidden bg-[#f4f4f1] pt-[69px] text-[#111]">
      <section className="bg-[#111] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <p className="font-geist text-xs font-bold tracking-[0.22em] text-[#ffe733] uppercase">Digital proposal · {proposal.project}</p>
          <h1 className="mt-8 max-w-5xl font-serif text-[clamp(3.5rem,8vw,7.8rem)] leading-[0.9] tracking-[-0.04em]">Your collections.<br /><span className="text-[#ffe733]">Ready to shop online.</span></h1>
          <p className="mt-10 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">{proposal.overview}</p>
          <p className="mt-6 text-sm text-white/50">Prepared for {proposal.contactName} · {proposal.preparedOn}</p>
          <div className="proposal-summary mt-16 grid border-y border-white/15 sm:grid-cols-3">
            {[["Once-off investment", proposal.investment], ["Monthly hosting", proposal.recurringFee], ["Estimated delivery", proposal.delivery]].map(([label, value], index) => (
              <div key={label} className={`py-6 sm:px-7 ${index > 0 ? "border-t border-white/15 sm:border-t-0 sm:border-l" : "sm:pl-0"}`}>
                <p className="font-geist text-xs tracking-[0.14em] text-white/45 uppercase">{label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{value}</p>
              </div>
            ))}
          </div>
        </ProposalReveal>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-2 lg:gap-24">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#1b46f4] uppercase">01 — The opportunity</p>
            <h2 className="mt-5 font-serif text-5xl leading-[0.95] tracking-[-0.035em] sm:text-7xl">From new arrivals<br />to customer orders.</h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-[#555]">
            <p>You are looking to set up an online shop for ready-made Indian and Western wear, ideally before Diwali.</p>
            <p>We will create a storefront where customers can browse collections, choose their size and colour, and place an order. Behind the scenes, a practical back office gives you control over products, availability and incoming orders.</p>
            <p className="font-semibold text-[#111]">One place to showcase your clothing and manage the everyday work of selling online.</p>
          </div>
        </ProposalReveal>
      </section>

      <section className="bg-[#111] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <p className="text-xs font-bold tracking-[0.2em] text-[#ffe733] uppercase">Visual direction</p>
          <h2 className="mt-5 font-serif text-5xl leading-[0.95] tracking-[-0.035em] sm:text-7xl">Three ways your shop<br /><span className="italic text-[#ffe733]">could look.</span></h2>
          <p className="mt-8 max-w-2xl text-base leading-7 text-white/65">These sample designs use placeholder branding. Photography, products, prices and wording are illustrative; the chosen direction will be tailored to your brand and collections.</p>
          <div className="mt-14 grid items-start gap-5 lg:grid-cols-3">
            {visualDirections.map((direction) => (
              <figure key={direction.file} className="overflow-hidden border border-white/15 bg-white/[0.06]">
                <a href={`/proposals/clothing-shop/${direction.file}.png`} target="_blank" rel="noopener noreferrer" className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ffe733]" aria-label={`View ${direction.name} concept at full size (opens in a new tab)`}>
                  <Image src={`/proposals/clothing-shop/${direction.file}.png`} alt={`${direction.name} sample online shop for Indian and Western wear with YOUR BRAND placeholder branding`} width={direction.width} height={direction.height} sizes="(min-width: 1024px) 33vw, 100vw" className="h-auto w-full" />
                </a>
                <figcaption className="p-6"><h3 className="text-xl font-bold">{direction.name}</h3><p className="mt-2 text-sm leading-6 text-white/65">{direction.detail}</p><p className="mt-4 text-xs text-[#ffe733]">Select image to view full size</p></figcaption>
              </figure>
            ))}
          </div>
        </ProposalReveal>
      </section>

      <section className="proposal-scope bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <p className="text-xs font-bold tracking-[0.2em] text-[#1b46f4] uppercase">02 — What is included</p>
          <h2 className="mt-5 font-serif text-5xl leading-[0.95] tracking-[-0.035em] sm:text-7xl">A complete shop.<br /><span className="italic text-[#1b46f4]">A back office to run it.</span></h2>
          <div className="proposal-scope-grid mt-14 grid gap-4 lg:grid-cols-2">
            <div className="border border-black/10 bg-[#f4f4f1] p-7 sm:p-10"><h3 className="text-xs font-bold tracking-[0.16em] text-[#1b46f4] uppercase">Customer storefront</h3><ScopeList items={storefrontScope} /></div>
            <div className="bg-[#111] p-7 text-white/80 sm:p-10"><h3 className="text-xs font-bold tracking-[0.16em] text-[#ffe733] uppercase">Included back office</h3><ScopeList items={backOfficeScope} /></div>
          </div>
          <div className="proposal-domain mt-4 border border-black/10 p-7 sm:p-10">
            <h3 className="font-bold">Domain &amp; launch content</h3>
            <p className="mt-3 max-w-4xl text-[15px] leading-7 text-[#555]">Domain registration is paid separately by the client; GACKS can assist with purchase and connection. You provide the business name, logo, product photos, descriptions, prices, sizes, colours and delivery / returns information. We will agree the initial product selection before the build begins.</p>
          </div>
        </ProposalReveal>
      </section>

      <section className="proposal-delivery bg-[#1b46f4] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <p className="text-xs font-bold tracking-[0.2em] text-[#ffe733] uppercase">03 — Delivery</p>
          <h2 className="mt-5 font-serif text-5xl leading-[0.95] tracking-[-0.035em] sm:text-7xl">Targeting a launch<br /><span className="italic text-[#ffe733]">before Diwali.</span></h2>
          <p className="mt-8 max-w-2xl text-base leading-7 text-white/75">Estimated delivery is {proposal.delivery} from deposit, receipt of content and scope confirmation. The final launch date will be agreed at kickoff and depends on prompt feedback and any payment-provider approvals.</p>
          <ol className="proposal-timeline mt-14 grid gap-4 lg:grid-cols-4">
            {phases.map(([number, name, detail]) => (
              <li key={number} className="border border-white/15 bg-white/[0.07] p-6"><p className="text-xs font-bold tracking-[0.15em] text-[#ffe733]">{number}</p><h3 className="mt-6 text-xl font-bold">{name}</h3><p className="mt-4 text-sm leading-6 text-white/75">{detail}</p></li>
            ))}
          </ol>
        </ProposalReveal>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">
          <div><p className="text-xs font-bold tracking-[0.2em] text-[#1b46f4] uppercase">04 — Investment</p><h2 className="mt-5 font-serif text-5xl leading-[0.95] tracking-[-0.035em] sm:text-7xl">Clear scope.<br /><span className="italic text-[#1b46f4]">Clear price.</span></h2><p className="mt-7 text-base leading-7 text-[#666]">A 50% deposit (Rs 9,750) secures the project. The remaining 50% (Rs 9,750) is due on approval before launch. Monthly hosting begins when the website goes live.</p></div>
          <div>
            <div className="divide-y divide-black/10 border-y border-black/10">
              {proposal.lineItems.map((item) => <div key={item.name} className="grid gap-3 py-6 sm:grid-cols-[1fr_auto] sm:gap-8"><div><h3 className="font-bold">{item.name}</h3><p className="mt-2 text-sm leading-6 text-[#777]">{item.detail}</p></div><p className="text-lg font-bold">{item.price}</p></div>)}
              <div className="flex flex-wrap items-end justify-between gap-5 py-7"><div><p className="text-xs font-bold tracking-[0.14em] text-[#1b46f4] uppercase">Total project investment</p><p className="mt-2 text-sm text-[#777]">One-time fee. Excludes third-party fees and VAT, if applicable.</p></div><p className="whitespace-nowrap text-4xl font-bold tracking-[-0.04em]">{proposal.investment}</p></div>
            </div>
            <div className="proposal-monthly-service mt-8 bg-[#1b46f4] p-7 text-white"><h3 className="text-xs font-bold tracking-[0.14em] text-[#ffe733] uppercase">Monthly hosting</h3><p className="mt-5 text-3xl font-bold">{proposal.recurringFee}</p><p className="mt-3 text-sm leading-6 text-white/75">Hosting for the website and back office, with SSL and routine backups managed by GACKS. Domain renewals and payment-provider charges are billed separately.</p></div>
          </div>
        </ProposalReveal>
      </section>

      <section className="bg-[#111] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <p className="text-xs font-bold tracking-[0.2em] text-[#ffe733] uppercase">The next step</p>
          <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end"><div><h2 className="max-w-4xl font-serif text-5xl leading-[0.95] tracking-[-0.035em] sm:text-7xl">Let’s get your shop<br /><span className="italic text-[#ffe733]">ready for customers.</span></h2><p className="mt-8 max-w-2xl text-base leading-7 text-white/60">Approve the proposal to confirm the scope and pricing. We will issue the deposit invoice, collect your brand and product content, and agree the launch schedule.</p></div><ProposalActions /></div>
          <div className="mt-20 flex flex-col gap-3 border-t border-white/15 pt-7 text-xs text-white/45 sm:flex-row sm:justify-between"><p>GACKS Consulting · Mauritius · info@gacksconsulting.com</p><p>Private proposal · Ref {proposal.uuid.slice(0, 8).toUpperCase()}</p></div>
        </ProposalReveal>
      </section>
    </article>
  );
}
