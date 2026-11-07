import Image from "next/image";
import { useT, type T } from "@/lib/i18n";
import { getFishly } from "@/lib/work";
import { BrowserFrame, Marker } from "../ui";

// Hero visual for /software: the tools a growing business ends up juggling,
// each feeding a line into one platform built around it (Fishly, a real
// GACKS build). Lines carry a slow dash flow; static with reduced motion.

const getTools = (t: T) => [
  {
    name: t("Stock spreadsheet", "Tableur de stock"),
    meta: "v3_FINAL(2).xlsx",
    icon: <><rect key="a" width="18" height="18" x="3" y="3" rx="2" /><path key="b" d="M3 9h18M3 15h18M9 3v18" /></>,
  },
  {
    name: t("WhatsApp orders", "Commandes WhatsApp"),
    meta: t("142 unread", "142 non lus"),
    icon: <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />,
  },
  {
    name: t("Invoicing app", "Application de facturation"),
    meta: t("Retyped by hand", "Ressaisie à la main"),
    icon: <><path key="a" d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" /><path key="b" d="M8 7h8M8 11h8M8 15h5" /></>,
  },
  {
    name: t("CRM nobody opens", "Un CRM que personne n’ouvre"),
    meta: t("Last login: March", "Dernière connexion : mars"),
    icon: <><circle key="a" cx="9" cy="7" r="4" /><path key="b" d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 3.1a4 4 0 0 1 0 7.8M22 21v-2a4 4 0 0 0-3-3.9" /></>,
  },
  {
    name: t("Paper notes", "Notes papier"),
    meta: t("Somewhere in a drawer", "Quelque part dans un tiroir"),
    icon: <><path key="a" d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path key="b" d="M14 2v6h6M8 13h8M8 17h5" /></>,
  },
];

// Line endpoints in a 200x500 SVG between the tool column and the window.
const ys = [50, 150, 250, 350, 450];

export function ToolsToPlatform() {
  const t = useT();
  const tools = getTools(t);
  const fishly = getFishly(t);
  return (
    <div>
    <div className="grid gap-6 lg:grid-cols-[260px_120px_minmax(0,1fr)] lg:items-stretch lg:gap-0">
      <ul className="grid gap-3 max-lg:grid-cols-2 max-sm:grid-cols-1 lg:h-full lg:grid-rows-5">
        {tools.map((t) => (
          <li
            key={t.name}
            className="flex items-center gap-3 self-center rounded-[12px] bg-surface px-3.5 py-3 ring-1 ring-line"
          >
            <span className="grid size-8 shrink-0 place-items-center rounded-[8px] bg-surface-2 text-muted ring-1 ring-line">
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                {t.icon}
              </svg>
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm text-fg">{t.name}</span>
              <span className="block truncate font-mono text-[11px] text-faint">{t.meta}</span>
            </span>
          </li>
        ))}
      </ul>

      {/* Lines converging into the platform */}
      <svg viewBox="0 0 120 500" preserveAspectRatio="none" className="hidden h-full w-full lg:block" fill="none" aria-hidden>
        {ys.map((y) => (
          <g key={y}>
            <path d={`M0 ${y} C 60 ${y}, 60 250, 120 250`} stroke="var(--line-strong)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path
              d={`M0 ${y} C 60 ${y}, 60 250, 120 250`}
              stroke="var(--brand-display)"
              strokeWidth="1.5"
              strokeDasharray="4 14"
              vectorEffect="non-scaling-stroke"
              className="flow-dash"
            />
          </g>
        ))}
      </svg>

      <div className="relative self-center">
        <BrowserFrame url="app.fishly.mu">
          <Image
            src={fishly.shot.src}
            alt={fishly.shot.alt}
            width={fishly.shot.width}
            height={fishly.shot.height}
            sizes="(min-width: 1024px) 760px, 100vw"
            priority
            className="w-full"
          />
        </BrowserFrame>
      </div>
    </div>
        <p className="mt-3 flex items-center gap-2 text-[13px] text-muted lg:ml-[380px]">
          <Marker />
          <span className="text-fg">Fishly</span> · {t("one platform for stock, orders, invoices, customers and deliveries", "une seule plateforme pour le stock, les commandes, les factures, les clients et les livraisons")}
        </p>
    </div>
  );
}
