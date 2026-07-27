# 003 — Home page entrance + scroll-reveal stagger

- **Status**: TODO
- **Commit**: 623503d
- **Severity**: MEDIUM
- **Category**: Missed opportunities (§8) + Cohesion (§7)
- **Estimated scope**: 2 files (1 new component, 1 edited view), medium
- **Depends on**: none (reuses `web/src/lib/motion.ts`, added in prior work)

## Problem

The home page — the actual landing — renders completely static, while the
contact page animates in with a staggered fade-up
(`web/src/app/contact/contact-view.tsx`). Two primary pages with opposite motion
personalities is a cohesion finding (AUDIT §7). Worse, the home page has the
site's best missed-opportunity for delight (AUDIT §8): a four-card services grid
that all appears at once where a scroll-triggered stagger belongs.

Relevant structure, verbatim:

```tsx
/* web/src/app/home-view.tsx:32-36 — top of the component (server component, no "use client") */
export function HomeView() {
  return (
    <div>
      <section className="flex min-h-screen w-full flex-col items-center justify-center px-6 py-16 text-center">

/* web/src/app/home-view.tsx:106-108 — the services grid wrapper */
        <div className="mx-auto mt-16 max-w-6xl border-t border-gray-200 px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => (
```

The existing motion tokens to reuse (do NOT invent new ones):

```ts
/* web/src/lib/motion.ts — existing exports */
export const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];
export const fadeUp: Variants          // { hidden:{opacity:0,y:12}, visible:{...,transition:{duration:0.5,ease:easeOut}} }
export const fadeUpStagger: Variants   // fadeUp + staggerChildren:0.05, delayChildren:0.08
export const sceneStagger: Variants    // { visible:{ transition:{ staggerChildren:0.12, delayChildren:0.05 } } }
```

The exemplar to imitate for *mount* entrance (hero) is the contact view:

```tsx
/* web/src/app/contact/contact-view.tsx — exemplar (mount entrance + reduced motion) */
"use client";
import { motion, MotionConfig } from "framer-motion";
import { sceneStagger } from "@/lib/motion";
// <MotionConfig reducedMotion="user"> wraps a
// <motion.section variants={sceneStagger} initial="hidden" animate="visible">
```

## Target

Two pieces of motion, both reduced-motion-safe:

### A. A reusable `Reveal` scroll-trigger component

Create `web/src/components/ui/reveal.tsx`. It fades its children up **once**, when
they scroll into view — the scroll analogue of the contact page's mount
entrance. It reuses `fadeUp` / `fadeUpStagger` from `web/src/lib/motion.ts`.

```tsx
/* target — web/src/components/ui/reveal.tsx */
"use client";

import type { ReactNode } from "react";
import { motion, MotionConfig } from "framer-motion";
import { fadeUp, fadeUpStagger } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** When true, cascade direct motion children (each needs variants={fadeUp}). */
  stagger?: boolean;
};

export function Reveal({ children, className, stagger = false }: RevealProps) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        className={className}
        variants={stagger ? fadeUpStagger : fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}

/** A single staggered item — use as a direct child of <Reveal stagger>. */
export function RevealItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <motion.div className={className} variants={fadeUp}>
      {children}
    </motion.div>
  );
}
```

`once: true` means it never re-animates on scroll-back (AUDIT §1 — repeated
motion on a frequently-repeated action is wrong; a re-firing scroll reveal is
that mistake). `margin: "-80px"` triggers slightly before the element is fully
on-screen so it is mid-reveal as it enters. `reducedMotion="user"` drops the
`y` movement but keeps the opacity fade for users who opt out (AUDIT §6).

### B. Apply it in the home view

`web/src/app/home-view.tsx` becomes a client component (it is presentational —
only `Image`, `Link`, and static arrays; no server-only APIs), and wraps two
regions:

1. **Hero entrance** (mount, not scroll — it is above the fold): wrap the hero's
   inner content so it fades up on load, matching the contact page. Use a
   `motion.div` with `initial="hidden" animate="visible" variants={fadeUpStagger}`
   around the existing `<div className="mx-auto max-w-5xl">` at
   `home-view.tsx:36`, and give the `<h1>`, the two-`<p>` block, the button row,
   and the trusted-by block `variants={fadeUp}` so they cascade.
2. **Services grid** (scroll): wrap the grid at `home-view.tsx:107` in
   `<Reveal stagger>` and wrap **each mapped card** in `<RevealItem>` so the four
   cards cascade in as the section scrolls into view (30–80ms stagger per AUDIT
   §7; `fadeUpStagger` uses 50ms — correct).

