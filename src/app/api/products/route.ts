import { NextResponse } from "next/server";
import { getProducts } from "@/features/catalog/queries";

export async function GET() {
  try {
    const products = await getProducts();

    return NextResponse.json({ products });
  } catch {
    return NextResponse.json(
      { error: "Unable to load products" },
      { status: 500 },
    );
  }
}
