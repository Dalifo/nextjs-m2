"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export type ProductUpdateState = {
  error?: string;
  fieldErrors?: {
    name?: string[];
    shortDescription?: string[];
    description?: string[];
    price?: string[];
    imageUrl?: string[];
  };
};

const productUpdateSchema = z.object({
  slug: z.string().min(1),
  intent: z.string().optional(),
  name: z.string().trim().min(2, "Le nom doit contenir au moins 2 caracteres."),
  shortDescription: z
    .string()
    .trim()
    .min(10, "Le resume doit contenir au moins 10 caracteres."),
  description: z
    .string()
    .trim()
    .min(20, "La description doit contenir au moins 20 caracteres."),
  imageUrl: z.string().trim().min(1, "L'image est requise."),
  price: z.coerce
    .number({
      error: "Saisissez un prix valide.",
    })
    .positive("Le prix doit etre positif."),
});

function getFormString(formData: FormData, key: string) {
  const value = formData.get(key);

  return typeof value === "string" ? value : "";
}

export async function updateProductAction(
  _previousState: ProductUpdateState,
  formData: FormData,
): Promise<ProductUpdateState> {
  const session = await auth();

  if (session?.user?.role !== "ADMIN") {
    return {
      error: "Vous n'avez pas les droits necessaires.",
    };
  }

  const parsed = productUpdateSchema.safeParse({
    slug: getFormString(formData, "slug"),
    intent: getFormString(formData, "intent"),
    name: getFormString(formData, "name"),
    shortDescription: getFormString(formData, "shortDescription"),
    description: getFormString(formData, "description"),
    imageUrl: getFormString(formData, "imageUrl"),
    price: getFormString(formData, "price"),
  });

  if (!parsed.success) {
    return {
      error: "Verifiez les champs du formulaire.",
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  if (parsed.data.intent === "test-error") {
    return {
      error: "Erreur de test declenchee volontairement.",
    };
  }

  const product = await prisma.product.findUnique({
    where: { slug: parsed.data.slug },
    select: { id: true, slug: true },
  });

  if (!product) {
    return {
      error: "Le produit est introuvable.",
    };
  }

  const priceCents = Math.round(parsed.data.price * 100);

  await prisma.product.update({
    where: { id: product.id },
    data: {
      name: parsed.data.name,
      shortDescription: parsed.data.shortDescription,
      description: parsed.data.description,
      imageUrl: parsed.data.imageUrl,
      priceCents,
    },
    select: { id: true },
  });

  revalidatePath("/");
  revalidatePath("/admin/products");
  revalidatePath("/admin/products/edit");
  revalidatePath(`/admin/products/${product.slug}/edit`);
  revalidatePath(`/products/${product.slug}`);
  revalidateTag("products", "max");

  redirect(`/products/${product.slug}`);
}
