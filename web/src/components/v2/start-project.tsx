import { Link } from "@/i18n/navigation";
import type { ReactNode } from "react";
import { useT, type T } from "@/lib/i18n";
import { buttonClass, cx, type ButtonSize, type ButtonVariant } from "./ui";

// Every "Start a project" entry point leads to /contact, which offers the form
// and WhatsApp side by side. ?service=… pre-selects what the visitor needs.

export const serviceIds = ["websites", "asteli", "reservli", "custom", "design", "unsure"] as const;
export type ServiceId = (typeof serviceIds)[number];

/** Service choices with their label and the WhatsApp opener, in the visitor's language. */
export function getServiceOptions(t: T): { id: ServiceId; label: string; whatsapp: string }[] {
  return [
    {
      id: "websites",
      label: t("Website", "Site web"),
      whatsapp: t("Hi GACKS, I'd like a website for my business.", "Bonjour GACKS, j’aimerais un site web pour mon entreprise."),
    },
    {
      id: "asteli",
      label: "Asteli",
      whatsapp: t("Hi GACKS, I'm interested in Asteli for my shop.", "Bonjour GACKS, Asteli m’intéresse pour ma boutique."),
    },
    {
      id: "reservli",
      label: "Reservli",
      whatsapp: t(
        "Hi GACKS, I'd like to hear about Reservli for my business.",
        "Bonjour GACKS, j’aimerais en savoir plus sur Reservli pour mon entreprise.",
      ),
    },
    {
      id: "custom",
      label: t("Custom software", "Logiciel sur mesure"),
      whatsapp: t(
        "Hi GACKS, I'd like to discuss a custom software project.",
        "Bonjour GACKS, j’aimerais discuter d’un projet de logiciel sur mesure.",
      ),
    },
    {
      id: "design",
      label: "Design",
      whatsapp: t(
        "Hi GACKS, I'd like help with branding and design.",
        "Bonjour GACKS, j’aimerais de l’aide pour mon image de marque et mon design.",
      ),
    },
    {
      id: "unsure",
      label: t("Not sure yet", "Je ne sais pas encore"),
      whatsapp: t("Hi GACKS, I'd like to discuss a project.", "Bonjour GACKS, j’aimerais discuter d’un projet."),
    },
  ];
}

/** Any "Start a project" style button: goes to the contact page, with the
 *  service pre-selected when one is given. */
export function StartProjectButton({
  service,
  location,
  variant = "primary",
  size = "md",
  className,
  children,
}: {
  service?: ServiceId;
  location: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
}) {
  const t = useT();
  const isDefault = children === undefined;
  return (
    <Link
      href={`/contact${service ? `?service=${service}` : ""}`}
      data-analytics-label={`start_project_open:${location}${service ? `:${service}` : ""}`}
      className={cx(buttonClass(variant, size, className), "group")}
    >
      {isDefault ? t("Start a project", "Lancer un projet") : children}
      {isDefault ? (
        <svg viewBox="0 0 16 16" className="size-3.5 transition-transform duration-150 ease-out group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M3 8h10M9 4l4 4-4 4" />
        </svg>
      ) : null}
    </Link>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.5h-.01a9.43 9.43 0 0 1-4.8-1.31l-.35-.2-3.57.93.96-3.48-.23-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.24-9.43 9.45-9.43a9.4 9.4 0 0 1 6.68 2.77 9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.45 9.43m8.04-17.47A11.3 11.3 0 0 0 12.05.7C5.78.7.68 5.8.68 12.06c0 2 .52 3.96 1.52 5.68L.58 23.3l5.7-1.5a11.33 11.33 0 0 0 5.77 1.47h.01c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.04" />
    </svg>
  );
}
