import {
  getSponsoredProductsForceCache,
  getSponsoredProductsNoStore,
  getSponsoredProductsRevalidate,
} from "@/features/sponsored/queries";

export const dynamic = "force-dynamic";

export default async function CacheDemoPage() {
  const [forceCache, noStore, revalidate] = await Promise.all([
    getSponsoredProductsForceCache(),
    getSponsoredProductsNoStore(),
    getSponsoredProductsRevalidate(),
  ]);

  const rows = [
    {
      strategy: "force-cache",
      source: "GraphQL sponsorises + tag sponsored-products",
      result: forceCache,
    },
    {
      strategy: "no-store",
      source: "GraphQL sponsorises sans cache persistant",
      result: noStore,
    },
    {
      strategy: "next.revalidate = 3600",
      source: "GraphQL sponsorises avec revalidation horaire",
      result: revalidate,
    },
  ];

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-7 px-4 py-7 sm:py-10">
      <section className="grid gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
          Cache GraphQL
        </p>
        <h1 className="text-3xl font-black text-slate-950">
          Comparaison des strategies de cache
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-slate-600">
          Les trois appels utilisent le meme endpoint GraphQL avec des options
          fetch differentes pour comparer cache persistant, no-store et
          revalidation.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {rows.map((row) => (
          <article
            key={row.strategy}
            className="grid gap-3 rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm"
          >
            <h2 className="text-xl font-black text-slate-950">
              {row.strategy}
            </h2>
            <p className="text-sm leading-6 text-slate-600">{row.source}</p>
            <p className="w-fit rounded-full border border-emerald-950/15 bg-white/70 px-3 py-1 text-xs font-black uppercase tracking-[0.14em] text-emerald-950">
              Source : {row.result.sourceLabel}
            </p>
            <dl className="grid gap-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="font-black">Duree</dt>
                <dd>{row.result.durationMs.toFixed(1)} ms</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-black">Produits</dt>
                <dd>{row.result.products.length}</dd>
              </div>
            </dl>
            {row.result.source === "fallback" ? (
              <p className="rounded-lg bg-[#fff6e6] p-3 text-sm leading-6 text-slate-700">
                Donnees de demonstration affichees — source GraphQL externe
                indisponible.
              </p>
            ) : null}
          </article>
        ))}
      </section>
    </div>
  );
}
