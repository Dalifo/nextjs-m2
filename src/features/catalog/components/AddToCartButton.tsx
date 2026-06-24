"use client";

import { useEffect, useState } from "react";
import type { CartProduct } from "../types";
import { useCart } from "@/features/cart/useCart";

type AddToCartButtonProps = {
  product: CartProduct;
};

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [hasAdded, setHasAdded] = useState(false);

  useEffect(() => {
    if (!hasAdded) {
      return;
    }

    const timeoutId = window.setTimeout(() => setHasAdded(false), 1000);

    return () => window.clearTimeout(timeoutId);
  }, [hasAdded]);

  return (
    <button
      type="button"
      onClick={() => {
        addItem(product);
        setHasAdded(true);
      }}
      className="rounded-full bg-[#b7652c] px-6 py-3 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#9f5527]"
    >
      {hasAdded ? "Ajouté au panier" : "Ajouter au panier"}
    </button>
  );
}
