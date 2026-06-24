import Link from "next/link";
import { ProductGrid } from "@/features/catalog/components/ProductGrid";
import { getProducts } from "@/features/catalog/queries";

export default async function HomePage() {
  const products = await getProducts();

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-8 sm:py-12">
      <section className="relative overflow-hidden rounded-[2rem] bg-slate-950 px-5 py-12 text-white shadow-2xl shadow-slate-950/20 sm:px-10 lg:px-14 lg:py-16">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(20,83,45,0.92),rgba(15,23,42,0.96)_48%,rgba(124,45,18,0.82))]" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-[linear-gradient(145deg,transparent_35%,rgba(245,241,232,0.12)_36%,rgba(245,241,232,0.12)_50%,transparent_51%)]" />
        <div className="absolute right-0 top-0 h-full w-1/2 bg-[linear-gradient(120deg,transparent_15%,rgba(251,191,36,0.16)_16%,transparent_45%)]" />
        <div className="relative grid gap-8 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <div className="grid gap-6">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-200">
              Trekking leger / bivouac / trail
            </p>
            <div className="grid gap-4">
              <h1 className="max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
                Summit Supply
              </h1>
              <p className="max-w-2xl text-lg font-medium text-stone-100 sm:text-xl">
                &Eacute;quipement l&eacute;ger pour randonn&eacute;es s&eacute;rieuses.
              </p>
              <p className="max-w-2xl text-sm leading-7 text-stone-200 sm:text-base">
                Une selection outdoor courte, technique et fiable pour partir
                plus loin sans transformer le sac en fardeau.
              </p>
            </div>
            <Link
              href="#catalogue"
              className="w-fit rounded-full bg-amber-500 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-950/20 transition hover:-translate-y-0.5 hover:bg-amber-400"
            >
              Voir les produits
            </Link>
          </div>
          <div className="grid gap-3 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur">
            <p className="text-sm font-semibold text-amber-100">
              Selection Jour 1
            </p>
            <div className="grid grid-cols-2 gap-3 text-sm text-stone-100">
              <span className="rounded-xl bg-white/10 px-3 py-3">8 pieces</span>
              <span className="rounded-xl bg-white/10 px-3 py-3">
                Bivouac leger
              </span>
              <span className="rounded-xl bg-white/10 px-3 py-3">
                3 saisons
              </span>
              <span className="rounded-xl bg-white/10 px-3 py-3">
                Pack compact
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          [
            "Materiel choisi",
            "Un catalogue resserre autour des essentiels de randonnee.",
          ],
          [
            "Poids maitrise",
            "Des produits penses pour reduire la charge sans sacrifier l'usage.",
          ],
          [
            "Terrain reel",
            "Des fiches simples, lisibles, orientees bivouac et trekking.",
          ],
        ].map(([title, text]) => (
          <div
            key={title}
            className="rounded-2xl border border-stone-300 bg-[#fffaf0] p-5 shadow-sm"
          >
            <h2 className="text-base font-bold text-emerald-950">{title}</h2>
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
              Essentials de montagne
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-slate-600">
            Des produits outdoor realistes, servis par Prisma cote serveur et
            affiches avec des composants Next.js 16.
          </p>
        </div>
        <ProductGrid products={products} />
      </section>
    </div>
  );
}
