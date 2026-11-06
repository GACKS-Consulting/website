"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { routes } from "@/lib/navigation";
import { asteli, asteliFeatures, reservli, type AsteliView } from "@/lib/products";
import { fishly } from "@/lib/work";
import { AsteliMock } from "../asteli-mock";
import { ReservliMark, ReservliPhone } from "../reservli-mock";
import { RevealGroup, RevealItem } from "../reveal";
import { StartProjectButton } from "../start-project";
import { ArrowLink, Container, PhoneFrame, Section, SectionHeading, Tag, TagLine, cx } from "../ui";

// Products (Asteli, Reservli) and custom development in one grid:
// Asteli as a full-width feature, then Reservli beside the Fishly case,
// then how enterprise projects run. Four tiles, one job each.

const steps = [
  ["Discovery", "We map your workflows, people and edge cases before writing code."],
  ["Architecture", "Data model, integrations and access agreed up front."],
  ["Phased delivery", "Short cycles, a pilot with one team, then the rollout."],
  ["Run & support", "Monitoring, maintenance and a named contact."],
];

const expectations = [
  "You own your data",
  "Role-based access",
  "Connects to your existing tools",
  "Documentation & training",
];

const tile = "relative overflow-hidden rounded-[16px] bg-surface ring-1 ring-line";

export function SoftwareBento() {
  const [view, setView] = useState<AsteliView>("store");
  const id = useId();

  return (
    <Section id="software">
      <Container>
        <SectionHeading
          label="Software"
          title="Ready to run for growing businesses."
          muted="Built from scratch for larger ones"
          intro="Products we own and keep improving, and custom platforms for companies whose operation doesn't fit a template."
        />

        <RevealGroup className="mt-14 grid gap-3 lg:grid-cols-6">
          {/* Asteli: text and feature list on the left, the product on the right */}
          <RevealItem as="article" className={cx(tile, "grid lg:col-span-6 lg:grid-cols-[360px_minmax(0,1fr)]")}>
            <div className="flex flex-col p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <Image src="/v2/asteli-icon.png" alt="" width={28} height={28} className="rounded-md" />
                <h3 className="text-[17px] font-medium text-fg">{asteli.name}</h3>
                <Tag marker>{asteli.status}</Tag>
              </div>
              <p className="mt-6 text-[22px] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-fg">
                {asteli.oneLiner}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{asteli.description}</p>

              <div role="tablist" aria-label="Asteli features" aria-orientation="vertical" className="mt-8 grid gap-1">
                {asteliFeatures.map((f) => {
                  const active = view === f.id;
                  return (
                    <button
                      key={f.id}
                      role="tab"
                      id={`${id}-tab-${f.id}`}
                      aria-selected={active}
                      aria-controls={`${id}-panel`}
                      onClick={() => setView(f.id)}
                      className={cx(
                        "rounded-[10px] px-3 py-2.5 text-left transition-[background-color,box-shadow] duration-150",
                        active ? "bg-surface-2 shadow-[var(--highlight)] ring-1 ring-line" : "hover:bg-surface-2/60",
                      )}
                    >
                      <span className={cx("block text-[15px]", active ? "text-fg" : "text-muted")}>{f.label}</span>
                      {active ? <span className="mt-1 block text-[13px] leading-relaxed text-muted">{f.body}</span> : null}
                    </button>
                  );
                })}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 lg:mt-auto lg:pt-8">
                <StartProjectButton location="bento-asteli" service="asteli">
                  Book a demo
                </StartProjectButton>
                <ArrowLink href={routes.asteli}>Explore Asteli</ArrowLink>
              </div>
            </div>

            <div
              id={`${id}-panel`}
              role="tabpanel"
              aria-labelledby={`${id}-tab-${view}`}
              className="relative ml-6 overflow-hidden rounded-tl-[12px] ring-1 ring-line-strong sm:ml-8 lg:mt-8 lg:ml-0"
            >
              <AsteliMock view={view} className="h-[400px] sm:h-[480px] lg:h-full lg:min-h-[560px]" />
            </div>
          </RevealItem>

          {/* Reservli */}
          <RevealItem as="article" className={cx(tile, "flex flex-col lg:col-span-2")}>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <ReservliMark className="size-7 rounded-md text-[13px]" />
                <h3 className="text-[17px] font-medium text-fg">{reservli.name}</h3>
                <Tag marker>{reservli.status}</Tag>
              </div>
              <p className="mt-6 text-[22px] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-fg">
                {reservli.oneLiner}
              </p>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">{reservli.description}</p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <StartProjectButton location="bento-reservli" service="reservli" variant="secondary">
                  Join the waitlist
                </StartProjectButton>
              </div>
            </div>
            {/* The phone fills whatever height the row gives it, instead of setting the row's height. */}
            <div className="relative min-h-[300px] flex-1 overflow-hidden">
              <PhoneFrame className="absolute top-0 left-1/2 w-[272px] max-w-[calc(100%-3rem)] -translate-x-1/2 rounded-b-none">
                <ReservliPhone />
              </PhoneFrame>
            </div>
          </RevealItem>

          {/* Custom development: Fishly */}
          <RevealItem as="article" className={cx(tile, "flex flex-col p-6 sm:p-8 lg:col-span-4")}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Tag className="text-fg">For larger companies</Tag>
              <ArrowLink href={routes.fishly}>Read the Fishly case study</ArrowLink>
            </div>
            <h3 className="mt-6 max-w-[520px] text-[22px] leading-[1.3] font-medium tracking-[-0.02em] text-balance text-fg">
              When off-the-shelf stops fitting, we build the system around you
            </h3>
            <div className="mt-8 overflow-hidden rounded-[10px] ring-1 ring-line">
              <Image
                src={fishly.shot.src}
                alt={fishly.shot.alt}
                width={fishly.shot.width}
                height={fishly.shot.height}
                sizes="(min-width: 1024px) 760px, 100vw"
                className="w-full"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <p className="text-sm text-fg">
                {fishly.name} <span className="text-muted">· {fishly.oneLiner}</span>
              </p>
              <TagLine items={fishly.tags} />
            </div>
          </RevealItem>

          {/* How enterprise projects run */}
          <RevealItem as="article" className={cx(tile, "p-6 sm:p-8 lg:col-span-6")}>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h3 className="text-[17px] font-medium text-fg">How we work with larger companies</h3>
              <StartProjectButton location="bento-custom" service="custom" step="form" variant="secondary">
                Discuss a project
              </StartProjectButton>
            </div>
            <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {steps.map(([title, body], i) => (
                <li key={title} className="border-t border-line pt-4">
                  <span className="font-mono text-xs text-faint">0{i + 1}</span>
                  <p className="mt-3 text-[15px] font-medium text-fg">{title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{body}</p>
                </li>
              ))}
            </ol>
            <TagLine items={expectations} className="mt-8 border-t border-line pt-5" />
          </RevealItem>
        </RevealGroup>
      </Container>
    </Section>
  );
}
