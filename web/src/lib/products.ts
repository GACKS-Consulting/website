// The two GACKS SaaS products. Claims here must match what the product
// actually does. For Asteli, check base-ecommerce/docs/
// GACKS-master-feature-list-reviewed.md before changing copy. In particular,
// payments are *recorded*, not processed; there is no MRA fiscalisation,
// offline POS or route optimisation.

import type { T } from "@/lib/i18n";

export type Product = {
  slug: "asteli" | "reservli";
  name: string;
  status: string;
  oneLiner: string;
  description: string;
  audience: string;
};

export function getAsteli(t: T): Product {
  return {
    slug: "asteli",
    name: "Asteli",
    status: t("Early access", "Accès anticipé"),
    oneLiner: t(
      "Your shop and your online store, on one system",
      "Votre boutique et votre magasin en ligne, sur un seul système",
    ),
    description: t(
      "One stock for the shop and the website, set up and supported by our team in Mauritius.",
      "Un seul stock pour la boutique et le site web, mis en place et suivi par notre équipe à Maurice.",
    ),
    audience: t("Shops and retailers", "Boutiques et commerçants"),
  };
}

export function getReservli(t: T): Product {
  return {
    slug: "reservli",
    name: "Reservli",
    status: t("Coming soon", "Bientôt disponible"),
    oneLiner: t(
      "Online booking for barbers, salons and studios",
      "Réservation en ligne pour barbiers, salons et studios",
    ),
    // TODO: confirm against what Reservli actually does (plan §11, question 1).
    description: t(
      "Your services and prices online, and customers who book themselves instead of calling.",
      "Vos services et vos tarifs en ligne, et des clients qui réservent eux-mêmes au lieu d'appeler.",
    ),
    audience: t("Barbers, salons and studios", "Barbiers, salons et studios"),
  };
}

export type AsteliView = "store" | "pos" | "inventory" | "orders" | "invoices";

export function getAsteliFeatures(t: T): {
  id: AsteliView;
  label: string;
  title: string;
  body: string;
}[] {
  return [
    {
      id: "store",
      label: t("Online store", "Boutique en ligne"),
      title: t("A storefront in English and French", "Une vitrine en anglais et en français"),
      body: t(
        "Your branding, your catalogue, guest checkout and promotions, on a site customers can find.",
        "Votre image de marque, votre catalogue, le paiement sans compte et les promotions, sur un site que vos clients peuvent trouver.",
      ),
    },
    {
      id: "pos",
      label: t("Point of sale", "Point de vente"),
      title: t("Sell in the shop from the same stock", "Vendez en magasin à partir du même stock"),
      body: t(
        "A touch-friendly till with receipts and daily totals. Record cash, card, Juice, blink and my.t money sales.",
        "Une caisse tactile avec reçus et totaux journaliers. Enregistrez les ventes en espèces, par carte, Juice, blink et my.t money.",
      ),
    },
    {
      id: "inventory",
      label: t("Inventory", "Inventaire"),
      title: t("One stock ledger for every channel", "Un seul registre de stock pour tous les canaux"),
      body: t(
        "Variants, locations and low-stock alerts, so the website never sells what the shelf doesn't have.",
        "Variantes, emplacements et alertes de stock bas : le site ne vend jamais ce que l'étagère n'a pas.",
      ),
    },
    {
      id: "orders",
      label: t("Orders & delivery", "Commandes et livraison"),
      title: t("From order to doorstep", "De la commande à la porte du client"),
      body: t(
        "Prepare, dispatch and hand over to drivers, with cash collection tracked at every step.",
        "Préparez, expédiez et confiez aux livreurs, avec le suivi des encaissements à chaque étape.",
      ),
    },
    {
      id: "invoices",
      label: t("Quotes & invoices", "Devis et factures"),
      title: t("Paperwork that writes itself", "Des documents qui se rédigent tout seuls"),
      body: t(
        "Printable quotes and invoices, customer history, a live dashboard and CSV export.",
        "Devis et factures imprimables, historique client, tableau de bord en direct et export CSV.",
      ),
    },
  ];
}
