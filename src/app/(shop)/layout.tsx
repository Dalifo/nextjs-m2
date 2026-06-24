import Link from "next/link";
import { CartProvider } from "@/features/cart/CartProvider";
import { CartSummary } from "@/features/cart/CartSummary";

type ShopLayoutProps = {
  children: React.ReactNode;
};

export default function ShopLayout({ children }: ShopLayoutProps) {
  return (
    <CartProvider>
      <div className="flex min-h-screen flex-col">
        <header className="border-b border-zinc-200 bg-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-6">
              <Link href="/" className="text-lg font-bold text-zinc-950">
                my-supa-store
              </Link>
              <nav className="flex items-center gap-4 text-sm font-medium text-zinc-600">
                <Link href="/" className="transition hover:text-zinc-950">
                  Boutique
                </Link>
                <Link
                  href="/admin/products"
                  className="transition hover:text-zinc-950"
                >
                  Admin
                </Link>
              </nav>
            </div>
            <CartSummary />
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-zinc-200 bg-white">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-6 text-sm text-zinc-500">
            <span>Formation Next.js Jour 1</span>
            <span>App Router, Prisma, SQLite</span>
          </div>
        </footer>
      </div>
    </CartProvider>
  );
}
