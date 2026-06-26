import { redirect } from "next/navigation";
import { auth } from "@/auth";
import { RegisterForm } from "@/features/auth/components/RegisterForm";

export default async function RegisterPage() {
  const session = await auth();

  if (session?.user) {
    redirect("/");
  }

  return (
    <div className="mx-auto grid w-full max-w-md gap-6 px-4 py-10">
      <div className="grid gap-2">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
          Nouveau compte
        </p>
        <h1 className="text-3xl font-black text-slate-950">Inscription</h1>
        <p className="text-sm leading-6 text-slate-600">
          Creez un compte utilisateur pour tester le flux auth du Jour 3.
        </p>
      </div>
      <section className="rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm">
        <RegisterForm />
      </section>
    </div>
  );
}
