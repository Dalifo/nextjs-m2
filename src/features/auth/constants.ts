export const ADMIN_EDIT_INDEX_PATH = "/admin/products/edit";
export const ADMIN_PRODUCTS_PATH = "/admin/products";
export const AB_PREFETCH_COOKIE = "summit_ab_prefetch";

export type AbPrefetchVariant = "A" | "B";

export function isAbPrefetchVariant(
  value: string | undefined | null,
): value is AbPrefetchVariant {
  return value === "A" || value === "B";
}
