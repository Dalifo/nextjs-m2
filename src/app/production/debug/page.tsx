import type { Metadata } from "next";
import { DebugClientButton } from "@/features/production/components/DebugClientButton";

export const metadata: Metadata = {
  title: "Debug",
  description: "Route de demonstration du debug front et back en developpement.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ProductionDebugPage() {
  const isDevelopment = process.env.NODE_ENV === "development";

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-3xl gap-6 bg-[#f5f1e8] px-4 py-10 text-slate-950">
      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
          Production ready
        </p>
        <h1 className="text-3xl font-black">Debug front / back</h1>
        <p className="text-sm leading-6 text-slate-600">
          Cette route sert de support pedagogique. Le point d&apos;arret front est
          declenche uniquement au clic, jamais au chargement.
        </p>
      </div>

      {isDevelopment ? (
        <section className="rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm">
          <h2 className="text-lg font-black">Client</h2>
          <p className="mb-4 mt-2 text-sm leading-6 text-slate-600">
            Ouvrez les DevTools, cliquez sur le bouton, puis inspectez la pile
            d&apos;appel.
          </p>
          <DebugClientButton />
        </section>
      ) : (
        <section className="rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm">
          <h2 className="text-lg font-black">Indisponible en production</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            Le bouton de debug est volontairement masque hors developpement.
          </p>
        </section>
      )}
    </main>
  );
}
