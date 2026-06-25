import { cookies } from "next/headers";
import { formatPrice } from "@/lib/format";
import { CART_COOKIE_NAME, getCartSummary } from "../queries";

export async function CartSummaryServer() {
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(CART_COOKIE_NAME)?.value;
  const { itemCount, totalCents } = await getCartSummary(sessionId);

  return (
    <div className="inline-flex max-w-[48vw] items-center gap-2 rounded-full border border-emerald-950/15 bg-[#fffaf0] px-2.5 py-1.5 text-sm text-slate-700 shadow-sm sm:max-w-none sm:gap-3">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-950 text-xs font-black text-white">
        {itemCount}
      </span>
      <span className="font-black text-emerald-950">Panier</span>
      <span className="hidden text-slate-500 md:inline">articles</span>
      <span className="hidden max-w-24 truncate font-black text-slate-950 sm:inline">
        {formatPrice(totalCents)}
      </span>
    </div>
  );
}
