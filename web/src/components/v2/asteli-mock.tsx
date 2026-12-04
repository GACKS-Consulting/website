import Image from "next/image";
import type { AsteliView } from "@/lib/products";
import { Marker, cx } from "./ui";

// A coded rendering of the Asteli backoffice: same module structure as the
// real product (base-ecommerce/backoffice), drawn with site tokens so it
// follows the theme. Figures are demo data for the "Atelier Maison" demo
// store, not client results.
//
// It lays itself out by its own width (container queries), so the same mock
// works as the hero window, a bento tile and a small card without zooming
// text down to unreadable sizes.
// TODO: swap for real screenshots once the demo store is seeded (plan §10).

type View = AsteliView | "overview";

const nav: { group: string; items: { label: string; view?: View; count?: string }[] }[] = [
  { group: "Workspace", items: [{ label: "Overview", view: "overview" }] },
  {
    group: "Catalogue",
    items: [{ label: "Products", view: "store", count: "148" }, { label: "Inventory", view: "inventory" }],
  },
  {
    group: "Sales",
    items: [
      { label: "Point of sale", view: "pos" },
      { label: "Orders", view: "orders", count: "12" },
      { label: "Deliveries" },
      { label: "Invoices", view: "invoices" },
    ],
  },
  { group: "Customers", items: [{ label: "Customers" }, { label: "Promotions" }] },
];

const titles: Record<View, [string, string]> = {
  overview: ["Workspace", "Store overview"],
  store: ["Catalogue", "Online store"],
  pos: ["Sales", "Point of sale"],
  inventory: ["Catalogue", "Inventory"],
  orders: ["Sales", "Orders"],
  invoices: ["Sales", "INV-000318"],
};

