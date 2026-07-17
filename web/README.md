# Web

Company website built with Next.js (App Router), React, TypeScript, and Tailwind CSS.

## Getting Started

Install dependencies:

```bash
pnpm install
```

Run the development server:

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

- `pnpm dev` — start the development server
- `pnpm build` — create a production build
- `pnpm start` — run the production build
- `pnpm lint` — run ESLint

## Project Structure

```
src/
├── app/            # Routes (page.tsx) and their view components (*-view.tsx)
├── components/
│   ├── layout/     # Shared header and footer
│   └── ui/         # Reusable presentational components
├── features/       # Feature-specific modules
├── hooks/          # Shared React hooks
├── lib/            # Shared constants and helpers
├── services/       # Data-access/service modules
├── types/          # Shared TypeScript types
└── utils/          # Shared utility functions
```

## Pages

- `/` — Home
- `/products` — Products
- `/services` — Services
- `/portfolio` — Portfolio
- `/about` — About
- `/contact` — Contact Us

Each route's `page.tsx` only renders its matching `*-view.tsx` component.
