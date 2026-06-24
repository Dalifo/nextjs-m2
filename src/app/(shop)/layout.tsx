import Link from "next/link";
import { CartProvider } from "@/features/cart/CartProvider";
import { CartSummary } from "@/features/cart/CartSummary";

type ShopLayoutProps = {
  children: React.ReactNode;
};

export default function ShopLayout({ children }: ShopLayoutProps) {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col bg-[#f5f1e8]">
        <header className="sticky top-0 z-20 border-b border-stone-300/70 bg-[#f5f1e8]/90 backdrop-blur">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              <Link href="/" className="grid gap-0.5 text-slate-950">
                <span className="text-lg font-black uppercase tracking-[0.18em]">
                  Summit Supply
                </span>
                <span className="text-xs font-medium text-emerald-900/70">
                  &Eacute;quipement l&eacute;ger pour randonn&eacute;es s&eacute;rieuses.
                </span>
              </Link>
              <nav className="flex items-center gap-4 text-sm font-semibold text-slate-600">
                <Link href="/" className="transition hover:text-emerald-900">
                  Boutique
                </Link>
                <Link
                  href="/admin/products"
                  className="transition hover:text-emerald-900"
                >
                  Admin
                </Link>
              </nav>
            </div>
            <CartSummary />
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-stone-300/70 bg-[#ede5d6]">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <span>Summit Supply - TP Next.js Jour 1</span>
            <span>App Router, Server Components, Prisma, SQLite</span>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}
