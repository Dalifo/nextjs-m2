import Link from "next/link";

type AdminLayoutProps = {
  children: React.ReactNode;
};

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50">
      <header className="border-b border-emerald-900/40 bg-slate-950">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-5">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber-300">
              Summit Supply Admin
            </p>
            <h1 className="text-xl font-black">Catalogue outdoor</h1>
          </div>
          <Link
            href="/"
            className="rounded-full border border-slate-700 px-3 py-2 text-sm font-bold text-slate-200 transition hover:bg-slate-800"
          >
            Retour boutique
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-10">{children}</main>
    </div>
  );
}
