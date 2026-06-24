export type ProductListItem = {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  priceCents: number;
  imageUrl: string;
};

export type ProductDetail = ProductListItem & {
  description: string;
  specifications: string;
};

export type CartProduct = {
  id: string;
  name: string;
  priceCents: number;
};
