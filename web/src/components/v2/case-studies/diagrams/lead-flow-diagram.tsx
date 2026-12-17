import { useT } from "@/lib/i18n";

const card =
  "grid place-content-center rounded-[12px] bg-surface px-3 py-3 ring-1 ring-line";

function Arrow({ joined = false }: { joined?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-8 rotate-90 justify-self-center text-brand-text @min-[680px]:rotate-0"
    >
      {joined && <path className="@min-[680px]:hidden" d="M12 16H28" />}
      <path className={joined ? "hidden @min-[680px]:block" : undefined} d="M1 16H28" />
      <path d="M23 11l5 5-5 5" />
    </svg>
  );
}

export function LeadFlowDiagram() {
  const t = useT();
  const sources = [
    t("Facebook & Instagram lead ads", "Publicités à formulaire sur Facebook et Instagram"),
    t("Website enquiry form", "Formulaire de contact du site"),
    t("Partner referral", "Recommandation d’un partenaire"),
  ];

  return (
    <figure className="@container my-8">
      <div className="grid items-center text-center text-sm font-medium text-balance text-fg @min-[680px]:grid-cols-[1.15fr_3rem_1fr_2rem_1fr_2rem_1fr]">
        <ul className="grid auto-rows-fr gap-2 pr-6 @min-[680px]:pr-0">
          {sources.map((source, index) => (
            <li key={source} className={`${card} relative`}>
              {source}
              {/* Each branch starts at the card centre and reaches the next centre. */}
              <svg
                aria-hidden="true"
                className={`absolute top-1/2 left-full w-4 overflow-visible text-brand-text ${
                  index === sources.length - 1 ? "h-[calc(50%+0.75rem)]" : "h-[calc(100%+0.5rem)]"
                }`}
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <line x2="100%" />
                <line x1="100%" x2="100%" y2="100%" className={index === sources.length - 1 ? "@min-[680px]:hidden" : undefined} />
              </svg>
            </li>
          ))}
        </ul>
        <div className="relative @min-[680px]:pl-4">
          <svg aria-hidden="true" className="absolute top-3 right-2 h-1 w-[calc(50%-0.5rem)] overflow-visible text-brand-text @min-[680px]:hidden" stroke="currentColor" strokeWidth="1.5">
            <line x2="100%" />
          </svg>
          <Arrow joined />
        </div>
        <div className={card}>
          <span className="text-brand-text">{t("Enquiry inbox", "Boîte de réception des demandes")}</span>
          <div className="mt-2 grid gap-1 border-t border-line pt-2 text-xs font-normal text-faint">
            <span>{t("Duplicates caught", "Doublons détectés")}</span>
            <span>{t("Confirmation email sent", "E-mail de confirmation envoyé")}</span>
          </div>
        </div>
        <Arrow />
        <div className={card}>
          {t("Lead, customer or quote (one click)", "Prospect, client ou devis (en un clic)")}
        </div>
        <Arrow />
        <div className={card}>
          {t("Follow-up with reminders", "Relances avec rappels")}
          <span className="mt-2 text-xs font-normal text-faint">
            {t("Email and push, even with the app closed", "Par e-mail et notification push, même si l’application est fermée")}
          </span>
        </div>
      </div>
      <figcaption className="mt-4 text-sm text-faint">
        {t(
          "Every enquiry lands in the same inbox automatically. The team can then set a reminder to follow up.",
          "Toutes les demandes arrivent automatiquement dans la même boîte. L’équipe peut ensuite programmer un rappel pour chaque relance.",
        )}
      </figcaption>
    </figure>
  );
}
