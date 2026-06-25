import {
  measurePrimesWithCache,
  measurePrimesWithoutCache,
} from "@/features/performance/queries";

export const dynamic = "force-dynamic";

const limit = 500_000;

export default async function PerformancePrimesPage() {
  const withoutCache = await measurePrimesWithoutCache(limit);
  const withCache = await measurePrimesWithCache(limit);

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-7 px-4 py-7 sm:py-10">
      <section className="grid gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
          unstable_cache
        </p>
        <h1 className="text-3xl font-black text-slate-950">
          Fonction couteuse : crible d&apos;Eratosthene
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-slate-600">
          La premiere mesure execute le calcul directement. La seconde passe
          par unstable_cache avec une revalidation de 3600 secondes.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {[
          { title: "Sans cache", result: withoutCache },
          { title: "Avec unstable_cache", result: withCache },
        ].map((item) => (
          <article
            key={item.title}
            className="grid gap-3 rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm"
          >
            <h2 className="text-xl font-black">{item.title}</h2>
            <dl className="grid gap-2 text-sm text-slate-700">
              <div className="flex justify-between gap-4">
                <dt className="font-black text-slate-950">Limit</dt>
                <dd>{item.result.limit.toLocaleString("fr-FR")}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-black text-slate-950">Count</dt>
                <dd>{item.result.count.toLocaleString("fr-FR")}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-black text-slate-950">Sum</dt>
                <dd>{item.result.sum.toLocaleString("fr-FR")}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-black text-slate-950">Duree</dt>
                <dd>{item.result.durationMs.toFixed(1)} ms</dd>
              </div>
            </dl>
          </article>
        ))}
      </section>
    </div>
  );
}
