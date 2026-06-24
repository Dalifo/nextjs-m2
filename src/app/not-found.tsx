import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-4 py-12">
      <div className="topo-surface grid max-w-2xl gap-5 rounded-[1.5rem] border border-stone-300/80 bg-[#fffaf0] p-6 text-center shadow-sm">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-800">
          Summit Supply
        </p>
        <h1 className="text-3xl font-black text-slate-950">
          Page introuvable
        </h1>
        <p className="text-sm leading-6 text-slate-600">
          La page demandee n&apos;existe pas dans cette boutique Jour 1.
        </p>
        <Link
          href="/"
          className="mx-auto w-fit rounded-full bg-emerald-950 px-4 py-2 text-sm font-black text-white transition hover:bg-slate-950"
        >
          Retour boutique
        </Link>
      </div>
    </main>
  );
}
