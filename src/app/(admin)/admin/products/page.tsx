import { auth } from "@/auth";
import { AdminProductTable } from "@/features/admin/components/AdminProductTable";
import { getAdminProducts } from "@/features/catalog/queries";

export default async function AdminProductsPage() {
  const [session, products] = await Promise.all([auth(), getAdminProducts()]);
  const canEdit = session?.user?.role === "ADMIN";

  return (
    <section className="grid gap-6">
      <div className="grid gap-2 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <h2 className="text-2xl font-black text-white">Produits outdoor</h2>
        <p className="text-sm leading-6 text-slate-300">
          Vue interne du catalogue My suppa store. Consultation uniquement,
          conforme au périmètre Jour 1.
        </p>
      </div>
      <div className="overflow-x-auto">
        <AdminProductTable products={products} canEdit={canEdit} />
      </div>
    </section>
  );
}