export function AsteliMock({
  view = "overview",
  className,
  receipt = false,
}: {
  view?: View;
  className?: string;
  /** Show the paid-receipt card over the overview (hero only). */
  receipt?: boolean;
}) {
  const [crumb, title] = titles[view];
  return (
    <div aria-hidden className={cx("@container relative bg-canvas text-left text-fg select-none", className)}>
      <div className="grid h-full @min-[720px]:grid-cols-[200px_minmax(0,1fr)]">
        <aside className="hidden border-r border-line bg-deep px-3 py-4 @min-[720px]:block">
          <div className="mb-6 flex items-center justify-between px-2">
            <Image src="/v2/asteli-wordmark-dark.png" alt="" width={76} height={20} className="hidden h-5 w-auto dark:block" />
            <Image src="/v2/asteli-wordmark.png" alt="" width={76} height={20} className="block h-5 w-auto dark:hidden" />
          </div>
          {nav.map((group) => (
            <div key={group.group} className="mb-4">
              <p className="px-2 pb-2 text-xs text-faint">{group.group}</p>
              <ul className="grid gap-0.5">
                {group.items.map((item) => (
                  <li
                    key={item.label}
                    className={cx(
                      "flex h-8 items-center justify-between rounded-md px-2 text-[13px]",
                      item.view === view ? "bg-surface-2 text-fg shadow-[var(--highlight)]" : "text-muted",
                    )}
                  >
                    {item.label}
                    {item.count ? <span className="font-mono text-[11px] text-faint">{item.count}</span> : null}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </aside>

        <div className="min-w-0">
          <div className="flex h-11 items-center gap-2 border-b border-line px-4 text-[13px] text-faint @min-[720px]:px-6">
            <span>{crumb}</span>
            <span>/</span>
            <span className="text-fg">{title}</span>
            <span className="ml-auto hidden text-xs @min-[480px]:inline">Atelier Maison</span>
          </div>
          <div className="p-4 @min-[720px]:p-6">
            {view === "overview" && <Overview receipt={receipt} />}
            {view === "store" && <Store />}
            {view === "pos" && <Pos />}
            {view === "inventory" && <Inventory />}
            {view === "orders" && <Orders />}
            {view === "invoices" && <Invoice />}
          </div>
        </div>
      </div>
    </div>
  );
}

function Panel({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cx("rounded-[10px] bg-surface ring-1 ring-line", className)}>{children}</div>;
}

/* --------------------------------- Overview -------------------------------- */

const online = [212, 236, 228, 254, 249, 271, 266, 288, 281, 304, 316, 342];
const inStore = [168, 171, 180, 176, 184, 181, 190, 187, 193, 191, 198, 196];
const months = ["Aug", "Sep", "Oct", "Nov"];

/** Smooth path through points (Catmull-Rom → cubic Bézier). */
function smoothPath(values: number[], w: number, h: number, min: number, max: number) {
  const pts = values.map((v, i) => [(i / (values.length - 1)) * w, h - ((v - min) / (max - min)) * h]);
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C${c1[0].toFixed(1)},${c1[1].toFixed(1)} ${c2[0].toFixed(1)},${c2[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
  }
  return d;
}

function SalesChart() {
  const W = 640;
  const H = 180;
  const min = 140;
  const max = 360;
  const line = smoothPath(online, W, H, min, max);
  const store = smoothPath(inStore, W, H, min, max);
  const lastY = H - ((online.at(-1)! - min) / (max - min)) * H;
  return (
    <Panel className="p-4 @min-[720px]:p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-[13px] text-muted">Sales by channel</p>
          <p className="mt-1 text-[22px] font-medium tracking-[-0.02em] tabular-nums">Rs 482,350</p>
        </div>
        <div className="flex gap-4 text-xs text-faint">
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-3 rounded-full bg-brand" />
            Online
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-0.5 w-3 rounded-full bg-faint" />
            In-store
          </span>
        </div>
      </div>
      <div className="relative mt-5">
        <svg viewBox={`0 -8 ${W} ${H + 16}`} className="h-[150px] w-full @min-[720px]:h-[180px]" preserveAspectRatio="none">
          {[0, 1, 2, 3].map((i) => (
            <line key={i} x1="0" x2={W} y1={(H / 3) * i} y2={(H / 3) * i} stroke="var(--line)" vectorEffect="non-scaling-stroke" />
          ))}
          <path d={`${line} L${W},${H} L0,${H} Z`} fill="var(--brand)" opacity="0.08" />
          <path d={store} fill="none" stroke="var(--faint)" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
          <path d={line} fill="none" stroke="var(--brand)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <span
          className="absolute right-0 size-2 translate-x-1/2 -translate-y-1/2 rounded-full bg-brand ring-4 ring-surface"
          style={{ top: `${((lastY + 8) / (H + 16)) * 100}%` }}
        />
      </div>
      <div className="mt-3 flex justify-between font-mono text-[11px] text-faint">
        {months.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </Panel>
  );
}

function Overview({ receipt = false }: { receipt?: boolean }) {
  return (
    <div className="grid gap-4">
      <div className="grid grid-cols-2 gap-3 @min-[720px]:grid-cols-4">
        {[
          ["Net revenue", "Rs 482,350", "+12.4% vs October"],
          ["Orders", "1,284", "+8.1% vs October"],
          ["Online share", "58%", "+3 pts vs October"],
          ["Low stock", "6 items", "Reorder suggested"],
        ].map(([label, value, delta], i) => (
          <Panel key={label} className={cx("p-3 @min-[720px]:p-4", i > 1 && "hidden @min-[560px]:block")}>
            <p className="text-xs text-muted">{label}</p>
            <p className="mt-2 text-lg font-medium tracking-[-0.02em] tabular-nums @min-[720px]:text-xl">{value}</p>
            <p className="mt-1 text-[11px] text-faint">{delta}</p>
          </Panel>
        ))}
      </div>
      <div className="grid gap-4 @min-[880px]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <SalesChart />
        <div className="hidden flex-col gap-4 @min-[880px]:flex">
        <Panel className="p-5">
          <p className="text-[13px] text-muted">Recent orders</p>
          <ul className="mt-3">
            {[
              ["AM001284", "Online", "Rs 2,450", "Paid"],
              ["AM001283", "In-store", "Rs 890", "Paid"],
              ["AM001282", "Online", "Rs 4,120", "With driver"],
              ["AM001281", "Online", "Rs 1,675", "Preparing"],
              ["AM001280", "In-store", "Rs 3,200", "Paid"],
            ].slice(0, receipt ? 3 : 5).map(([id, channel, total]) => (
              <li key={id} className="flex h-10 items-center justify-between gap-3 border-b border-line text-[13px] last:border-0">
                <span className="font-mono text-xs text-muted">{id}</span>
                <span className="text-faint">{channel}</span>
                <span className="ml-auto tabular-nums">{total}</span>
              </li>
            ))}
          </ul>
        </Panel>
        {receipt ? <Receipt /> : null}
        </div>
      </div>
    </div>
  );
}

/** The moment: a paid till receipt resting on the overview. */
function Receipt() {
  return (
    <div className="rounded-[10px] bg-surface-2 p-4 font-mono text-[11px] text-muted shadow-[var(--highlight)] ring-1 ring-line-strong">
      <div className="flex items-center justify-between font-sans text-xs">
        <span className="flex items-center gap-1.5 text-fg">
          <Marker />
          Sale complete
        </span>
        <span className="text-faint">18:42</span>
      </div>
      <div className="mt-3 border-t border-dashed border-line-strong pt-3">
        {[
          ["Linen shirt", "1,950"],
          ["Ceramic mug × 2", "900"],
        ].map(([l, p]) => (
          <div key={l} className="flex justify-between py-0.5">
            <span>{l}</span>
            <span className="tabular-nums text-fg">{p}</span>
          </div>
        ))}
        <div className="flex justify-between py-0.5">
          <span>Discount</span>
          <span className="tabular-nums">−400</span>
        </div>
      </div>
      <div className="mt-2 flex items-baseline justify-between border-t border-dashed border-line-strong pt-3 font-sans">
        <span className="text-xs text-muted">Paid with Juice</span>
        <span className="text-base font-medium text-fg tabular-nums">Rs 2,450</span>
      </div>
      <p className="mt-2 text-faint">Walk-in #042 · Port Louis</p>
    </div>
  );
}

/* --------------------------------- Modules --------------------------------- */

// Demo catalogue with generated product photography for the featured items.
const products = [
  ["Linen shirt", "Rs 1,950", "#b9ab95"],
  ["Ceramic mug", "Rs 450", "#8d9bb5"],
  ["Woven basket", "Rs 1,200", "#a48c6c"],
  ["Scented candle", "Rs 690", "#c9b47a"],
  ["Cotton tote", "Rs 520", "#9aa39e"],
  ["Rattan lamp", "Rs 3,400", "#a98563"],
];

function Swatch({ color, name, className }: { color: string; name: string; className?: string }) {
  const photo = name === "Linen shirt" ? "linen-shirt" : name === "Ceramic mug" ? "ceramic-mug" : null;
  if (photo) return <Image src={`/v2/generated/${photo}.webp`} alt={name} width={480} height={360} sizes="(min-width: 1024px) 280px, 45vw" className={cx("w-full rounded-md object-cover", className)} />;
  return <div className={cx("rounded-md", className)} style={{ background: color }} />;
}

function Store() {
  return (
    <div>
      <div className="mb-4 flex items-center justify-between text-xs text-faint">
        <span className="font-mono">atelier-maison.mu</span>
        <span className="flex overflow-hidden rounded-md ring-1 ring-line">
          <span className="bg-surface-2 px-2 py-1 text-fg">EN</span>
          <span className="px-2 py-1">FR</span>
        </span>
      </div>
      <div className="grid grid-cols-2 gap-3 @min-[560px]:grid-cols-3">
        {products.map(([name, price, color]) => (
          <Panel key={name} className="p-2">
            <Swatch color={color} name={name} className="aspect-[4/3]" />
            <p className="mt-2 px-1 text-[13px]">{name}</p>
            <p className="px-1 pb-1 text-xs text-muted tabular-nums">{price}</p>
          </Panel>
        ))}
      </div>
    </div>
  );
}

function Pos() {
  return (
    <div className="grid gap-3 @min-[560px]:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div className="grid grid-cols-3 gap-2">
        {products.map(([name, price, color]) => (
          <Panel key={name} className="p-2">
            <Swatch color={color} name={name} className="h-12" />
            <p className="mt-2 truncate text-xs">{name}</p>
            <p className="text-[11px] text-muted tabular-nums">{price}</p>
          </Panel>
        ))}
      </div>
      <Panel className="flex flex-col p-4">
        <p className="text-xs text-muted">Walk-in #042</p>
        {[
          ["Linen shirt × 1", "Rs 1,950"],
          ["Ceramic mug × 2", "Rs 900"],
        ].map(([l, p]) => (
          <div key={l} className="mt-2 flex justify-between text-[13px]">
            <span>{l}</span>
            <span className="tabular-nums">{p}</span>
          </div>
        ))}
        <div className="mt-auto border-t border-line pt-3">
          <div className="flex justify-between text-sm font-medium">
            <span>Total</span>
            <span className="tabular-nums">Rs 2,850</span>
          </div>
          <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[11px]">
            {["Cash", "Card", "Juice", "blink", "my.t", "Transfer"].map((m) => (
              <span
                key={m}
                className={cx(
                  "rounded-md py-1.5",
                  m === "Juice" ? "bg-fg text-canvas" : "text-muted ring-1 ring-line",
                )}
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </Panel>
    </div>
  );
}

function Inventory() {
  const rows = [
    ["LS-001-M", "Linen shirt, M", 14, 22, false],
    ["CM-004", "Ceramic mug", 3, 40, true],
    ["WB-010", "Woven basket", 8, 0, false],
    ["SC-002", "Scented candle", 2, 6, true],
    ["RL-001", "Rattan lamp", 5, 3, false],
  ] as const;
  const cols = "grid grid-cols-[1.6fr_0.8fr_0.8fr] gap-3 @min-[560px]:grid-cols-[0.9fr_1.6fr_0.8fr_0.8fr]";
  return (
    <Panel>
      <div className={cx(cols, "border-b border-line px-4 py-2.5 text-xs text-faint")}>
        <span className="hidden @min-[560px]:block">SKU</span>
        <span>Product</span>
        <span className="text-right">Port Louis</span>
        <span className="text-right">Moka depot</span>
      </div>
      {rows.map(([sku, name, shop, depot, low]) => (
        <div key={sku} className={cx(cols, "h-10 items-center border-b border-line px-4 text-[13px] last:border-0")}>
          <span className="hidden font-mono text-xs text-muted @min-[560px]:block">{sku}</span>
          <span className="flex items-center gap-2">
            {name}
            {low ? <span className="text-[11px] text-faint">Low</span> : null}
          </span>
          <span className={cx("text-right tabular-nums", low && "text-brand-text")}>{shop}</span>
          <span className="text-right tabular-nums">{depot}</span>
        </div>
      ))}
    </Panel>
  );
}

function Orders() {
  const cols = [
    ["Preparing", ["AM001281 · Curepipe", "AM001279 · Quatre Bornes"]],
    ["Ready", ["AM001280 · Rose Hill"]],
    ["With driver", ["AM001282 · Moka", "AM001277 · Flacq"]],
    ["Delivered", ["AM001276 · Port Louis", "AM001275 · Ebène"]],
  ] as const;
  return (
    <div className="grid grid-cols-2 gap-3 @min-[640px]:grid-cols-4">
      {cols.map(([name, cards]) => (
        <div key={name} className="rounded-[10px] bg-deep p-2 ring-1 ring-line">
          <p className="mb-2 flex justify-between px-1 text-xs text-muted">
            {name}
            <span className="font-mono text-faint">{cards.length}</span>
          </p>
          {cards.map((c) => {
            const [id, town] = c.split(" · ");
            return (
              <Panel key={c} className="mb-2 p-2.5">
                <p className="font-mono text-[11px] text-faint">{id}</p>
                <p className="mt-0.5 text-[13px]">{town}</p>
                {name === "With driver" ? <p className="mt-1 text-[11px] text-muted">Cash to collect</p> : null}
              </Panel>
            );
          })}
        </div>
      ))}
    </div>
  );
}

function Invoice() {
  return (
    <Panel className="mx-auto max-w-[440px] p-5">
      <div className="flex justify-between text-[13px]">
        <span className="font-medium">Atelier Maison</span>
        <span className="font-mono text-xs text-muted">INV-000318</span>
      </div>
      <p className="mt-4 text-xs text-faint">Billed to</p>
      <p className="text-[13px]">Hotel Le Récif, Grand Baie</p>
      <div className="mt-4 border-t border-line pt-2">
        {[
          ["Rattan lamp × 6", "Rs 20,400"],
          ["Linen cushions × 12", "Rs 10,800"],
          ["Delivery", "Rs 600"],
        ].map(([l, p]) => (
          <div key={l} className="flex justify-between py-1.5 text-[13px]">
            <span>{l}</span>
            <span className="tabular-nums">{p}</span>
          </div>
        ))}
      </div>
      <div className="mt-2 flex justify-between border-t border-line pt-3 text-sm font-medium">
        <span>Total</span>
        <span className="tabular-nums">Rs 31,800</span>
      </div>
      <p className="mt-4 text-xs text-muted">Paid by bank transfer, 4 Nov</p>
    </Panel>
  );
}
