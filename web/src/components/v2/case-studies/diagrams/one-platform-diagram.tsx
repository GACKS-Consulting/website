import { useT } from "@/lib/i18n";

export function OnePlatformDiagram() {
  const t = useT();
  const modules = [
    t("CRM & leads", "CRM et prospects"),
    t("Quotes & invoices", "Devis et factures"),
    t("Payments", "Paiements"),
    t("Packages & pricing", "Forfaits et tarifs"),
    t("Suppliers", "Fournisseurs"),
    t("Marketing emails", "E-mails marketing"),
    t("Website content", "Contenu du site web"),
  ];
  const access = [
    t("Roles per person", "Rôles par personne"),
    t("Access per record", "Accès par fiche"),
    t("Location-based sign-in", "Connexion selon le lieu"),
  ];

  return (
    <figure className="@container my-8">
      <div className="relative isolate grid grid-cols-2 grid-rows-5 text-center text-sm font-medium text-balance text-fg @min-[560px]:grid-cols-6 @min-[560px]:grid-rows-3">
        {/* Lines run between cell centres, behind the opaque cards. */}
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 -z-10 size-full text-faint"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        >
          <path
            className="@min-[560px]:hidden"
            vectorEffect="non-scaling-stroke"
            d="M50 10V90 M25 10H75 M25 30H75 M25 70H75"
          />
          <path
            className="hidden @min-[560px]:block"
            vectorEffect="non-scaling-stroke"
            d="M16.67 16.67L50 50 83.33 16.67 M50 16.67V50 M16.67 50H83.33 M33.33 83.33L50 50 66.67 83.33"
          />
        </svg>
        <div className="col-span-2 col-start-1 row-start-3 mx-auto my-2 grid w-2/3 place-content-center rounded-[12px] bg-surface-2 px-3 py-3 ring-1 ring-line-strong @min-[560px]:col-start-3 @min-[560px]:row-start-2 @min-[560px]:mx-3 @min-[560px]:w-auto">
          <span className="text-brand-text">{t("One platform", "Une seule plateforme")}</span>
          <span className="mt-1 text-xs font-normal text-faint">
            {t("One login, English or French", "Un seul identifiant, en français ou en anglais")}
          </span>
        </div>
        {modules.map((label) => (
          <div
            key={label}
            className="mx-2 my-3 grid place-content-center rounded-[12px] bg-surface px-2 py-2 ring-1 ring-line last:col-span-2 last:mx-auto last:w-2/3 @min-[560px]:col-span-2 @min-[560px]:mx-3 @min-[560px]:nth-last-2:col-start-2 @min-[560px]:last:mx-3 @min-[560px]:last:w-auto"
          >
            {label}
          </div>
        ))}
      </div>
      <ul className="mt-4 flex flex-wrap justify-center gap-2 border-t border-line pt-5 text-sm text-muted">
        {access.map((label) => (
          <li key={label} className="rounded-full bg-surface-2 px-3 py-1 ring-1 ring-line">
            {label}
          </li>
        ))}
      </ul>
      <figcaption className="mt-4 text-sm text-faint">
        {t(
          "The team shares seven modules. Chill decides what each person can see and where they can sign in.",
          "L’équipe partage sept modules. Chill définit ce que chacun peut voir et d’où il peut se connecter.",
        )}
      </figcaption>
    </figure>
  );
}
