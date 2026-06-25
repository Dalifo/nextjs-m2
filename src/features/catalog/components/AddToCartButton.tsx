"use client";

import type { CartProduct } from "../types";
import { useCart } from "@/features/cart/useCart";

type AddToCartButtonProps = {
  product: CartProduct;
};

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem, decreaseItem, items } = useCart();
  const quantity =
    items.find((item) => item.id === product.id)?.quantity ?? 0;

  if (quantity > 0) {
    return (
      <div className="inline-flex w-fit items-center overflow-hidden rounded-full border border-[#b7652c]/35 bg-white text-sm font-black text-emerald-950 shadow-sm">
        <button
          type="button"
          onClick={() => decreaseItem(product.id)}
          aria-label="Retirer un article du panier"
          className="grid h-12 w-12 place-items-center bg-[#fff6e6] text-lg transition hover:bg-[#f1dfbf]"
        >
          -
        </button>
        <span className="min-w-14 px-4 text-center" aria-live="polite">
          {quantity}
        </span>
        <button
          type="button"
          onClick={() => addItem(product)}
          aria-label="Ajouter un article au panier"
          className="grid h-12 w-12 place-items-center bg-[#b7652c] text-lg text-white transition hover:bg-[#9f5527]"
        >
          +
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => addItem(product)}
      className="rounded-full bg-[#b7652c] px-6 py-3 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#9f5527]"
    >
      Ajouter au panier
    </button>
  );
}
