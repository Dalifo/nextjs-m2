"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type ShopNavigationProps = {
  isAdmin: boolean;
};

const baseLinkClass = "transition hover:text-emerald-900";
const activeLinkClass = "text-emerald-950";

function getLinkClass(isActive: boolean) {
  return `${baseLinkClass} ${isActive ? activeLinkClass : ""}`;
}

export function ShopNavigation({ isAdmin }: ShopNavigationProps) {
  const pathname = usePathname();

  return (
    <nav className="hidden items-center gap-4 text-sm font-bold text-slate-600 sm:flex">
      <Link href="/" className={getLinkClass(pathname === "/")}>
        Boutique
      </Link>
      {isAdmin ? (
        <Link
          href="/admin/products/edit"
          className={getLinkClass(pathname.startsWith("/admin"))}
        >
          Admin
        </Link>
      ) : null}
    </nav>
  );
}
