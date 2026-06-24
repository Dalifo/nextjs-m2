import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/features/catalog/components/AddToCartButton";
import { ProductTabs } from "@/features/catalog/components/ProductTabs";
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

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-10">
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={960}
            height={720}
            priority
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div className="grid gap-6">
          <div className="grid gap-3">
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
              Fiche produit
            </p>
            <h1 className="text-3xl font-bold text-zinc-950">
              {product.name}
            </h1>
            <p className="text-base leading-7 text-zinc-600">
              {product.shortDescription}
            </p>
          </div>
          <p className="text-2xl font-bold text-emerald-700">
            {formatPrice(product.priceCents)}
          </p>
          <AddToCartButton
            product={{
              id: product.id,
              name: product.name,
              priceCents: product.priceCents,
            }}
          />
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
