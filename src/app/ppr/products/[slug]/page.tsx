import Image from "next/image";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { SimilarProducts } from "@/features/catalog/components/SimilarProducts";
import { SimilarProductsSkeleton } from "@/features/catalog/components/SimilarProductsSkeleton";
import {
  getProductBySlug,
  getProductStaticParams,
} from "@/features/catalog/queries";
import { SponsoredProducts } from "@/features/sponsored/components/SponsoredProducts";
import { formatPrice } from "@/lib/format";

type PprProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getProductStaticParams();
}

async function CachedPprFooter() {
  return (
    <div className="rounded-xl border border-emerald-950/15 bg-white/70 p-4 text-sm leading-6 text-slate-600">
      Ce bloc est compatible avec une extraction en &quot;use cache&quot; : il ne
      lit ni cookies, ni headers, ni searchParams. Les donnees dynamiques sont
      gardees dans les sections sous Suspense.
    </div>
  );
}

export default async function PprProductPage({ params }: PprProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-6xl gap-8 bg-[#f5f1e8] px-4 py-7 text-slate-950 sm:py-10">
      <section className="grid gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
          Partial Prerendering
        </p>
        <h1 className="text-3xl font-black">Shell statique, sections differees</h1>
        <p className="max-w-3xl text-sm leading-6 text-slate-600">
          Cette route est separee des Parallel Routes. Le shell produit repose
          sur les donnees Prisma cachees, tandis que similaires et sponsorises
          sont isoles dans Suspense.
        </p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_0.8fr]">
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
        <div className="grid content-start gap-4 rounded-2xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm">
          <h2 className="text-2xl font-black">{product.name}</h2>
          <p className="text-sm leading-7 text-slate-700">
            {product.shortDescription}
          </p>
          <p className="text-3xl font-black text-emerald-950">
            {formatPrice(product.priceCents)}
          </p>
          <CachedPprFooter />
        </div>
      </section>

      <Suspense fallback={<SimilarProductsSkeleton />}>
        <SimilarProducts slug={product.slug} title="PPR similaires" />
      </Suspense>

      <Suspense
        fallback={
          <div className="rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5">
            Chargement des sponsorises...
          </div>
        }
      >
        <SponsoredProducts title="PPR sponsorises" />
      </Suspense>
    </main>
  );
}
