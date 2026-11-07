"use client";

import { Link } from "@/i18n/navigation";
import { useEffect } from "react";
import { BeachScene } from "@/components/v2/not-found-page";
import { buttonClass } from "@/components/v2/ui";
import { useT } from "@/lib/i18n";

// Shown when a page throws while rendering. Same lagoon as the 404, with a
// retry. The digest is a short id Next.js also writes to the server logs, so
// the team can match a visitor's report to the actual error.

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useT();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div data-v2 className="bg-canvas text-fg">
      <section className="relative min-h-[max(100dvh,640px)] overflow-hidden">
        <BeachScene />
        <div className="relative flex min-h-[max(64dvh,440px)] flex-col items-center justify-center px-6 pt-20 text-center">
          <h1 className="rise text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px]">
            {t("A wave knocked this page", "Une vague a")} <span className="text-brand-display">{t("over", "renversé")}</span>{t("", " cette page")}
          </h1>
          <p className="rise mt-5 max-w-[540px] text-[17px] leading-[1.6] text-pretty text-muted" style={{ animationDelay: "60ms" }}>
            {t("Something broke on our side. Try again, or head back home.", "Un problème est survenu de notre côté. Réessayez, ou retournez à l’accueil.")}
          </p>
          <div className="rise mt-8 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "120ms" }}>
            <button type="button" onClick={reset} data-analytics-label="error_retry" className={buttonClass("primary", "lg")}>
              {t("Try again", "Réessayer")}
            </button>
            <Link href="/" className={buttonClass("secondary", "lg")}>
              {t("Back to home", "Retour à l’accueil")}
            </Link>
          </div>
          {error.digest ? (
            <p className="rise mt-6 text-[13px] text-faint" style={{ animationDelay: "160ms" }}>
              {t("Reference", "Référence")} <span className="font-mono text-muted">{error.digest}</span>
            </p>
          ) : null}
        </div>
      </section>
    </div>
  );
}
