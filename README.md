This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Jour 2 - Data Fetching & Rendering

Commandes principales :

```bash
pnpm prisma generate
pnpm prisma migrate dev --name day2_rendering
pnpm prisma db seed
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```

Routes principales :

- `/rendering`
- `/rendering/static/products/tente-ultralight-1-place`
- `/rendering/isr/products/tente-ultralight-1-place`
- `/rendering/dynamic/products/tente-ultralight-1-place`
- `/streaming/products/tente-ultralight-1-place`
- `/cache-demo`
- `/parallel/products/tente-ultralight-1-place`
- `/ppr/products/tente-ultralight-1-place`
- `/performance/primes`

Documentation detaillee : [`docs/day-2-rendering.md`](docs/day-2-rendering.md).

## Jour 3 - Navigation, Actions & Mutations

Commandes principales :

```bash
pnpm prisma generate
pnpm prisma migrate dev --name day3_auth_actions
pnpm prisma db seed
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```

Routes principales :

- `/login`
- `/register`
- `/admin/products`
- `/admin/products/edit`
- `/admin/products/tente-ultralight-1-place/edit`
- `/products/tente-ultralight-1-place?ab_prefetch=A`
- `/products/tente-ultralight-1-place?ab_prefetch=B`

Comptes de test :

- `admin@summit.local` / `Password123!` / `ADMIN`
- `user@summit.local` / `Password123!` / `USER`

Documentation detaillee : [`docs/day-3-actions-auth.md`](docs/day-3-actions-auth.md).

## Jour 4 - Production Ready

Commandes principales :

```bash
pnpm prisma generate
pnpm typecheck
pnpm lint
pnpm test
pnpm build
pnpm test:e2e
pnpm analyze
pnpm start
```

Routes principales :

- `/production/env`
- `/production/debug`
- `/`
- `/products/tente-ultralight-1-place`
- `/login`
- `/admin/products`

Fonctions ajoutees :

- Web Vitals en console avec `[web-vitals]`
- metadata globales, home et produit dynamique
- variables d'environnement publiques/serveur documentees
- headers securite et CSP report-only
- manifest PWA, icones et service worker
- switch langue FR/EN par cookie `NEXT_LOCALE`
- tests Vitest, React Testing Library et Playwright

Test PWA :

```bash
pnpm build
pnpm start
```

Puis verifier Chrome DevTools > Application > Manifest, Service Workers et Cache Storage.

Documentation detaillee : [`docs/day-4-production-ready.md`](docs/day-4-production-ready.md).
Audit : [`docs/performance-audit.md`](docs/performance-audit.md).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
