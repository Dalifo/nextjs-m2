import { prisma } from "@/lib/prisma";

export const CART_COOKIE_NAME = "summit_cart_id";

export type ServerCartSummary = {
  itemCount: number;
  totalCents: number;
};

export async function getCartSummary(sessionId: string | undefined) {
  if (!sessionId) {
    return { itemCount: 0, totalCents: 0 } satisfies ServerCartSummary;
  }

  const cart = await prisma.cart.findUnique({
    where: { sessionId },
    select: {
      items: {
        select: {
          quantity: true,
          product: {
            select: {
              priceCents: true,
            },
          },
        },
      },
    },
  });

  if (!cart) {
    return { itemCount: 0, totalCents: 0 } satisfies ServerCartSummary;
  }

  return cart.items.reduce<ServerCartSummary>(
    (summary, item) => ({
      itemCount: summary.itemCount + item.quantity,
      totalCents: summary.totalCents + item.quantity * item.product.priceCents,
    }),
    { itemCount: 0, totalCents: 0 },
  );
}

export async function addProductToCart({
  sessionId,
  productId,
}: {
  sessionId: string;
  productId: string;
}) {
  const product = await prisma.product.findUnique({
    where: { id: productId },
    select: { id: true },
  });

  if (!product) {
    return { ok: false as const, reason: "PRODUCT_NOT_FOUND" };
  }

  const cart = await prisma.cart.upsert({
    where: { sessionId },
    create: { sessionId },
    update: {},
    select: { id: true },
  });

  await prisma.cartItem.upsert({
    where: {
      cartId_productId: {
        cartId: cart.id,
        productId,
      },
    },
    create: {
      cartId: cart.id,
      productId,
      quantity: 1,
    },
    update: {
      quantity: {
        increment: 1,
      },
    },
  });

  return { ok: true as const };
}
