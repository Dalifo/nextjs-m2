import Link from "next/link";
import { requireAdmin } from "@/features/auth/permissions";
import { getAdminProducts } from "@/features/catalog/queries";
import { formatDate, formatPrice } from "@/lib/format";

export default async function AdminProductsEditIndexPage() {
  await requireAdmin();
  const products = await getAdminProducts();

  return (
    <section className="grid gap-6">
      <div className="grid gap-2 rounded-xl border border-slate-800 bg-slate-900/60 p-5">
        <p className="text-xs font-black uppercase tracking-[0.22em] text-[#d69b5f]">
          Jour 3
        </p>
        <h2 className="text-2xl font-black text-white">Edition produits</h2>
        <p className="text-sm leading-6 text-slate-300">
          Selectionnez un produit, modifiez ses champs, puis observez la
          revalidation des pages catalogue.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-xl shadow-black/15">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead className="bg-emerald-950/35 text-xs uppercase tracking-[0.14em] text-slate-300">
            <tr>
              <th className="px-5 py-4">Nom</th>
              <th className="px-5 py-4">Slug</th>
              <th className="px-5 py-4">Prix</th>
              <th className="px-5 py-4">Creation</th>
              <th className="px-5 py-4">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800 text-slate-100">
            {products.map((product) => (
              <tr key={product.id} className="transition hover:bg-slate-800/70">
                <td className="px-5 py-4 font-medium">{product.name}</td>
                <td className="px-5 py-4 text-slate-300">{product.slug}</td>
                <td className="px-5 py-4 font-black text-[#d69b5f]">
                  {formatPrice(product.priceCents)}
                </td>
                <td className="px-5 py-4 text-slate-300">
                  {formatDate(product.createdAt)}
                </td>
                <td className="px-5 py-4">
                  <Link
                    href={`/admin/products/${product.slug}/edit`}
                    className="rounded-full border border-[#d69b5f]/45 px-3 py-2 text-xs font-black text-[#f4c790] transition hover:bg-[#d69b5f] hover:text-slate-950"
                  >
                    Modifier
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
