import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5 px-4 py-12">
      <div className="topo-surface rounded-[1.5rem] border border-stone-300/80 bg-[#fffaf0] p-6 shadow-sm">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-emerald-800">
          Produit introuvable
        </p>
        <h1 className="mt-3 text-3xl font-black text-slate-950">
          Cette référence My suppa store n&apos;existe pas.
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          Le produit demandé n&apos;est pas disponible dans le catalogue.
        </p>
      </div>
      <Link
        href="/"
        className="w-fit rounded-full bg-emerald-950 px-4 py-2 text-sm font-black text-white transition hover:bg-slate-950"
      >
        Retour boutique
      </Link>
    </div>
  );
}
