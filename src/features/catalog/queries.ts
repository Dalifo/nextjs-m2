import { prisma } from "@/lib/prisma";

export function getProducts() {
  return prisma.product.findMany({
    orderBy: { createdAt: "asc" },
  });
}

export function getProductBySlug(slug: string) {
  return prisma.product.findUnique({
    where: { slug },
  });
}
