"use client";

import { useEffect, useRef, type RefObject } from "react";

// Animated pixel field behind the home hero. Blue/yellow/ink squares drift in
// from both side edges on a fixed row grid, then fade out before they get far —
// so the middle of the section, where the headline and CTAs live, stays clear.
//
// The shape of the lit area is the whole trick. A pixel's travel budget is a
// function of how close its row is to the *focus line*: rows at the top and
// bottom die a short way in, rows on the focus line get a long run and
// occasionally cross the middle. That reads as two triangles pointing inward,
// which is the silhouette in the reference art.
//
// The focus line is the vertical centre of whatever element `focusRef` points
// at — the headline — measured rather than hardcoded so it tracks the copy.
// The taper is compressed above that line and stretched below it, but still
// reaches zero at both edges of the section.
//
// Everything is one <canvas> and one rAF loop with a fixed particle pool: no
// allocations per frame, no DOM per pixel, no dependencies. Draw calls are
// grouped by (colour, quantised alpha) so the loop sets fillStyle ~36 times a
// frame instead of once per square — fillStyle churn, not fillRect count, is
// what costs on a field this size.

const MAX_DPR = 2; // 3× backing store on a phone buys nothing and halves the framerate

// Row pitch in CSS px. y is snapped to it so the field keeps the scanline
// structure of a pixel display; x stays continuous so the drift is smooth.
const ROW = 9;

// Weighted by repetition: mostly 2–3px dots with a scattering of bigger blocks,
// matching the reference's density.
const SIZE_POOL = [2, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 5, 6, 7, 8];

// alpha is the *ceiling* for each colour, applied on white. Ink has to sit much
// lower than the two brand colours or the field reads as dirty grey rather than
// as a colour accent.
const COLORS = [
  { rgb: "27, 70, 244", weight: 0.5, alpha: 0.9 }, // brand blue #1B46F4
  { rgb: "250, 204, 21", weight: 0.28, alpha: 1 }, // brand yellow #FACC15
  { rgb: "10, 9, 11", weight: 0.22, alpha: 0.4 }, // ink #0A090B
];

// Alpha is quantised into this many buckets. 12 is past the point where banding
// is visible at these sizes, and it keeps the fillStyle set count at 3 × 12.
const ALPHA_STEPS = 12;

// One pixel per this many CSS px² of section. 1440×900 lands around 2,100.
const AREA_PER_PIXEL = 620;
const MIN_PIXELS = 500;
const MAX_PIXELS = 3200;

const POINTER_RADIUS = 170; // CSS px of influence around the cursor
const POINTER_PUSH = 30; // CSS px a pixel is shoved at the very centre of it

type Pixel = {
  edge: number; // +1 entered from the left, −1 from the right
  y: number; // row centre, snapped to ROW
  size: number;
  speed: number; // CSS px per second
  reach: number; // how far it travels before it's fully gone
  travel: number;
  color: number;
  bright: number; // per-pixel alpha ceiling, already weighted by row
  phase: number; // twinkle offset
  rate: number; // twinkle speed
  ox: number; // current cursor displacement
  oy: number;
};

// Cumulative weights, so picking a colour is one random and a short scan.
const COLOR_CDF = COLORS.reduce<number[]>((acc, c, i) => {
  acc.push((acc[i - 1] ?? 0) + c.weight);
  return acc;
}, []);
const COLOR_TOTAL = COLOR_CDF[COLOR_CDF.length - 1];

function pickColor() {
  const r = Math.random() * COLOR_TOTAL;
  for (let i = 0; i < COLOR_CDF.length; i++) if (r < COLOR_CDF[i]) return i;
  return 0;
}

// Precomputed rgba() strings — one per (colour, alpha bucket). Building these
// per frame would be the single most expensive thing in the loop.
const FILLS = COLORS.flatMap((c) =>
  Array.from(
    { length: ALPHA_STEPS },
    (_, step) =>
      `rgba(${c.rgb}, ${(((step + 1) / ALPHA_STEPS) * c.alpha).toFixed(3)})`,
  ),
);

