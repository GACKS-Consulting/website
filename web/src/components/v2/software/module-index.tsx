import { useLocale } from "next-intl";
import type { ReactNode } from "react";
import { Reveal } from "../reveal";
import { Marker } from "../ui";

// /software: the long list of modules we have already shipped across client
// platforms, grouped by business function (deliberately not by industry).
// Reads like an app sidebar opened up flat.

type Group = { name: string; icon: ReactNode; items: string[] };

export const moduleGroups: Group[] = [
  {
    name: "Reporting",
    icon: <><path d="M3 3v16a2 2 0 0 0 2 2h16" /><path d="m19 9-5 5-4-4-3 3" /></>,
    items: ["Dashboards", "Website analytics", "Quick actions", "End-of-day reports", "Business reports", "Expected cash flow"],
  },
  {
    name: "CRM",
    icon: <><circle cx="9" cy="7" r="4" /><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3.1a4 4 0 0 1 0 7.8M22 21v-2a4 4 0 0 0-3-3.9" /></>,
    items: ["Leads", "Clients & customers", "Appointments", "Booking slots", "Cases", "Referrals", "Marketing email", "Promotions", "Profiles & ratings", "In-app messaging", "Group chats", "Meeting booking"],
  },
  {
    name: "Sales",
    icon: <><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" /><path d="M8 7h8M8 11h8M8 15h5" /></>,
    items: [
      "Quotations",
      "Sales orders",
      "Proforma invoices",
      "Sales invoices",
      "MRA e-invoicing",
      "Billing documents",
      "Delivery notes",
      "After sales",
      "Refunds",
      "Returns",
      "Commission",
    ],
  },
  {
    name: "Inventory",
    icon: <><path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" /><path d="M12 22V12M3.3 7l8.7 5 8.7-5" /></>,
    items: [
      "Product master",
      "Services & packages",
      "Live inventory",
      "Stock counting",
      "Stock in transit",
      "Batches",
      "Pricing",
      "Inter-company transfers",
    ],
  },
  {
    name: "Procurement",
    icon: <><circle cx="8" cy="21" r="1" /><circle cx="19" cy="21" r="1" /><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" /></>,
    items: ["Suppliers", "Purchase orders", "Purchases", "Import purchase orders", "Order tracking"],
  },
  {
    name: "Finance",
    icon: <><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" /><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" /></>,
    items: [
      "Payments",
      "Receipts",
      "Deposit statements",
      "Account statements",
      "Credit facilities",
      "Credit facility receipts",
      "In-house financing",
      "Installment plans",
      "Custom business logic calculator",
      "Petty cash",
      "Finance desk",
      "End-of-day transactions",
    ],
  },
  {
    name: "Accounting",
    icon: <path d="M3 22h18M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 2l8 5H4z" />,
    items: [
      "Chart of accounts",
      "Journals",
      "Trial balance",
      "Trade payables & debtors",
      "Expenses",
      "Expense notes",
      "Accounting codes",
      "Cash account entries",
      "Inventory valuation",
      "Fixed assets",
      "Profit & loss",
      "Balance sheet",
      "VAT reports",
      "VAT locks",
    ],
  },
  {
    name: "Market intelligence",
    icon: <><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" /></>,
    items: ["Market analysis", "Competitor tracking", "Market share", "Milestone tracking"],
  },
  {
    name: "AI & automation",
    icon: <><path d="M12 8V4H8" /><rect width="16" height="12" x="4" y="8" rx="2" /><path d="M2 14h2M20 14h2M15 13v2M9 13v2" /></>,
    items: [
      "AI chat agents",
      "AI booking receptionist",
      "Voice agents",
      "Email agents",
      "AI planning assistants",
      "Personalised recommendations",
      "Plain-language analytics",
      "Image severity scoring",
      "Mood & sentiment detection",
      "Smart user matching",
    ],
  },
  {
    name: "Maps & field work",
    icon: <><path d="M14.1 6.03a2 2 0 0 0 1.8 0l3.65-1.83A1 1 0 0 1 21 5.1v12.28a1 1 0 0 1-.55.9l-4.55 2.27a2 2 0 0 1-1.8 0l-4.2-2.1a2 2 0 0 0-1.8 0l-3.65 1.83A1 1 0 0 1 3 19.38V7.1a1 1 0 0 1 .55-.9L8.1 3.93a2 2 0 0 1 1.8 0Z" /><path d="M15 5.76v15M9 3.24v15" /></>,
    items: ["Incident reporting", "Live map dashboards", "Route planning", "Priority scoring", "Community upvotes"],
  },
  {
    name: "Web & content",
    icon: <><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20" /></>,
    items: ["Website administration", "Website content management system","Web products", "Service pages", "Booking pages", "Blog", "Testimonials", "Banners"],
  },
  {
    name: "Administration",
    icon: <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />,
    items: [
      "Users & roles",
      "Attendance",
      "Ticketing",
      "Audit log",
      "Access log",
      "Locations",
      "Exchange rates",
      "Document templates",
      "Module switches",
      "Data setup",
    ],
  },
];

