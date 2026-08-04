import Image from "next/image";

// Infinite logo ticker of everything we wire a Meta dataset into. Two rows
// running opposite ways so the band reads as movement rather than as one long
// conveyor, both on the same `marquee` keyframe from globals.css (which also
// stops them under prefers-reduced-motion via .marquee-track).
//
// Each row holds two identical copies of its list; translating -50% loops
// seamlessly. The second copy is aria-hidden so screen readers hear the list
// once.
//
// Logos are first-party SVGs in /public/logos (Simple Icons, CC0), served
// through next/image — next.config.mjs already allows SVG with a strip-scripts
// CSP.

type Integration = { name: string; file: string };

const ROW_ONE: Integration[] = [
  { name: "Meta", file: "meta" },
  { name: "WordPress", file: "wordpress" },
  { name: "WooCommerce", file: "woocommerce" },
  { name: "PrestaShop", file: "prestashop" },
  { name: "Google Tag Manager", file: "googletagmanager" },
  { name: "Google Analytics 4", file: "googleanalytics" },
  { name: "Google Ads", file: "googleads" },
];

const ROW_TWO: Integration[] = [
  { name: "Shopify", file: "shopify" },
  { name: "HubSpot", file: "hubspot" },
  { name: "Zapier", file: "zapier" },
  { name: "Make", file: "make" },
  { name: "Mailchimp", file: "mailchimp" },
  { name: "Stripe", file: "stripe" },
  { name: "Elementor", file: "elementor" },
  { name: "Zoho", file: "zoho" },
];

export function IntegrationTicker() {
  return (
    <section
      aria-label="Platforms we integrate with"
      className="relative overflow-hidden border-y border-[#eef1f2] bg-white py-10"
      // Fades both ends so chips dissolve instead of being sliced by the edge.
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        maskImage:
          "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
      }}
    >
      <TickerRow items={ROW_ONE} className="animate-[marquee_44s_linear_infinite]" />
      <TickerRow
        items={ROW_TWO}
        className="mt-4 animate-[marquee-reverse_52s_linear_infinite]"
      />
    </section>
  );
}

function TickerRow({
  items,
  className,
}: {
  items: Integration[];
  className: string;
}) {
  return (
    <div className={`marquee-track flex w-max ${className}`}>
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1}
          className="flex shrink-0 items-center gap-4 pr-4"
        >
          {items.map((item) => (
            <li key={item.name}>
              <div className="flex items-center gap-3 rounded-full border border-[#e6e9ec] bg-white px-5 py-3 shadow-[0_2px_10px_-8px_rgba(17,17,17,0.4)]">
                <Image
                  src={`/logos/${item.file}.svg`}
                  alt=""
                  width={22}
                  height={22}
                  className="size-[22px] shrink-0 object-contain"
                />
                <span className="font-geist text-sm font-semibold tracking-[-0.02em] whitespace-nowrap text-[#111]/75">
                  {item.name}
                </span>
              </div>
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
