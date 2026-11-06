import Link from "next/link";
import { routes } from "@/lib/navigation";
import { AsteliMock } from "../asteli-mock";
import { Aurora } from "../aurora";
import { StartProjectButton } from "../start-project";
import { BrowserFrame, ButtonLink, Container, Marker } from "../ui";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-32 sm:pt-44">
      {/* A slight, slow gradient behind the copy, dark theme only, faded out before the product view. */}
      <Aurora
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden h-[560px] opacity-30 dark:block [mask-image:linear-gradient(to_bottom,black_20%,transparent)] dark:opacity-45"
        amplitude={0.9}
        blend={0.6}
        speed={0.5}
      />
      <Container>
        <h1 className="rise max-w-[860px] text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance text-fg sm:text-[56px] lg:text-[64px]">
          Elevating businesses through powerful software
        </h1>

        <div
          className="rise mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between"
          style={{ animationDelay: "60ms" }}
        >
          <p className="max-w-[600px] text-[17px] leading-[1.6] text-muted sm:text-lg dark:text-fg/80">
            GACKS is a Mauritian company that provides ready-made software at an
            affordable cost for businesses, and custom systems for companies that
            have outgrown off-the-shelf tools.
          </p>
          <Link
            href={routes.asteli}
            className="inline-flex items-center gap-2 text-sm text-muted transition-colors duration-150 hover:text-fg dark:text-fg/75"
          >
            <Marker />
            <span className="text-fg">New</span>
            Asteli early access
            <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="rise mt-10 flex flex-wrap gap-3" style={{ animationDelay: "120ms" }}>
          <StartProjectButton location="hero" size="lg" />
          <ButtonLink href={routes.work} variant="secondary" size="lg">
            See our work
          </ButtonLink>
        </div>
      </Container>

      {/* One solid product view, flat, rising from the fold. */}
      <div className="rise relative mt-16 sm:mt-20" style={{ animationDelay: "200ms" }}>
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