// `seeded` is for the very first fill: pixels start part-way through their run
// so the opening frame is already a full field instead of two thin lines
// crawling in from the edges.
function spawn(p: Pixel, w: number, h: number, focusY: number, seeded: boolean) {
  const halfW = w / 2;

  // Rows are picked with a mild pull toward the focus line — the reference is
  // denser through its bright band than at the very top and bottom. The two
  // spans either side of the focus are handled separately so the pull lands on
  // the focus wherever it sits, and the side is chosen in proportion to its
  // span: with the focus up at the headline the span below it is roughly three
  // times the one above, and a straight 50/50 would pack the top edge and
  // leave the bottom of the section bare.
  const above = Math.max(1, focusY);
  const below = Math.max(1, h - focusY);
  const up = Math.random() * (above + below) < above;
  const span = up ? above : below;
  const u = Math.pow(Math.random(), 1.2); // biased toward the focus line
  p.y = Math.round((focusY + (up ? -u : u) * span) / ROW) * ROW;

  // 1 on the focus line, 0 at the top and bottom edges. The exponent is what
  // makes the falloff a taper rather than a linear wedge.
  const dy = Math.min(
    1,
    p.y < focusY ? (focusY - p.y) / above : (p.y - focusY) / below,
  );
  const shape = Math.pow(1 - dy, 1.75);

  p.edge = Math.random() < 0.5 ? 1 : -1;
  // Centre rows get 0.60–1.10 × the half-width, so a few genuinely cross the
  // middle; the outermost rows get 0.16–0.29 of it — about a ninth of the
  // section's width, which is where the reference art's top row peters out.
  // These four numbers are the whole silhouette; nudging them reshapes it.
  p.reach = Math.min(
    halfW * 1.05,
    halfW * (0.26 + 0.74 * shape) * (0.6 + Math.random() * 0.5),
  );
  p.travel = seeded ? Math.random() * p.reach : 0;
  p.speed = 9 + Math.random() * 17; // slow horizontal flow
  p.size = SIZE_POOL[(Math.random() * SIZE_POOL.length) | 0];
  p.color = pickColor();
  p.bright = (0.42 + 0.58 * shape) * (0.55 + Math.random() * 0.45);
  p.phase = Math.random() * Math.PI * 2;
  p.rate = 0.6 + Math.random() * 1.8;
  p.ox = 0;
  p.oy = 0;
}

