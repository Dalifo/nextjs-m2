import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

export async function POST() {
  // En production, cet endpoint devrait etre protege.
  revalidateTag("sponsored-products", "max");

  return NextResponse.json({
    revalidated: true,
    tag: "sponsored-products",
  });
}
