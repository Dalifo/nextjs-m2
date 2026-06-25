import Image from "next/image";
import Link from "next/link";
import type { ProductDetail } from "@/features/catalog/types";
import { formatPrice } from "@/lib/format";

type ProductRenderingDemoProps = {
  mode: "Static Rendering" | "ISR" | "Dynamic Rendering";
  product: ProductDetail;
  durationMs: number;
  explanation: string;
  badge: string;
};

export function ProductRenderingDemo({
  mode,
  product,
  durationMs,
  explanation,
  badge,
}: ProductRenderingDemoProps) {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-7 px-4 py-7 sm:py-10">
      <Link
        href="/rendering"
        className="w-fit text-sm font-black text-emerald-900 transition hover:text-slate-950"
      >
        Retour comparaison rendu
      </Link>
      <section className="grid gap-6 lg:grid-cols-[0.92fr_0.8fr] lg:items-start">
        <div className="overflow-hidden rounded-2xl border border-stone-300/80 bg-[#f8f3e8] p-5 shadow-sm">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={960}
            height={720}
            priority
            sizes="(min-width: 1024px) 52vw, 100vw"
            className="aspect-[4/3] w-full object-contain drop-shadow-[0_20px_28px_rgba(15,23,42,0.14)]"
          />
        </div>
        <div className="grid gap-5 rounded-2xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm">
          <div className="grid gap-2">
            <span className="w-fit rounded-full border border-emerald-900/15 bg-emerald-950/5 px-3 py-1 text-[11px] font-black uppercase tracking-[0.14em] text-emerald-900">
              {badge}
            </span>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-800">
              Mode : {mode}
            </p>
            <h1 className="text-3xl font-black text-slate-950 sm:text-4xl">
              {product.name}
            </h1>
            <p className="text-sm font-semibold text-slate-500">
              Slug : {product.slug}
            </p>
          </div>
          <p className="text-base leading-7 text-slate-600">
            {product.shortDescription}
          </p>
          <p className="text-3xl font-black text-emerald-950">
            {formatPrice(product.priceCents)}
          </p>
          <dl className="grid gap-3 rounded-xl border border-stone-300/80 bg-white/55 p-4 text-sm text-slate-700">
            <div className="flex items-center justify-between gap-4">
              <dt className="font-black text-slate-950">Temps query serveur</dt>
              <dd>{durationMs.toFixed(1)} ms</dd>
            </div>
            <div className="flex items-center justify-between gap-4">
              <dt className="font-black text-slate-950">Produit</dt>
              <dd>{product.id}</dd>
            </div>
          </dl>
          <p className="rounded-xl border border-[#b7652c]/25 bg-[#fff6e6] px-4 py-4 text-sm leading-6 text-slate-700">
            {explanation}
          </p>
        </div>
      </section>
    </div>
  );
}
