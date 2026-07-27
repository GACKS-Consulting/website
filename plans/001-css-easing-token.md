# 001 — Add a shared CSS ease-out token

- **Status**: TODO
- **Commit**: 623503d
- **Severity**: LOW
- **Category**: Cohesion & tokens
- **Estimated scope**: 1 file, ~1 line

## Problem

The project already has a strong ease-out curve for JS-driven motion (Framer
Motion) but no equivalent CSS token. Any CSS/Tailwind hover and press
transitions added later (plans 002) would either hand-type a cubic-bezier or
fall back to Tailwind's built-in `ease-out` (`cubic-bezier(0, 0, 0.2, 1)`),
which is weaker than the curve the entrance animations use — so interaction
motion and entrance motion would feel subtly different. That mismatch across
components is a cohesion finding (AUDIT §7).

The JS curve, already in use:

```ts
/* web/src/lib/motion.ts:4 — current */
export const easeOut: [number, number, number, number] = [0.22, 1, 0.36, 1];
```

The CSS theme has no matching entry:

```css
/* web/src/app/globals.css — current */
@import "tailwindcss";

@theme {
  --font-sans: var(--font-figtree), ui-sans-serif, system-ui, sans-serif;
  --font-geist: var(--font-geist), ui-sans-serif, system-ui, sans-serif;
  --font-serif: var(--font-instrument-serif), ui-serif, Georgia, serif;
}
```

## Target

Add an `--ease-out` token to the Tailwind v4 `@theme` block. In Tailwind v4 the
`--ease-*` namespace feeds the `ease-*` timing-function utilities, so this
**overrides the built-in `ease-out` utility** with the stronger curve — meaning
plan 002 can just write `ease-out` and get the correct feel for free, matching
`web/src/lib/motion.ts`.

```css
/* target — web/src/app/globals.css */
@import "tailwindcss";

@theme {
  --font-sans: var(--font-figtree), ui-sans-serif, system-ui, sans-serif;
  --font-geist: var(--font-geist), ui-sans-serif, system-ui, sans-serif;
  --font-serif: var(--font-instrument-serif), ui-serif, Georgia, serif;

  /* Strong ease-out, matches the JS curve in src/lib/motion.ts (easeOut) */
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}
```

The value `cubic-bezier(0.22, 1, 0.36, 1)` is the exact CSS equivalent of the
`[0.22, 1, 0.36, 1]` tuple in `web/src/lib/motion.ts:4`. Do not change that
number — cohesion depends on the two staying identical.

## Repo conventions to follow

- Design tokens live in the `@theme` block of `web/src/app/globals.css` (see the
  three `--font-*` tokens already there). Add the easing token in the same block.
- Tailwind v4 is configured entirely through `@theme` (no `tailwind.config.js`).

## Steps

1. Open `web/src/app/globals.css`.
2. Inside the existing `@theme { … }` block, after the `--font-serif` line, add a
   blank line and:
   ```css
   /* Strong ease-out, matches the JS curve in src/lib/motion.ts (easeOut) */
   --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
   ```
3. Save. No other file changes.

## Boundaries

- Do NOT touch any other file.
- Do NOT rename or remove the existing `--font-*` tokens.
- Do NOT change the numeric value of the curve — it must equal the tuple in
  `web/src/lib/motion.ts:4`.
- Do NOT add a `tailwind.config.js`.
- If the `@theme` block or the `easeOut` tuple no longer looks like the excerpts
  above (drift since commit 623503d), STOP and report.

## Verification

- **Mechanical**: from `web/`, run `npx tsc --noEmit` → completes clean (CSS
  change won't affect TS but confirms nothing broke the build graph). Optionally
  `npm run build` → succeeds.
- **Feel check**: this token has no visible effect on its own — it is an enabler
  for plan 002. Confirm only that the dev server still compiles the CSS with no
  warning about the `@theme` block. Verify the utility exists by temporarily
  adding `ease-out` to any element and confirming its computed
  `transition-timing-function` is `cubic-bezier(0.22, 1, 0.36, 1)` in DevTools,
  then remove the temporary class.
- **Done when**: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` is present in the
  `@theme` block and the build compiles.
