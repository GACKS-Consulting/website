# Concept design exports

Files here are shown by the "Concepts" section on /portfolio
(`src/components/portfolio/concepts.tsx`).

## Exporting from Figma

Select the frame → Export panel → **2x · PNG**.

- Export at a **1440px or 1920px width**. Height is unconstrained: these are
  full-page mockups and one is already 1440×6024. Do *not* cap the longest
  edge — that squeezes a tall frame down to a few hundred px wide.
- Leave "transparent background" **off**; tiles sit on white cards.

## Adding them

1. Convert the PNG to WebP at quality 90 and drop it here in kebab-case
   (`brew-house.webp`). The 11 frames already here went from 17MB of PNG to
   2.7MB this way — everything under `public/` ships to the server, so the
   PNGs are not kept alongside.
2. Add an entry to the `concepts` array in
   `src/components/portfolio/concepts.tsx`, **including `width` and `height`**.
   The lightbox lays a frame out to the panel width at its natural height and
   scrolls it, so it needs the real pixel size.

```ts
{
  src: "/portfolio/concepts/brew-house.webp",
  width: 1440,
  height: 1003,
  title: "Brew House",
  category: "Coffee shop",
  note: "Optional line, shown in the lightbox caption only.",
}
```

Array order is page order; it is currently arranged so dark and light frames
alternate down the three-column grid. The section renders nothing if the array
is empty.
