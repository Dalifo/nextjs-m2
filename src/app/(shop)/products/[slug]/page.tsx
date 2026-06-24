import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/features/catalog/components/AddToCartButton";
import { ProductTabs } from "@/features/catalog/components/ProductTabs";
import {
  getProductBadges,
  getProductUse,
} from "@/features/catalog/productPresentation";
import { getProductBySlug } from "@/features/catalog/queries";
import { formatPrice } from "@/lib/format";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tab?: string | string[] }>;
};

function getActiveTab(tab: string | string[] | undefined) {
  const value = Array.isArray(tab) ? tab[0] : tab;

  return value === "specifications" ? "specifications" : "description";
}

export default async function ProductPage({
  params,
  searchParams,
}: ProductPageProps) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const activeTab = getActiveTab(query.tab);
  const badges = getProductBadges(product.slug);

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10">
      <section className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start">
        <div className="overflow-hidden rounded-[1.75rem] border border-stone-300 bg-[#fffaf0] shadow-xl shadow-emerald-950/10">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={960}
            height={720}
            priority
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div className="grid gap-6 rounded-[1.75rem] border border-stone-300 bg-[#fffaf0] p-6 shadow-sm">
          <div className="grid gap-3">
            <div className="flex flex-wrap gap-2">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-emerald-900/15 bg-emerald-950/5 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-900"
                >
                  {badge}
                </span>
              ))}
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-800">
              Fiche terrain
            </p>
            <h1 className="text-3xl font-black text-slate-950 sm:text-4xl">
              {product.name}
            </h1>
            <p className="text-base leading-7 text-slate-600">
              {product.shortDescription}
            </p>
          </div>
          <p className="text-3xl font-black text-emerald-950">
            {formatPrice(product.priceCents)}
          </p>
          <AddToCartButton
            product={{
              id: product.id,
              name: product.name,
              priceCents: product.priceCents,
            }}
          />
          <div className="rounded-2xl border border-amber-700/20 bg-amber-50 px-4 py-4">
            <p className="text-xs font-bold uppercase tracking-wide text-amber-800">
              Pense pour
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              {getProductUse(product.slug)}
            </p>
          </div>
        </div>
      </section>
      <ProductTabs
        slug={product.slug}
        activeTab={activeTab}
        description={product.description}
        specifications={product.specifications}
      />
    </div>
  );
}
