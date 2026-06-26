import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import bcrypt from "bcryptjs";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

const products = [
  {
    name: "Tente ultralight 1 place",
    slug: "tente-ultralight-1-place",
    shortDescription:
      "Abri solo compact pour bivouacs rapides et longues traversées.",
    description:
      "Une tente 1 place minimaliste pour les randonneurs qui veulent dormir protégé sans porter plus que nécessaire. Sa structure basse tient bien au vent, son volume reste confortable pour une nuit en autonomie et son rangement se glisse facilement dans un sac léger.",
    specifications:
      "Poids 980 g\nDouble toit ripstop 20D\nColonne d'eau 3000 mm\nArceaux aluminium\nSardines incluses\nFormat rangé 38 x 12 cm",
    priceCents: 28900,
    imageUrl: "/products/tente-ultralight.svg",
  },
  {
    name: "Sac de couchage 3 saisons",
    slug: "sac-couchage-3-saisons",
    shortDescription:
      "Couchage chaud, compressible et fiable du printemps à l'automne.",
    description:
      "Un sac de couchage 3 saisons pensé pour les nuits fraîches en altitude. Le garnissage synthétique premium conserve son pouvoir isolant dans l'humidité et la coupe momie limite les pertes de chaleur sans bloquer les mouvements.",
    specifications:
      "Température confort 2 C\nGarnissage synthétique haute loft\nPoids 1180 g\nZip double curseur\nCollerette thermique\nSac de compression inclus",
    priceCents: 17900,
    imageUrl: "/products/sac-couchage.svg",
  },
  {
    name: "Filtre \u00e0 eau compact",
    slug: "filtre-eau-compact",
    shortDescription:
      "Filtration légère pour boire aux sources et alléger les réserves.",
    description:
      "Ce filtre compact transforme les points d'eau du parcours en autonomie supplémentaire. Il se visse sur une gourde souple standard, se nettoie sur le terrain et garde un débit confortable pendant les longues étapes.",
    specifications:
      "Poids 62 g\nDébit jusqu'à 1,5 L/min\nMembrane 0,1 micron\nCompatible gourdes 28 mm\nNettoyage par rétro-lavage\nDurée de vie jusqu'à 100 000 L",
    priceCents: 4490,
    imageUrl: "/products/filtre-eau.svg",
  },
  {
    name: "R\u00e9chaud titane",
    slug: "rechaud-titane",
    shortDescription:
      "Brûleur ultraléger pour repas chauds et café de bivouac.",
    description:
      "Un réchaud titane simple, robuste et précis pour cuisiner vite sans charger le sac. Les supports crantés stabilisent la popote, la flamme se règle finement et le format plié disparaît dans une tasse de trekking.",
    specifications:
      "Poids 48 g\nPuissance 2800 W\nTitane et acier inox\nAllumage manuel\nCompatible cartouches vissées\nHousse textile incluse",
    priceCents: 5990,
    imageUrl: "/products/rechaud-titane.svg",
  },
  {
    name: "Sac \u00e0 dos 45L",
    slug: "sac-dos-45l",
    shortDescription:
      "Portage stable pour treks légers de deux à quatre jours.",
    description:
      "Un sac 45L structuré pour garder le poids près du dos et accéder vite au matériel essentiel. La ceinture enveloppante, les poches latérales et le panneau dorsal ventilé en font une base efficace pour les itinéraires engagés.",
    specifications:
      "Volume 45 L\nPoids 1260 g\nDos ventilé réglable\nCeinture avec poches zippées\nFixations bâtons\nHousse pluie intégrée",
    priceCents: 21900,
    imageUrl: "/products/sac-dos-45l.svg",
  },
  {
    name: "Matelas gonflable isol\u00e9",
    slug: "matelas-gonflable-isole",
    shortDescription:
      "Confort compact et isolation sérieuse pour nuits froides.",
    description:
      "Ce matelas gonflable isolé apporte une vraie barrière contre le sol sans prendre de place. Les chambres stabilisent le couchage, la valve rapide simplifie le campement et le tissu silencieux limite les frottements sous la tente.",
    specifications:
      "R-Value 4,2\nPoids 520 g\nÉpaisseur 7 cm\nDimensions 183 x 55 cm\nValve double flux\nSac pompe inclus",
    priceCents: 12900,
    imageUrl: "/products/matelas-isole.svg",
  },
  {
    name: "Lampe frontale rechargeable",
    slug: "lampe-frontale-rechargeable",
    shortDescription:
      "Éclairage puissant et rechargeable pour sentiers et campement.",
    description:
      "Une frontale compacte pour partir avant l'aube, lire une carte au camp ou terminer une étape tardive. Le faisceau mixte couvre la marche comme les gestes précis, avec une batterie USB-C simple à recharger.",
    specifications:
      "Puissance 450 lumens\nBatterie USB-C\nAutonomie jusqu'à 80 h\nMode rouge\nIPX4\nPoids 78 g",
    priceCents: 6990,
    imageUrl: "/products/lampe-frontale.svg",
  },
  {
    name: "Veste imperm\u00e9able compressible",
    slug: "veste-impermeable-compressible",
    shortDescription:
      "Protection pluie coupe-vent qui reste toujours au fond du sac.",
    description:
      "Une veste imperméable sobre et technique pour absorber les changements de météo. La membrane respirante, les coutures étanches et la capuche ajustable protègent efficacement, puis la veste se compresse dans sa poche.",
    specifications:
      "Membrane 2,5 couches\nColonne d'eau 20 000 mm\nRespirabilité 15 000 g/m2/24 h\nCoutures étanchées\nPoids 260 g\nRangement poche interne",
    priceCents: 15900,
    imageUrl: "/products/veste-impermeable.svg",
  },
];

