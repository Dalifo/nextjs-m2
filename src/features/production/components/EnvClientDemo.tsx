"use client";

export function EnvClientDemo() {
  return (
    <section className="rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm">
      <h2 className="text-lg font-black text-slate-950">Client</h2>
      <dl className="mt-4 grid gap-3 text-sm">
        <div className="flex items-center justify-between gap-4 border-b border-stone-200 pb-2">
          <dt className="font-bold text-slate-700">NEXT_PUBLIC_SITE_NAME</dt>
          <dd className="text-right text-slate-950">
            {process.env.NEXT_PUBLIC_SITE_NAME ?? "absent"}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="font-bold text-slate-700">AUTH_SECRET</dt>
          <dd className="text-right text-slate-500">
            inaccessible cote client
          </dd>
        </div>
      </dl>
    </section>
  );
}
