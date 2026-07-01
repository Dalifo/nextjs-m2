import type { CartProduct } from "../types";
import { AddToServerCartButton } from "@/features/cart/actions-client/AddToServerCartButton";

type AddToCartButtonProps = {
  product: CartProduct;
  labels?: {
    add: string;
    adding: string;
  };
};

export function AddToCartButton({ product, labels }: AddToCartButtonProps) {
  return <AddToServerCartButton productId={product.id} labels={labels} />;
}
