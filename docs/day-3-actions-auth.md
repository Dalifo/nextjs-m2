# Jour 3 - Navigation, Actions & Mutations

## Routes ajoutees

- `/login` : formulaire de connexion credentials.
- `/register` : formulaire de creation de compte utilisateur.
- `/admin/products/edit` : liste protegee des produits modifiables.
- `/admin/products/[slug]/edit` : formulaire de modification d'un produit.
- `/api/auth/[...nextauth]` : route Auth.js.

La route existante `/admin/products` reste disponible en lecture seule pour ne
pas casser les ateliers precedents.

## Modele Prisma

Le modele `User` ajoute les champs `id`, `email`, `name`, `passwordHash`,
`role`, `createdAt` et `updatedAt`.

Le role est stocke en `String` pour rester simple avec SQLite. Les valeurs
attendues sont `USER` et `ADMIN`.

## Flux auth

Auth.js utilise un provider credentials sans OAuth ni email. Le mot de passe
est valide cote serveur avec zod, compare avec bcryptjs, puis la session JWT
est enrichie avec `user.id`, `user.email`, `user.name` et `user.role`.

`passwordHash` n'est jamais ajoute a la session ni retourne a l'interface.

## Masquer un lien vs proteger une route

Le header masque le lien Admin pour les non-admins, mais ce n'est qu'une aide
UX. La protection reelle est assuree par le proxy et par la Server Action
`updateProductAction`, qui reverifie le role admin avant la mutation Prisma.

## Role du proxy

`src/proxy.ts` s'execute en Edge. Il protege uniquement les routes d'edition admin
et gere le cookie A/B `summit_ab_prefetch`.

Le proxy lit le JWT Auth.js avec `getToken()`. Il ne charge pas Prisma, ne hash
pas de mot de passe et ne contient pas de logique metier lourde.

## Pourquoi pas de DB dans le proxy

Le proxy doit rester rapide et compatible Edge. Prisma et SQLite fonctionnent
dans les parties Node.js du projet, pas dans ce proxy. Les route handlers qui
touchent Prisma declarent donc `export const runtime = "nodejs"`.

## Server Actions

- `registerAction` : zod, email unique, hash bcryptjs, creation `USER`,
  connexion automatique.
- `loginAction` : zod, Auth.js `signIn`, erreurs controlees.
- `logoutAction` : Auth.js `signOut`.
- `updateProductAction` : role admin, zod, mutation produit, revalidation.

Les formulaires utilisent `useActionState` pour afficher les erreurs sans
exposer de stack trace.

## Update produit

La page `/admin/products/[slug]/edit` permet de modifier `name`,
`shortDescription`, `description`, `price` et `imageUrl`. Le slug n'est pas
modifiable.

Le bouton `Tester une erreur` renvoie volontairement le message controle :
`Erreur de test declenchee volontairement.`

## Revalidation

Apres update produit, l'action appelle :

- `revalidatePath("/")`
- `revalidatePath("/admin/products")`
- `revalidatePath("/admin/products/edit")`
- `revalidatePath("/admin/products/[slug]/edit")`
- `revalidatePath("/products/[slug]")`
- `revalidateTag("products", "max")`

Les queries catalogue basees sur `unstable_cache` partagent le tag `products`.

## A/B test prefetch

Le proxy cree ou conserve le cookie `summit_ab_prefetch`.

- `?ab_prefetch=A` force la variante A.
- `?ab_prefetch=B` force la variante B.
- Sans cookie ni parametre, le proxy tire A/B a 50/50.

Variante A : les liens produits gardent le prefetch Next normal.

Variante B : les liens produits passent par `PrefetchLink`, desactivent le
prefetch automatique et appellent `router.prefetch(href)` au hover/focus.

## Comment tester

```bash
pnpm prisma generate
pnpm prisma migrate dev --name day3_auth_actions
pnpm prisma db seed
pnpm typecheck
pnpm lint
pnpm build
pnpm start
```

Comptes de test :

- `admin@summit.local` / `Password123!` / `ADMIN`
- `user@summit.local` / `Password123!` / `USER`

Scenarios :

- visiter `/login` et `/register`
- connecter `user@summit.local`, verifier l'absence du lien Admin
- connecter `admin@summit.local`, verifier les initiales et le lien Admin
- visiter `/admin/products/edit` sans session, avec user, puis avec admin
- modifier un produit puis verifier `/products/[slug]`
- cliquer `Tester une erreur`
- visiter `/?ab_prefetch=A` et `/?ab_prefetch=B`, puis verifier le cookie
- tester le prefetch produit en `pnpm build && pnpm start`

## Limites connues

- Auth credentials volontairement simple pour le TP.
- Pas d'OAuth, pas d'email transactionnel, pas de checkout.
- Le role Prisma est une chaine validee par l'application.
- `AUTH_SECRET` doit etre defini dans l'environnement local ou de production.
