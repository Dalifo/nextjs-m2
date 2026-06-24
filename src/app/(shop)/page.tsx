import { ProductGrid } from "@/features/catalog/components/ProductGrid";
import { getProducts } from "@/features/catalog/queries";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10">
      <section className="grid gap-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
          Catalogue
        </p>
        <h1 className="text-3xl font-bold text-zinc-950 sm:text-4xl">
          Produits pour apprendre Next.js
        </h1>
        <p className="max-w-2xl text-base leading-7 text-zinc-600">
          Une mini boutique pour demontrer les fondations Next.js Jour 1 avec
          App Router, Server Components, Prisma, SQLite et composants client
          cibles.
        </p>
      </section>
      <ProductGrid products={products} />
    </div>
  );
}
