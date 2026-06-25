import Link from "next/link";
import type { SponsoredProduct } from "../graphql";

type SponsoredProductCardProps = {
  product: SponsoredProduct;
};

export function SponsoredProductCard({ product }: SponsoredProductCardProps) {
  return (
    <article className="grid overflow-hidden rounded-xl border border-emerald-950/15 bg-white shadow-sm">
      <Link href={`/sponsored/${encodeURIComponent(product.id)}`}>
        {product.imageUrl ? (
          <div
            aria-label={product.title}
            role="img"
            className="aspect-[4/3] w-full bg-stone-100 bg-cover bg-center"
            style={{ backgroundImage: `url(${product.imageUrl})` }}
          />
        ) : (
          <div className="grid aspect-[4/3] place-items-center bg-[#efe4d0] text-sm font-black uppercase tracking-[0.16em] text-emerald-950">
            Sponsorise
          </div>
        )}
      </Link>
      <div className="grid gap-3 p-4">
        <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#8b4a24]">
          Produit sponsorise GraphQL
        </p>
        <h3 className="text-base font-black leading-snug text-slate-950">
          <Link href={`/sponsored/${encodeURIComponent(product.id)}`}>
            {product.title}
          </Link>
        </h3>
        <p className="line-clamp-3 text-sm leading-6 text-slate-600">
          {product.description}
        </p>
        <p className="text-lg font-black text-emerald-950">
          {product.priceLabel}
        </p>
      </div>
    </article>
  );
}