export const moduleCount = moduleGroups.reduce((n, g) => n + g.items.length, 0);

// French names, keyed by the English text above.
const fr: Record<string, string> = {
  Reporting: "Rapports",
  Dashboards: "Tableaux de bord",
  "Website analytics": "Statistiques du site web",
  "Quick actions": "Actions rapides",
  "End-of-day reports": "Rapports de fin de journée",
  "Business reports": "Rapports d’activité",
  "Expected cash flow": "Trésorerie prévisionnelle",
  Leads: "Prospects",
  "Clients & customers": "Clients",
  Appointments: "Rendez-vous",
  "Booking slots": "Créneaux de réservation",
  Cases: "Dossiers",
  Referrals: "Parrainages",
  "Marketing email": "E-mails marketing",
  Promotions: "Promotions",
  "Profiles & ratings": "Profils et évaluations",
  "In-app messaging": "Messagerie intégrée",
  "Group chats": "Discussions de groupe",
  "Meeting booking": "Prise de rendez-vous",
  Sales: "Ventes",
  Quotations: "Devis",
  "Sales orders": "Commandes clients",
  "Proforma invoices": "Factures proforma",
  "Sales invoices": "Factures de vente",
  "MRA e-invoicing": "Facturation électronique MRA",
  "Billing documents": "Documents de facturation",
  "Delivery notes": "Bons de livraison",
  "After sales": "Après-vente",
  Refunds: "Remboursements",
  Returns: "Retours",
  Commission: "Commissions",
  Inventory: "Stocks",
  "Product master": "Fiches produits",
  "Services & packages": "Services et forfaits",
  "Live inventory": "Stock en direct",
  "Stock counting": "Comptage de stock",
  "Stock in transit": "Stock en transit",
  Batches: "Lots",
  Pricing: "Tarification",
  "Inter-company transfers": "Transferts inter-sociétés",
  Procurement: "Achats",
  Suppliers: "Fournisseurs",
  "Purchase orders": "Bons de commande",
  Purchases: "Achats",
  "Import purchase orders": "Commandes d’importation",
  "Order tracking": "Suivi des commandes",
  Finance: "Finance",
  Payments: "Paiements",
  Receipts: "Reçus",
  "Deposit statements": "Relevés de dépôts",
  "Account statements": "Relevés de compte",
  "Credit facilities": "Facilités de crédit",
  "Credit facility receipts": "Reçus de facilités de crédit",
  "In-house financing": "Financement interne",
  "Installment plans": "Paiements échelonnés",
  "Custom business logic calculator": "Calculateur à règles métier personnalisées",
  "Petty cash": "Petite caisse",
  "Finance desk": "Bureau financier",
  "End-of-day transactions": "Transactions de fin de journée",
  Accounting: "Comptabilité",
  "Chart of accounts": "Plan comptable",
  Journals: "Journaux",
  "Trial balance": "Balance de vérification",
  "Trade payables & debtors": "Fournisseurs et clients débiteurs",
  Expenses: "Dépenses",
  "Expense notes": "Notes de frais",
  "Accounting codes": "Codes comptables",
  "Cash account entries": "Écritures de caisse",
  "Inventory valuation": "Valorisation des stocks",
  "Fixed assets": "Immobilisations",
  "Profit & loss": "Compte de résultat",
  "Balance sheet": "Bilan",
  "VAT reports": "Rapports de TVA",
  "VAT locks": "Verrouillage de TVA",
  "Market intelligence": "Veille commerciale",
  "Market analysis": "Analyse de marché",
  "Competitor tracking": "Suivi de la concurrence",
  "Market share": "Parts de marché",
  "Milestone tracking": "Suivi des échéances",
  "AI & automation": "IA et automatisation",
  "AI chat agents": "Agents conversationnels IA",
  "AI booking receptionist": "Réceptionniste de réservation IA",
  "Voice agents": "Agents vocaux",
  "Email agents": "Agents e-mail",
  "AI planning assistants": "Assistants de planification IA",
  "Personalised recommendations": "Recommandations personnalisées",
  "Plain-language analytics": "Analyses en langage clair",
  "Image severity scoring": "Notation de gravité par image",
  "Mood & sentiment detection": "Détection d’humeur et de sentiment",
  "Smart user matching": "Mise en relation intelligente",
  "Maps & field work": "Cartes et terrain",
  "Incident reporting": "Signalement d’incidents",
  "Live map dashboards": "Cartes en direct",
  "Route planning": "Planification d’itinéraires",
  "Priority scoring": "Notation des priorités",
  "Community upvotes": "Votes de la communauté",
  "Web & content": "Web et contenu",
  "Website administration": "Administration du site",
  "Website content management system": "Système de gestion de contenu du site",
  "Web products": "Produits web",
  "Service pages": "Pages de services",
  "Booking pages": "Pages de réservation",
  Testimonials: "Témoignages",
  Banners: "Bannières",
  Administration: "Administration",
  "Users & roles": "Utilisateurs et rôles",
  Attendance: "Présence",
  Ticketing: "Gestion de tickets",
  "Audit log": "Journal d’audit",
  "Access log": "Journal d’accès",
  Locations: "Sites",
  "Exchange rates": "Taux de change",
  "Document templates": "Modèles de documents",
  "Module switches": "Activation des modules",
  "Data setup": "Paramétrage des données",
};

