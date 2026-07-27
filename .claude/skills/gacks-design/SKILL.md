---
name: gacks-design
description: >
  Gacks Consulting brand and design language — colors, typography, voice/tone,
  component conventions, and motion. Use whenever building, styling, reviewing,
  or writing copy for any Gacks UI (pages, sections, components, marketing copy,
  emails). Ensures work matches the brand pulled from the Gacks Branding Figma
  (file KCDjUzqgZ5EGG40D2R3SMg).
---

# Gacks Design Language

Gacks (GACKS) is a **Mauritian software consulting company** that builds websites,
business software, mobile apps, and design & branding for customers who want to
"level up" and "digitize" their business. The brand is **energetic, confident,
direct, and a little playful** — electric blue + yellow on clean white, punchy
sans headlines with an italic-serif emphasis word.

Apply this skill for any UI or copy work. Prefer existing tokens and components in
`web/src/` over reinventing values.

## 1. Color

Source of truth: the CTA/logo components + the Figma "Black" neutral ramp.

| Role | Value | Where it's used |
|------|-------|-----------------|
| **Brand Blue** (primary) | `#1B46F4` | CTA banners, emphasized headline words, links/accents, logo mark background |
| **Brand Yellow** (accent) | `yellow-400` `#FACC15` (hover `yellow-300` `#FDE047`) | logo "G", buttons on blue banners, 3D logo art, confetti triangles |
| **Ink** (near-black) | `#0A090B` / `#121419` | dark hero/philosophy sections, primary buttons, headings |
| Neutral 5 | `#2B2F32` | strong body text |
| Neutral 4 | `#5E6366` | muted text, field labels |
| Neutral 2 | `#ABAFB1` | placeholder text |
| Neutral 1 | `#CFD3D4` | input/card borders |
| Grey | `#DDE2E5` | dividers, hairlines |
| Surface | `#FFFFFF` / `gray-50` | page and card backgrounds |

Rules:
- **Blue and yellow are accents, not fields of color.** Most of the page is white
  with black text. Blue appears as CTA banners, one emphasized word, and links.
  Yellow only appears against blue/black or as the logo mark and confetti.
- Never put blue text on yellow or yellow text on blue for body copy (contrast).
- Dark sections use ink `#0A090B`/`#121419`, often with a blue smoke/wave gradient.

## 2. Typography

Three families, already wired in `web/src/app/layout.tsx` + `globals.css`:

- **Figtree** → `font-sans` (`--font-figtree`) — headlines and general UI. Geometric, friendly.
- **Instrument Serif** → `font-serif` (`--font-instrument-serif`) — *italic emphasis words only*. Weight 400, normal + italic.
- **Geist** → `font-geist` (`--font-geist`) — body copy, supporting paragraphs, button labels.

### Signature headline pattern (do this)
A bold/medium **Figtree** headline with **one italic Instrument Serif word**, and
that emphasized word is often **brand blue**:

```tsx
<h1 className="font-sans text-4xl font-semibold leading-[1.1] text-gray-900">
  Grow your <span className="text-[#1B46F4]">business</span> with{" "}
  <span className="font-serif italic">High Quality Software</span>
</h1>
```
Real examples from the brand: "Level up your business *today*", "Grow your
*business* with *High Quality Software*", "We build software that drives
*growth.*", "The same quality. *Any sector.*"

### Eyebrows / section labels
Small, uppercase, letter-spaced, muted gray, often with a leading dash:
```tsx
<p className="text-xs font-semibold uppercase tracking-widest text-[#5E6366]">— Services</p>
```

### Body
Geist, `#5E6366`–`#2B2F32`, relaxed leading. Keep line length ~`max-w-2xl`.

## 3. Voice & Tone

Write like a sharp, friendly Mauritian software studio talking to a business owner.

- **Direct & benefit-led.** Lead with the outcome: "Level up your business today",
  "Digitize your business with a full stack solution".
- **Second person, active verbs.** "your business", "Grow", "Build", "Let's make it real."
- **Short and punchy.** Headlines are 2–6 words; the italic serif word carries the emotion.
- **Confident, lightly playful** — not corporate, not hype-y. Avoid buzzword soup
  ("synergy", "leverage", "cutting-edge"). Say what you do plainly.
- **Mauritian identity is a feature.** "A Mauritian Company", based in Mauritius,
  `+230` numbers, affordable/accessible framing. Keep it.
- CTAs are invitations: "Get in Touch", "Start a Project", "View our works",
  "Have an idea? Let's make it real."

## 4. Components & conventions

Reuse what's in `web/src/components/`. Established patterns:

- **Primary button:** black pill — `rounded-lg bg-gray-900 text-white` (header
  "Get in Touch", "Sign Up"). On blue banners the button flips to
  `bg-yellow-400 text-gray-900 hover:bg-yellow-300`.
- **Blue CTA banner** (`ui/cta-section.tsx`): `rounded-2xl bg-[#1B46F4]`, white
  Figtree heading + Geist subcopy, yellow button, 3D logo art bleeding off the edge.
- **Cards:** white, 1px border `#CFD3D4` / `gray-200`, `rounded-xl`/`rounded-2xl`.
- **Inputs** (`ui/text-field.tsx`): bordered `#cfd3d4`, tiny `#5e6366` label stacked
  above the value, `focus-within:border-gray-900`. Placeholder `#abafb1`.
- **Numbered process steps:** big faded numerals (01–04) beside each step title.
- **Playful accents:** black + yellow confetti triangles around badges; use sparingly.
- **Layout:** generous whitespace, `mx-auto max-w-*` centered containers,
  `px-6 sm:px-12 lg:px-24` gutters, `rounded-lg`+ corners throughout.

## 5. Motion

Use the shared helpers in `web/src/lib/motion.ts` (framer-motion):
- Ease-out curve `[0.22, 1, 0.36, 1]`.
- `fadeUp` (opacity + 12px rise, 0.5s), `fadeUpStagger`, `sceneStagger` for
  orchestrated reveals. Prefer these over ad-hoc transitions.
- Keep motion subtle and quick; respect reduced-motion.

## Checklist before shipping UI/copy
- [ ] White-dominant layout; blue/yellow used as accents only.
- [ ] Headline uses Figtree + one italic Instrument Serif word (blue if emphasized).
- [ ] Body/labels in Geist; eyebrow is uppercase letter-spaced gray.
- [ ] Buttons: black pill (light) or yellow (on blue). Borders `#CFD3D4`.
- [ ] Copy is short, second-person, benefit-led, no buzzwords.
- [ ] Reused existing `web/src/components/` primitives and `motion.ts` helpers.
