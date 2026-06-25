import { fetchSponsoredProducts } from "./graphql";

export function getSponsoredProductsForceCache() {
  return fetchSponsoredProducts({
    cache: "force-cache",
    next: { tags: ["sponsored-products"] },
  });
}

export function getSponsoredProductsNoStore() {
  return fetchSponsoredProducts({
    cache: "no-store",
  });
}

export function getSponsoredProductsRevalidate() {
  return fetchSponsoredProducts({
    next: {
      revalidate: 3600,
      tags: ["sponsored-products"],
    },
  });
}

export async function getSponsoredProductById(id: string) {
  const result = await getSponsoredProductsRevalidate();

  return {
    ...result,
    product: result.products.find((product) => product.id === id) ?? null,
  };
}
