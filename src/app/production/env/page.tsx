import type { Metadata } from "next";
import { EnvClientDemo } from "@/features/production/components/EnvClientDemo";

export const metadata: Metadata = {
  title: "Variables d'environnement",
  description:
    "Demonstration pedagogique des variables publiques et serveur dans Next.js.",
  robots: {
    index: false,
    follow: false,
  },
};

function presence(value: string | undefined) {
  return value ? "present" : "absent";
}

export default function ProductionEnvPage() {
  return (
    <main className="mx-auto grid min-h-screen w-full max-w-4xl gap-6 bg-[#f5f1e8] px-4 py-10 text-slate-950">
      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
          Production ready
        </p>
        <h1 className="text-3xl font-black">
          Variables d&apos;environnement
        </h1>
        <p className="max-w-2xl text-sm leading-6 text-slate-600">
          Les variables prefixees par NEXT_PUBLIC sont integrees au bundle
          client. Les secrets serveur restent lus uniquement cote serveur et ne
          sont jamais affiches ici.
        </p>
      </div>

      <section className="rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm">
        <h2 className="text-lg font-black text-slate-950">Serveur</h2>
        <dl className="mt-4 grid gap-3 text-sm">
          <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-2">
            <dt className="font-bold text-slate-700">NEXT_PUBLIC_SITE_NAME</dt>
            <dd className="text-right text-slate-950">
              {process.env.NEXT_PUBLIC_SITE_NAME ?? "absent"}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-2">
            <dt className="font-bold text-slate-700">AUTH_SECRET</dt>
            <dd className="text-right text-slate-950">
              {presence(process.env.AUTH_SECRET)}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="font-bold text-slate-700">DATABASE_URL</dt>
            <dd className="text-right text-slate-950">
              {presence(process.env.DATABASE_URL)}
            </dd>
          </div>
        </dl>
      </section>

      <EnvClientDemo />
    </main>
  );
}
