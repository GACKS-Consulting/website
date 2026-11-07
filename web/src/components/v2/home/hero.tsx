import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { routes } from "@/lib/navigation";
import { useT } from "@/lib/i18n";
import { AsteliMock } from "../asteli-mock";
import { Aurora } from "../aurora";
import { StartProjectButton } from "../start-project";
import { BrowserFrame, ButtonLink, Container } from "../ui";

export function Hero() {
  const t = useT();
  return (
    <section className="relative isolate overflow-hidden pt-28 sm:pt-32">
      {/* A slight, slow gradient behind the copy: brand blue on dark, soft grey on light. Faded out before the product view. */}
      <Aurora
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden h-[560px] opacity-45 [mask-image:linear-gradient(to_bottom,black_20%,transparent)] dark:block"
        amplitude={0.9}
        blend={0.6}
        speed={0.5}
      />
      {/* GACKS yellow: a fainter, slower layer whose crests only occasionally
          rise above the blue, mostly toward the right. */}
      <Aurora
        colorStops={["#ffe733", "#ffd60a", "#ffe733"]}
        className="pointer-events-none absolute top-0 right-0 -z-10 hidden h-[460px] w-[55%] opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_70%_20%,black,transparent)] dark:block"
        amplitude={1.3}
        blend={0.4}
        speed={0.23}
      />
      <Aurora
        colorStops={["#aab0bb", "#d3d7de", "#aab0bb"]}
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[560px] opacity-25 [mask-image:linear-gradient(to_bottom,black_20%,transparent)] dark:hidden"
        amplitude={0.9}
        blend={0.6}
        speed={0.5}
      />
      <Container>
        <Link
          href={routes.asteli}
          className="rise inline-flex h-8 items-center gap-2 rounded-lg bg-surface/60 px-3 text-sm text-muted ring-1 ring-line backdrop-blur-sm transition-[color,box-shadow] duration-150 hover:text-fg hover:ring-line-strong dark:text-fg/75"
        >
          <Image src="/v2/asteli-icon.png" alt="" width={16} height={16} className="size-4 rounded-[4px]" />
          <span className="text-fg">{t("New", "Nouveau")}</span>
          {t("Asteli early access", "Asteli en accès anticipé")}
          <span aria-hidden>→</span>
        </Link>

        <h1
          className="rise mt-6 max-w-[860px] text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px] lg:text-[64px]"
          style={{ animationDelay: "40ms" }}
        >
          {t("Elevating businesses through powerful", "Propulser les entreprises grâce à des")}{" "}
          <span className="text-brand-display">{t("software", "logiciels")}</span>
          {t("", " puissants")}
        </h1>

        <p
          className="rise mt-6 max-w-[600px] text-[17px] leading-[1.6] text-muted sm:text-lg dark:text-fg/80"
          style={{ animationDelay: "80ms" }}
        >
          {t(
            "GACKS is a Mauritian company that provides ready-made software at an affordable cost for businesses, and custom systems for companies that have outgrown off-the-shelf tools.",
            "GACKS est une entreprise mauricienne qui propose des logiciels prêts à l’emploi à un coût abordable pour les entreprises, et des systèmes sur mesure pour celles qui ont dépassé les outils standards.",
          )}
        </p>

        <div className="rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
          <StartProjectButton location="hero" size="lg" />
          <ButtonLink href={routes.work} variant="secondary" size="lg">
            {t("See our work", "Voir nos réalisations")}
          </ButtonLink>
        </div>
      </Container>

      {/* One solid product view, flat, rising from the fold. */}
      <div className="rise relative mt-14 sm:mt-16" style={{ animationDelay: "200ms" }}>
        <Container>
          <BrowserFrame url="admin.atelier-maison.mu">
            <AsteliMock view="overview" receipt className="h-[440px] sm:h-[520px] lg:h-[560px]" />
          </BrowserFrame>
        </Container>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-canvas"
        />
      </div>
    </section>
  );
}
