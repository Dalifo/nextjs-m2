import Link from "next/link";
import { auth } from "@/auth";
import { logoutAction } from "@/features/auth/actions";
import { ShopNavigation } from "@/features/auth/components/ShopNavigation";
import { getUserInitials } from "@/features/auth/utils";
import { CartSummaryServer } from "@/features/cart/components/CartSummaryServer";
import { LanguageSwitcher } from "@/features/i18n/components/LanguageSwitcher";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocale } from "@/i18n/get-locale";

type ShopLayoutProps = {
  children: React.ReactNode;
};

export default async function ShopLayout({ children }: ShopLayoutProps) {
  const [session, locale] = await Promise.all([auth(), getLocale()]);
  const dictionary = getDictionary(locale);
  const user = session?.user;
  const isAdmin = user?.role === "ADMIN";

  return (
    <div className="flex min-h-screen flex-col bg-[#f5f1e8]">
      <header className="sticky top-0 z-20 border-b border-stone-300/70 bg-[#f5f1e8]/95 backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-5">
            <Link
              href="/"
              className="flex min-w-0 items-center gap-2.5 text-slate-950"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-950 text-[11px] font-black uppercase tracking-[0.08em] text-[#f8f3e8]">
                SS
              </span>
              <span className="grid min-w-0 gap-0.5">
                <span className="truncate text-sm font-black uppercase tracking-[0.16em] sm:text-base">
                  Summit Supply
                </span>
                <span className="hidden text-[11px] font-semibold text-emerald-900/65 sm:block">
                  {dictionary.footer.details}
                </span>
              </span>
            </Link>
            <ShopNavigation
              isAdmin={isAdmin}
              labels={{
                shop: dictionary.nav.shop,
                admin: dictionary.nav.admin,
              }}
            />
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <LanguageSwitcher locale={locale} />
            {user ? (
              <>
                <span className="grid h-9 w-9 place-items-center rounded-full bg-emerald-950 text-xs font-black uppercase text-white">
                  {getUserInitials(user)}
                </span>
                <span className="hidden text-xs font-bold uppercase tracking-[0.14em] text-slate-500 md:inline">
                  {user.role}
                </span>
                <form action={logoutAction}>
                  <button
                    type="submit"
                    className="rounded-full border border-emerald-950/15 px-3 py-2 text-xs font-black text-emerald-950 transition hover:bg-emerald-950 hover:text-white"
                  >
                    {dictionary.nav.logout}
                  </button>
                </form>
              </>
            ) : (
              <div className="hidden items-center gap-2 sm:flex">
                <Link
                  href="/login"
                  className="rounded-full border border-emerald-950/15 px-3 py-2 text-xs font-black text-emerald-950 transition hover:bg-emerald-950 hover:text-white"
                >
                  {dictionary.nav.login}
                </Link>
                <Link
                  href="/register"
                  className="rounded-full bg-emerald-950 px-3 py-2 text-xs font-black text-white transition hover:bg-slate-950"
                >
                  {dictionary.nav.register}
                </Link>
              </div>
            )}
            <CartSummaryServer />
          </div>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-stone-300/70 bg-[#ede5d6]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-5 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <span>{dictionary.footer.baseline}</span>
          <span>{dictionary.footer.details}</span>
        </div>
      </footer>
    </div>
  );
}
