"use client";

import { createContext, useMemo, useState } from "react";
import type { CartProduct } from "@/features/catalog/types";

type CartItem = CartProduct & {
  quantity: number;
};

type CartContextValue = {
  items: CartItem[];
  itemCount: number;
  totalCents: number;
  addItem: (product: CartProduct) => void;
  decreaseItem: (productId: string) => void;
};

export const CartContext = createContext<CartContextValue | null>(null);

type CartProviderProps = {
  children: React.ReactNode;
};

export function CartProvider({ children }: CartProviderProps) {
  const [items, setItems] = useState<CartItem[]>([]);

  const value = useMemo<CartContextValue>(() => {
    const itemCount = items.reduce((total, item) => total + item.quantity, 0);
    const totalCents = items.reduce(
      (total, item) => total + item.priceCents * item.quantity,
      0,
    );

    return {
      items,
      itemCount,
      totalCents,
      addItem(product) {
        setItems((currentItems) => {
          const existingItem = currentItems.find(
            (item) => item.id === product.id,
          );

          if (!existingItem) {
            return [...currentItems, { ...product, quantity: 1 }];
          }

          return currentItems.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item,
          );
        });
      },
      decreaseItem(productId) {
        setItems((currentItems) =>
          currentItems.flatMap((item) => {
            if (item.id !== productId) {
              return [item];
            }

            if (item.quantity <= 1) {
              return [];
            }

            return [{ ...item, quantity: item.quantity - 1 }];
          }),
        );
      },
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
