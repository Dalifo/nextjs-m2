import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AddToCartButton } from "@/features/catalog/components/AddToCartButton";
import { ProductTabs } from "@/features/catalog/components/ProductTabs";
import { SimilarProducts } from "@/features/catalog/components/SimilarProducts";
import { SponsoredProducts } from "@/features/sponsored/components/SponsoredProducts";
import {
  getProductBadges,
  getProductUse,
} from "@/features/catalog/productPresentation";
import {
  getProductBySlug,
  getProductStaticParams,
} from "@/features/catalog/queries";
import { getDictionary } from "@/i18n/get-dictionary";
import { getLocale } from "@/i18n/get-locale";
import { formatPrice } from "@/lib/format";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tab?: string | string[] }>;
};

function getActiveTab(tab: string | string[] | undefined) {
  const value = Array.isArray(tab) ? tab[0] : tab;

  return value === "specifications" ? "specifications" : "description";
}

function truncateDescription(value: string, maxLength = 155) {
  if (value.length <= maxLength) {
    return value;
  }

  return `${value.slice(0, maxLength - 1).trim()}...`;
}

export async function generateStaticParams() {
  return getProductStaticParams();
}

export async function generateMetadata({
  params,
}: Pick<ProductPageProps, "params">): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Produit introuvable",
      description: "Ce produit Summit Supply est introuvable.",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const description = truncateDescription(
    product.shortDescription || product.description,
  );

  return {
    title: product.name,
    description,
    keywords: ["outdoor", "trekking", "bivouac", product.name],
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: product.name,
      description,
      type: "website",
      images: product.imageUrl ? [product.imageUrl] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
  searchParams,
}: ProductPageProps) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const [product, locale] = await Promise.all([
    getProductBySlug(slug),
    getLocale(),
  ]);

  if (!product) {
    notFound();
  }

  const dictionary = getDictionary(locale);
  const activeTab = getActiveTab(query.tab);
  const badges = getProductBadges(product.slug);

  return (
    <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-7 sm:py-10">
      <section className="grid gap-6 lg:grid-cols-[1.05fr_0.72fr] lg:items-start">
        <div className="topo-surface overflow-hidden rounded-[1.5rem] border border-stone-300/80 bg-[#f8f3e8] p-5 shadow-sm">
          <Image
            src={product.imageUrl}
            alt={product.name}
            width={960}
            height={720}
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="aspect-[4/3] w-full object-contain drop-shadow-[0_20px_28px_rgba(15,23,42,0.14)]"
          />
        </div>
        <div className="grid gap-5 rounded-[1.5rem] border border-stone-300/80 bg-[#fffaf0] p-5 shadow-sm lg:sticky lg:top-24">
          <div className="grid gap-3">
            <div className="flex flex-wrap gap-2">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-emerald-900/15 bg-emerald-950/5 px-3 py-1 text-[11px] font-black uppercase tracking-[0.15em] text-emerald-900"
                >
                  {badge}
                </span>
              ))}
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-emerald-800">
              {dictionary.product.sheet}
            </p>
            <h1 className="text-3xl font-black text-slate-950 sm:text-4xl">
              {product.name}
            </h1>
            <p className="text-base leading-7 text-slate-600">
              {product.shortDescription}
            </p>
          </div>
          <p className="text-3xl font-black text-emerald-950">
            {formatPrice(product.priceCents)}
          </p>
          <AddToCartButton
            product={{
              id: product.id,
              name: product.name,
              priceCents: product.priceCents,
            }}
            labels={{
              add: dictionary.product.addToCart,
              adding: dictionary.product.adding,
            }}
          />
          <div className="rounded-xl border border-[#b7652c]/25 bg-[#fff6e6] px-4 py-4">
            <p className="text-xs font-black uppercase tracking-[0.16em] text-[#8b4a24]">
              {dictionary.product.fieldUse}
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-700">
              {getProductUse(product.slug)}
            </p>
          </div>
          <dl className="grid grid-cols-3 gap-2 border-t border-stone-200 pt-4 text-center">
            {dictionary.product.assets.map((value) => (
              <div key={value} className="rounded-lg bg-stone-100/80 px-2 py-2">
                <dt className="sr-only">Atout</dt>
                <dd className="text-[11px] font-black uppercase tracking-[0.14em] text-slate-600">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      <ProductTabs
        slug={product.slug}
        activeTab={activeTab}
        description={product.description}
        specifications={product.specifications}
      />
      <SimilarProducts slug={product.slug} />
      <SponsoredProducts title={dictionary.product.sponsoredTitle} />
    </div>
  );
}
