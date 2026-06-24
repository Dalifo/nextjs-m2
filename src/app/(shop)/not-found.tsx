import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5 px-4 py-16">
      <p className="text-sm font-bold uppercase tracking-wide text-emerald-800">
        Produit introuvable
      </p>
      <h1 className="text-3xl font-black text-slate-950">
        Cette reference Summit Supply n&apos;existe pas.
      </h1>
      <p className="text-sm leading-6 text-slate-600">
        Le produit demande n&apos;est pas disponible dans le catalogue.
      </p>
      <Link
        href="/"
        className="w-fit rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-950"
      >
        Retour boutique
      </Link>
    </div>
  );
}
