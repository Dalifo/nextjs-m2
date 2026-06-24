"use client";

import { formatPrice } from "@/lib/format";
import { useCart } from "./useCart";

export function CartSummary() {
  const { itemCount, totalCents } = useCart();

  return (
    <div className="inline-flex w-fit items-center gap-3 rounded-full border border-emerald-950/15 bg-[#fffaf0] px-3 py-2 text-sm text-slate-700 shadow-sm">
      <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-950 text-xs font-black text-white">
        {itemCount}
      </span>
      <span className="font-bold text-emerald-950">Panier</span>
      <span className="hidden text-slate-500 sm:inline">articles</span>
      <span className="font-black text-slate-950">
        {formatPrice(totalCents)}
      </span>
    </div>
  );
}
