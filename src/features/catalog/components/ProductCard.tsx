import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { formatPrice } from "@/lib/format";
import { getProductBadges } from "../productPresentation";
import type { ProductListItem } from "../types";
import { PrefetchLink } from "./PrefetchLink";

type ProductCardProps = {
  product: ProductListItem;
  abVariant: "A" | "B";
  detailsLabel?: string;
};

type ProductLinkProps = {
  href: string;
  className?: string;
  abVariant: "A" | "B";
  children: ReactNode;
};

function ProductLink({
  href,
  className,
  abVariant,
  children,
}: ProductLinkProps) {
  if (abVariant === "B") {
    return (
      <PrefetchLink href={href} className={className}>
        {children}
      </PrefetchLink>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function ProductCard({
  product,
  abVariant,
  detailsLabel = "Details",
}: ProductCardProps) {
  const badges = getProductBadges(product.slug);
  const href = `/products/${product.slug}`;

  return (
    <article className="group grid overflow-hidden rounded-xl border border-stone-300/80 bg-[#fffaf0] shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-emerald-950/20 hover:shadow-lg hover:shadow-emerald-950/8">
      <ProductLink
        href={href}
        abVariant={abVariant}
        className="relative block overflow-hidden bg-[#efe4d0]"
      >
        <div className="absolute left-3 top-3 z-10 rounded-full bg-white/80 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-emerald-950">
          {badges[0]}
        </div>
        <Image
          src={product.imageUrl}
          alt={product.name}
          width={720}
          height={520}
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="aspect-[4/3] w-full object-contain p-5 transition duration-300 group-hover:scale-[1.025]"
        />
      </ProductLink>
      <div className="grid gap-4 p-4">
        <div className="grid gap-2.5">
          <div className="flex min-h-6 flex-wrap gap-1.5">
            {badges.slice(1).map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-stone-300 bg-white/65 px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-slate-600"
              >
                {badge}
              </span>
            ))}
          </div>
          <h2 className="text-base font-black leading-snug text-slate-950">
            <ProductLink href={href} abVariant={abVariant}>
              {product.name}
            </ProductLink>
          </h2>
          <p className="min-h-12 text-sm leading-6 text-slate-600">
            {product.shortDescription}
          </p>
        </div>
        <div className="flex items-center justify-between gap-4">
          <p className="text-lg font-black text-emerald-950">
            {formatPrice(product.priceCents)}
          </p>
          <ProductLink
            href={href}
            abVariant={abVariant}
            className="rounded-full border border-emerald-950/15 px-3.5 py-2 text-sm font-black text-emerald-950 transition hover:bg-emerald-950 hover:text-white"
          >
            {detailsLabel}
          </ProductLink>
        </div>
      </div>
    </article>
  );
}
