import Image from "next/image";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/features/catalog/components/AddToCartButton";
import { getProductBySlug } from "@/features/catalog/queries";
import { formatPrice } from "@/lib/format";

type ParallelProductPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ParallelProductPage({
  params,
}: ParallelProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[0.85fr_0.8fr]">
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
        <h2 className="text-2xl font-black text-slate-950">{product.name}</h2>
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
      </div>
    </section>
  );
}
