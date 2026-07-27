# 002 — Hover transitions + press feedback on buttons and links

- **Status**: TODO
- **Commit**: 623503d
- **Severity**: MEDIUM
- **Category**: Easing & duration (§2) + Physicality & origin (§3)
- **Estimated scope**: 4 files, ~7 class-string edits
- **Depends on**: 001 (uses the `--ease-out` / `ease-out` token)

## Problem

Every interactive button and link changes its background/text color on hover
with **no transition**, so the color snaps instantly (AUDIT §2: hover/color
changes should transition). And **no** pressable element except the contact
"Sign Up" button gives press feedback (AUDIT §3: pressable elements want a
subtle `scale(0.97)` on `:active`). The result feels inert and inconsistent —
the contact form already presses, nothing else does.

Current code, verbatim:

```tsx
/* web/src/app/home-view.tsx:51-55 — "Get in Touch" */
<Link
  href="/contact"
  className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white hover:bg-blue-700"
>

/* web/src/app/home-view.tsx:57-62 — "View our works" */
<Link
  href="/portfolio"
  className="rounded-lg border border-gray-900 px-6 py-3 text-sm font-medium text-gray-900 hover:bg-gray-50"
>

/* web/src/app/home-view.tsx:196-202 — "View Product" */
<Link
  href="/products"
  className="mt-8 inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white hover:bg-gray-700"
>

/* web/src/components/ui/cta-section.tsx:27-33 — "Start a Project" */
<Link
  href="/contact"
  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-yellow-400 px-5 py-3 font-geist text-[clamp(0.875rem,0.8rem+0.25vw,1rem)] font-semibold text-gray-900 hover:bg-yellow-300"
>

/* web/src/components/layout/header.tsx:43-48 — "Get in Touch" */
<Link
  href="/contact"
  className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
>

/* web/src/components/layout/header.tsx:27-38 — nav links (inside .map) */
className={
  isActive
    ? "font-medium text-gray-900"
    : "text-gray-500 hover:text-gray-900"
}

/* web/src/components/layout/footer.tsx:38-43 — social icon links */
className="text-gray-900 hover:text-gray-600"
```

## Target

Two utility additions, applied per element type:

- **Button-like links** (the five with a background or border box): add
  `transition duration-150 ease-out active:scale-[0.97]`.
  - Tailwind's `transition` utility animates a curated property set (color,
    background-color, border-color, opacity, transform, box-shadow, filter…) —
    NOT `all` — so it is safe under AUDIT §5 and covers both the hover color and
    the `active` scale in one declaration.
  - `duration-150` sits inside both the hover budget and the 100–160ms press
    budget (AUDIT §2/§3). `ease-out` resolves to the strong curve from plan 001.
  - `scale-[0.97]` is the exact press value from AUDIT §3 (keep 0.95–0.98).
- **Text-only links** (header nav links, footer social/contact links): add
  `transition-colors duration-150 ease-out`. No scale — they are not boxed
  buttons and a scaling text label looks wrong.

Resulting class strings:

```tsx
/* home-view.tsx:51 */ "rounded-lg bg-blue-600 px-6 py-3 text-sm font-medium text-white transition duration-150 ease-out hover:bg-blue-700 active:scale-[0.97]"
/* home-view.tsx:57 */ "rounded-lg border border-gray-900 px-6 py-3 text-sm font-medium text-gray-900 transition duration-150 ease-out hover:bg-gray-50 active:scale-[0.97]"
/* home-view.tsx:196 */ "mt-8 inline-flex items-center gap-2 rounded-lg bg-gray-900 px-5 py-3 text-sm font-medium text-white transition duration-150 ease-out hover:bg-gray-700 active:scale-[0.97]"
/* cta-section.tsx:27 */ "mt-6 inline-flex items-center gap-2 rounded-lg bg-yellow-400 px-5 py-3 font-geist text-[clamp(0.875rem,0.8rem+0.25vw,1rem)] font-semibold text-gray-900 transition duration-150 ease-out hover:bg-yellow-300 active:scale-[0.97]"
/* header.tsx:45 */ "rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white transition duration-150 ease-out hover:bg-gray-700 active:scale-[0.97]"
/* header.tsx nav link (inactive branch) */ "text-gray-500 transition-colors duration-150 ease-out hover:text-gray-900"
/* footer.tsx:41 */ "text-gray-900 transition-colors duration-150 ease-out hover:text-gray-600"
```

## Repo conventions to follow

- Styling is Tailwind utility classes in `className` strings (no CSS modules).
- The contact "Sign Up" button already presses via Framer Motion `whileTap={{
  scale: 0.97 }}` (`web/src/components/contact/contact-form.tsx:74`) — these CSS
  `active:scale-[0.97]` edits are the no-JS equivalent for the plain `<Link>`s
  and keep the whole site consistent with that 0.97 value.
- `ease-out` is the project token from plan 001; use the bare `ease-out` utility.

## Steps

1. `web/src/app/home-view.tsx:53` — replace the className with the target string
   for `home-view.tsx:51`.
2. `web/src/app/home-view.tsx:59` — replace with the target string for `:57`.
3. `web/src/app/home-view.tsx:198` — replace with the target string for `:196`.
4. `web/src/components/ui/cta-section.tsx:29` — replace with the target string
   for `cta-section.tsx:27`.
5. `web/src/components/layout/header.tsx:45` — replace with the target string for
   `header.tsx:45`.
6. `web/src/components/layout/header.tsx:32` — in the ternary, change the inactive
   branch from `"text-gray-500 hover:text-gray-900"` to
   `"text-gray-500 transition-colors duration-150 ease-out hover:text-gray-900"`.
   Leave the active branch untouched.
7. `web/src/components/layout/footer.tsx:41` — change
   `"text-gray-900 hover:text-gray-600"` to
   `"text-gray-900 transition-colors duration-150 ease-out hover:text-gray-600"`.

## Boundaries

- Do NOT touch the contact form/hero components — they already have motion.
- Do NOT change any markup, `href`, layout, spacing, or color values — only add
  the `transition* / duration-150 / ease-out / active:scale-[0.97]` utilities.
- Do NOT add `transition-all`. Use `transition` (curated set) or
  `transition-colors` exactly as specified.
- Do NOT add `active:scale-[0.97]` to the text-only links (header nav, footer).
- Do NOT add new dependencies.
- If any className above no longer matches what's in the file (drift since commit
  623503d), STOP and report.

## Verification

- **Mechanical**: from `web/`, `npx tsc --noEmit` → clean. `npm run build` →
  succeeds (confirms the arbitrary `active:scale-[0.97]` compiles).
- **Feel check**: run the dev server and, on the home page and CTA:
  - Hover each button — the background color now eases in over ~150ms instead of
    snapping. In DevTools Rendering/Animations, slow playback to 10% and confirm
    the color interpolates rather than jumping.
  - Press-and-hold each button — it dips to 97% scale and springs back on
    release; the dip is subtle, not a bounce.
  - Header nav links and footer social icons ease their text color; they do NOT
    scale on press.
  - Toggle `prefers-reduced-motion: reduce` (DevTools Rendering) — color
    transitions may remain (they aid comprehension); confirm nothing moves
    position. (`active:scale` is momentary and acceptable; if you want it gone
    under reduced motion, that is out of scope for this plan.)
- **Done when**: all five boxed CTAs ease their hover color and press to 0.97,
  and the two text-link groups ease their color with no scale.
