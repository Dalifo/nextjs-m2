# Jour 4 - Production Ready

## Observabilite et Web Vitals

`WebVitalsReporter` est un Client Component isole dans `src/features/observability/components/WebVitalsReporter.tsx`.
Il utilise `useReportWebVitals` et loggue en console les mesures avec le prefixe `[web-vitals]` quand `NEXT_PUBLIC_ENABLE_WEB_VITALS=true`.

- LCP mesure le temps d'affichage du contenu principal.
- CLS mesure la stabilite visuelle de la page.
- INP mesure la latence des interactions utilisateur.
- Les valeurs se lisent dans la console du navigateur avec `name`, `value`, `rating`, `id` et `navigationType`.
- Pour reperer le pire element, ouvrir Chrome DevTools > Performance, enregistrer une navigation, puis inspecter les marqueurs LCP/Layout Shift/Interactions.

## Instrumentation

`src/instrumentation.ts` exporte `register()`. En developpement, il loggue `[instrumentation] registered`.
Le fichier contient un point d'entree pedagogique pour brancher Sentry ou OpenTelemetry si `SENTRY_DSN` est fourni, sans DSN reel et sans dependance obligatoire.

## SEO et metadata

Le layout racine definit `metadataBase` via `NEXT_PUBLIC_SITE_URL`, un template de titre `%s | Summit Supply`, une description globale, des keywords, robots et Open Graph.
La home exporte une metadata statique. La fiche produit `src/app/(shop)/products/[slug]/page.tsx` exporte `generateMetadata({ params })` et construit title, description, keywords, robots et Open Graph depuis Prisma.

Verification :

```bash
pnpm build
pnpm start
```

Puis ouvrir une page et inspecter `<title>`, `meta[name="description"]`, `meta[property="og:title"]`.

## Variables d'environnement

La route `/production/env` montre la difference entre variables publiques et serveur.
Elle affiche `NEXT_PUBLIC_SITE_NAME` cote serveur et client, mais seulement la presence de `AUTH_SECRET` et `DATABASE_URL`, jamais leurs valeurs.

## Headers et CSP

`next.config.ts` ajoute :

- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: DENY`
- `Permissions-Policy`
- `Content-Security-Policy-Report-Only`

La CSP limite les sources a `self`, autorise `data:`/`blob:` pour images et workers, et autorise l'endpoint GraphQL externe dans `connect-src`.
Elle est en report-only pour ne pas casser Next.js, le HMR ou les scripts en developpement. En production reelle, on durcirait progressivement vers une CSP enforcee avec rapports collectes.

La CSP reduit le risque XSS en controlant les sources de scripts, styles, images et connexions. Elle ne remplace pas l'echappement HTML, la validation serveur ou les controles d'auth.

## Bundle analysis

Le script `pnpm analyze` lance `next experimental-analyze --output` pour generer les donnees sans garder l'UI interactive ouverte.
Pour ouvrir l'UI locale, lancer `next experimental-analyze` directement.
Si la commande change dans une future version Next, utiliser la commande affichee par `next --help` ou un analyseur officiel compatible Next.

Observations attendues :

- Prisma, bcrypt et better-sqlite3 restent cote serveur.
- NextAuth reste necessaire pour le Jour 3.
- Les Client Components sont limites aux boutons interactifs, au switch langue, au panier, aux Web Vitals et au service worker.
- Il faut eviter d'ajouter Apollo pour la demo GraphQL : le `fetch` serveur actuel suffit, evite du JavaScript client et garde le bundle plus leger.
- Les optimisations futures sont le decoupage plus fin des composants client, la verification des images et la surveillance des dependances ajoutees.

## PWA

`src/app/manifest.ts` expose le manifest avec icones PNG dans `public/icons`.
`public/sw.js` implemente une strategie network-first avec fallback cache, uniquement pour les requetes `GET` meme origine.
Le service worker ignore `/api/auth`, `/api/cart`, `/api/revalidate` et les routes d'edition admin sensibles.

Le service worker est enregistre uniquement en production locale par `ServiceWorkerRegister`.

Verification :

```bash
pnpm build
pnpm start
```

Puis Chrome DevTools > Application > Manifest, Service Workers et Cache Storage.
En dev, HMR rend les tests PWA moins fiables.

## Debug front/back

La route `/production/debug` affiche un bouton client uniquement en developpement. Le `debugger;` est declenche au clic, jamais au chargement.

Backend :

```powershell
$env:NODE_OPTIONS="--inspect"; pnpm dev
```

```bash
NODE_OPTIONS='--inspect' pnpm dev
```

Puis ouvrir `chrome://inspect` ou `http://localhost:9230/json/list`.

## Multilingue FR/EN par cookie

Les dictionnaires sont dans `src/i18n/dictionaries`.
Le cookie `NEXT_LOCALE` vaut `fr` ou `en`, avec `fr` par defaut.
Le proxy initialise le cookie depuis `Accept-Language` quand il est absent, sans DB et sans casser la logique auth/admin/A-B.
Le switch langue ecrit le cookie et appelle `router.refresh()`.

## Tests

Vitest couvre `formatPrice`, `isProductAvailable` et `LanguageSwitcher`.
Playwright couvre home, navigation fiche produit et switch langue.

Commandes :

```bash
pnpm test
pnpm test:e2e
```
