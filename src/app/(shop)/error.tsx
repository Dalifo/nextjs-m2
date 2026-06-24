"use client";

type ErrorPageProps = {
  error: Error;
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5 px-4 py-16">
      <p className="text-sm font-bold uppercase tracking-wide text-red-700">
        Summit Supply
      </p>
      <h1 className="text-3xl font-black text-slate-950">
        Impossible d&apos;afficher cette page.
      </h1>
      <p className="text-sm leading-6 text-slate-600">{error.message}</p>
      <button
        type="button"
        onClick={reset}
        className="w-fit rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-emerald-950"
      >
        Reessayer
      </button>
    </div>
  );
}
