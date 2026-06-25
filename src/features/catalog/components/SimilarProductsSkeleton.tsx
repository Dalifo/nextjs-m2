export function SimilarProductsSkeleton() {
  return (
    <section className="grid gap-4" aria-label="Chargement produits similaires">
      <div className="grid gap-2">
        <div className="h-3 w-44 rounded bg-emerald-900/15" />
        <div className="h-7 w-64 rounded bg-slate-900/10" />
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="grid gap-4 rounded-xl border border-stone-300/80 bg-[#fffaf0] p-4 shadow-sm"
          >
            <div className="aspect-[4/3] rounded-lg bg-stone-200/80" />
            <div className="h-4 w-2/3 rounded bg-slate-900/10" />
            <div className="h-12 rounded bg-slate-900/10" />
          </div>
        ))}
      </div>
    </section>
  );
}
