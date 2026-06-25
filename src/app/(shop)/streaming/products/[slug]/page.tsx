import Image from "next/image";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/features/catalog/components/AddToCartButton";
import { SimilarProducts } from "@/features/catalog/components/SimilarProducts";
import { SimilarProductsSkeleton } from "@/features/catalog/components/SimilarProductsSkeleton";
import { CartSummaryServer } from "@/features/cart/components/CartSummaryServer";
import { getProductBySlug } from "@/features/catalog/queries";
import { sleep } from "@/features/rendering/utils/sleep";
import { formatPrice } from "@/lib/format";

type StreamingProductPageProps = {
  params: Promise<{ slug: string }>;
};

async function SlowSimilarProducts({ slug }: { slug: string }) {
  await sleep(1800);

  return <SimilarProducts slug={slug} title="Produits similaires streamés" />;
}

export default async function StreamingProductPage({
  params,
}: StreamingProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-7 sm:py-10">
      <section className="grid gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
          Streaming avec Suspense
        </p>
        <h1 className="text-3xl font-black text-slate-950">{product.name}</h1>
        <p className="max-w-3xl text-sm leading-6 text-slate-600">
          Le contenu principal arrive vite. Les produits similaires ont un
          delai simule de 1800 ms pour rendre le fallback visible.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_0.8fr] lg:items-start">
        <div className="overflow-hidden rounded-2xl border border-stone-300/80 bg-[#f8f3e8] p-5 shadow-sm">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={960}
            height={720}
            priority
            className="aspect-[4/3] w-full object-contain"
          />
        </div>
        <div className="grid gap-4 rounded-2xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm">
          <p className="text-sm leading-7 text-slate-700">
            {product.shortDescription}
          </p>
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
          <Suspense fallback={<div className="text-sm">Panier...</div>}>
            <CartSummaryServer />
          </Suspense>
        </div>
      </section>

      <Suspense fallback={<SimilarProductsSkeleton />}>
        <SlowSimilarProducts slug={product.slug} />
      </Suspense>
    </div>
  );
}