export function ModuleIndex() {
  const locale = useLocale();
  const tr = (en: string) => (locale === "fr" ? (fr[en] ?? en) : en);
  return (
    <Reveal className="mt-12 rounded-[16px] bg-surface p-6 pb-0 ring-1 ring-line sm:p-8 sm:pb-0">
      <div className="columns-2 gap-8 sm:columns-3 lg:columns-4 lg:gap-10 [column-rule:1px_solid_var(--line)]">
        {moduleGroups.map((g) => (
          <section key={g.name} className="break-inside-avoid pb-8">
            <p className="flex items-center gap-2 text-[13px] font-medium text-fg">
              <svg
                viewBox="0 0 24 24"
                className="size-4 shrink-0 text-brand-text"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                {g.icon}
              </svg>
              {tr(g.name)}
              <span className="ml-auto font-mono text-[11px] font-normal text-faint tabular-nums">{g.items.length}</span>
            </p>
            <ul className="mt-3 grid gap-0.5">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="group/item flex items-center gap-2 rounded-[6px] py-1 text-[13px] text-muted transition-colors hover:text-fg sm:text-sm"
                >
                  <Marker className="size-1.5 opacity-0 transition-opacity group-hover/item:opacity-100" />
                  <span className="-ml-3.5 transition-transform group-hover/item:translate-x-3.5">{tr(item)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </Reveal>
  );
}