async function main() {
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.user.deleteMany();
  await prisma.similarProduct.deleteMany();
  await prisma.product.deleteMany();

  const passwordHash = await bcrypt.hash("Password123!", 12);

  await prisma.user.createMany({
    data: [
      {
        email: "admin@summit.local",
        name: "Admin Summit",
        passwordHash,
        role: "ADMIN",
      },
      {
        email: "user@summit.local",
        name: "User Summit",
        passwordHash,
        role: "USER",
      },
    ],
  });

  const createdProducts = new Map();

  for (const product of products) {
    const createdProduct = await prisma.product.create({
      data: product,
    });

    createdProducts.set(product.slug, createdProduct);
  }

  const similarProductsBySlug = {
    "tente-ultralight-1-place": [
      "sac-couchage-3-saisons",
      "matelas-gonflable-isole",
      "lampe-frontale-rechargeable",
    ],
    "sac-couchage-3-saisons": [
      "tente-ultralight-1-place",
      "matelas-gonflable-isole",
      "sac-dos-45l",
    ],
    "filtre-eau-compact": [
      "rechaud-titane",
      "sac-dos-45l",
      "lampe-frontale-rechargeable",
    ],
    "rechaud-titane": [
      "filtre-eau-compact",
      "sac-dos-45l",
      "lampe-frontale-rechargeable",
    ],
    "sac-dos-45l": [
      "veste-impermeable-compressible",
      "filtre-eau-compact",
      "sac-couchage-3-saisons",
    ],
    "matelas-gonflable-isole": [
      "sac-couchage-3-saisons",
      "tente-ultralight-1-place",
      "lampe-frontale-rechargeable",
    ],
    "lampe-frontale-rechargeable": [
      "filtre-eau-compact",
      "rechaud-titane",
      "veste-impermeable-compressible",
    ],
    "veste-impermeable-compressible": [
      "sac-dos-45l",
      "lampe-frontale-rechargeable",
      "tente-ultralight-1-place",
    ],
  };

  for (const [slug, similarSlugs] of Object.entries(similarProductsBySlug)) {
    const product = createdProducts.get(slug);

    for (const similarSlug of similarSlugs) {
      const similarProduct = createdProducts.get(similarSlug);

      if (!product || !similarProduct) {
        continue;
      }

      await prisma.similarProduct.create({
        data: {
          productId: product.id,
          similarProductId: similarProduct.id,
        },
      });
    }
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
