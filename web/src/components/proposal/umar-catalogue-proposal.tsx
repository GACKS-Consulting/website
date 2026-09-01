import { ProposalActions } from "@/components/proposal/proposal-actions";
import { ProposalReveal } from "@/components/proposal/proposal-reveal";
import type { Proposal } from "@/lib/proposals";
import Image from "next/image";

type UmarCatalogueProposalProps = {
  proposal: Proposal;
};

const websiteScope = [
  "Custom website design for a clothing brand",
  "Home, catalogue, about and contact pages",
  "Dedicated men's and women's collections",
  "Product pages with images, descriptions, sizes, colours and pricing",
  "Product category filtering for easy browsing",
  "WhatsApp and contact enquiry integration",
  "Responsive experience across mobile, tablet and desktop",
  "Basic on-page SEO, page metadata and analytics setup",
];

const cmsScope = [
  "Secure login for the website administrator",
  "Add, edit, publish or remove products",
  "Upload and manage product images",
  "Update prices, descriptions, sizes and colours",
  "Organise items into men's, women's and custom categories",
  "Control which products are visible on the website",
];

const phases = [
  ["01", "Align", "Days 1–2", "Confirm the final pages, product categories and the content needed for launch."],
  ["02", "Design", "Days 3–5", "Present the visual direction and the key catalogue and product page screens."],
  ["03", "Build", "Days 6–10", "Develop the approved website and the tailored product-management CMS."],
  ["04", "Launch", "Days 11–14", "Add the initial products, test on all screens and prepare the website for launch."],
] as const;

const visualDirections = [
  {
    name: "Editorial luxe",
    detail: "Understated, polished and premium—ideal for refined or formal collections.",
    image: "/proposals/umar/concept-01-editorial-luxe.png",
    width: 1536,
    height: 1024,
  },
  {
    name: "Bold streetwear",
    detail: "Confident colour, strong imagery and a more energetic, youth-focused feel.",
    image: "/proposals/umar/concept-02-bold-streetwear.png",
    width: 1024,
    height: 1536,
  },
  {
    name: "Warm boutique",
    detail: "Natural, approachable and fashion-forward, with a relaxed modern style.",
    image: "/proposals/umar/concept-03-warm-boutique.png",
    width: 1024,
    height: 1536,
  },
] as const;

