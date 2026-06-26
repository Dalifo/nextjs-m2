import { cookies } from "next/headers";
import {
  AB_PREFETCH_COOKIE,
  isAbPrefetchVariant,
} from "@/features/auth/constants";
import type { ProductListItem } from "../types";
import { ProductCard } from "./ProductCard";

type ProductGridProps = {
  products: ProductListItem[];
};

function getPrefetchVariant(value: string | undefined) {
  return isAbPrefetchVariant(value) ? value : "A";
}

export async function ProductGrid({ products }: ProductGridProps) {
  const cookieStore = await cookies();
  const abVariant = getPrefetchVariant(
    cookieStore.get(AB_PREFETCH_COOKIE)?.value,
  );

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} abVariant={abVariant} />
      ))}
    </div>
  );
}
