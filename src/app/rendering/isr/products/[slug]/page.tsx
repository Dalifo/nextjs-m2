import { notFound } from "next/navigation";
import { ProductRenderingDemo } from "@/features/rendering/components/ProductRenderingDemo";
import {
  getProductBySlugMeasured,
  getProductStaticParams,
} from "@/features/catalog/queries";

export const revalidate = 60;

type IsrProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getProductStaticParams();
}

export default async function IsrProductPage({ params }: IsrProductPageProps) {
  const { slug } = await params;
  const { product, durationMs } = await getProductBySlugMeasured(slug);

  if (!product) {
    notFound();
  }

  return (
    <ProductRenderingDemo
      mode="ISR"
      product={product}
      durationMs={durationMs}
      badge="Revalidate : 60 secondes"
      explanation="Cette page peut etre servie depuis le cache puis regeneree en arriere-plan apres 60 secondes."
    />
  );
}
