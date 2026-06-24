import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { ProductListItem } from "../types";

type ProductCardProps = {
  product: ProductListItem;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="grid overflow-hidden rounded-lg border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <Link href={`/products/${product.slug}`} className="block bg-zinc-100">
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
          <h2 className="text-lg font-semibold text-zinc-950">
            <Link href={`/products/${product.slug}`}>{product.name}</Link>
          </h2>
          <p className="text-sm leading-6 text-zinc-600">
            {product.shortDescription}
          </p>
        </div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-base font-semibold text-emerald-700">
            {formatPrice(product.priceCents)}
          </p>
          <Link
            href={`/products/${product.slug}`}
            className="rounded-md bg-zinc-950 px-3 py-2 text-sm font-medium text-white transition hover:bg-zinc-800"
          >
            Voir le produit
          </Link>
        </div>
      </div>
    </article>
  );
}
