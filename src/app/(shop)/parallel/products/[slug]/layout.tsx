type ParallelProductLayoutProps = {
  children: React.ReactNode;
  similar: React.ReactNode;
  sponsored: React.ReactNode;
};

export default function ParallelProductLayout({
  children,
  similar,
  sponsored,
}: ParallelProductLayoutProps) {
  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-7 sm:py-10">
      <section className="grid gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
          Parallel Routes
        </p>
        <h1 className="text-3xl font-black text-slate-950">
          Produit avec slots independants
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-slate-600">
          Le produit principal est rendu dans children. Les sections
          @similar et @sponsored sont injectees par le layout et peuvent charger
          independamment.
        </p>
      </section>
      {children}
      <div className="grid gap-8">
        {similar}
        {sponsored}
      </div>
    </div>
  );
}
