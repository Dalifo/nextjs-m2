import { getSponsoredProductsRevalidate } from "../queries";
import { RevalidateSponsoredButton } from "./RevalidateSponsoredButton";
import { SponsoredProductCard } from "./SponsoredProductCard";

type SponsoredProductsProps = {
  title?: string;
};

export async function SponsoredProducts({
  title = "Produits sponsorises",
}: SponsoredProductsProps) {
  const { products, durationMs, source, sourceLabel } =
    await getSponsoredProductsRevalidate();

  return (
    <section className="grid gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="grid gap-2">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-[#8b4a24]">
            GraphQL externe
          </p>
          <h2 className="text-2xl font-black text-slate-950">{title}</h2>
          <p className="text-sm text-slate-500">
            {sourceLabel} mesuree en {durationMs.toFixed(1)} ms.
          </p>
        </div>
        <RevalidateSponsoredButton />
      </div>

      {source === "fallback" ? (
        <div className="rounded-xl border border-[#b7652c]/25 bg-[#fff6e6] p-4 text-sm leading-6 text-slate-700">
          Donnees de demonstration affichees — source GraphQL externe
          indisponible.
        </div>
      ) : null}

      {products.length > 0 ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <SponsoredProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : null}
    </section>
  );
}
