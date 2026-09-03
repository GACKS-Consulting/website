# Concept design exports

The frames themselves are **not** in this folder — they live on the R2 asset
bucket at `https://assets.gacksconsulting.com/concept/<slug>.webp`, and are
listed in the `concepts` array in `src/components/portfolio/concepts.tsx`.
This file is a note about the pipeline; the folder is otherwise empty.

## Exporting from Figma

Select the frame → Export panel → **2x · PNG**.

- Export at a **1440px or 1920px width**. Height is unconstrained: these are
  full-page mockups and one is already 1440×6024. Do *not* cap the longest
  edge — that squeezes a tall frame down to a few hundred px wide.
- Leave "transparent background" **off**; tiles sit on white cards.

## Adding one

1. Convert the PNG to **WebP at quality 90** and upload it to the bucket under
   `/concept/` in kebab-case (`brew-house.webp`). The eleven frames on the page
   went from 17MB of PNG to 2.7MB this way.
2. Add an entry to the `concepts` array, **including `width` and `height`**.
   The lightbox lays a frame out to the panel width at its natural height and
   scrolls it, so it needs the real pixel size.

```ts
{
  src: "https://assets.gacksconsulting.com/concept/brew-house.webp",
  width: 1440,
  height: 1003,
  title: "Brew House",
  category: "Coffee shop",
  note: "Optional line, shown in the lightbox caption only.",
}
```

The host is allow-listed in `next.config.mjs` under `images.remotePatterns`, so
`next/image` will serve the tiles. Array order is page order, currently arranged
so dark and light frames alternate down the three-column grid. The section
renders nothing if the array is empty.

## Loading rules

- **Tiles** go through `next/image` (small, `sizes`-driven variants). Serving the
  originals would pull ~2.7MB for eleven thumbnails.
- **The lightbox** uses `unoptimized` — full frame straight off the bucket, and
  a 1440×6024 source is an expensive transform for the VPS to run.
- **Nothing in this section takes `priority`.** It sits far below the fold; a
  preload hint would put a half-megabyte frame in the running for LCP.
