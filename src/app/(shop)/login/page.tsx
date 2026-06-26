import { redirect } from "next/navigation";
import { Suspense } from "react";
import { auth } from "@/auth";
import { LoginForm } from "@/features/auth/components/LoginForm";

export default async function LoginPage() {
  const session = await auth();

  if (session?.user) {
    redirect("/");
  }

  return (
    <div className="mx-auto grid w-full max-w-md gap-6 px-4 py-10">
      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
          Espace Summit
        </p>
        <h1 className="text-3xl font-black text-slate-950">Connexion</h1>
        <p className="text-sm leading-6 text-slate-600">
          Accedez aux fonctions reservees aux comptes Summit Supply.
        </p>
      </div>
      <section className="rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm">
        <Suspense
          fallback={
            <div className="h-64 rounded-lg bg-stone-100/80" aria-hidden />
          }
        >
          <LoginForm />
        </Suspense>
      </section>
    </div>
  );
}
