import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import { getProductBadges } from "../productPresentation";
import type { ProductListItem } from "../types";

type ProductCardProps = {
  product: ProductListItem;
};

export function ProductCard({ product }: ProductCardProps) {
  const badges = getProductBadges(product.slug);

  return (
    <article className="grid overflow-hidden rounded-2xl border border-stone-300 bg-[#fffaf0] shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/10">
      <Link href={`/products/${product.slug}`} className="block bg-stone-200">
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={720}
          height={520}
          className="aspect-[4/3] w-full object-cover"
        />
      </Link>
      <div className="grid gap-4 p-5">
        <div className="grid gap-2">
          <div className="flex flex-wrap gap-2">
            {badges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-emerald-900/15 bg-emerald-950/5 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-emerald-900"
              >
                {badge}
              </span>
            ))}
          </div>
          <h2 className="text-lg font-bold text-slate-950">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h2>
          <p className="text-sm leading-6 text-slate-600">
            {product.shortDescription}
          </p>
        </div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-base font-black text-emerald-900">
            {formatPrice(product.priceCents)}
          </p>
          <Link
            href={`/products/${product.slug}`}
            className="rounded-full bg-slate-950 px-3.5 py-2 text-sm font-bold text-white transition hover:bg-emerald-950"
          >
            Voir le produit
          </Link>
        </div>
      </div>
    </article>
  );
}
