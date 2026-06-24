"use client";

import { formatPrice } from "@/lib/format";
import { useCart } from "./useCart";

export function CartSummary() {
  const { itemCount, totalCents } = useCart();

  return (
    <div className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-700">
      <span className="font-medium text-emerald-700">Panier</span>
      <span>{itemCount} article(s)</span>
      <span className="font-semibold text-zinc-950">
        {formatPrice(totalCents)}
      </span>
    </div>
  );
}
