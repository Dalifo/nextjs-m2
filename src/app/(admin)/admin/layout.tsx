import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin",
  robots: {
    index: false,
    follow: false,
  },
};

type AdminLayoutProps = {
  children: React.ReactNode;
};

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-screen bg-[#111827] text-slate-50">
      <header className="border-b border-slate-800 bg-[#0f172a]">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-4 py-4">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-[#d69b5f]">
              My suppa store Admin
            </p>
            <h1 className="text-xl font-black">Catalogue outdoor</h1>
          </div>
          <Link
            href="/"
            className="rounded-full border border-slate-700 px-3 py-2 text-sm font-black text-slate-200 transition hover:bg-slate-800"
          >
            Retour boutique
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-10">{children}</main>
    </div>
  );
}
