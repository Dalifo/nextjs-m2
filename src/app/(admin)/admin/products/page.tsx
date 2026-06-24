import { AdminProductTable } from "@/features/admin/components/AdminProductTable";
import { getProducts } from "@/features/catalog/queries";

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <section className="grid gap-6">
      <div className="grid gap-2">
        <h2 className="text-2xl font-bold text-white">Produits</h2>
        <p className="text-sm leading-6 text-slate-300">
          Lecture serveur des produits via Prisma, sans actions
          d&apos;administration.
        </p>
      </div>
      <div className="overflow-x-auto">
        <AdminProductTable products={products} />
      </div>
    </section>
  );
}
