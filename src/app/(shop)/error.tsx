"use client";

type ErrorPageProps = {
  error: Error;
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  return (
    <div className="mx-auto grid w-full max-w-3xl gap-5 px-4 py-16">
      <p className="text-sm font-semibold uppercase tracking-wide text-red-600">
        Erreur boutique
      </p>
      <h1 className="text-3xl font-bold text-zinc-950">
        Impossible d&apos;afficher cette page.
      </h1>
      <p className="text-sm leading-6 text-zinc-600">{error.message}</p>
      <button
        type="button"
        onClick={reset}
        className="w-fit rounded-md bg-zinc-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-800"
      >
        Reessayer
      </button>
    </div>
  );
}
