import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocale } from "@/i18n/get-locale";

export const metadata: Metadata = {
  title: "Inscription",
  description: "Creation de compte Summit Supply.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function RegisterPage() {
  const [session, locale] = await Promise.all([auth(), getLocale()]);
  const dictionary = getDictionary(locale);

  if (session?.user) {
    redirect("/");
  }

  return (
    <div className="mx-auto grid w-full max-w-md gap-6 px-4 py-10">
      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
          {dictionary.auth.registerEyebrow}
        </p>
        <h1 className="text-3xl font-black text-slate-950">
          {dictionary.auth.registerTitle}
        </h1>
        <p className="text-sm leading-6 text-slate-600">
          {dictionary.auth.registerDescription}
        </p>
      </div>
      <section className="rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm">
        <RegisterForm
          labels={{
            name: dictionary.auth.name,
            email: dictionary.auth.email,
            password: dictionary.auth.password,
            createAccount: dictionary.auth.createAccount,
            creatingAccount: dictionary.auth.creatingAccount,
            hasAccount: dictionary.auth.hasAccount,
            login: dictionary.nav.login,
          }}
        />
      </section>
    </div>
  );
}
