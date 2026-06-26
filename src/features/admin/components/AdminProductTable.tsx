import Link from "next/link";
import { formatDate, formatPrice } from "@/lib/format";

type AdminProduct = {
  id: string;
  name: string;
  slug: string;
  priceCents: number;
  createdAt: Date;
};

type AdminProductTableProps = {
  products: AdminProduct[];
  canEdit?: boolean;
};

export function AdminProductTable({
  products,
  canEdit = false,
}: AdminProductTableProps) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900 shadow-xl shadow-black/15">
      <table className="w-full min-w-[720px] border-collapse text-left text-sm">
        <thead className="bg-emerald-950/35 text-xs uppercase tracking-[0.14em] text-slate-300">
          <tr>
            <th className="px-5 py-4">Nom</th>
            <th className="px-5 py-4">Slug</th>
            <th className="px-5 py-4">Prix</th>
            <th className="px-5 py-4">Creation</th>
            {canEdit ? <th className="px-5 py-4">Action</th> : null}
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
              {canEdit ? (
                <td className="px-5 py-4">
                  <Link
                    href={`/admin/products/${product.slug}/edit`}
                    className="rounded-full border border-[#d69b5f]/45 px-3 py-2 text-xs font-black text-[#f4c790] transition hover:bg-[#d69b5f] hover:text-slate-950"
                  >
                    Modifier
                  </Link>
                </td>
              ) : null}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
