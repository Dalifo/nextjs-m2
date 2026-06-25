import { ProductGrid } from "./ProductGrid";
import { getSimilarProducts } from "../queries";

type SimilarProductsProps = {
  slug: string;
  title?: string;
};

export async function SimilarProducts({
  slug,
  title = "Produits similaires",
}: SimilarProductsProps) {
  const products = await getSimilarProducts(slug);

  if (products.length === 0) {
    return null;
  }

  return (
    <section className="grid gap-4">
      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
          Recommandations Prisma
        </p>
        <h2 className="text-2xl font-black text-slate-950">{title}</h2>
      </div>
      <ProductGrid products={products} />
    </section>
  );
}
