# Jour 2 - Data Fetching & Rendering

## Routes creees

- `/rendering` : index de comparaison Static / ISR / Dynamic.
- `/rendering/static/products/[slug]` : produit pregénere avec `generateStaticParams`.
- `/rendering/isr/products/[slug]` : produit avec `revalidate = 60`.
- `/rendering/dynamic/products/[slug]` : produit avec `dynamic = "force-dynamic"`.
- `/streaming/products/[slug]` : shell rapide + sections sous `Suspense`.
- `/cache-demo` : comparaison GraphQL `force-cache`, `no-store`, `revalidate`.
- `/parallel/products/[slug]` : slots `@similar` et `@sponsored`.
- `/ppr/products/[slug]` : test PPR/cache components isole.
- `/performance/primes` : fonction couteuse avec et sans `unstable_cache`.
- `/sponsored/[id]` : detail d'un produit sponsorise GraphQL.

## Static / ISR / Dynamic

Le rendu statique genere les slugs au build et sert le HTML sans recalcul par
requete. L'ISR garde ce benefice mais autorise une regeneration controlee apres
60 secondes. Le rendu dynamique force un passage serveur a chaque requete, utile
pour les donnees liees a la requete, mais plus couteux.

## `cache()`, `unstable_cache`, `"use cache"`

- `cache()` memoise une fonction React pendant le rendu serveur courant.
- `unstable_cache` persiste le resultat entre requetes avec cle et revalidation.
- `"use cache"` marque une fonction ou un composant comme cacheable avec
  `cacheComponents`; il ne doit pas lire `cookies()`, `headers()` ou
  `searchParams` directement.

## Fetch serveur plutot que client

Les produits Prisma, similaires et sponsorises sont lus en Server Components.
Cela evite un fetch client inutile, reduit le JavaScript envoye au navigateur et
permet d'utiliser les strategies de cache Next directement au niveau serveur.

## Fallback GraphQL sponsorise

La source GraphQL externe peut etre indisponible ou renvoyer du HTML au lieu de
JSON, par exemple une page GraphiQL, une erreur proxy ou une 404. Le fetch
serveur valide donc `response.ok` et le header `content-type` avant de parser le
JSON. Si la source ne repond pas correctement, le projet affiche des produits
sponsorises locaux de demonstration et logge la bascule cote serveur.

Le but du TP est de demontrer `fetch`, les strategies de cache, `revalidateTag`
et un fallback robuste, pas de faire dependre la demo d'un service externe
fragile.

## Tester le TTFB

Executer `pnpm build` puis `pnpm start`, ouvrir l'onglet Network, charger les
trois routes `/rendering/...` et comparer la colonne TTFB entre premiere requete
et refresh.

## Tester `revalidateTag`

Ouvrir `/` ou `/cache-demo`, cliquer sur `Actualiser` dans la section produits
sponsorises. Le bouton appelle `POST /api/revalidate/sponsored`, qui purge le
tag `sponsored-products`, puis declenche `router.refresh()`.

## Tester Parallel Routes

Ouvrir `/parallel/products/tente-ultralight-1-place`. Le produit principal est
dans `children`; les recommandations Prisma et produits GraphQL sont injectes
via `@similar` et `@sponsored`.

## Tester PPR

Ouvrir `/ppr/products/tente-ultralight-1-place` apres `pnpm build` et
`pnpm start`. La route est separee de `/parallel` pour observer un shell stable
avec sections dynamiques sous `Suspense`.

`cacheComponents: true` a ete teste, mais Next.js 16.2.9 refuse les exports de
segment `dynamic` et `revalidate` quand cette option est activee. Comme ces
exports sont indispensables aux routes Static / ISR / Dynamic du TP, la config
globale reste desactivee et la route PPR est gardee comme exercice isole avec
`Suspense`. Le bloc cacheable est conserve sans directive active pour que
`pnpm build` reste valide.

## Limites connues

- L'endpoint GraphQL externe peut etre indisponible ou repondre en HTML; l'UI
  affiche alors des produits sponsorises locaux et le build reste valide.
- Le panier serveur est volontairement minimal : cookie de session local, ajout
  uniquement, pas de checkout ni paiement.
- `cacheComponents` n'est pas active globalement dans ce projet car elle casse
  les exports de segment requis par les autres exercices Jour 2.
