"use client";

type ErrorPageProps = {
  error: Error;
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5 px-4 py-12">
      <div className="topo-surface rounded-[1.5rem] border border-stone-300/80 bg-[#fffaf0] p-6 shadow-sm">
        <p className="text-xs font-black uppercase tracking-[0.18em] text-red-700">
          My suppa store
        </p>
        <h1 className="mt-3 text-3xl font-black text-slate-950">
          Impossible d&apos;afficher cette page.
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {error.message}
        </p>
      </div>
      <button
        type="button"
        onClick={reset}
        className="w-fit rounded-full bg-emerald-950 px-4 py-2 text-sm font-black text-white transition hover:bg-slate-950"
      >
        Réessayer
      </button>
    </div>
  );
}
