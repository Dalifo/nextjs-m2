import { notFound } from "next/navigation";
import { ProductRenderingDemo } from "@/features/rendering/components/ProductRenderingDemo";
import { getProductBySlugMeasured } from "@/features/catalog/queries";

export const dynamic = "force-dynamic";

type DynamicProductPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function DynamicProductPage({
  params,
}: DynamicProductPageProps) {
  const { slug } = await params;
  const { product, durationMs } = await getProductBySlugMeasured(slug, {
    cached: false,
  });

  if (!product) {
    notFound();
  }

  return (
    <ProductRenderingDemo
      mode="Dynamic Rendering"
      product={product}
      durationMs={durationMs}
      badge="A chaque requete"
      explanation="Cette variante force un rendu serveur a chaque requete. Elle est utile pour les donnees strictement request-specific, avec un cout serveur plus eleve."
    />
  );
}
