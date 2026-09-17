import { ProposalActions } from "@/components/proposal/proposal-actions";
import type { Proposal } from "@/lib/proposals";

const sectors = [
  {
    name: "Restaurants",
    description: "Connect service, kitchen operations and the back office.",
    features: [
      "Point of sale (POS) for daily restaurant sales",
      "Sales analytics and performance reporting",
      "Integration with the customer-facing website",
      "Kitchen Display System (KDS) for kitchen order visibility",
      "Purchase orders and supplier purchasing workflows",
      "Inventory tracking",
      "Staff scheduling",
      "Customer relationship management (CRM), including customer history and a rewards programme",
      "Accounting integration with the central platform",
    ],
  },
  {
    name: "Real estate",
    description: "Bring property enquiries, customer relationships and bookings together.",
    features: [
      "Integration with the customer-facing website",
      "Customer relationship management (CRM) for leads and customers",
      "Bookings module, adapted to the agreed property workflow",
      "Accounting integration with the central platform",
    ],
  },
  {
    name: "Shops & ecommerce",
    description: "Connect in-store and online activity with stock and customer records.",
    features: [
      "Point of sale (POS) for in-store sales",
      "Sales analytics and performance reporting",
      "Website and ecommerce integrations",
      "Purchase orders and supplier purchasing workflows",
      "Inventory tracking",
      "Customer relationship management (CRM), including customer history and a rewards programme",
      "Accounting integration with the central platform",
    ],
  },
  {
    name: "Construction",
    description: "Support the flow from an initial enquiry to quotations and invoicing.",
    features: [
      "Point of sale (POS), where relevant to the company's sales workflow",
      "Integration with the customer-facing website",
      "Invoice and quotation management",
      "Customer relationship management (CRM) for leads and customers",
      "Accounting integration with the central platform",
    ],
  },
];

const groupCapabilities = [
  {
    title: "Overall accounting",
    detail:
      "Bring the agreed financial information from each company into a common view, covering areas such as sales, expenses, receivables and payables where those records are available in the connected systems.",
  },
  {
    title: "Overall analytics",
    detail:
      "Review business performance across the group, compare companies and follow trends over time using a shared set of agreed reporting measures.",
  },
  {
    title: "Company-level detail",
    detail:
      "Move from the group overview to an individual company's reporting, with each company's information kept identifiable and traceable to its source.",
  },
  {
    title: "Access by responsibility",
    detail:
      "Give authorised management a group view, while company teams access the businesses and operational information relevant to their roles.",
  },
];

const technicalStack = [
  {
    technology: "React",
    layer: "Frontend",
    detail:
      "A responsive, browser-based interface for company operations and group dashboards. Reusable React components keep forms, reports and navigation consistent while allowing each sector to have its own workflows.",
  },
  {
    technology: "Go (Golang)",
    layer: "Backend",
    detail:
      "Go services handle business rules, data validation, authentication and reporting. The frontend and company integrations communicate with the backend through authenticated REST APIs, exchanging structured JSON over HTTPS.",
  },
  {
    technology: "PostgreSQL",
    layer: "SQL database",
    detail:
      "A relational database stores company records, transactions and reporting data. SQL queries support reporting, while database transactions and constraints help maintain consistency between related records.",
  },
];

const phases = [
  {
    title: "Understand the group",
    detail:
      "Confirm the companies, branches, users, existing tools and day-to-day workflows. Agree the accounting information and reports management needs to see.",
  },
  {
    title: "Configure company software",
    detail:
      "Select the appropriate GACKS base software variant for each company, confirm its licensed modules and configure the agreed workflows and access.",
  },
  {
    title: "Build the central platform",
    detail:
      "Design and develop the custom group platform, connect the agreed company systems and establish consistent reporting definitions.",
  },
  {
    title: "Validate and roll out",
    detail:
      "Pilot the setup with selected companies, reconcile reports against source records, train the relevant teams and extend the rollout across the group.",
  },
];

