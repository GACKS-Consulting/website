"use client";

import { Link } from "@/i18n/navigation";
import { usePathname } from "@/i18n/navigation";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { useT, type T } from "@/lib/i18n";
import { Container, cx } from "../ui";

// Shared header for /portfolio and /portfolio/software. It lives in the
// portfolio layout, so it stays mounted when switching tabs: the tab
// highlight slides across and only the copy crossfades.

const ease = [0.22, 1, 0.36, 1] as const;

const getViews = (t: T) =>
  ({
    "/portfolio": {
      label: t("Websites", "Sites web"),
      title: (
        <>
          {t("Real websites,", "De vrais sites web,")} <span className="text-brand-display">{t("running today", "en ligne aujourd’hui")}</span>
        </>
      ),
      sub: t(
        "Every site below is live for a Mauritian business. Open any of them, then browse the design directions we explored along the way.",
        "Chaque site ci-dessous est en ligne pour une entreprise mauricienne. Ouvrez-en un, puis parcourez les pistes de design que nous avons explorées en chemin.",
      ),
    },
    "/portfolio/software": {
      label: t("Software & apps", "Logiciels et applications"),
      title: (
        <>
          {t("Platforms built around", "Des plateformes bâties autour de")} <span className="text-brand-display">{t("real operations", "vraies opérations")}</span>
        </>
      ),
      sub: t(
        "ERPs, dashboards and mobile apps shaped around how a business actually runs. Scroll through them one at a time.",
        "Des ERP, des tableaux de bord et des applications mobiles conçus autour du fonctionnement réel d’une entreprise. Parcourez-les un par un.",
      ),
    },
  }) as const;

type ViewPath = "/portfolio" | "/portfolio/software";

export function PortfolioHeader() {
  const t = useT();
  const views = getViews(t);
  const pathname = usePathname();
  const path: ViewPath = pathname.startsWith("/portfolio/software") ? "/portfolio/software" : "/portfolio";
  const view = views[path];

  return (
    <MotionConfig reducedMotion="user">
      <section className="pt-28 pb-4 sm:pt-32 sm:pb-6">
        <Container>
          <div className="relative">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={path}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease }}
              >
                <h1 className="max-w-[880px] text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px] lg:text-[64px]">
                  {view.title}
                </h1>
                <p className="mt-6 max-w-[560px] text-[17px] leading-[1.6] text-muted sm:text-lg dark:text-fg/80">
                  {view.sub}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <nav aria-label={t("Portfolio sections", "Sections du portfolio")} className="inline-flex rounded-[10px] bg-surface p-1 ring-1 ring-line">
              {(Object.keys(views) as ViewPath[]).map((href) => {
                const active = href === path;
                return (
                  <Link
                    key={href}
                    href={href}
                    scroll={false}
                    aria-current={active ? "page" : undefined}
                    className={cx(
                      "relative inline-flex h-9 items-center rounded-[7px] px-4 text-sm transition-colors duration-150",
                      active ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="portfolio-tab"
                        transition={{ duration: 0.3, ease }}
                        className="absolute inset-0 rounded-[7px] bg-surface-2 shadow-[var(--highlight)] ring-1 ring-line"
                      />
                    ) : null}
                    <span className="relative">{views[href].label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </Container>
      </section>
    </MotionConfig>
  );
}
