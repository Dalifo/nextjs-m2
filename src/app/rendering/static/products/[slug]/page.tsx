import { notFound } from "next/navigation";
import { ProductRenderingDemo } from "@/features/rendering/components/ProductRenderingDemo";
import {
  getProductBySlugMeasured,
  getProductStaticParams,
} from "@/features/catalog/queries";

type StaticProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getProductStaticParams();
}

export default async function StaticProductPage({
  params,
}: StaticProductPageProps) {
  const { slug } = await params;
  const { product, durationMs } = await getProductBySlugMeasured(slug);

  if (!product) {
    notFound();
  }

  return (
    <ProductRenderingDemo
      mode="Static Rendering"
      product={product}
      durationMs={durationMs}
      badge="Build time"
      explanation="Cette variante evite searchParams et pregenere les slugs avec generateStaticParams. En production, le HTML peut etre servi depuis le build."
    />
  );
}
