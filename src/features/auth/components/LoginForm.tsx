"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { loginAction, type AuthActionState } from "../actions";

const initialState: AuthActionState = {};

type LoginFormLabels = {
  email: string;
  password: string;
  signIn: string;
  signingIn: string;
  noAccount: string;
  register: string;
};

type LoginFormProps = {
  labels?: LoginFormLabels;
};

const defaultLabels: LoginFormLabels = {
  email: "Email",
  password: "Mot de passe",
  signIn: "Connexion",
  signingIn: "Connexion...",
  noAccount: "Pas encore de compte ?",
  register: "Inscription",
};

export function LoginForm({ labels = defaultLabels }: LoginFormProps) {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? "/";
  const [state, formAction, pending] = useActionState(
    loginAction,
    initialState,
  );

  return (
    <form action={formAction} className="grid gap-5">
      <input type="hidden" name="callbackUrl" value={callbackUrl} />

      {state.error ? (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-800">
          {state.error}
        </p>
      ) : null}

      <label className="grid gap-2 text-sm font-bold text-slate-700">
        {labels.email}
        <input
          name="email"
          type="email"
          autoComplete="email"
          required
          className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-slate-950 outline-none transition focus:border-emerald-900 focus:ring-2 focus:ring-emerald-900/15"
        />
        {state.fieldErrors?.email ? (
          <span className="text-xs font-semibold text-red-700">
            {state.fieldErrors.email[0]}
          </span>
        ) : null}
      </label>

      <label className="grid gap-2 text-sm font-bold text-slate-700">
        {labels.password}
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          minLength={8}
          className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-base text-slate-950 outline-none transition focus:border-emerald-900 focus:ring-2 focus:ring-emerald-900/15"
        />
        {state.fieldErrors?.password ? (
          <span className="text-xs font-semibold text-red-700">
            {state.fieldErrors.password[0]}
          </span>
        ) : null}
      </label>

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-emerald-950 px-5 py-3 text-sm font-black text-white shadow-sm transition hover:bg-slate-950 disabled:cursor-not-allowed disabled:opacity-65"
      >
        {pending ? labels.signingIn : labels.signIn}
      </button>

      <p className="text-sm text-slate-600">
        {labels.noAccount}{" "}
        <Link href="/register" className="font-black text-emerald-950">
          {labels.register}
        </Link>
      </p>
    </form>
  );
}
