import Link from "next/link";
import { notFound } from "next/navigation";
import { getSponsoredProductById } from "@/features/sponsored/queries";

type SponsoredProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function SponsoredProductPage({
  params,
}: SponsoredProductPageProps) {
  const { id } = await params;
  const { product, error, durationMs } = await getSponsoredProductById(
    decodeURIComponent(id),
  );

  if (!product && !error) {
    notFound();
  }

  return (
    <div className="mx-auto grid w-full max-w-4xl gap-6 px-4 py-7 sm:py-10">
      <Link
        href="/"
        className="w-fit text-sm font-black text-emerald-900 transition hover:text-slate-950"
      >
        Retour boutique
      </Link>
      <section className="grid gap-4 rounded-2xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#8b4a24]">
          Produit sponsorise GraphQL
        </p>
        {product ? (
          <>
            <h1 className="text-3xl font-black text-slate-950">
              {product.title}
            </h1>
            <p className="text-lg font-black text-emerald-950">
              {product.priceLabel}
            </p>
            <p className="text-sm leading-7 text-slate-700">
              {product.description}
            </p>
          </>
        ) : (
          <>
            <h1 className="text-3xl font-black text-slate-950">
              Source sponsorisee indisponible
            </h1>
            <p className="text-sm leading-7 text-slate-700">
              Impossible de charger le produit {id}. Erreur : {error}.
            </p>
          </>
        )}
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
          Fetch mesure : {durationMs.toFixed(1)} ms
        </p>
      </section>
    </div>
  );
}
