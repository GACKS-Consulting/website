import { useT, type T } from "@/lib/i18n";
import { RevealGroup, RevealItem } from "../reveal";
import { Marker, cx } from "../ui";

// "How it works" on /websites: the same little website at four stages, so
// the row reads left to right as one site going from notes to live.

const getSteps = (t: T) => [
  {
    title: t("Discovery", "Découverte"),
    body: t("We learn about your business, your customers and your competitors.", "Nous apprenons à connaître votre entreprise, vos clients et vos concurrents."),
  },
  {
    title: t("Design", "Conception"),
    body: t(
      "A clear layout made around your brand, reviewed with you before we build.",
      "Une mise en page claire, pensée autour de votre marque et validée avec vous avant de développer.",
    ),
  },
  {
    title: t("Build", "Développement"),
    body: t(
      "We build it fast and responsive, and connect your forms, analytics and payments.",
      "Nous le développons rapide et adaptatif, et connectons vos formulaires, vos statistiques et vos paiements.",
    ),
  },
  {
    title: t("Launch & care", "Lancement et suivi"),
    body: t(
      "We test, launch and keep it running, with changes when you need them.",
      "Nous testons, lançons et maintenons le site, avec des modifications quand vous en avez besoin.",
    ),
  },
];

function MiniBrowser({ url, live, children }: { url?: string; live?: boolean; children: React.ReactNode }) {
  return (
    <div className="overflow-hidden rounded-[10px] bg-canvas ring-1 ring-line-strong">
      <div className="flex h-6 items-center gap-1 border-b border-line px-2.5">
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="size-1.5 rounded-full bg-line-strong" />
        <span className="mx-auto flex items-center gap-1.5 font-mono text-[9px] text-faint">
          {live ? <Marker className="size-1" /> : null}
          {url ?? " "}
        </span>
      </div>
      <div className="relative aspect-[4/3] p-3">{children}</div>
    </div>
  );
}

/** Stage 1: questions and notes, no page yet. */
function Notes() {
  const t = useT();
  const rows = [
    t("Who are your customers?", "Qui sont vos clients ?"),
    t("What do they ask first?", "Que demandent-ils en premier ?"),
    t("Who else do they compare?", "À qui vous comparent-ils ?"),
    t("What should the site do?", "Que doit faire le site ?"),
  ];
  return (
    <MiniBrowser>
      <div className="grid gap-1.5">
        {rows.map((r, i) => (
          <div key={r} className="flex items-center gap-2 rounded-[5px] bg-surface px-2 py-1.5 ring-1 ring-line">
            <span className={cx("grid size-3 shrink-0 place-items-center rounded-[3px] ring-1", i < 2 ? "bg-brand-display ring-brand-display" : "ring-line-strong")}>
              {i < 2 ? (
                <svg viewBox="0 0 12 12" className="size-2 text-white" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="m2.5 6 2.5 2.5L9.5 3.5" />
                </svg>
              ) : null}
            </span>
            <span className="truncate text-[10px] text-muted">{r}</span>
          </div>
        ))}
      </div>
    </MiniBrowser>
  );
}

/** Stage 2: a dashed wireframe. */
function Wireframe() {
  const d = "rounded-[4px] border border-dashed border-line-strong";
  return (
    <MiniBrowser>
      <div className="flex h-full flex-col gap-2">
        <div className="flex items-center justify-between">
          <span className={cx(d, "h-2.5 w-8")} />
          <span className="flex gap-1">
            <span className={cx(d, "h-2 w-5")} />
            <span className={cx(d, "h-2 w-5")} />
          </span>
        </div>
        <div className="grid flex-1 grid-cols-[1.2fr_1fr] gap-2">
          <div className="grid content-center gap-1.5">
            <span className={cx(d, "h-2.5 w-[90%]")} />
            <span className={cx(d, "h-2.5 w-[65%]")} />
            <span className={cx(d, "mt-1 h-3 w-10")} />
          </div>
          <span className={d} />
        </div>
      </div>
    </MiniBrowser>
  );
}

// Indent level per code line.
const INDENT = [0, 1, 2, 3, 3, 2, 2, 2, 1, 0];

