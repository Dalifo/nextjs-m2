import { prisma } from "@/lib/prisma";
import { unstable_cache } from "next/cache";

const productListSelect = {
  id: true,
  name: true,
  slug: true,
  shortDescription: true,
  priceCents: true,
  imageUrl: true,
} as const;

const productDetailSelect = {
  ...productListSelect,
  description: true,
  specifications: true,
} as const;

const adminProductSelect = {
  id: true,
  name: true,
  slug: true,
  priceCents: true,
  createdAt: true,
} as const;

export const getProducts = unstable_cache(
  async () =>
    prisma.product.findMany({
      orderBy: { createdAt: "asc" },
      select: productDetailSelect,
    }),
  ["summit-supply-products"],
  { revalidate: 300, tags: ["products"] },
);

export const getProductList = unstable_cache(
  async () =>
    prisma.product.findMany({
      orderBy: { createdAt: "asc" },
      select: productListSelect,
    }),
  ["summit-supply-product-list"],
  { revalidate: 300, tags: ["products"] },
);

export const getAdminProducts = unstable_cache(
  async () =>
    prisma.product.findMany({
      orderBy: { createdAt: "asc" },
      select: adminProductSelect,
    }),
  ["summit-supply-admin-products"],
  { revalidate: 300, tags: ["products"] },
);

export const getProductSlugs = unstable_cache(
  async () =>
    prisma.product.findMany({
      orderBy: { createdAt: "asc" },
      select: { slug: true },
    }),
  ["summit-supply-product-slugs"],
  { revalidate: 300, tags: ["products"] },
);

const getCachedProductBySlug = unstable_cache(
  async (slug: string) =>
    prisma.product.findUnique({
      where: { slug },
      select: productDetailSelect,
    }),
  ["summit-supply-product-detail"],
  { revalidate: 300, tags: ["products"] },
);

export function getProductBySlug(slug: string) {
  return getCachedProductBySlug(slug);
}

export async function getProductBySlugUncached(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    select: productDetailSelect,
  });
}

export async function getProductForEdit(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
    select: productDetailSelect,
  });
}

export async function getProductBySlugMeasured(
  slug: string,
  options: { cached?: boolean } = {},
) {
  const start = performance.now();
  const product =
    options.cached === false
      ? await getProductBySlugUncached(slug)
      : await getProductBySlug(slug);
  const durationMs = performance.now() - start;

  return { product, durationMs };
}

export async function getSimilarProducts(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    select: {
      similarProducts: {
        orderBy: { createdAt: "asc" },
        take: 3,
        select: {
          similarProduct: {
            select: productListSelect,
          },
        },
      },
    },
  });

  return (
    product?.similarProducts.map((relation) => relation.similarProduct) ?? []
  );
}

export async function getProductStaticParams() {
  const products = await getProductSlugs();

  return products.map((product) => ({
    slug: product.slug,
  }));
}