Keep the stagger decorative: it must not block scrolling or interaction.

## Repo conventions to follow

- Shared UI primitives live in `web/src/components/ui/` (e.g. `logo.tsx`,
  `text-field.tsx`). Put `reveal.tsx` there.
- Motion variants/curves live in `web/src/lib/motion.ts` — import from there;
  do NOT define new variants or a second easing curve.
- Client motion components are marked `"use client"` and wrap movement in
  `<MotionConfig reducedMotion="user">` (see `contact-view.tsx`).
- `viewport={{ once: true }}` is mandatory for every scroll reveal.

## Steps

1. Create `web/src/components/ui/reveal.tsx` exactly as in Target §A.
2. In `web/src/app/home-view.tsx`, add `"use client";` as the first line, then add
   `import { motion } from "framer-motion";`,
   `import { fadeUp, fadeUpStagger } from "@/lib/motion";`, and
   `import { Reveal, RevealItem } from "@/components/ui/reveal";` to the imports.
3. Hero (around `home-view.tsx:36-82`): wrap the existing
   `<div className="mx-auto max-w-5xl">…</div>` in
   `<motion.div variants={fadeUpStagger} initial="hidden" animate="visible">`.
   Convert its four immediate content blocks to `motion.*` with
   `variants={fadeUp}`: the `<h1>` → `motion.h1`; the following description
   `<p>` (keep the sibling `<p>` grouped — wrap the two description paragraphs in
   a single `motion.div variants={fadeUp}` if they are separate siblings); the
   button row `<div className="mt-8 …">` → `motion.div`; and the trusted-by
   `<div className="mt-16 …">` → `motion.div`. Do not change any of their
   Tailwind classes.
4. Services grid (`home-view.tsx:107`): change
   `<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">` to
   `<Reveal stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">`
   and close with `</Reveal>`. Inside the `.map`, wrap each returned card element
   in `<RevealItem>…</RevealItem>` (RevealItem replaces the outer wrapper role;
   keep the card's existing `key={service.number}` on the RevealItem and its
   classes on the inner card div). The card's conditional-border className logic
   (`index !== 0 ? … : …`) stays on the inner card div, unchanged.
5. Leave the two lower sections (featured product `home-view.tsx:183`, and
   `<CtaSection />`) as-is for this plan — optionally they can each be wrapped in
   a plain `<Reveal>` later; not required here.

## Boundaries

- Do NOT change any Tailwind class values, copy, image `src`, layout, or the
  `services` / `trustedByLogos` / `productPreviews` data arrays.
- Do NOT animate on every scroll — `viewport.once` must be `true`.
- Do NOT stagger with delays > 80ms between items (keep `fadeUpStagger`'s 50ms).
- Do NOT add a mount animation to the services grid (it is below the fold — it
  must be `whileInView`, not `animate`).
- Do NOT introduce a new easing curve or duration — reuse `web/src/lib/motion.ts`.
- Do NOT convert `web/src/components/ui/cta-section.tsx` to client or touch the
  contact components.
- If the hero/grid structure differs from the excerpts above (drift since commit
  623503d), STOP and report rather than guessing the wrapping.

## Verification

- **Mechanical**: from `web/`, `npx tsc --noEmit` → clean. `npm run build` →
  succeeds (confirms `home-view.tsx` is a valid client component — no server-only
  imports slipped in).
- **Feel check**: run the dev server on the home page:
  - On load, the hero heading → paragraph → buttons → trusted-by cascade up in
    that order (not all at once). Compare side-by-side with `/contact` — the
    curve and timing should feel identical (both use `fadeUpStagger`).
  - Scroll down to the services section: the four cards fade-rise in sequence as
    the grid enters, ~50ms apart. In DevTools set scroll slowly and confirm they
    trigger around 80px before fully visible.
  - Scroll back up and down again — the cards do NOT re-animate (once: true).
  - Toggle `prefers-reduced-motion: reduce` (DevTools Rendering) and reload:
    content still fades in (opacity) but does NOT move vertically.
  - Slow the Animations panel to 10% and confirm nothing starts from `opacity/y`
    that looks like `scale(0)` popping — it should rise gently from `y:12`.
- **Done when**: the hero cascades on load matching contact, the services grid
  staggers in once on scroll, and reduced-motion drops the movement but keeps the
  fade.
