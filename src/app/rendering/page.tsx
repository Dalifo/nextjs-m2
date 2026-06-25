import Link from "next/link";
import { getProductList } from "@/features/catalog/queries";

const demoSlug = "tente-ultralight-1-place";

export default async function RenderingPage() {
  const products = await getProductList();
  const product = products.find((item) => item.slug === demoSlug) ?? products[0];

  const links = [
    {
      href: `/rendering/static/products/${product.slug}`,
      title: "Static Rendering",
      text: "Page generee au build avec generateStaticParams.",
    },
    {
      href: `/rendering/isr/products/${product.slug}`,
      title: "ISR",
      text: "Page servie depuis le cache puis regeneree toutes les 60 secondes.",
    },
    {
      href: `/rendering/dynamic/products/${product.slug}`,
      title: "Dynamic Rendering",
      text: "Page rendue a chaque requete avec un cout serveur plus eleve.",
    },
  ];

  return (
    <main className="mx-auto grid min-h-screen w-full max-w-6xl gap-8 bg-[#f5f1e8] px-4 py-8 text-slate-950 sm:py-12">
      <section className="grid gap-3">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-emerald-800">
          Jour 2
        </p>
        <h1 className="text-4xl font-black">Comparaison des strategies de rendu</h1>
        <p className="max-w-3xl text-base leading-7 text-slate-600">
          Ces pages utilisent le meme produit pour comparer le rendu statique,
          l&apos;ISR et le rendu dynamique sans modifier la fiche produit Jour 1.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className="grid gap-3 rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-950/20"
          >
            <h2 className="text-xl font-black">{link.title}</h2>
            <p className="text-sm leading-6 text-slate-600">{link.text}</p>
            <span className="text-sm font-black text-emerald-900">
              Ouvrir {product.name}
            </span>
          </Link>
        ))}
      </section>

      <section className="grid gap-3 rounded-xl border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm">
        <h2 className="text-2xl font-black">Comment mesurer</h2>
        <ul className="grid gap-2 text-sm leading-6 text-slate-700">
          <li>Ouvrir l&apos;onglet Network du navigateur.</li>
          <li>Regarder la colonne TTFB sur chaque route.</li>
          <li>Comparer la premiere requete avec un refresh.</li>
          <li>
            Tester en production locale avec <code>pnpm build</code> puis{" "}
            <code>pnpm start</code>.
          </li>
        </ul>
      </section>
    </main>
  );
}
