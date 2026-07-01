# Audit performance Jour 4

## Checks

- `pnpm prisma generate` : OK.
- `pnpm typecheck` : OK.
- `pnpm lint` : OK.
- `pnpm test` : OK, 3 fichiers et 4 tests.
- `pnpm build` : OK.
- `pnpm test:e2e` : OK, 3 tests Chromium. Chromium Playwright a ete installe avec `pnpm exec playwright install chromium`.
- `pnpm analyze` : OK avec `next experimental-analyze --output`, resultats dans `.next/diagnostics/analyze`.
- `pnpm start` : OK sur port local 3100 pour smoke test temporaire.

## Web Vitals

Les mesures sont logguees en client avec `[web-vitals]` sauf si `NEXT_PUBLIC_ENABLE_WEB_VITALS=false`.
LCP indique le contenu principal, CLS la stabilite visuelle, INP la latence d'interaction.
Les valeurs observees dependent du navigateur, du mode dev/prod, du reseau et de la machine.

## Bundle

Les dependances lourdes principales sont Next, React, Prisma, NextAuth, bcrypt et better-sqlite3.
Prisma et SQLite restent serveur. Les composants client sont limites aux interactions utiles.
Optimisations possibles : surveiller les imports client, eviter Apollo pour la demo GraphQL, analyser les images, et refuser les librairies UI lourdes inutiles.
L'analyse Next 16 a ete generee en mode non interactif avec `--output`.

## PWA

Manifest present via `src/app/manifest.ts`.
Icones PNG presentes dans `public/icons`.
Service worker present dans `public/sw.js`, network-first avec fallback cache et exclusions des routes sensibles.
Verification recommandee en `pnpm build && pnpm start` via Chrome DevTools > Application.

## SEO

Metadata globale dans `src/app/layout.tsx`.
Metadata home statique dans `src/app/(shop)/page.tsx`.
Metadata produit dynamique dans `src/app/(shop)/products/[slug]/page.tsx`.
Routes auth, admin et production demo en `noindex` quand pertinent.

## Securite

Secrets non affiches sur `/production/env`.
Variables publiques limitees au prefixe `NEXT_PUBLIC_`.
Headers de securite presents dans `next.config.ts`.
CSP en report-only pour audit prudent.
Proxy conserve auth admin, A/B prefetch et ajoute seulement l'initialisation locale.

## Limites connues

- La source GraphQL externe conserve son fallback pedagogique.
- La PWA est moins fiable en dev a cause du HMR.
- La CSP est report-only ; une production commerciale devrait collecter les rapports avant enforcement.
- Cette version rend le projet plus production-ready, sans couvrir tous les besoins d'une production commerciale complete.