function SectionLabel({ children }: { children: string }) {
  return (
    <p className="font-geist text-sm font-bold tracking-[0.16em] text-[#1b46f4] uppercase">
      {children}
    </p>
  );
}

export function AzharGroupProposal({ proposal }: { proposal: Proposal }) {
  return (
    <article data-proposal-page className="proposal-page overflow-hidden bg-[#f4f4f1] pt-[69px] text-[#111]">
      <section className="bg-[#111] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="mx-auto max-w-[1280px]">
          <p className="font-geist text-sm font-bold tracking-[0.18em] text-[#ffe733] uppercase">
            Draft proposal · For discussion
          </p>
          <h1 className="mt-8 max-w-5xl font-serif text-[clamp(3.25rem,7.5vw,7.5rem)] leading-[1.02] tracking-[-0.035em]">
            A proposal for<br />
            <span className="text-[#ffe733]">{proposal.client}.</span>
          </h1>
          <p className="mt-9 max-w-3xl text-lg leading-8 text-white/80 sm:text-xl">
            {proposal.overview}
          </p>
          <div className="proposal-summary mt-14 grid border-y border-white/20 sm:grid-cols-3">
            {[
              ["Each company", "Licensed software variants"],
              ["The group", "A custom central platform"],
              ["This draft", "Scope & approach"],
            ].map(([label, value], index) => (
              <div key={label} className={`py-6 sm:px-7 ${index > 0 ? "border-t border-white/20 sm:border-t-0 sm:border-l" : "sm:pl-0"}`}>
                <p className="font-geist text-sm tracking-[0.1em] text-white/60 uppercase">{label}</p>
                <p className="mt-3 text-xl font-semibold tracking-[-0.02em]">{value}</p>
              </div>
            ))}
          </div>
          <p className="mt-7 text-sm text-white/60">Prepared by GACKS Consulting · {proposal.preparedOn}</p>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">
          <div>
            <SectionLabel>The objective</SectionLabel>
            <h2 className="mt-5 font-serif text-5xl leading-[1.04] tracking-[-0.03em] sm:text-6xl">
              Different businesses.<br />
              <span className="italic text-[#1b46f4]">A clear group view.</span>
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-[#555]">
            <p>
              Your companies operate in different sectors, including restaurants, real estate, retail, ecommerce and construction. Each business needs software that fits the way its team works.
            </p>
            <p>
              At group level, you need to bring the financial picture together: see how each company is performing and review overall accounting without gathering separate reports manually.
            </p>
            <p className="font-semibold text-[#111]">
              We propose company software built on GACKS base products, connected to a central platform developed specifically for your group.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <SectionLabel>How it connects</SectionLabel>
          <h2 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.04] tracking-[-0.03em] sm:text-6xl">
            Daily operations below.<br />
            <span className="italic text-[#1b46f4]">Group visibility above.</span>
          </h2>
          <figure className="mt-12 border border-black/15 bg-[#f4f4f1] p-5 sm:p-10">
            <div className="mx-auto max-w-2xl bg-[#111] p-7 text-center text-white sm:p-9">
              <p className="text-sm font-bold tracking-[0.12em] text-[#ffe733] uppercase">Custom-developed main software</p>
              <h3 className="mt-4 text-2xl font-semibold sm:text-3xl">Group accounting &amp; analytics</h3>
              <p className="mt-4 text-base leading-7 text-white/75">An overall view, with the ability to review each company individually.</p>
            </div>
            <div className="py-5 text-center text-[#1b46f4]">
              <span aria-hidden="true" className="block text-3xl">↑</span>
              <p className="mt-1 text-sm font-semibold">Agreed accounting and reporting data flows into the group platform</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {sectors.map((sector) => (
                <div key={sector.name} className="border-t-4 border-[#1b46f4] bg-white p-5">
                  <h3 className="text-lg font-bold">{sector.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#555]">Licensed GACKS software variant for each company</p>
                </div>
              ))}
            </div>
            <figcaption className="mt-7 text-base leading-7 text-[#555]">
              Each company manages its own operations and records. The central platform brings the agreed information together for group reporting. Additional companies can be scoped into the same structure as the group grows.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="proposal-scope px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <SectionLabel>Company software</SectionLabel>
          <div className="mt-5 grid gap-8 lg:grid-cols-2 lg:gap-20">
            <h2 className="font-serif text-5xl leading-[1.04] tracking-[-0.03em] sm:text-6xl">
              The right tools<br /><span className="italic">for each business.</span>
            </h2>
            <p className="text-lg leading-8 text-[#555]">
              Each company will receive a licence to the appropriate variant of our base software. The proposed modules below will be confirmed against each company&apos;s workflows, with configuration, integrations and any additional development defined during discovery.
            </p>
          </div>
          <div className="proposal-scope-grid mt-12 grid gap-5 lg:grid-cols-2">
            {sectors.map((sector) => (
              <div key={sector.name} className="border border-black/15 bg-white p-7 sm:p-9">
                <p className="text-sm font-bold tracking-[0.12em] text-[#1b46f4] uppercase">Licensed software variant</p>
                <h3 className="mt-4 font-serif text-4xl leading-tight">{sector.name}</h3>
                <p className="mt-3 text-base leading-7 text-[#555]">{sector.description}</p>
                <ul className="mt-7 space-y-3">
                  {sector.features.map((feature) => (
                    <li key={feature} className="flex gap-3 text-base leading-7 text-[#353535]">
                      <span aria-hidden="true" className="font-bold text-[#1b46f4]">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="mt-7 max-w-4xl text-base leading-7 text-[#555]">
            Website integration means connecting the relevant customer-facing website or online store to the company software. Any new website, online store or third-party connection will be identified explicitly in the final scope.
          </p>
        </div>
      </section>

      <section className="bg-[#1b46f4] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <p className="font-geist text-sm font-bold tracking-[0.16em] text-[#ffe733] uppercase">The custom main software</p>
          <h2 className="mt-5 max-w-4xl font-serif text-5xl leading-[1.04] tracking-[-0.03em] sm:text-6xl">
            See the whole group.<br /><span className="italic text-[#ffe733]">Understand each company.</span>
          </h2>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-white/85">
            The central platform will be custom made around your group structure and management reporting needs. It will connect the company systems and present their agreed accounting and analytics in a shared management view.
          </p>
          <div className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2">
            {groupCapabilities.map((capability) => (
              <div key={capability.title} className="border-t border-white/35 pt-6">
                <h3 className="text-xl font-bold">{capability.title}</h3>
                <p className="mt-4 text-base leading-7 text-white/85">{capability.detail}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 border-l-4 border-[#ffe733] bg-black/15 p-6 sm:p-8">
            <h3 className="text-lg font-semibold">Agree the accounting rules before connecting the reports.</h3>
            <p className="mt-3 text-base leading-7 text-white/85">
              We will define account mappings, reporting periods, update frequency and the treatment of transactions between group companies with your accounting team. Any formal consolidated statements or elimination rules will be scoped explicitly so that group totals reflect the agreed accounting approach.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <SectionLabel>Technical architecture</SectionLabel>
            <h2 className="mt-5 font-serif text-5xl leading-[1.04] tracking-[-0.03em] sm:text-6xl">
              React. Go.<br /><span className="italic text-[#1b46f4]">PostgreSQL.</span>
            </h2>
            <p className="mt-7 text-lg leading-8 text-[#555]">
              The proposed architecture separates the user interface, business logic and database. This gives the company software and custom group platform a clear technical foundation that can be maintained and extended over time.
            </p>
          </div>
          <div className="space-y-7">
            {technicalStack.map((item) => (
              <div key={item.technology} className="border-t border-black/20 pt-6">
                <p className="text-sm font-bold tracking-[0.12em] text-[#1b46f4] uppercase">{item.layer}</p>
                <h3 className="mt-3 text-2xl font-bold">{item.technology}</h3>
                <p className="mt-4 text-base leading-7 text-[#555]">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="mx-auto mt-12 grid max-w-[1280px] gap-7 border-t border-black/15 pt-8 md:grid-cols-2 md:gap-12">
          <div>
            <h3 className="text-xl font-bold">API integration &amp; data synchronisation</h3>
            <p className="mt-4 text-base leading-7 text-[#555]">
              Company systems will send the agreed accounting and operational data to the central platform through authenticated API integrations. A shared reporting model will map company records into consistent group reports, with source references and validation to identify missing or duplicate entries. Synchronisation frequency will be agreed during discovery.
            </p>
          </div>
          <div>
            <h3 className="text-xl font-bold">Company separation &amp; access control</h3>
            <p className="mt-4 text-base leading-7 text-[#555]">
              Company records will remain logically separated. Role-based access control (RBAC) will be enforced by the backend so that company users see only their authorised data, while approved management users can access the group view. Audit logs will record key changes to financial records and permissions.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto grid max-w-[1280px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <SectionLabel>Commercial approach</SectionLabel>
            <h2 className="mt-5 font-serif text-5xl leading-[1.04] tracking-[-0.03em] sm:text-6xl">
              Company licences.<br /><span className="italic text-[#1b46f4]">Custom development.</span>
            </h2>
            <p className="mt-7 text-lg leading-8 text-[#555]">
              The proposal has separate commercial arrangements for the company software and the central platform. This draft explains the approach; pricing will follow the agreed scope.
            </p>
          </div>
          <div className="space-y-7">
            <div className="border-t-4 border-[#1b46f4] bg-[#f4f4f1] p-7 sm:p-9">
              <h3 className="text-2xl font-bold">Software licences per company</h3>
              <p className="mt-5 text-base leading-7 text-[#555]">
                Each company will be licensed to use a sector-appropriate variant of GACKS base software. We will select and configure the relevant product and modules for that company&apos;s operations.
              </p>
              <p className="mt-4 text-base leading-7 text-[#555]">
                Licence coverage, users, branches, configuration and support will be confirmed for each company. Any requirements outside the agreed base product will be scoped separately before implementation.
              </p>
            </div>
            <div className="border-t-4 border-[#ffe733] bg-[#111] p-7 text-white sm:p-9">
              <h3 className="text-2xl font-bold">A custom development fee for the main platform</h3>
              <p className="mt-5 text-base leading-7 text-white/80">
                The main group software will be designed and developed specifically for your business structure. It therefore requires a separate custom development fee for the agreed platform, reporting features and connections to the company systems.
              </p>
              <p className="mt-4 text-base leading-7 text-white/80">
                The development scope will be established after discovery. Hosting, maintenance, support and future enhancements will also be defined in the final commercial proposal.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <SectionLabel>Long-term operation &amp; continuity</SectionLabel>
          <h2 className="mt-5 max-w-4xl font-serif text-5xl leading-[1.04] tracking-[-0.03em] sm:text-6xl">
            Software that can evolve.<br /><span className="italic text-[#1b46f4]">Data that stays yours.</span>
          </h2>
          <div className="mt-12 grid gap-x-12 gap-y-10 md:grid-cols-2">
            <div className="border-t border-black/20 pt-6">
              <h3 className="text-xl font-bold">Maintenance &amp; future growth</h3>
              <p className="mt-4 text-base leading-7 text-[#555]">
                The ongoing service will cover the agreed hosting, monitoring, security updates, backups and maintenance. New companies and modules can be added as the group grows, with changes reviewed and tested before release. Support arrangements, backup retention and recovery procedures will be documented in the service agreement; new features will be scoped separately.
              </p>
            </div>
            <div className="border-t border-black/20 pt-6">
              <h3 className="text-xl font-bold">Your data, always exportable</h3>
              <p className="mt-4 text-base leading-7 text-[#555]">
                Your business data remains yours, and you will always retain the right to export it. Authorised administrators will be able to download company records and reports in portable formats such as CSV and JSON. GACKS will also assist with complete exports of your business data, including relevant uploaded files and a description of the data structure for migration to another system.
              </p>
            </div>
            <div className="border-t border-black/20 pt-6">
              <h3 className="text-xl font-bold">Independent copies for continuity</h3>
              <p className="mt-4 text-base leading-7 text-[#555]">
                The continuity plan will include scheduled exports to a secure storage location controlled by your group. These copies will be kept separately from the live service so that access to your retained data does not depend solely on GACKS remaining operational. Backup restoration and export completeness will be checked as part of the agreed maintenance process.
              </p>
            </div>
            <div className="border-t border-black/20 pt-6">
              <h3 className="text-xl font-bold">If the service ends</h3>
              <p className="mt-4 text-base leading-7 text-[#555]">
                If you move to another provider, or GACKS ceases trading or can no longer provide the service, the agreed exit process will provide for a complete data export and handover of the available data documentation. Your independently retained exports provide a fallback if a sudden interruption prevents a live handover. Export formats, retention and handover arrangements will be agreed from the outset.
              </p>
            </div>
          </div>
          <p className="mt-10 border-l-4 border-[#1b46f4] pl-6 text-base leading-7 text-[#555]">
            Data ownership and export rights are separate from software licensing. The company applications remain licensed GACKS products; source-code ownership and any handover rights for the custom platform will be specified separately in its development agreement.
          </p>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <SectionLabel>Proposed rollout</SectionLabel>
          <h2 className="mt-5 max-w-3xl font-serif text-5xl leading-[1.04] tracking-[-0.03em] sm:text-6xl">
            Build the foundation.<br /><span className="italic text-[#1b46f4]">Connect the group.</span>
          </h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-2">
            {phases.map((phase) => (
              <li key={phase.title} className="border-t border-black/20 pt-6 pb-4">
                <h3 className="text-xl font-bold">{phase.title}</h3>
                <p className="mt-4 max-w-xl text-base leading-7 text-[#555]">{phase.detail}</p>
              </li>
            ))}
          </ol>
          <p className="mt-7 border-l-4 border-[#1b46f4] pl-6 text-base leading-7 text-[#555]">
            The sequence and delivery schedule will be agreed once the company list, priorities, existing systems and data migration requirements are confirmed.
          </p>
        </div>
      </section>

      <section className="bg-[#111] px-5 py-20 text-white sm:px-8 sm:py-24 lg:px-12">
        <div className="mx-auto max-w-[1280px]">
          <p className="font-geist text-sm font-bold tracking-[0.16em] text-[#ffe733] uppercase">The next discussion</p>
          <h2 className="mt-6 max-w-4xl font-serif text-5xl leading-[1.04] tracking-[-0.03em] sm:text-6xl">
            Map the companies.<br /><span className="italic text-[#ffe733]">Define the shared view.</span>
          </h2>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-white/80">
            Review this approach together, confirm the companies and their priority modules, and agree the reports you want at group level. We can then prepare a detailed scope for the company licences and the custom central platform.
          </p>
          <p className="mt-5 max-w-3xl text-base leading-7 text-white/65">
            This is an initial discussion draft. Final scope, pricing, licence terms and delivery commitments remain to be agreed.
          </p>
          <div className="mt-10"><ProposalActions label="Discuss this draft" /></div>
          <div className="mt-16 flex flex-col gap-3 border-t border-white/20 pt-7 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>GACKS Consulting · Mauritius · info@gacksconsulting.com</p>
            <p>Draft proposal · Ref {proposal.uuid.slice(0, 8).toUpperCase()}</p>
          </div>
        </div>
      </section>
    </article>
  );
}
