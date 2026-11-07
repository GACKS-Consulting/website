import { RevealGroup, RevealItem } from "../reveal";
import { useT, type T } from "@/lib/i18n";
import { cx } from "../ui";
import { SelectionFrame } from "./selection-frame";

// "How we work" on /design: one brand taking shape across four stages, from
// words on a board to the files you receive.

const getSteps = (t: T) => [
  { title: t("Discover", "Découvrir"), body: t("We learn your business, your customers and the competitors you are up against.", "Nous apprenons à connaître votre entreprise, vos clients et vos concurrents.") },
  { title: t("Define", "Définir"), body: t("We agree the direction: positioning, tone and the look the brand should own.", "Nous convenons de la direction : positionnement, ton et univers visuel que la marque doit incarner.") },
  { title: "Design", body: t("We craft the identity and every asset that carries it, then refine it with you.", "Nous créons l’identité et chaque support qui la porte, puis nous l’affinons avec vous.") },
  { title: t("Deliver", "Livrer"), body: t("We hand over guidelines and print-ready files in SVG, PDF and PNG.", "Nous remettons la charte et des fichiers prêts pour l’impression en SVG, PDF et PNG.") },
];

function Plate({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cx("relative aspect-[4/3] overflow-hidden rounded-[10px] bg-canvas p-3 ring-1 ring-line-strong", className)}>{children}</div>;
}

/** 1: words pinned to a board, one struck out. */
function Words() {
  const t = useT();
  const words = [
    { w: t("Warm", "Chaleureux"), c: "left-[8%] top-[14%] -rotate-3" },
    { w: t("Local", "Local"), c: "left-[52%] top-[10%] rotate-2" },
    { w: t("Trusted", "De confiance"), c: "left-[30%] top-[40%] rotate-1" },
    { w: t("Coastal", "Côtier"), c: "left-[6%] top-[66%] rotate-2" },
    { w: t("Loud", "Criard"), c: "left-[58%] top-[62%] -rotate-2", out: true },
  ];
  return (
    <Plate>
      {words.map((x) => (
        <span
          key={x.w}
          className={cx(
            "absolute rounded-[6px] bg-surface px-2.5 py-1.5 text-[12px] shadow-[0_2px_6px_-2px_rgba(0,0,0,0.25)] ring-1 ring-line",
            x.c,
            x.out ? "text-faint line-through" : "text-fg",
          )}
        >
          {x.w}
        </span>
      ))}
      <span className="absolute top-[44%] left-[26%] size-1.5 rounded-full bg-accent" />
    </Plate>
  );
}

/** 2: a direction board, colour and type side by side. */
function Direction() {
  const t = useT();
  return (
    <Plate className="grid grid-cols-[1fr_1fr] gap-2">
      <div className="grid grid-rows-[2fr_1fr] gap-2">
        <span className="rounded-[6px] bg-[#1E2F55]" />
        <div className="grid grid-cols-2 gap-2">
          <span className="rounded-[6px] bg-[#D2553A]" />
          <span className="rounded-[6px] bg-[#F3EBDD]" />
        </div>
      </div>
      <div className="flex flex-col justify-between rounded-[6px] bg-surface p-2.5 ring-1 ring-line">
        <span className="text-[34px] leading-none text-fg">Aa</span>
        <span className="font-mono text-[9px] leading-snug text-faint">
          {t("Serif for headlines", "Serif pour les titres")}
          <br />
          {t("Sans for body", "Sans pour le texte")}
        </span>
      </div>
    </Plate>
  );
}

/** 3: the mark on its construction grid, selected. */
function Construct() {
  return (
    <Plate className="grid place-items-center">
      <svg viewBox="0 0 120 90" className="absolute inset-0 h-full w-full text-line-strong" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="2 2" aria-hidden>
        {[30, 45, 60].map((y) => (
          <path key={y} d={`M0 ${y}h120`} />
        ))}
        {[40, 60, 80].map((x) => (
          <path key={x} d={`M${x} 0v90`} />
        ))}
        <circle cx="60" cy="45" r="22" />
        <circle cx="60" cy="45" r="12" />
      </svg>
      <div className="relative p-2">
        <svg viewBox="0 0 40 40" className="size-14" fill="none" aria-hidden>
          <circle cx="20" cy="20" r="18" className="stroke-fg" strokeWidth="2" />
          <path d="M7 24c3-4 6.5-4 9.5 0s6.5 4 9.5 0 5.5-3.5 7-1" stroke="#D2553A" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M9 18.5c2.6-6 8.4-8.6 14-6.4 3.2 1.3 4.6 4.3 3.4 6.4-1 1.8-3.6 1.8-4.6.2" className="stroke-fg" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <SelectionFrame className="inset-0" tag="56 × 56" />
      </div>
    </Plate>
  );
}

/** 4: the handover folder. */
function Files() {
  const t = useT();
  const files = [
    { n: "logo-primary.svg", s: "12 KB" },
    { n: "logo-mark.png", s: "84 KB" },
    { n: "brand-guidelines.pdf", s: "3.2 MB" },
    { n: "business-card-print.pdf", s: "1.1 MB" },
    { n: "social-kit.zip", s: "18 MB" },
  ];
  return (
    <Plate className="p-0">
      <div className="flex h-6 items-center gap-1.5 border-b border-line px-2.5 font-mono text-[9px] text-faint">
        <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
        </svg>
        {t("Brand handover", "Remise de la marque")}
      </div>
      <ul className="grid">
        {files.map((f, i) => (
          <li key={f.n} className={cx("flex items-center justify-between gap-2 px-2.5 py-[5px] font-mono text-[10px]", i === 2 && "bg-brand/10")}>
            <span className="truncate text-fg">{f.n}</span>
            <span className="shrink-0 text-faint tabular-nums">{f.s}</span>
          </li>
        ))}
      </ul>
    </Plate>
  );
}

const visuals = [<Words key="w" />, <Direction key="d" />, <Construct key="c" />, <Files key="f" />];

export function DesignSteps() {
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