export function HeroPixelField({
  className,
  focusRef,
}: {
  className?: string;
  // The element the bright band gathers behind. Falls back to the section's
  // vertical centre when it isn't given or hasn't mounted.
  focusRef?: RefObject<HTMLElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    // alpha:false skips per-frame compositing against the page. The section is
    // white, so the canvas just paints white itself — if the hero ever stops
    // being white this has to become a transparent context.
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let w = 0;
    let h = 0;
    let dpr = 1;
    let focusY = 0;
    let pixels: Pixel[] = [];

    // Reused across frames; cleared by setting length = 0 so the field never
    // allocates once it's running. Each entry is a flat run of x, y, size.
    const buckets: number[][] = FILLS.map(() => []);

    // Cursor state, all in CSS px relative to the canvas.
    let cx = -9999;
    let cy = -9999;
    let strength = 0; // eases to 0 when the pointer leaves
    let target = 0;
    let kick = 0; // fast-flick bonus, decays quickly

    let raf = 0;
    let last = 0;
    let visible = true;

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;

      // Dragging a window edge fires this continuously. Re-seeding the pool
      // every time would make the field visibly re-randomise, so small changes
      // only update the backing store and let the existing pixels keep flowing
      // — a few px of drift in where "centre" is isn't perceptible.
      const minor = Math.abs(rect.width - w) < 24 && Math.abs(rect.height - h) < 24;

      w = rect.width;
      h = rect.height;
      dpr = Math.min(MAX_DPR, window.devicePixelRatio || 1);
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);

      // Clamped well inside the section: a focus line hard against an edge
      // would give every row on that side almost no travel and kill half the
      // field. Recomputed even on a minor resize, since a font swap can move
      // the headline without changing the section's height much.
      const focus = focusRef?.current?.getBoundingClientRect();
      focusY = focus
        ? Math.min(
            h * 0.85,
            Math.max(h * 0.15, focus.top + focus.height / 2 - rect.top),
          )
        : h / 2;

      if (minor && pixels.length > 0) return;

      const count = Math.max(
        MIN_PIXELS,
        Math.min(MAX_PIXELS, Math.round((w * h) / AREA_PER_PIXEL)),
      );
      pixels = Array.from({ length: count }, () => {
        const p: Pixel = {
          edge: 1,
          y: 0,
          size: 2,
          speed: 0,
          reach: 1,
          travel: 0,
          color: 0,
          bright: 0,
          phase: 0,
          rate: 1,
          ox: 0,
          oy: 0,
        };
        spawn(p, w, h, focusY, true);
        return p;
      });
    }

    function draw(now: number, dt: number) {
      const cw = canvas!.width;
      const ch = canvas!.height;

      ctx!.fillStyle = "#ffffff";
      ctx!.fillRect(0, 0, cw, ch);

      for (let b = 0; b < buckets.length; b++) buckets[b].length = 0;

      // Pointer easing. `strength` is the presence of the cursor, `kick` how
      // hard it just moved — a still cursor still parts the field, a fast one
      // parts it much wider.
      strength += (target - strength) * Math.min(1, dt * 6);
      kick *= Math.pow(0.05, dt);
      const push = strength > 0.01 ? POINTER_PUSH * (0.55 + 0.8 * kick) : 0;
      const r2 = POINTER_RADIUS * POINTER_RADIUS;
      const ease = Math.min(1, dt * 9);
      const seconds = now * 0.001;

      for (let i = 0; i < pixels.length; i++) {
        const p = pixels[i];

        p.travel += p.speed * dt;
        if (p.travel >= p.reach) {
          spawn(p, w, h, focusY, false);
          continue;
        }

        const x = p.edge === 1 ? p.travel - p.size : w - p.travel;

        // Cursor response: pushed radially out, brightened, and grown a little.
        // Offsets are eased rather than applied directly so a pixel slides out
        // of the way and drifts back instead of snapping.
        let tox = 0;
        let toy = 0;
        let boost = 0;
        if (push > 0) {
          const dx = x - cx;
          const dy = p.y - cy;
          const d2 = dx * dx + dy * dy;
          if (d2 < r2) {
            const d = Math.sqrt(d2) || 1;
            const f = 1 - d / POINTER_RADIUS;
            const k = f * f * strength;
            tox = (dx / d) * push * k;
            toy = (dy / d) * push * k;
            boost = f * strength;
          }
        }
        p.ox += (tox - p.ox) * ease;
        p.oy += (toy - p.oy) * ease;

        // Fade in fast off the edge, then a long fade out over the back half of
        // the run so pixels dissolve rather than blink off.
        const t = p.travel / p.reach;
        const fade =
          Math.min(1, t / 0.09) *
          (t > 0.55 ? Math.max(0, 1 - (t - 0.55) / 0.45) : 1);
        const twinkle = 0.78 + 0.22 * Math.sin(seconds * p.rate + p.phase);

        const alpha = Math.min(1, p.bright * fade * twinkle + boost * 0.5);
        if (alpha < 0.02) continue;

        const step = Math.min(ALPHA_STEPS - 1, (alpha * ALPHA_STEPS) | 0);
        const list = buckets[p.color * ALPHA_STEPS + step];

        // Rounded in device pixels, not CSS pixels, so every square lands on a
        // whole device pixel and keeps hard edges at any zoom or DPR.
        const size = Math.max(1, Math.round((p.size + boost * 2.5) * dpr));
        list.push(
          Math.round((x + p.ox) * dpr),
          Math.round((p.y + p.oy) * dpr),
          size,
        );
      }

      for (let b = 0; b < buckets.length; b++) {
        const list = buckets[b];
        if (list.length === 0) continue;
        ctx!.fillStyle = FILLS[b];
        for (let j = 0; j < list.length; j += 3) {
          ctx!.fillRect(list[j], list[j + 1], list[j + 2], list[j + 2]);
        }
      }
    }

    function frame(now: number) {
      // Clamped so a backgrounded tab or a long GC pause doesn't teleport the
      // whole field forward when it resumes.
      const dt = last === 0 ? 0.016 : Math.min(0.05, (now - last) / 1000);
      last = now;
      draw(now, dt);
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    }

    function start() {
      if (raf || !visible || reduced.matches) return;
      raf = requestAnimationFrame(frame);
    }

    // Reduced motion gets a single static frame: the same field, frozen, with
    // no cursor interaction.
    function render() {
      if (reduced.matches) {
        stop();
        target = 0;
        strength = 0;
        kick = 0;
        draw(0, 0);
      } else {
        start();
      }
    }

    function onResize() {
      resize();
      // The running loop repaints itself; a frozen one has to be re-rendered by
      // hand, and a fresh backing store starts out blank.
      if (reduced.matches) draw(0, 0);
    }

    function onPointerMove(e: PointerEvent) {
      const rect = canvas!.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      // A margin outside the canvas still counts, so the field starts reacting
      // just before the cursor crosses the section edge.
      const inside =
        nx > -POINTER_RADIUS &&
        ny > -POINTER_RADIUS &&
        nx < rect.width + POINTER_RADIUS &&
        ny < rect.height + POINTER_RADIUS;
      target = inside ? 1 : 0;
      if (!inside) return;
      const moved = Math.hypot(nx - cx, ny - cy);
      if (moved < 2000) kick = Math.min(1, kick + moved / 60);
      cx = nx;
      cy = ny;
    }

    function onPointerLeave() {
      target = 0;
    }

    function onVisibility() {
      if (document.hidden) stop();
      else render();
    }

    // Size up front rather than waiting on the ResizeObserver's first callback,
    // which lands a tick later and would cost one blank frame.
    resize();

    // Pause entirely when the hero is scrolled off — the rest of the homepage
    // shouldn't be paying for a field nobody can see.
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) render();
        else stop();
      },
      { rootMargin: "120px" },
    );
    io.observe(canvas);

    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);
    // The headline too: a webfont swapping in re-wraps it and moves the focus
    // line without necessarily changing the section's height.
    if (focusRef?.current) ro.observe(focusRef.current);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    reduced.addEventListener("change", render);

    render();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", render);
    };
  }, [focusRef]);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
