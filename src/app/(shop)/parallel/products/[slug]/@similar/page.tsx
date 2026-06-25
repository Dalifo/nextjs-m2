import { SimilarProducts } from "@/features/catalog/components/SimilarProducts";

type SimilarSlotProps = {
  params: Promise<{ slug: string }>;
};

export default async function SimilarSlot({ params }: SimilarSlotProps) {
  const { slug } = await params;

  return <SimilarProducts slug={slug} title="Slot @similar" />;
}
