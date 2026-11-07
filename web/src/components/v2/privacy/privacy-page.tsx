import { Link } from "@/i18n/navigation";
import type { ReactNode } from "react";
import { H2, LI, P, Strong, Table, UL } from "@/components/blog/prose";
import { useT } from "@/lib/i18n";
import { organization } from "@/lib/site";
import { Container, Label } from "../ui";

// v2 privacy policy, drafted against the Mauritius Data Protection Act 2017,
// in English and French. DRAFT: every <Fill> below is a detail only GACKS can
// supply. Fill them in and have both versions reviewed before relying on them.
// It describes what the site actually does today: the contact form (to a
// Google Sheet via Apps Script), first-party analytics, Google Analytics 4 and
// WhatsApp links.

export const PRIVACY_UPDATED = { en: "7 November 2026", fr: "7 novembre 2026" };

/** A detail still to be supplied. Highlighted so it can't be missed. */
function Fill({ children }: { children: ReactNode }) {
  return <mark className="rounded-[4px] bg-accent/25 px-1 text-fg">[{children}]</mark>;
}

export function PrivacyPage() {
  const t = useT();
  const email = organization.email;
  const mail = (
    <a href={`mailto:${email}`} className="text-brand-text underline decoration-line-strong underline-offset-4 hover:decoration-current">
      {email}
    </a>
  );

  const sections = [
    { id: "who-we-are", title: t("Who we are", "Qui nous sommes") },
    { id: "what-we-collect", title: t("What we collect", "Ce que nous collectons") },
    { id: "why", title: t("Why we use it", "Pourquoi nous l’utilisons") },
    { id: "sharing", title: t("Who we share it with", "Avec qui nous le partageons") },
    { id: "transfers", title: t("Transfers outside Mauritius", "Transferts hors de Maurice") },
    { id: "retention", title: t("How long we keep it", "Combien de temps nous le conservons") },
    { id: "storage", title: t("Cookies and browser storage", "Cookies et stockage du navigateur") },
    { id: "security", title: t("How we protect it", "Comment nous le protégeons") },
    { id: "rights", title: t("Your rights", "Vos droits") },
    { id: "breaches", title: t("If something goes wrong", "En cas de problème") },
    { id: "children", title: t("Children", "Enfants") },
    { id: "complaints", title: t("Complaints", "Réclamations") },
    { id: "changes", title: t("Changes to this policy", "Modifications de cette politique") },
  ];

  return (
    <div data-v2 className="bg-canvas text-fg">
      <section className="pt-28 pb-12 sm:pt-32 sm:pb-16">
        <Container>
          <Label className="rise">{t("Legal", "Mentions légales")}</Label>
          <h1
            className="rise mt-6 text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-fg sm:text-[56px]"
            style={{ animationDelay: "40ms" }}
          >
            {t("Privacy policy", "Politique de confidentialité")}
          </h1>
          <p className="rise mt-4 text-sm text-faint" style={{ animationDelay: "60ms" }}>
            {t(`Last updated ${PRIVACY_UPDATED.en}`, `Dernière mise à jour : ${PRIVACY_UPDATED.fr}`)}
          </p>

          {/* The short version */}
          <div className="rise mt-10 max-w-[760px] rounded-[16px] bg-surface p-6 ring-1 ring-line sm:p-8" style={{ animationDelay: "100ms" }}>
            <p className="text-[15px] font-medium text-fg">{t("The short version", "En bref")}</p>
            <ul className="mt-4 grid gap-2.5 text-[15px] leading-relaxed text-muted">
              {[
                t(
                  "We only collect what you send us and basic, anonymous information about how the site is used.",
                  "Nous ne collectons que ce que vous nous envoyez et des informations de base, anonymes, sur l’utilisation du site.",
                ),
                t(
                  "We use your details to reply to you and to work with you, never to sell or rent them.",
                  "Nous utilisons vos coordonnées pour vous répondre et travailler avec vous, jamais pour les vendre ou les louer.",
                ),
                t(
                  "We follow the Mauritius Data Protection Act 2017, and you can ask us to see, correct or delete your data at any time.",
                  "Nous respectons le Data Protection Act 2017 de Maurice, et vous pouvez nous demander à tout moment de consulter, corriger ou supprimer vos données.",
                ),
              ].map((point) => (
                <li key={point} className="relative pl-5">
                  <span aria-hidden className="absolute top-[0.6em] left-0 size-1.5 rounded-[1.5px] bg-accent" />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="pb-24 sm:pb-32">
        <Container className="grid gap-12 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
          {/* Contents */}
          <nav aria-label={t("Contents", "Sommaire")} className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-[13px] text-faint">{t("On this page", "Sur cette page")}</p>
              <ol className="mt-3 grid gap-1.5 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`} className="text-muted transition-colors hover:text-fg">
                      {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="min-w-0 max-w-[720px] [&>h2:first-child]:mt-0">
            <H2 id="who-we-are">{sections[0].title}</H2>
            <P>
              {t(
                "This website is run by the GACKS team (“GACKS”, “we”), based in Mauritius. We are responsible for the personal data described here, which means we decide how and why it is used.",
                "Ce site web est exploité par l’équipe GACKS (« GACKS », « nous »), basée à Maurice. Nous sommes responsables des données personnelles décrites ici, c’est-à-dire que nous décidons comment et pourquoi elles sont utilisées.",
              )}
            </P>
            <P>
              {t(
                "GACKS is in the process of being registered as a business. Once that is done, we will add our registered company details here and register with the Data Protection Office as the Act requires. For anything about your data, write to",
                "GACKS est en cours d’immatriculation en tant qu’entreprise. Une fois cette étape terminée, nous ajouterons ici les informations légales de notre société et nous nous enregistrerons auprès du Data Protection Office, comme la loi l’exige. Pour toute question sur vos données, écrivez à",
              )}{" "}
              {mail} {t("or call", "ou appelez le")}{" "}
              <a href={`tel:${organization.telephone}`} className="text-brand-text">
                {organization.telephone.replace(/^\+230(\d{4})(\d{4})$/, "+230 $1 $2")}
              </a>
              .
            </P>

            <H2 id="what-we-collect">{sections[1].title}</H2>
            <P>
              <Strong>{t("When you contact us through the website.", "Lorsque vous nous contactez via le site.")}</Strong>{" "}
              {t(
                "Your name, your phone number or email address, and, if you choose to add them, your company, budget, the service you are interested in and your message. We also record the page you sent the form from and your browser type, to spot problems with the form. The same applies when you request a demo.",
                "Votre nom, votre numéro de téléphone ou votre adresse e-mail et, si vous choisissez de les ajouter, votre entreprise, votre budget, le service qui vous intéresse et votre message. Nous enregistrons aussi la page d’où vous avez envoyé le formulaire et votre type de navigateur, afin de repérer d’éventuels problèmes avec le formulaire. Il en va de même lorsque vous demandez une démonstration.",
              )}
            </P>
            <P>
              <Strong>{t("When you message, email or call us.", "Lorsque vous nous écrivez, nous envoyez un e-mail ou nous appelez.")}</Strong>{" "}
              {t(
                "Whatever you send us, and your contact details. If you use WhatsApp, the conversation also passes through WhatsApp, which is run by Meta under its own privacy policy.",
                "Tout ce que vous nous envoyez, ainsi que vos coordonnées. Si vous utilisez WhatsApp, la conversation transite aussi par WhatsApp, exploité par Meta selon sa propre politique de confidentialité.",
              )}
            </P>
            <P>
              <Strong>{t("When you browse the site.", "Lorsque vous naviguez sur le site.")}</Strong>{" "}
              {t("We measure how the site is used so we can improve it:", "Nous mesurons l’utilisation du site afin de l’améliorer :")}
            </P>
            <UL>
              <LI>
                {t(
                  "Our own analytics records the pages you view, the buttons you click, how long you stay, the site that sent you here, your type of device and your country. It is tied to a random identifier stored in your browser, not to your name.",
                  "Nos propres statistiques enregistrent les pages que vous consultez, les boutons sur lesquels vous cliquez, la durée de votre visite, le site qui vous a envoyé ici, votre type d’appareil et votre pays. Elles sont liées à un identifiant aléatoire stocké dans votre navigateur, pas à votre nom.",
                )}
              </LI>
              <LI>
                {t(
                  "Google Analytics uses cookies to do something similar and processes your IP address to work out an approximate location.",
                  "Google Analytics utilise des cookies pour un usage similaire et traite votre adresse IP pour déterminer une localisation approximative.",
                )}
              </LI>
            </UL>
            <P>
              <Strong>{t("When you become a client.", "Lorsque vous devenez client.")}</Strong>{" "}
              {t(
                "The details we need to run the project and to bill you, such as billing contacts, invoices and project correspondence.",
                "Les informations dont nous avons besoin pour mener le projet et vous facturer, comme les contacts de facturation, les factures et la correspondance du projet.",
              )}
            </P>
            <P>
              {t(
                "We do not ask for sensitive data, such as health information, and we ask you not to send it to us.",
                "Nous ne demandons pas de données sensibles, comme des informations de santé, et nous vous demandons de ne pas nous en envoyer.",
              )}
            </P>

            <H2 id="why">{sections[2].title}</H2>
            <P>
              {t(
                "The Act only allows us to use personal data when we have a lawful reason. Ours are:",
                "La loi ne nous autorise à utiliser des données personnelles que si nous avons une base légale. Les nôtres sont :",
              )}
            </P>
            <Table
              caption={t(
                "How we use personal data and our lawful reason for each use",
                "Comment nous utilisons les données personnelles et la base légale de chaque usage",
              )}
              head={[t("What we do", "Ce que nous faisons"), t("Our lawful reason", "Notre base légale")]}
              rows={[
                [
                  t("Reply to your enquiry and prepare a quote", "Répondre à votre demande et préparer un devis"),
                  t(
                    "You asked us to, before entering into a contract, and your consent when you send us the form",
                    "Vous nous l’avez demandé, avant la conclusion d’un contrat, et votre consentement lorsque vous nous envoyez le formulaire",
                  ),
                ],
                [
                  t("Deliver and support the work we agree on", "Réaliser et assurer le suivi du travail convenu"),
                  t("Performing our contract with you", "L’exécution de notre contrat avec vous"),
                ],
                [
                  t("Keep invoices and accounting records", "Conserver les factures et les documents comptables"),
                  t("Our legal obligations, including tax law", "Nos obligations légales, y compris fiscales"),
                ],
                [
                  t("Measure and improve the website", "Mesurer et améliorer le site web"),
                  t(
                    "Our legitimate interest in running a useful site, or your consent where it is needed for cookies",
                    "Notre intérêt légitime à exploiter un site utile, ou votre consentement lorsqu’il est nécessaire pour les cookies",
                  ),
                ],
                [
                  t("Keep the site and our systems secure", "Assurer la sécurité du site et de nos systèmes"),
                  t("Our legitimate interest in protecting the site and your data", "Notre intérêt légitime à protéger le site et vos données"),
                ],
              ]}
            />
            <P>
              {t(
                "We do not sell or rent your data, and we do not use it to make decisions about you by automated means alone. We only send you marketing messages if you have agreed to receive them, and you can stop them at any time.",
                "Nous ne vendons ni ne louons vos données, et nous ne les utilisons pas pour prendre des décisions vous concernant par des moyens uniquement automatisés. Nous ne vous envoyons des messages commerciaux que si vous avez accepté d’en recevoir, et vous pouvez les arrêter à tout moment.",
              )}
            </P>

            <H2 id="sharing">{sections[3].title}</H2>
            <P>
              {t(
                "We share data only with the service providers that help us run GACKS, and only what they need:",
                "Nous ne partageons des données qu’avec les prestataires qui nous aident à faire fonctionner GACKS, et uniquement ce dont ils ont besoin :",
              )}
            </P>
            <UL>
              <LI>
                <Strong>Google</Strong>,{" "}
                {t(
                  "which stores contact form submissions in a Google Sheet (through Google Apps Script) and provides Google Analytics.",
                  "qui stocke les messages du formulaire de contact dans une feuille Google Sheets (via Google Apps Script) et fournit Google Analytics.",
                )}
              </LI>
              <LI>
                <Strong>{t("Our hosting provider", "Notre hébergeur")}</Strong>,{" "}
                <Fill>{t("hosting provider and server location", "hébergeur et emplacement du serveur")}</Fill>,{" "}
                {t("which runs the website and our analytics server.", "qui fait fonctionner le site web et notre serveur de statistiques.")}
              </LI>
              <LI>
                <Strong>Meta</Strong>, {t("when you choose to contact us on WhatsApp.", "lorsque vous choisissez de nous contacter sur WhatsApp.")}
              </LI>
            </UL>
            <P>
              {t(
                "We may also disclose data when the law requires it, for example to a court or a public authority with the power to ask for it.",
                "Nous pouvons aussi divulguer des données lorsque la loi l’exige, par exemple à un tribunal ou à une autorité publique habilitée à les demander.",
              )}
            </P>

            <H2 id="transfers">{sections[4].title}</H2>
            <P>
              {t(
                "Some of our providers, such as Google and Meta, may store or process data outside Mauritius. When that happens we rely on the safeguards the Act requires, such as the provider’s contractual commitments to protect personal data, and we only use providers that offer them.",
                "Certains de nos prestataires, comme Google et Meta, peuvent stocker ou traiter des données en dehors de Maurice. Dans ce cas, nous nous appuyons sur les garanties exigées par la loi, comme les engagements contractuels du prestataire de protéger les données personnelles, et nous ne recourons qu’à des prestataires qui les offrent.",
              )}
            </P>

            <H2 id="retention">{sections[5].title}</H2>
            <P>{t("We keep personal data only as long as we need it:", "Nous ne conservons les données personnelles que le temps nécessaire :")}</P>
            <Table
              caption={t("How long each type of personal data is kept", "Durée de conservation de chaque type de données personnelles")}
              head={[t("Data", "Données"), t("How long", "Durée")]}
              rows={[
                [
                  t("Enquiries that do not become projects", "Demandes qui ne deviennent pas des projets"),
                  t("24 months after our last contact, then deleted", "24 mois après notre dernier échange, puis supprimées"),
                ],
                [
                  t("Client and project records", "Dossiers clients et de projets"),
                  t(
                    "For the length of our work together, then 5 years to meet accounting and tax rules",
                    "Pendant toute la durée de notre collaboration, puis 5 ans pour respecter les règles comptables et fiscales",
                  ),
                ],
                [t("Our own analytics", "Nos propres statistiques"), t("24 months", "24 mois")],
                [
                  "Google Analytics",
                  t("14 months, as set in our Google Analytics account", "14 mois, selon le paramétrage de notre compte Google Analytics"),
                ],
              ]}
            />

            <H2 id="storage">{sections[6].title}</H2>
            <P>{t("The site stores a few small items in your browser:", "Le site enregistre quelques petits éléments dans votre navigateur :")}</P>
            <Table
              caption={t("Items the site stores in your browser", "Éléments que le site enregistre dans votre navigateur")}
              head={[t("Name", "Nom"), t("What it does", "Rôle"), t("How long", "Durée")]}
              rows={[
                [
                  <code key="t" className="font-mono text-sm">gacks-theme</code>,
                  t("Remembers whether you chose the light or dark theme", "Mémorise si vous avez choisi le thème clair ou sombre"),
                  t("Until you clear it", "Jusqu’à ce que vous l’effaciez"),
                ],
                [
                  <code key="v" className="font-mono text-sm">gacks_visitor</code>,
                  t("Random identifier for our own analytics", "Identifiant aléatoire pour nos propres statistiques"),
                  t("Until you clear it", "Jusqu’à ce que vous l’effaciez"),
                ],
                [
                  <code key="s" className="font-mono text-sm">gacks_session</code>,
                  t("Groups the pages of one visit for our own analytics", "Regroupe les pages d’une même visite pour nos propres statistiques"),
                  t("Until you close the tab", "Jusqu’à la fermeture de l’onglet"),
                ],
                [
                  <code key="g" className="font-mono text-sm">_ga, _ga_*</code>,
                  t("Google Analytics cookies that tell visits apart", "Cookies Google Analytics qui distinguent les visites"),
                  t("Up to 2 years", "Jusqu’à 2 ans"),
                ],
              ]}
            />
            <P>
              {t(
                "You can clear or block these in your browser settings, and Google offers a browser add-on to opt out of Google Analytics. The site keeps working without them.",
                "Vous pouvez les effacer ou les bloquer dans les paramètres de votre navigateur, et Google propose un module complémentaire pour refuser Google Analytics. Le site continue de fonctionner sans eux.",
              )}
            </P>

            <H2 id="security">{sections[7].title}</H2>
            <P>
              {t(
                "The site is served over an encrypted connection. Form submissions go through our own server, so the keys to our systems never reach your browser. Access to enquiries and client data is limited to the members of our team who need it, and we review our providers’ security before using them.",
                "Le site est servi via une connexion chiffrée. Les envois de formulaires passent par notre propre serveur : les clés de nos systèmes n’atteignent donc jamais votre navigateur. L’accès aux demandes et aux données clients est limité aux membres de notre équipe qui en ont besoin, et nous examinons la sécurité de nos prestataires avant de les utiliser.",
              )}
            </P>

            <H2 id="rights">{sections[8].title}</H2>
            <P>{t("Under the Data Protection Act 2017 you can ask us to:", "En vertu du Data Protection Act 2017, vous pouvez nous demander de :")}</P>
            <UL>
              <LI>{t("tell you whether we hold data about you and give you a copy of it", "vous indiquer si nous détenons des données vous concernant et vous en remettre une copie")}</LI>
              <LI>{t("correct data that is wrong or incomplete", "corriger des données erronées ou incomplètes")}</LI>
              <LI>{t("delete your data, or stop using it while a question about it is settled", "supprimer vos données, ou cesser de les utiliser le temps qu’une question à leur sujet soit réglée")}</LI>
              <LI>{t("stop using your data for a purpose you object to, including marketing", "cesser d’utiliser vos données dans un but auquel vous vous opposez, y compris la prospection commerciale")}</LI>
              <LI>{t("withdraw a consent you gave, without affecting what we did before you withdrew it", "retirer un consentement donné, sans que cela affecte ce que nous avons fait avant ce retrait")}</LI>
            </UL>
            <P>
              {t(
                "You also have the right not to be subject to a decision based only on automated processing. To use any of these rights, write to",
                "Vous avez également le droit de ne pas faire l’objet d’une décision fondée uniquement sur un traitement automatisé. Pour exercer l’un de ces droits, écrivez à",
              )}{" "}
              {mail}.{" "}
              {t(
                "We may ask you to confirm your identity, and we reply within one month. It costs nothing.",
                "Nous pouvons vous demander de confirmer votre identité, et nous répondons dans un délai d’un mois. C’est gratuit.",
              )}
            </P>

            <H2 id="breaches">{sections[9].title}</H2>
            <P>
              {t(
                "If a security incident puts personal data at risk, we notify the Data Protection Commissioner within 72 hours of becoming aware of it, and we tell the people affected without undue delay when the risk to them is high.",
                "Si un incident de sécurité met des données personnelles en danger, nous en informons le Data Protection Commissioner dans les 72 heures suivant la prise de connaissance, et nous informons les personnes concernées sans retard injustifié lorsque le risque pour elles est élevé.",
              )}
            </P>

            <H2 id="children">{sections[10].title}</H2>
            <P>
              {t(
                "This site is meant for businesses, not children. We do not knowingly collect data from anyone under 16. If you think a child has sent us their details, contact us and we will delete them.",
                "Ce site s’adresse aux entreprises, pas aux enfants. Nous ne collectons pas sciemment de données auprès de personnes de moins de 16 ans. Si vous pensez qu’un enfant nous a transmis ses coordonnées, contactez-nous et nous les supprimerons.",
              )}
            </P>

            <H2 id="complaints">{sections[11].title}</H2>
            <P>
              {t(
                "If you are unhappy with how we handle your data, please talk to us first at",
                "Si vous n’êtes pas satisfait de la façon dont nous traitons vos données, parlez-en d’abord avec nous à",
              )}{" "}
              {mail}{" "}
              {t(
                "and we will try to put it right. You can also complain to the Data Protection Office, the authority that oversees the Act in Mauritius:",
                "et nous essaierons de corriger la situation. Vous pouvez aussi déposer une réclamation auprès du Data Protection Office, l’autorité qui veille à l’application de la loi à Maurice :",
              )}{" "}
              <a
                href="https://dataprotection.govmu.org"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand-text underline decoration-line-strong underline-offset-4 hover:decoration-current"
              >
                dataprotection.govmu.org
              </a>
              .
            </P>

            <H2 id="changes">{sections[12].title}</H2>
            <P>
              {t(
                "We update this page when our practices change, and the date at the top always shows the latest version. If a change affects how we use data you have already given us, we will tell you.",
                "Nous mettons cette page à jour lorsque nos pratiques changent, et la date en haut indique toujours la dernière version. Si un changement affecte la façon dont nous utilisons des données que vous nous avez déjà confiées, nous vous en informerons.",
              )}
            </P>

            <p className="mt-14 border-t border-line pt-6 text-sm text-faint">
              {t("Questions about this policy?", "Des questions sur cette politique ?")}{" "}
              <Link href="/contact" className="text-fg hover:text-brand-text">
                {t("Contact us", "Contactez-nous")}
              </Link>
              .
            </p>
          </article>
        </Container>
      </section>
    </div>
  );
}
