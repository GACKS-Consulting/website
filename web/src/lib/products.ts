// The two GACKS SaaS products. Claims here must match what the product
// actually does. For Asteli, check base-ecommerce/docs/
// GACKS-master-feature-list-reviewed.md before changing copy. In particular,
// payments are *recorded*, not processed; there is no MRA fiscalisation,
// offline POS or route optimisation.

export type ProductStatus = "Early access" | "Coming soon";

export type Product = {
  slug: "asteli" | "reservli";
  name: string;
  status: ProductStatus;
  oneLiner: string;
  description: string;
  audience: string;
};

export const asteli: Product = {
  slug: "asteli",
  name: "Asteli",
  status: "Early access",
  oneLiner: "Your shop and your online store, on one system",
  description:
    "One stock for the shop and the website, set up and supported by our team in Mauritius.",
  audience: "Shops and retailers",
};

export const reservli: Product = {
  slug: "reservli",
  name: "Reservli",
  status: "Coming soon",
  oneLiner: "Online booking for barbers, salons and studios",
  // TODO: confirm against what Reservli actually does (plan §11, question 1).
  description:
    "Your services and prices online, and customers who book themselves instead of calling.",
  audience: "Barbers, salons and studios",
};

export type AsteliView = "store" | "pos" | "inventory" | "orders" | "invoices";

export const asteliFeatures: {
  id: AsteliView;
  label: string;
  title: string;
  body: string;
}[] = [
  {
    id: "store",
    label: "Online store",
    title: "A storefront in English and French",
    body: "Your branding, your catalogue, guest checkout and promotions, on a site customers can find.",
  },
  {
    id: "pos",
    label: "Point of sale",
    title: "Sell in the shop from the same stock",
    body: "A touch-friendly till with receipts and daily totals. Record cash, card, Juice, blink and my.t money sales.",
  },
  {
    id: "inventory",
    label: "Inventory",
    title: "One stock ledger for every channel",
    body: "Variants, locations and low-stock alerts, so the website never sells what the shelf doesn't have.",
  },
  {
    id: "orders",
    label: "Orders & delivery",
    title: "From order to doorstep",
    body: "Prepare, dispatch and hand over to drivers, with cash collection tracked at every step.",
  },
  {
    id: "invoices",
    label: "Quotes & invoices",
    title: "Paperwork that writes itself",
    body: "Printable quotes and invoices, customer history, a live dashboard and CSV export.",
  },
];