function CheckList({ items, dark = false }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="mt-7 space-y-4">
      {items.map((item) => (
        <li key={item} className={`flex gap-3 text-[15px] leading-6 ${dark ? "text-white/75" : "text-[#353535]"}`}>
          <span
            aria-hidden
            className={`mt-1 grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-bold ${dark ? "bg-[#ffe733] text-[#111]" : "bg-[#1b46f4] text-white"}`}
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
  return <p className="font-geist text-xs font-bold tracking-[0.2em] text-[#1b46f4] uppercase">{number} — {children}</p>;
}

export function UmarCatalogueProposal({ proposal }: UmarCatalogueProposalProps) {
  return (
    <article data-proposal-page className="proposal-page overflow-hidden bg-[#f4f4f1] pt-[69px] text-[#111]">
      <section className="bg-[#111] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-32">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <p className="font-geist text-xs font-bold tracking-[0.22em] text-[#ffe733] uppercase">Digital proposal · {proposal.project}</p>
          <h1 className="mt-8 max-w-5xl font-serif text-[clamp(3.5rem,8vw,7.8rem)] leading-[0.86] tracking-[-0.04em]">
            A proposal for<br /><span className="text-[#ffe733]">Umar.</span>
          </h1>
          <p className="mt-10 max-w-2xl text-lg leading-8 text-white/70 sm:text-xl">{proposal.overview}</p>
          <div className="proposal-summary mt-16 grid border-y border-white/15 sm:grid-cols-3">
            {[["Once-off investment", proposal.investment], ["Ongoing", proposal.recurringFee], ["Delivery", proposal.delivery]].map(([label, value], index) => (
              <div key={label} className={`py-6 sm:border-t-0 sm:px-7 ${index > 0 ? "border-t border-white/15 sm:border-l" : "sm:pl-0"}`}>
                <p className="font-geist text-xs tracking-[0.14em] text-white/45 uppercase">{label}</p>
                <p className="mt-2 text-2xl font-semibold tracking-[-0.03em]">{value}</p>
              </div>
            ))}
          </div>
        </ProposalReveal>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div><SectionLabel number="01">The opportunity</SectionLabel><h2 className="mt-5 font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl">Make the collection<br />easy to discover.</h2></div>
          <div className="space-y-6 text-lg leading-8 text-[#555]">
            <p>Umar needs a polished website to display men's and women's clothing collections professionally, make product discovery simple and turn interest into direct enquiries.</p>
            <p>Although the website will not take payments or process online orders, it is still a product-led website. It needs the same catalogue structure and product control expected of an e-commerce presence—without the cost and complexity of checkout, delivery and payment features.</p>
            <p className="font-semibold text-[#111]">The result is a showroom online, with full control over the catalogue.</p>
          </div>
        </ProposalReveal>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <SectionLabel number="02">The proposal</SectionLabel>
          <div className="mt-5 grid gap-10 lg:grid-cols-2 lg:gap-24">
            <h2 className="font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl">A product-first site.<br /><span className="italic text-[#1b46f4]">A simple CMS behind it.</span></h2>
            <div className="max-w-xl self-end space-y-5 text-lg leading-8 text-[#555]">
              <p>We will design and build a fast, mobile-friendly catalogue website, paired with a small tailored CMS. Umar can add new arrivals, update product information and control the collections shown online without relying on a developer for everyday changes.</p>
              <p className="border-l-2 border-[#ffe733] pl-5 text-base leading-7">This proposal deliberately excludes online checkout, card payments, stock fulfilment and delivery management. These can be added later if the business decides to sell online.</p>
            </div>
          </div>
          <div className="proposal-benefits mt-16 grid gap-px overflow-hidden border border-black/10 bg-black/10 md:grid-cols-2 lg:grid-cols-4">
            {[["01", "Show products properly", "A clear, visual catalogue lets customers browse the collection with confidence."], ["02", "Keep collections current", "New arrivals, prices, sizes and images can be updated from one simple place."], ["03", "Turn browsing into enquiries", "Each product can guide visitors directly to WhatsApp or the contact form."], ["04", "Ready to grow", "The platform can later be extended with checkout and payments if needed."]].map(([number, title, detail]) => <div key={number} className="min-h-72 bg-[#f4f4f1] p-7"><p className="font-geist text-xs font-bold tracking-[0.2em] text-[#1b46f4]">{number}</p><h3 className="mt-12 text-xl font-bold leading-6 tracking-[-0.025em]">{title}</h3><p className="mt-4 text-[15px] leading-6 text-[#666]">{detail}</p></div>)}
          </div>
        </ProposalReveal>
      </section>

      <section className="bg-[#111] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto max-w-[1280px]">
          <p className="font-geist text-xs font-bold tracking-[0.2em] text-[#ffe733] uppercase">Visual direction</p>
          <div className="mt-5 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h2 className="font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl">Three ways the website<br /><span className="italic text-[#ffe733]">could feel.</span></h2>
            <p className="max-w-md text-base leading-7 text-white/60">These are visual starting points only. The selected direction will be refined around Umar’s products and final brand identity.</p>
          </div>
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {visualDirections.map((direction) => (
              <figure key={direction.name} className="overflow-hidden rounded-sm border border-white/15 bg-white/[0.06]">
                <Image src={direction.image} alt={`${direction.name} clothing catalogue website concept`} width={direction.width} height={direction.height} className="h-72 w-full object-cover object-top sm:h-96" />
                <figcaption className="p-6"><h3 className="text-xl font-bold tracking-[-0.025em]">{direction.name}</h3><p className="mt-2 text-sm leading-6 text-white/60">{direction.detail}</p></figcaption>
              </figure>
            ))}
          </div>
        </ProposalReveal>
      </section>

      <section className="proposal-scope px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
        <ProposalReveal className="mx-auto max-w-[1280px]"><SectionLabel number="03">Scope</SectionLabel><h2 className="mt-5 max-w-3xl font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl">What’s included,<br /><span className="italic">precisely.</span></h2>
          <div className="proposal-scope-grid mt-14 grid gap-4 lg:grid-cols-2"><div className="border border-black/10 bg-white p-7 sm:p-10"><p className="text-xs font-bold tracking-[0.16em] text-[#1b46f4] uppercase">Catalogue website</p><CheckList items={websiteScope} /></div><div className="border border-black/10 bg-[#111] p-7 text-white sm:p-10"><p className="text-xs font-bold tracking-[0.16em] text-[#ffe733] uppercase">Product-management CMS</p><CheckList items={cmsScope} dark /></div></div>
          <div className="proposal-domain mt-4 border-l-4 border-[#ffe733] bg-[#111] p-7 text-white sm:p-10"><p className="text-xs font-bold tracking-[0.16em] text-[#ffe733] uppercase">Domain required</p><p className="mt-4 max-w-3xl text-[15px] leading-6 text-white/70">A domain name must be purchased for the website. GACKS can handle the purchase, connection and technical setup on Umar’s behalf; domain registration is paid by the client.</p></div>
        </ProposalReveal>
      </section>

      <section className="proposal-delivery bg-[#1b46f4] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12"><ProposalReveal className="mx-auto max-w-[1280px]"><p className="font-geist text-xs font-bold tracking-[0.2em] text-[#ffe733] uppercase">04 — Delivery</p><div className="mt-5 flex flex-col justify-between gap-8 lg:flex-row lg:items-end"><h2 className="font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl">Two to three weeks.<br /><span className="italic text-[#ffe733]">From content to launch.</span></h2><p className="max-w-md text-base leading-7 text-white/70">Timing assumes product photos, product information and approval feedback are supplied promptly.</p></div><ol className="proposal-timeline mt-16 grid lg:grid-cols-4 lg:gap-4">{phases.map(([number, name, timing, detail]) => <li key={number} className="rounded-sm border border-white/15 bg-white/[0.07] p-5"><span className="grid size-10 place-items-center rounded-full border border-[#ffe733] font-geist text-xs font-bold text-[#ffe733]">{number}</span><p className="mt-5 font-geist text-xs font-bold tracking-[0.12em] text-[#ffe733] uppercase">{timing}</p><h3 className="mt-3 text-xl font-bold tracking-[-0.025em]">{name}</h3><p className="mt-4 text-sm leading-6 text-white/65">{detail}</p></li>)}</ol></ProposalReveal></section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-28 lg:px-12"><ProposalReveal className="mx-auto grid max-w-[1280px] gap-14 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24"><div><SectionLabel number="05">Investment</SectionLabel><h2 className="mt-5 font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl">Clear scope.<br /><span className="italic text-[#1b46f4]">Clear price.</span></h2><p className="mt-7 max-w-md text-base leading-7 text-[#666]">A 50% deposit secures the project. The remaining 50% is due on approval before launch. The monthly service begins when the website goes live.</p></div><div><div className="divide-y divide-black/10 border-y border-black/10">{proposal.lineItems.map((item) => <div key={item.name} className="grid gap-2 py-6 sm:grid-cols-[1fr_auto] sm:gap-8"><div><h3 className="font-bold tracking-[-0.02em]">{item.name}</h3><p className="mt-1 text-sm leading-6 text-[#777]">{item.detail}</p></div><p className="text-lg font-bold sm:text-right">{item.price}</p></div>)}<div className="flex items-end justify-between gap-8 py-7"><div><p className="text-xs font-bold tracking-[0.14em] text-[#1b46f4] uppercase">Total project investment</p><p className="mt-2 text-sm text-[#777]">One-time project fee. Excludes third-party fees and VAT, if applicable.</p></div><p className="whitespace-nowrap text-3xl font-bold tracking-[-0.04em] sm:text-4xl">{proposal.investment}</p></div></div><div className="proposal-monthly-service mt-8 bg-[#1b46f4] p-6 text-white sm:p-7"><p className="text-xs font-bold tracking-[0.14em] text-[#ffe733] uppercase">Monthly service</p><p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">Hosting, SSL, routine backups, maintenance and minor content updates are managed by GACKS, so the website remains secure and online.</p><p className="mt-5 text-2xl font-bold">Rs 1,000 / month</p><p className="mt-1 text-sm text-white/65">Includes Rs 500/month for hosting, SSL and backups, plus Rs 500/month for maintenance and minor updates.</p></div></div></ProposalReveal></section>

      <section className="bg-[#111] px-5 py-20 text-white sm:px-8 sm:py-28 lg:px-12"><ProposalReveal className="mx-auto max-w-[1280px]"><p className="font-geist text-xs font-bold tracking-[0.2em] text-[#ffe733] uppercase">The next step</p><div className="mt-6 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end"><div><h2 className="max-w-4xl font-serif text-5xl leading-[0.9] tracking-[-0.035em] sm:text-7xl lg:text-8xl">Let’s put the collection<br /><span className="italic text-[#ffe733]">in front of more people.</span></h2><p className="mt-8 max-w-2xl text-base leading-7 text-white/60">Approving this proposal confirms the scope and pricing. We’ll issue the deposit invoice and begin the content and design process.</p></div><ProposalActions /></div><div className="mt-20 flex flex-col gap-3 border-t border-white/15 pt-7 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between"><p>GACKS Consulting · Mauritius · info@gacksconsulting.com</p><p>Private proposal · Ref {proposal.uuid.slice(0, 8).toUpperCase()}</p></div></ProposalReveal></section>
    </article>
  );
}
