import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5 px-4 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
        Produit introuvable
      </p>
      <h1 className="text-3xl font-bold text-zinc-950">
        Cette page boutique n&apos;existe pas.
      </h1>
      <p className="text-sm leading-6 text-zinc-600">
        Le produit demande n&apos;est pas disponible dans le catalogue.
      </p>
      <Link
        href="/"
        className="w-fit rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800"
      >
        Retour boutique
      </Link>
    </div>
  );
}
