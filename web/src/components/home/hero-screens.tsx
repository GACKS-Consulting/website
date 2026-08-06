// The product-screen band at the bottom of the hero (Home Final → Hero,
// 82:14404). On the 1440×900 artboard the four screens sit in one row at
// y=601: the incidents phone bleeds off the left edge, the servis phone off
// the right, and the section's bottom edge (y=900) cuts all four off — so the
// visible band is 1440 × 299. Here that row also scrolls: it's the same
// two-copy marquee as the industries band on /software, so the layout matches
// the artboard exactly at the animation's start and stays in proportion as it
// travels.
//
// Every PNG was exported with its drop shadow, which adds 19px of padding on
// the left and 14px on top of the frame itself. The maths below works in frame
// coordinates and subtracts that padding only when positioning the file, so
// the artwork lands exactly where Figma puts it.
const SHADOW_LEFT = 19;
const SHADOW_TOP = 14;

const BAND_WIDTH = 1440;
const BAND_HEIGHT = 299; // 900 (section bottom) − 601 (row top)

// Figma's three gaps are 18.34 / 19 / 18.79 — the row isn't perfectly even, so
// the loop uses their mean for the seam between the two copies.
const GUTTER = 18.71;

// The PNGs are 4× Figma exports. Every other number remains in artboard units,
// so this only tells Next the source files' true density.
const EXPORT_SCALE = 4;

// x/frameWidth are the Figma frame's; width/height are the PNG's, in artboard
// units (i.e. what a 1× export measures).
const screens = [
  {
    // Account Access — 82:14430
    src: "https://assets.gacksconsulting.com/home/hero-incidents.webp",
    alt: "Community incident-reporting app built by GACKS",
    x: -42,
    frameWidth: 235.66,
    width: 273,
    height: 547,
  },
  {
    // image 11, the Fishly dashboard — 82:14429
    src: "https://assets.gacksconsulting.com/home/hero-fishly.png",
    alt: "Fishly sales and customer dashboard built by GACKS",
    x: 212,
    frameWidth: 876,
    width: 913,
    height: 530,
  },
  {
    // Template Page — 82:14503
    src: "https://assets.gacksconsulting.com/home/hero-trips.webp",
    alt: "Tripally trip-planning app built by GACKS",
    x: 1107,
    frameWidth: 228.21,
    width: 266,
    height: 534,
  },
  {
    // Frame 427320886, the servis sign-up — 82:14543
    src: "https://assets.gacksconsulting.com/home/hero-servis.webp",
    alt: "Servis service-marketplace app built by GACKS",
    x: 1354,
    frameWidth: 228,
    width: 265,
    height: 489,
  },
];

const first = screens[0];
const last = screens[screens.length - 1];

// The marquee repeats frame-to-frame, so the shadow padding cancels out: one
// period is the row's own width plus one gutter. 1624 + 18.71 = 1642.71.
const PERIOD = last.x + last.frameWidth + GUTTER - first.x;

// A copy's origin is the leading PNG's left edge, i.e. one shadow left of the
// first frame. Every child is placed relative to that.
const ORIGIN = first.x - SHADOW_LEFT;

const pct = (value: number, basis: number) => `${(value / basis) * 100}%`;

export function HeroScreens() {
  // The band is the artboard: it holds the 1440/299 ratio and cuts the
  // screens off left, right and bottom the way the frame does. It used to be
  // pinned to a 64rem minimum and centred, so below 1024px the sides ran
  // off-screen; then it was changed to scale all the way down with the
  // viewport, but a flat fraction of a phone-narrow screen reads as
  // illegibly tiny.
  //
  // Below `lg`, the band itself is widened past 100% and recentred with a
  // matching negative margin — a real layout width, not a transform. Because
  // width and height both come from the same `aspect-[1440/299]` box, the
  // extra width brings proportionally extra height with it, so the row
  // zooms in (bigger images, more cropped left/right) without cropping any
  // more off the top or bottom than the desktop layout already does. The
  // outer `overflow-hidden` still clips the excess back to the viewport.
  //
  // The multipliers are set from the narrowest screen a phone frame has to
  // stay readable on: a frame is 235.66/1440 = 16.4% of the band, so at 240%
  // it renders ~39% of a 375px viewport (~147px) instead of the ~61px a flat
  // 100% band would give. The row is wider than the screen at that zoom, so
  // fewer screens are visible at once and the marquee carries the rest past.
  return (
    <div className="overflow-hidden">
      <div className="relative aspect-[1440/299] w-[240%] -ml-[70%] overflow-hidden sm:w-[170%] sm:-ml-[35%] md:w-[115%] md:-ml-[7.5%] lg:ml-0 lg:w-full">
        <div
          className="marquee-track absolute top-0 flex h-full animate-[marquee_45s_linear_infinite]"
          style={{
            left: pct(ORIGIN, BAND_WIDTH),
            width: pct(2 * PERIOD, BAND_WIDTH),
          }}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              aria-hidden={copy === 1}
              className="relative h-full w-1/2 shrink-0"
            >
              {screens.map((screen) => (
                <Image
                  key={screen.src}
                  className="absolute h-auto max-w-none select-none"
                  src={screen.src}
                  alt={copy === 0 ? screen.alt : ""}
                  width={Math.round(screen.width * EXPORT_SCALE)}
                  height={Math.round(screen.height * EXPORT_SCALE)}
                  unoptimized
                  priority={
                    copy === 0 && screen.src === "https://assets.gacksconsulting.com/home/hero-fishly.png"
                  }
                  loading={
                    screen.src === "https://assets.gacksconsulting.com/home/hero-fishly.png" ||
                    (copy === 0 &&
                      screen.src === "https://assets.gacksconsulting.com/home/hero-incidents.webp")
                      ? "eager"
                      : "lazy"
                  }
                  // These files are pre-compressed WebP assets on the CDN.
                  // Serving them directly (see `unoptimized` above) avoids
                  // CPU-heavy first-request optimization on the production
                  // VPS, so no srcset is generated and `sizes` is only a hint
                  // — kept in step with the band's real width so it stays
                  // correct if the images are ever optimized again. The band
                  // widens past the viewport below `lg`, so a flat vw figure
                  // would understate a screen's rendered width there.
                  sizes={`(max-width: 639px) ${((screen.width / BAND_WIDTH) * 240).toFixed(2)}vw, (max-width: 767px) ${((screen.width / BAND_WIDTH) * 170).toFixed(2)}vw, (max-width: 1023px) ${((screen.width / BAND_WIDTH) * 115).toFixed(2)}vw, ${((screen.width / BAND_WIDTH) * 100).toFixed(2)}vw`}
                  style={{
                    left: pct(screen.x - SHADOW_LEFT - ORIGIN, PERIOD),
                    top: pct(-SHADOW_TOP, BAND_HEIGHT),
                    width: pct(screen.width, PERIOD),
                  }}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
import Image from "next/image";
