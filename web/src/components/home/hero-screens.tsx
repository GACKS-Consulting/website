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
    src: "/home/hero-incidents.webp",
    srcSet:
      "/home/hero-incidents-320.webp 320w, /home/hero-incidents-640.webp 640w, /home/hero-incidents-960.webp 960w",
    alt: "Community incident-reporting app built by GACKS",
    x: -42,
    frameWidth: 235.66,
    width: 273,
    height: 547,
  },
  {
    // image 11, the Fishly dashboard — 82:14429
    src: "/home/hero-fishly.png",
    srcSet:
      "/home/hero-fishly-480.webp 480w, /home/hero-fishly-960.webp 960w, /home/hero-fishly-1440.webp 1440w, /home/hero-fishly-1920.webp 1920w",
    alt: "Fishly sales and customer dashboard built by GACKS",
    x: 212,
    frameWidth: 876,
    width: 913,
    height: 530,
  },
  {
    // Template Page — 82:14503
    src: "/home/hero-trips.webp",
    srcSet:
      "/home/hero-trips-320.webp 320w, /home/hero-trips-640.webp 640w, /home/hero-trips-960.webp 960w",
    alt: "Tripally trip-planning app built by GACKS",
    x: 1107,
    frameWidth: 228.21,
    width: 266,
    height: 534,
  },
  {
    // Frame 427320886, the servis sign-up — 82:14543
    src: "/home/hero-servis.webp",
    srcSet:
      "/home/hero-servis-320.webp 320w, /home/hero-servis-640.webp 640w, /home/hero-servis-960.webp 960w",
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
  // The band is the artboard: it holds the 1440/299 ratio at exactly the
  // viewport's width and cuts the screens off left, right and bottom the way
  // the frame does. It used to be pinned to a 64rem minimum and centred, so
  // below 1024px the sides ran off-screen; now it scales all the way down so
  // the hero always fits the screen width.
  return (
    <div className="overflow-hidden">
      <div className="relative aspect-[1440/299] w-full overflow-hidden">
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
                <picture
                  key={screen.src}
                  className="absolute block max-w-none"
                  // These are already lossless 4× source exports. Serving
                  // them directly prevents the image optimizer from choosing
                  // a smaller responsive variant for the dense UI artwork.
                  // These files are pre-compressed WebP assets. Serving them
                  // directly avoids CPU-heavy first-request optimization on
                  // the production VPS.
                  // The band is always exactly the viewport's width now, so a
                  // screen's rendered width is a flat fraction of it at every
                  // breakpoint.
                  style={{
                    left: pct(screen.x - SHADOW_LEFT - ORIGIN, PERIOD),
                    top: pct(-SHADOW_TOP, BAND_HEIGHT),
                    width: pct(screen.width, PERIOD),
                  }}
                >
                  <img
                    src={screen.src}
                    srcSet={screen.srcSet}
                    sizes={`${((screen.width / BAND_WIDTH) * 100).toFixed(2)}vw`}
                    alt={copy === 0 ? screen.alt : ""}
                    width={Math.round(screen.width * EXPORT_SCALE)}
                    height={Math.round(screen.height * EXPORT_SCALE)}
                    loading={
                      copy === 0 && screen.src === "/home/hero-fishly.png"
                        ? "eager"
                        : "lazy"
                    }
                    fetchPriority={
                      copy === 0 && screen.src === "/home/hero-fishly.png"
                        ? "high"
                        : "auto"
                    }
                    decoding="async"
                    className="h-auto w-full select-none"
                  />
                </picture>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
