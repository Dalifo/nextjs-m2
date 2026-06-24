import { AdminProductTable } from "@/features/admin/components/AdminProductTable";
import { getProducts } from "@/features/catalog/queries";

export default async function AdminProductsPage() {
  const products = await getProducts();

  return (
    <section className="grid gap-6">
      <div className="grid gap-2">
        <h2 className="text-2xl font-black text-white">Produits outdoor</h2>
        <p className="text-sm leading-6 text-slate-300">
          Lecture serveur du catalogue Summit Supply via Prisma, sans action de
          creation, modification ou suppression.
        </p>
      </div>
      <div className="overflow-x-auto">
        <AdminProductTable products={products} />
      </div>
    </section>
  );
}
