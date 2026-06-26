import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductEditForm } from "@/features/admin/components/ProductEditForm";
import { requireAdmin } from "@/features/auth/permissions";
import { getProductForEdit } from "@/features/catalog/queries";

type ProductEditPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProductEditPage({ params }: ProductEditPageProps) {
  await requireAdmin();
  const { slug } = await params;
  const product = await getProductForEdit(slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="grid gap-6">
      <div className="flex flex-col gap-4 rounded-xl border border-slate-800 bg-slate-900/60 p-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="grid gap-2">
          <p className="text-xs font-black uppercase tracking-[0.22em] text-[#d69b5f]">
            Mutation serveur
          </p>
          <h2 className="text-2xl font-black text-white">{product.name}</h2>
          <p className="text-sm leading-6 text-slate-300">
            Le slug reste stable pour conserver les URLs et faciliter la
            revalidation ciblee.
          </p>
        </div>
        <Link
          href="/admin/products/edit"
          className="w-fit rounded-full border border-slate-700 px-3 py-2 text-sm font-black text-slate-200 transition hover:bg-slate-800"
        >
          Retour
        </Link>
      </div>
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-5 shadow-xl shadow-black/15">
        <ProductEditForm product={product} />
      </div>
    </section>
  );
}
