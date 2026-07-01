import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { auth } from "@/auth";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocale } from "@/i18n/get-locale";

export const metadata: Metadata = {
  title: "Connexion",
  description: "Connexion a l'espace Summit Supply.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function LoginPage() {
  const [session, locale] = await Promise.all([auth(), getLocale()]);
  const dictionary = getDictionary(locale);

  if (session?.user) {
    redirect("/");
  }

  return (
    <div className="mx-auto grid w-full max-w-md gap-6 px-4 py-10">
      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
          {dictionary.auth.loginEyebrow}
        </p>
        <h1 className="text-3xl font-black text-slate-950">
          {dictionary.auth.loginTitle}
        </h1>
        <p className="text-sm leading-6 text-slate-600">
          {dictionary.auth.loginDescription}
        </p>
      </div>
      <section className="rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm">
        <Suspense
          fallback={
            <div className="h-64 rounded-lg bg-stone-100/80" aria-hidden />
          }
        >
          <LoginForm
            labels={{
              email: dictionary.auth.email,
              password: dictionary.auth.password,
              signIn: dictionary.auth.signIn,
              signingIn: dictionary.auth.signingIn,
              noAccount: dictionary.auth.noAccount,
              register: dictionary.nav.register,
            }}
          />
        </Suspense>
      </section>
    </div>
  );
}
