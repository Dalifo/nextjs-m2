import type { CartProduct } from "../types";
import { AddToServerCartButton } from "@/features/cart/actions-client/AddToServerCartButton";

type AddToCartButtonProps = {
  product: CartProduct;
};

export function AddToCartButton({ product }: AddToCartButtonProps) {
  return <AddToServerCartButton productId={product.id} />;
}
