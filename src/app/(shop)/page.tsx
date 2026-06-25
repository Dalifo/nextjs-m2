import Link from "next/link";
import Image from "next/image";
import { ProductGrid } from "@/features/catalog/components/ProductGrid";
import { getProductList } from "@/features/catalog/queries";
import { SponsoredProducts } from "@/features/sponsored/components/SponsoredProducts";

export default async function HomePage() {
  const products = await getProductList();

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-6 sm:py-8">
      <section className="topo-surface relative overflow-hidden rounded-[1.5rem] border border-stone-300/80 bg-[#f8f3e8] px-5 py-7 shadow-sm sm:px-8 lg:px-10">
        <div className="relative grid gap-7 lg:grid-cols-[0.98fr_0.78fr] lg:items-center">
          <div className="grid gap-6">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-950/10 bg-white/55 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-950">
              <span className="h-1.5 w-1.5 rounded-full bg-[#b7652c]" />
              Trekking léger
            </div>
            <div className="grid gap-3">
              <h1 className="max-w-2xl text-4xl font-black leading-[1.02] text-slate-950 sm:text-5xl">
                My suppa store
              </h1>
              <p className="max-w-2xl text-lg font-semibold leading-7 text-emerald-950 sm:text-xl">
                L&apos;essentiel pour marcher loin, dormir léger et garder le
                rythme.
              </p>
              <p className="max-w-2xl text-sm leading-7 text-slate-700 sm:text-base">
                Une sélection courte de matériel outdoor pour bivouac,
                montagne et sorties rapides, sans surcharge ni promesse
                inutile.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="#catalogue"
                className="rounded-full bg-emerald-950 px-5 py-3 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-950"
              >
                Explorer le catalogue
              </Link>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                8 essentiels terrain
              </span>
            </div>
          </div>

          <div className="relative min-h-[260px] overflow-hidden rounded-[1.25rem] border border-emerald-950/10 bg-[#efe4d0] p-4 shadow-inner">
            <div className="absolute left-4 top-4 z-10 rounded-full bg-white/75 px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-emerald-950">
              Pack bivouac
            </div>
            <div className="absolute bottom-4 right-4 z-10 rounded-full bg-[#b7652c] px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-white">
              980 g
            </div>
            <Image
              src="/products/tente-ultralight.svg"
              alt="Tente ultralight My suppa store"
              width={720}
              height={520}
              priority
              className="relative z-0 h-full min-h-[230px] w-full object-contain drop-shadow-[0_18px_26px_rgba(15,23,42,0.16)]"
            />
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          [
            "Sélection courte",
            "Des essentiels lisibles pour composer un sac cohérent.",
          ],
          [
            "Poids maîtrisé",
            "Des formats compacts pour garder de l'énergie sur la trace.",
          ],
          [
            "Terrain réel",
            "Des fiches sobres, utiles et orientées usage outdoor.",
          ],
        ].map(([title, text]) => (
          <div
            key={title}
            className="rounded-xl border border-stone-300/80 bg-[#fffaf0] p-4 shadow-sm"
          >
            <h2 className="text-sm font-black uppercase tracking-[0.14em] text-emerald-950">
              {title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
          </div>
        ))}
      </section>

      <section id="catalogue" className="grid scroll-mt-24 gap-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="grid gap-2">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
              Catalogue
            </p>
            <h2 className="text-3xl font-black text-slate-950">
              Essentiels de montagne
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-600">
            Un mini catalogue outdoor dense, lisible et centré sur les pièces
            qui comptent vraiment dans le sac.
          </p>
        </div>
        <ProductGrid products={products} />
      </section>

      <SponsoredProducts />
    </div>
  );
}
