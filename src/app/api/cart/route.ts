import { randomUUID } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { addProductToCart, CART_COOKIE_NAME } from "@/features/cart/queries";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const productId =
    typeof body === "object" &&
    body !== null &&
    "productId" in body &&
    typeof body.productId === "string"
      ? body.productId
      : null;

  if (!productId) {
    return NextResponse.json({ error: "Missing productId" }, { status: 400 });
  }

  const sessionId = request.cookies.get(CART_COOKIE_NAME)?.value ?? randomUUID();
  const result = await addProductToCart({ sessionId, productId });

  if (!result.ok) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }

  const response = NextResponse.json(
    { ok: true },
    {
      headers: {
        "Cache-Control": "no-store",
      },
    },
  );

  response.cookies.set(CART_COOKIE_NAME, sessionId, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return response;
}
