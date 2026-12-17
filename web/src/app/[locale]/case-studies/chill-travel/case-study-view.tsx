import Image from "next/image";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Callout, H2, LI, P, Strong, UL } from "@/components/blog/prose";
import { ArticleImage } from "@/components/blog/article-image";
import { ReadingProgress } from "@/components/blog/reading-progress";
import { FinalCta } from "@/components/v2/home/sections";
import { BrowserFrame } from "@/components/v2/ui";
import { LeadFlowDiagram } from "@/components/v2/case-studies/diagrams/lead-flow-diagram";
import { OnePlatformDiagram } from "@/components/v2/case-studies/diagrams/one-platform-diagram";
import { getCaseStudy } from "@/lib/case-studies";
import { useT } from "@/lib/i18n";

// Chill Travel & Tours. Everything described here exists in the platform we
// built for them (Meta lead-ad webhook, enquiry inbox, duplicate checks,
// reminders, per-user access and location sign-in). Add measured results and
// a client quote here once Chill has signed them off.

export function CaseStudyView() {
  const t = useT();
  const study = getCaseStudy("chill-travel", useLocale())!;

  const facts: [string, string][] = [
    [t("Client", "Client"), study.client],
    [t("Industry", "Secteur"), study.industry],
    [t("What we built", "Ce que nous avons construit"), study.services.join(", ")],
    [t("Built with", "Technologies"), "Go, PostgreSQL, Next.js"],
  ];

  return (
    <div data-v2 className="bg-canvas text-fg">
      <ReadingProgress targetId="case-study-body" />

      <header className="mx-auto max-w-[760px] px-4 pt-28 sm:px-6 sm:pt-32">
        <nav aria-label={t("Breadcrumb", "Fil d’Ariane")} className="rise text-sm text-faint">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/case-studies" className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-fg">
                <span aria-hidden>←</span> {t("Case studies", "Études de cas")}
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li className="text-muted">{study.client}</li>
          </ol>
        </nav>

        <h1
          className="rise mt-6 text-[36px] leading-[1.08] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[48px] lg:text-[56px]"
          style={{ animationDelay: "40ms" }}
        >
          {t("Every lead in one inbox, every employee on", "Chaque prospect dans une seule boîte, chaque employé sur")}{" "}
          <span className="text-brand-display">{t("one platform", "une seule plateforme")}</span>
        </h1>

        <p
          className="rise mt-6 text-[18px] leading-[1.6] text-muted sm:text-[20px] dark:text-fg/80"
          style={{ animationDelay: "80ms" }}
        >
          {study.description}
        </p>

        <dl
          className="rise mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-5 sm:grid-cols-4"
          style={{ animationDelay: "120ms" }}
        >
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs text-faint">{label}</dt>
              <dd className="mt-1 text-sm text-fg">{value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <div className="mx-auto max-w-[960px] px-4 pt-12 sm:px-6">
        <BrowserFrame url={study.url}>
          <Image
            src={study.cover.src}
            alt={study.coverAlt}
            width={study.cover.width}
            height={study.cover.height}
            sizes="(min-width: 1024px) 960px, 100vw"
            quality={90}
            priority
            className="block h-auto w-full"
          />
        </BrowserFrame>
      </div>

      <div className="mx-auto max-w-[760px] px-4 pt-4 sm:px-6">
        <article id="case-study-body">
          <H2 id="the-challenge">{t("The challenge", "Le défi")}</H2>
          <P>
            {t(
              "Chill Travel & Tours sells holidays, flights, hotels and tours from Mauritius. Enquiries came from everywhere: Facebook and Instagram lead ads, the contact form on their website, and partners sending customers their way. Each one arrived somewhere different, and whoever saw it first had to copy it somewhere useful.",
              "Chill Travel & Tours vend des séjours, des vols, des hôtels et des excursions depuis Maurice. Les demandes arrivaient de partout : publicités à formulaire sur Facebook et Instagram, formulaire de contact du site, partenaires qui leur envoyaient des clients. Chacune arrivait à un endroit différent, et la première personne qui la voyait devait la recopier ailleurs.",
            )}
          </P>
          <P>
            {t(
              "Behind that, the team worked across separate tools for customers, quotes, invoices and payments. Nobody had the full picture of a client, follow-ups depended on memory, and a lead the business had paid for could simply go quiet.",
              "Derrière, l’équipe jonglait entre des outils séparés pour les clients, les devis, les factures et les paiements. Personne n’avait la vue complète d’un client, les relances reposaient sur la mémoire, et un prospect payé en publicité pouvait tout simplement tomber dans l’oubli.",
            )}
          </P>

          <H2 id="leads-that-arrive-on-their-own">
            {t("Leads that arrive on their own", "Des prospects qui arrivent tout seuls")}
          </H2>
          <P>
            {t(
              "We connected every lead source to a single enquiry inbox, so nobody copies anything by hand any more:",
              "Nous avons relié chaque source de prospects à une boîte de demandes unique, pour que plus personne ne recopie quoi que ce soit à la main :",
            )}
          </P>
          <UL>
            <LI>
              <Strong>{t("Facebook and Instagram lead ads.", "Publicités à formulaire Facebook et Instagram.")}</Strong>{" "}
              {t(
                "When someone fills in a Meta lead form, the platform receives it within seconds, fetches their answers and files them in the inbox. If Meta sends the same lead twice, it is only stored once.",
                "Quand quelqu’un remplit un formulaire Meta, la plateforme le reçoit en quelques secondes, récupère ses réponses et les classe dans la boîte. Si Meta envoie deux fois le même prospect, il n’est enregistré qu’une fois.",
              )}
            </LI>
            <LI>
              <Strong>{t("The website.", "Le site web.")}</Strong>{" "}
              {t(
                "Enquiries from chill.mu land in the same inbox with the destination, dates and travellers already filled in, and the visitor gets a confirmation email straight away.",
                "Les demandes de chill.mu arrivent dans la même boîte avec la destination, les dates et les voyageurs déjà renseignés, et le visiteur reçoit aussitôt un e-mail de confirmation.",
              )}
            </LI>
            <LI>
              <Strong>{t("Partners.", "Les partenaires.")}</Strong>{" "}
              {t(
                "A partner’s referral code follows the customer through to their enquiry, so Chill always knows who sent them.",
                "Le code de parrainage d’un partenaire suit le client jusqu’à sa demande, pour que Chill sache toujours qui l’a envoyé.",
              )}
            </LI>
          </UL>
          <P>
            {t(
              "From the inbox, one click turns an enquiry into a lead, a customer or a quotation. Before a new record is created, the platform checks for an existing customer with the same details, so the same person doesn’t end up on file three times.",
              "Depuis la boîte, un clic transforme une demande en prospect, en client ou en devis. Avant de créer une fiche, la plateforme cherche un client existant avec les mêmes coordonnées, pour que la même personne ne soit pas enregistrée trois fois.",
            )}
          </P>

          <LeadFlowDiagram />

          <ArticleImage
            src="/v2/case-studies/chill/enquiry-inbox.webp"
            alt={t(
              "Chill’s enquiry inbox listing website and Facebook lead-ad requests with their status",
              "La boîte de demandes de Chill, avec les demandes du site et des publicités Facebook et leur statut",
            )}
            width={2400}
            height={1500}
            wide
            caption={t(
              "The enquiry inbox. Facebook lead ads and website enquiries arrive in the same list, tagged by source. Shown with demo data.",
              "La boîte de demandes. Publicités Facebook et demandes du site arrivent dans la même liste, classées par source. Données de démonstration.",
            )}
          />

          <H2 id="no-lead-goes-quiet">{t("No lead goes quiet", "Aucun prospect n’est oublié")}</H2>
          <P>
            {t(
              "Every lead gets follow-ups and tasks with a due time. Reminders go out by email and push notification even when nobody has the platform open, and staff are alerted the moment a new enquiry arrives. Follow-ups have their own screen and calendar, so the team starts each day from what is due rather than from memory.",
              "Chaque prospect a ses relances et ses tâches avec une échéance. Les rappels partent par e-mail et par notification push même quand personne n’a la plateforme ouverte, et l’équipe est prévenue dès qu’une nouvelle demande arrive. Les relances ont leur propre écran et leur calendrier : l’équipe commence chaque journée par ce qui est dû, pas par ce dont elle se souvient.",
            )}
          </P>

          <ArticleImage
            src="/v2/case-studies/chill/leads.webp"
            alt={t(
              "Chill’s lead list showing each lead’s contact details, assigned agent and pipeline stage",
              "La liste des prospects de Chill, avec les coordonnées, l’agent responsable et l’étape de chaque prospect",
            )}
            width={2400}
            height={1500}
            wide
            caption={t(
              "Every lead has an owner and a stage, from New to Won. Shown with demo data.",
              "Chaque prospect a un responsable et une étape, de Nouveau à Gagné. Données de démonstration.",
            )}
          />

          <Callout label={t("In short", "En bref")}>
            {t(
              "A lead the business paid for now goes from ad, to inbox, to a named person with a reminder, without anyone copying a single field.",
              "Un prospect payé en publicité passe désormais de l’annonce à la boîte, puis à une personne responsable avec un rappel, sans que personne ne recopie un seul champ.",
            )}
          </Callout>

          <H2 id="one-platform-for-the-whole-team">
            {t("One platform for the whole team", "Une seule plateforme pour toute l’équipe")}
          </H2>
          <P>
            {t(
              "The rest of the business moved onto the same platform. Customers, leads, quotations, invoices, payments, packages and seasonal pricing, suppliers, marketing emails and even the website’s content are now managed in one place, from one login, in English or French.",
              "Le reste de l’activité a rejoint la même plateforme. Clients, prospects, devis, factures, paiements, forfaits et tarifs saisonniers, fournisseurs, e-mails marketing et même le contenu du site web se gèrent maintenant au même endroit, avec un seul identifiant, en français ou en anglais.",
            )}
          </P>

          <OnePlatformDiagram />
          <P>
            {t(
              "Putting every employee on one system meant deciding carefully who sees what:",
              "Réunir tous les employés sur un même système impliquait de décider avec soin qui voit quoi :",
            )}
          </P>
          <UL>
            <LI>
              <Strong>{t("Roles and permissions.", "Rôles et permissions.")}</Strong>{" "}
              {t(
                "Admins, managers and agents each get access to the modules they need, set per person.",
                "Administrateurs, managers et agents ont accès aux modules dont ils ont besoin, réglés personne par personne.",
              )}
            </LI>
            <LI>
              <Strong>{t("Record-level access.", "Accès fiche par fiche.")}</Strong>{" "}
              {t(
                "Leads and customers can be kept private to the agent handling them, or shared with the team.",
                "Prospects et clients peuvent rester privés à l’agent qui les suit, ou être partagés avec l’équipe.",
              )}
            </LI>
            <LI>
              <Strong>{t("Location-based sign-in.", "Connexion selon le lieu.")}</Strong>{" "}
              {t(
                "Each employee can be allowed to sign in from the office, a district or a country. From anywhere else, the sign-in needs approval by email, and every attempt is logged.",
                "Chaque employé peut être autorisé à se connecter depuis le bureau, un district ou un pays. Depuis ailleurs, la connexion doit être approuvée par e-mail, et chaque tentative est enregistrée.",
              )}
            </LI>
          </UL>

          <H2 id="what-changed">{t("What changed", "Ce qui a changé")}</H2>
          <P>
            {t(
              "Chill’s team no longer hunts for enquiries or retypes them. Every lead, from every channel, is in one inbox within seconds of being sent. Each one has an owner and a next step, and everyone works from the same customer record, from first enquiry to paid invoice.",
              "L’équipe de Chill ne cherche plus les demandes et ne les recopie plus. Chaque prospect, quel que soit le canal, est dans la boîte quelques secondes après l’envoi. Chacun a un responsable et une prochaine étape, et tout le monde travaille sur la même fiche client, de la première demande à la facture payée.",
            )}
          </P>
          <P>
            {t(
              "If your leads are scattered across ads, forms and inboxes, and your team is spread across tools, that’s exactly the kind of system we build.",
              "Si vos prospects sont éparpillés entre publicités, formulaires et boîtes mail, et votre équipe entre plusieurs outils, c’est exactement le type de système que nous construisons.",
            )}
          </P>
        </article>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 pb-24 text-sm sm:pb-32 mt-16">
          <Link href="/case-studies" className="inline-flex items-center gap-1.5 text-muted transition-colors duration-150 hover:text-fg">
            <span aria-hidden>←</span> {t("All case studies", "Toutes les études de cas")}
          </Link>
          <span className="text-faint">{t("Built by the GACKS team in Mauritius", "Réalisé par l’équipe GACKS à Maurice")}</span>
        </div>
      </div>

      <FinalCta />
    </div>
  );
}
