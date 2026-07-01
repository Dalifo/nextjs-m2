"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type ShopNavigationProps = {
  isAdmin: boolean;
  labels?: {
    shop: string;
    admin: string;
  };
};

const baseLinkClass = "transition hover:text-emerald-900";
const activeLinkClass = "text-emerald-950";

function getLinkClass(isActive: boolean) {
  return `${baseLinkClass} ${isActive ? activeLinkClass : ""}`;
}

export function ShopNavigation({ isAdmin, labels }: ShopNavigationProps) {
  const pathname = usePathname();
  const navigationLabels = labels ?? { shop: "Boutique", admin: "Admin" };

  return (
    <nav className="hidden items-center gap-4 text-sm font-bold text-slate-600 sm:flex">
      <Link href="/" className={getLinkClass(pathname === "/")}>
        {navigationLabels.shop}
      </Link>
      {isAdmin ? (
        <Link
          href="/admin/products/edit"
          className={getLinkClass(pathname.startsWith("/admin"))}
        >
          {navigationLabels.admin}
        </Link>
      ) : null}
    </nav>
  );
}
