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
        <header className="sticky top-0 z-20 border-b border-stone-300/70 bg-[#f5f1e8]/95 backdrop-blur-sm">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3">
            <div className="flex min-w-0 items-center gap-5">
              <Link href="/" className="flex min-w-0 items-center gap-2.5 text-slate-950">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-950 text-[11px] font-black uppercase tracking-[0.08em] text-[#f8f3e8]">
                  SS
                </span>
                <span className="grid min-w-0 gap-0.5">
                  <span className="truncate text-sm font-black uppercase tracking-[0.16em] sm:text-base">
                    My suppa store
                  </span>
                  <span className="hidden text-[11px] font-semibold text-emerald-900/65 sm:block">
                    Trekking léger et bivouac
                  </span>
                </span>
              </Link>
              <nav className="hidden items-center gap-4 text-sm font-bold text-slate-600 sm:flex">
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
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-5 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
            <span>My suppa store - sélection outdoor Jour 1</span>
            <span>Matériel léger pour montagne, trail et bivouac</span>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}
