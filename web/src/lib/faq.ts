import type { T } from "@/lib/i18n";

export type Faq = { question: string; answer: string };

// No prices here: every project gets a fixed quote instead.
export function getHomeFaq(t: T): Faq[] {
  return [
    {
      question: t("How much does a website cost?", "Combien coûte un site web ?"),
      answer: t(
        "It depends on what you need: the number of pages, an online store, payments and integrations. Tell us about your project and we send a fixed quote in rupees before any work begins, with hosting and care priced alongside it.",
        "Cela dépend de vos besoins : le nombre de pages, une boutique en ligne, les paiements et les intégrations. Parlez-nous de votre projet et nous vous envoyons un devis ferme en roupies avant le début du travail, avec l’hébergement et le suivi chiffrés en même temps.",
      ),
    },
    {
      question: t("How long does it take?", "Combien de temps cela prend-il ?"),
      answer: t(
        "Most websites launch in two to three weeks once we have your content. Custom software is planned in phases, and each phase has its own timeline agreed up front.",
        "La plupart des sites sont lancés en deux à trois semaines une fois que nous avons votre contenu. Les logiciels sur mesure sont planifiés par phases, chacune avec son propre calendrier convenu à l’avance.",
      ),
    },
    {
      question: t("Do you host and maintain it?", "Hébergez-vous et entretenez-vous le site ?"),
      answer: t(
        "Yes. We host, update and look after what we build, and you can reach us on WhatsApp when something needs changing.",
        "Oui. Nous hébergeons, mettons à jour et suivons ce que nous créons, et vous pouvez nous joindre sur WhatsApp dès que quelque chose doit changer.",
      ),
    },
    {
      question: t("Can I accept online payments?", "Puis-je accepter des paiements en ligne ?"),
      answer: t(
        "Yes. We integrate local payment providers such as MIPS into online stores. The integration is quoted separately, and provider fees are charged by the provider.",
        "Oui. Nous intégrons des prestataires de paiement locaux comme MIPS aux boutiques en ligne. L’intégration est chiffrée séparément, et les frais du prestataire sont à sa charge.",
      ),
    },
    {
      question: t("What is Asteli, and who is it for?", "Qu’est-ce qu’Asteli, et à qui s’adresse-t-il ?"),
      answer: t(
        "Asteli is our shop software: an online store, point of sale, inventory, orders, deliveries and invoicing in one system. It's built for Mauritian shops that sell both in-store and online.",
        "Asteli est notre logiciel pour boutiques : boutique en ligne, point de vente, inventaire, commandes, livraisons et facturation dans un seul système. Il est conçu pour les commerces mauriciens qui vendent à la fois en magasin et en ligne.",
      ),
    },
    {
      question: t("Do you work with larger companies?", "Travaillez-vous avec de grandes entreprises ?"),
      answer: t(
        "Yes. For groups and enterprises we build custom platforms, starting with discovery, then delivering in phases with a pilot before a full rollout.",
        "Oui. Pour les groupes et les grandes entreprises, nous créons des plateformes sur mesure, en commençant par une phase de découverte, puis en livrant par phases avec un pilote avant le déploiement complet.",
      ),
    },
    {
      question: t(
        "Who owns the website, the software and the data?",
        "Qui est propriétaire du site web, du logiciel et des données ?",
      ),
      answer: t(
        "Your website and your data are yours. Our software products, like Asteli and Reservli, stay ours: you use them as a customer and your systems connect to them through our API. Ownership for custom projects is set out in each contract.",
        "Votre site web et vos données vous appartiennent. Nos produits logiciels, comme Asteli et Reservli, restent les nôtres : vous les utilisez en tant que client et vos systèmes s’y connectent via notre API. La propriété des projets sur mesure est précisée dans chaque contrat.",
      ),
    },
    {
      question: t("Do you work outside Mauritius?", "Travaillez-vous en dehors de Maurice ?"),
      answer: t(
        "Yes. Most of our clients are in Mauritius, and we also work remotely with businesses in the UAE and across Africa.",
        "Oui. La plupart de nos clients sont à Maurice, et nous travaillons aussi à distance avec des entreprises aux Émirats arabes unis et en Afrique.",
      ),
    },
  ];
}
