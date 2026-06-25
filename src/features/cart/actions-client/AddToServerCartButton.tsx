"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

type AddToServerCartButtonProps = {
  productId: string;
};

export function AddToServerCartButton({
  productId,
}: AddToServerCartButtonProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  async function addToCart() {
    setError(null);

    const response = await fetch("/api/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId }),
    });

    if (!response.ok) {
      setError("Ajout impossible");
      return;
    }

    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <div className="grid w-fit gap-2">
      <button
        type="button"
        onClick={addToCart}
        disabled={isPending}
        className="rounded-full bg-[#b7652c] px-6 py-3 text-sm font-black text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#9f5527] disabled:cursor-wait disabled:opacity-70"
      >
        {isPending ? "Ajout..." : "Ajouter au panier"}
      </button>
      {error ? (
        <p className="text-xs font-bold text-red-700" role="status">
          {error}
        </p>
      ) : null}
    </div>
  );
}
