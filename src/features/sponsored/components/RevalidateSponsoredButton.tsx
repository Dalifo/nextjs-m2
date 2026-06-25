"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

export function RevalidateSponsoredButton() {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);

  async function revalidate() {
    setMessage(null);

    const response = await fetch("/api/revalidate/sponsored", {
      method: "POST",
    });

    setMessage(response.ok ? "Cache invalide" : "Echec revalidation");

    if (response.ok) {
      startTransition(() => {
        router.refresh();
      });
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={revalidate}
        disabled={isPending}
        className="rounded-full border border-emerald-950/20 px-3.5 py-2 text-sm font-black text-emerald-950 transition hover:bg-emerald-950 hover:text-white disabled:cursor-wait disabled:opacity-70"
      >
        Actualiser
      </button>
      {message ? (
        <span className="text-xs font-bold text-slate-500" role="status">
          {message}
        </span>
      ) : null}
    </div>
  );
}
