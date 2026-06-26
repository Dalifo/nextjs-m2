"use client";

import { useActionState } from "react";
import { formatPrice } from "@/lib/format";
import {
  updateProductAction,
  type ProductUpdateState,
} from "../actions/product-actions";

type ProductEditFormProps = {
  product: {
    name: string;
    slug: string;
    shortDescription: string;
    description: string;
    priceCents: number;
    imageUrl: string;
  };
};

const initialState: ProductUpdateState = {};

export function ProductEditForm({ product }: ProductEditFormProps) {
  const [state, formAction, pending] = useActionState(
    updateProductAction,
    initialState,
  );

  return (
    <form action={formAction} className="grid gap-5">
      <input type="hidden" name="slug" value={product.slug} />

      {state.error ? (
        <p className="rounded-lg border border-red-900/50 bg-red-950/35 px-3 py-2 text-sm font-semibold text-red-100">
          {state.error}
        </p>
      ) : null}

      <div className="grid gap-2 text-sm text-slate-300">
        <span className="font-black uppercase tracking-[0.16em] text-[#d69b5f]">
          Slug non modifiable
        </span>
        <code className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-slate-200">
          {product.slug}
        </code>
      </div>

      <label className="grid gap-2 text-sm font-bold text-slate-200">
        Nom
        <input
          name="name"
          defaultValue={product.name}
          required
          minLength={2}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-base text-white outline-none transition focus:border-[#d69b5f] focus:ring-2 focus:ring-[#d69b5f]/20"
        />
        {state.fieldErrors?.name ? (
          <span className="text-xs font-semibold text-red-200">
            {state.fieldErrors.name[0]}
          </span>
        ) : null}
      </label>

      <label className="grid gap-2 text-sm font-bold text-slate-200">
        Resume court
        <textarea
          name="shortDescription"
          defaultValue={product.shortDescription}
          required
          minLength={10}
          rows={3}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-base text-white outline-none transition focus:border-[#d69b5f] focus:ring-2 focus:ring-[#d69b5f]/20"
        />
        {state.fieldErrors?.shortDescription ? (
          <span className="text-xs font-semibold text-red-200">
            {state.fieldErrors.shortDescription[0]}
          </span>
        ) : null}
      </label>

      <label className="grid gap-2 text-sm font-bold text-slate-200">
        Description
        <textarea
          name="description"
          defaultValue={product.description}
          required
          minLength={20}
          rows={6}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-base text-white outline-none transition focus:border-[#d69b5f] focus:ring-2 focus:ring-[#d69b5f]/20"
        />
        {state.fieldErrors?.description ? (
          <span className="text-xs font-semibold text-red-200">
            {state.fieldErrors.description[0]}
          </span>
        ) : null}
      </label>

      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-bold text-slate-200">
          Prix en euros
          <input
            name="price"
            type="number"
            step="0.01"
            min="0.01"
            defaultValue={(product.priceCents / 100).toFixed(2)}
            required
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-base text-white outline-none transition focus:border-[#d69b5f] focus:ring-2 focus:ring-[#d69b5f]/20"
          />
          <span className="text-xs text-slate-400">
            Valeur actuelle: {formatPrice(product.priceCents)}
          </span>
          {state.fieldErrors?.price ? (
            <span className="text-xs font-semibold text-red-200">
              {state.fieldErrors.price[0]}
            </span>
          ) : null}
        </label>

        <label className="grid gap-2 text-sm font-bold text-slate-200">
          Image
          <input
            name="imageUrl"
            defaultValue={product.imageUrl}
            required
            className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-base text-white outline-none transition focus:border-[#d69b5f] focus:ring-2 focus:ring-[#d69b5f]/20"
          />
          {state.fieldErrors?.imageUrl ? (
            <span className="text-xs font-semibold text-red-200">
              {state.fieldErrors.imageUrl[0]}
            </span>
          ) : null}
        </label>
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-[#d69b5f] px-5 py-3 text-sm font-black text-slate-950 transition hover:bg-[#efbd7a] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {pending ? "Enregistrement..." : "Enregistrer"}
        </button>
        <button
          type="submit"
          name="intent"
          value="test-error"
          disabled={pending}
          className="rounded-full border border-red-400/45 px-5 py-3 text-sm font-black text-red-100 transition hover:bg-red-950/60 disabled:cursor-not-allowed disabled:opacity-65"
        >
          Tester une erreur
        </button>
      </div>
    </form>
  );
}
