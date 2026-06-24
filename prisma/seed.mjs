import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

const products = [
  {
    name: "Supa Mug Ceramic",
    slug: "supa-mug-ceramic",
    shortDescription: "Un mug robuste pour accompagner les sessions de code.",
    description:
      "Le Supa Mug Ceramic garde votre boisson a portee de main pendant les longues journees de formation. Sa finition mate facilite la prise en main et son format reste confortable sur un bureau charge.",
    specifications:
      "Contenance 350 ml\nCeramique emaillee\nCompatible lave-vaisselle\nColoris blanc et vert",
    priceCents: 1890,
    imageUrl: "/products/supa-mug.svg",
  },
  {
    name: "Notebook App Router",
    slug: "notebook-app-router",
    shortDescription: "Carnet de notes pointille pour schemas et routes.",
    description:
      "Un carnet simple pour dessiner des arborescences App Router, noter les props serveur et suivre les decisions de conception pendant le TP.",
    specifications:
      "96 pages pointillees\nPapier 100 g/m2\nCouverture rigide\nFormat A5",
    priceCents: 1290,
    imageUrl: "/products/notebook.svg",
  },
  {
    name: "Sticker Pack RSC",
    slug: "sticker-pack-rsc",
    shortDescription: "Six stickers pour decorer ordinateur et carnet.",
    description:
      "Un lot de stickers autour des bases Next.js: App Router, RSC, Prisma, SQLite, next/image et Tailwind CSS.",
    specifications:
      "6 stickers vinyle\nFinition mate\nResistant aux rayures\nDiametre moyen 55 mm",
    priceCents: 790,
    imageUrl: "/products/stickers.svg",
  },
  {
    name: "Desk Mat Prisma",
    slug: "desk-mat-prisma",
    shortDescription: "Tapis de bureau large avec surface textile douce.",
    description:
      "Le Desk Mat Prisma offre une surface confortable pour clavier, souris et carnet. Son dessous antiderapant reste stable pendant les exercices.",
    specifications:
      "Dimensions 800 x 300 mm\nBase caoutchouc\nSurface textile\nBords cousus",
    priceCents: 3490,
    imageUrl: "/products/desk-mat.svg",
  },
  {
    name: "Supa Tote Bag",
    slug: "supa-tote-bag",
    shortDescription: "Sac en coton pour transporter ordinateur et supports.",
    description:
      "Un tote bag epais et reutilisable, pense pour transporter les supports de cours, un chargeur et quelques accessoires de bureau.",
    specifications:
      "Coton 280 g/m2\nAnses longues\nPoche interieure\nImpression une couleur",
    priceCents: 1590,
    imageUrl: "/products/tote-bag.svg",
  },
  {
    name: "Keyboard Shortcut Cards",
    slug: "keyboard-shortcut-cards",
    shortDescription: "Cartes memo pour raccourcis et commandes utiles.",
    description:
      "Un petit jeu de cartes pour garder sous les yeux les commandes pnpm, Prisma et les conventions de fichiers Next.js vues en Jour 1.",
    specifications:
      "24 cartes recto-verso\nPapier epais 350 g/m2\nFormat 90 x 55 mm\nBoite carton",
    priceCents: 990,
    imageUrl: "/products/cards.svg",
  },
];

async function main() {
  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