/** Stage 3: the page being coded, in a small editor. */
function Built() {
  const t = useT();
  const k = "text-brand-text"; // keywords and tags
  const s = "text-[#9a7400] dark:text-accent"; // strings (darker yellow on light for contrast)
  const c = "text-faint"; // punctuation
  // A fixed list rendered by index below, so the literals need no keys.
  /* eslint-disable react/jsx-key */
  const lines: React.ReactNode[] = [
    <><span className={k}>export default</span> <span className={k}>function</span> <span className="text-fg">Home</span><span className={c}>() {"{"}</span></>,
    <><span className={k}>return</span> <span className={c}>(</span></>,
    <><span className={c}>&lt;</span><span className={k}>Hero</span></>,
    <><span className="text-muted">title</span><span className={c}>=</span><span className={s}>&quot;{t("Book your trip", "Réservez votre voyage")}&quot;</span></>,
    <><span className="text-muted">cta</span><span className={c}>=</span><span className={s}>&quot;{t("WhatsApp us", "Écrivez-nous sur WhatsApp")}&quot;</span></>,
    <><span className={c}>/&gt;</span></>,
    <><span className={c}>&lt;</span><span className={k}>Packages</span> <span className={c}>/&gt;</span></>,
    <><span className={c}>&lt;</span><span className={k}>ContactForm</span> <span className={c}>/&gt;</span></>,
    <><span className={c}>)</span></>,
    <span className={c}>{"}"}</span>,
  ];
  /* eslint-enable react/jsx-key */
  return (
    <div className="overflow-hidden rounded-[10px] bg-deep ring-1 ring-line-strong">
      <div className="flex h-6 items-center border-b border-line">
        <span className="flex h-full items-center gap-1.5 border-r border-line bg-canvas px-2.5 font-mono text-[9px] text-fg">
          <span className="size-1.5 rounded-[1.5px] bg-brand-display" />
          page.tsx
        </span>
        <span className="px-2.5 font-mono text-[9px] text-faint">styles.css</span>
      </div>
      <div className="relative aspect-[4/3] overflow-hidden py-2">
        <ol className="font-mono text-[9px] leading-[1.6]">
          {lines.map((line, i) => (
            <li key={i} className={cx("grid grid-cols-[22px_minmax(0,1fr)] whitespace-pre", i === 4 && "bg-brand/10")}>
              <span className="pr-2 text-right text-faint/60 select-none">{i + 1}</span>
              <span className="truncate" style={{ paddingLeft: `${INDENT[i] * 1.1}em` }}>
                {line}
                {i === 4 ? <span className="ml-px inline-block h-2.5 w-px translate-y-0.5 animate-[caret_1s_steps(1)_infinite] bg-fg" /> : null}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Stage 4: the finished site, live on a laptop. */
function Live() {
  const t = useT();
  return (
    <div className="flex aspect-[4/3.35] flex-col items-center justify-end px-1">
      {/* Screen */}
      <div className="w-[92%] rounded-t-[8px] bg-surface-2 p-1 ring-1 ring-line-strong">
        <div className="overflow-hidden rounded-[4px] bg-canvas">
          <div className="flex h-4 items-center gap-1 border-b border-line px-1.5">
            <span className="size-1 rounded-full bg-line-strong" />
            <span className="size-1 rounded-full bg-line-strong" />
            <span className="mx-auto flex items-center gap-1 font-mono text-[7px] text-faint">
              <Marker className="size-1" />
              yourbusiness.mu
            </span>
          </div>
          <div className="relative aspect-[16/10] p-2">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1">
                <span className="size-2 rounded-[2px] bg-accent" />
                <span className="h-1 w-5 rounded-full bg-fg/60" />
              </span>
              <span className="h-2 w-5 rounded-[2px] bg-brand-display" />
            </div>
            <div className="mt-2 grid grid-cols-[1.2fr_1fr] gap-2">
              <div className="grid content-center gap-1">
                <span className="h-2 w-[90%] rounded-[2px] bg-fg" />
                <span className="h-2 w-[60%] rounded-[2px] bg-fg" />
                <span className="mt-1 h-2.5 w-8 rounded-[2px] bg-brand-display" />
              </div>
              <span className="aspect-[4/3] rounded-[3px] bg-[linear-gradient(135deg,var(--brand-display),var(--accent))] opacity-85" />
            </div>
            <span className="absolute right-1.5 bottom-1.5 flex items-center gap-1 rounded-[3px] bg-surface-2 px-1 py-0.5 text-[7px] text-fg ring-1 ring-line">
              <Marker className="size-1" />
              {t("Live", "En ligne")}
            </span>
          </div>
        </div>
      </div>
      {/* Base */}
      <div className="relative h-2 w-full rounded-b-[6px] rounded-t-[2px] bg-surface-2 ring-1 ring-line-strong">
        <span className="absolute top-0 left-1/2 h-1 w-10 -translate-x-1/2 rounded-b-[3px] bg-line-strong" />
      </div>
    </div>
  );
}

const visuals = [<Notes key="n" />, <Wireframe key="w" />, <Built key="b" />, <Live key="l" />];

export function BuildSteps() {
  const t = useT();
  const steps = getSteps(t);
  return (
    <RevealGroup as="ol" className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <RevealItem as="li" key={step.title} className="relative flex flex-col rounded-[16px] bg-surface p-4 ring-1 ring-line">
          {visuals[i]}
          <div className="px-1 pt-5 pb-1">
            <p className="flex items-baseline gap-2 text-[15px] font-medium text-fg">
              <span className="font-mono text-xs font-normal text-brand-text">0{i + 1}</span>
              {step.title}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.body}</p>
          </div>
          {/* Arrow to the next stage on wide screens */}
          {i < steps.length - 1 ? (
            <span
              aria-hidden
              className="absolute top-1/2 -right-[11px] z-10 hidden size-5 -translate-y-1/2 place-items-center rounded-full bg-canvas text-[11px] text-faint ring-1 ring-line lg:grid"
            >
              →
            </span>
          ) : null}
        </RevealItem>
      ))}
    </RevealGroup>
  );
}
