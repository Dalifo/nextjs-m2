import { PrismaClient } from "@prisma/client";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL ?? "file:./dev.db",
});
const prisma = new PrismaClient({ adapter });

const products = [
  {
    name: "Tente ultralight 1 place",
    slug: "tente-ultralight-1-place",
    shortDescription:
      "Abri solo compact pour bivouacs rapides et longues traversees.",
    description:
      "Une tente 1 place minimaliste pour les randonneurs qui veulent dormir protege sans porter plus que necessaire. Sa structure basse tient bien au vent, son volume reste confortable pour une nuit en autonomie et son rangement se glisse facilement dans un sac leger.",
    specifications:
      "Poids 980 g\nDouble toit ripstop 20D\nColonne d'eau 3000 mm\nArceaux aluminium\nSardines incluses\nFormat range 38 x 12 cm",
    priceCents: 28900,
    imageUrl: "/products/tente-ultralight.svg",
  },
  {
    name: "Sac de couchage 3 saisons",
    slug: "sac-couchage-3-saisons",
    shortDescription:
      "Couchage chaud, compressible et fiable du printemps a l'automne.",
    description:
      "Un sac de couchage 3 saisons pense pour les nuits fraiches en altitude. Le garnissage synthetique premium conserve son pouvoir isolant dans l'humidite et la coupe momie limite les pertes de chaleur sans bloquer les mouvements.",
    specifications:
      "Temperature confort 2 C\nGarnissage synthetique haute loft\nPoids 1180 g\nZip double curseur\nCollerette thermique\nSac de compression inclus",
    priceCents: 17900,
    imageUrl: "/products/sac-couchage.svg",
  },
  {
    name: "Filtre \u00e0 eau compact",
    slug: "filtre-eau-compact",
    shortDescription:
      "Filtration legere pour boire aux sources et alleger les reserves.",
    description:
      "Ce filtre compact transforme les points d'eau du parcours en autonomie supplementaire. Il se visse sur une gourde souple standard, se nettoie sur le terrain et garde un debit confortable pendant les longues etapes.",
    specifications:
      "Poids 62 g\nDebit jusqu'a 1,5 L/min\nMembrane 0,1 micron\nCompatible gourdes 28 mm\nNettoyage par retro-lavage\nDuree de vie jusqu'a 100 000 L",
    priceCents: 4490,
    imageUrl: "/products/filtre-eau.svg",
  },
  {
    name: "R\u00e9chaud titane",
    slug: "rechaud-titane",
    shortDescription:
      "Bruleur ultraleger pour repas chauds et cafe de bivouac.",
    description:
      "Un rechaud titane simple, robuste et precis pour cuisiner vite sans charger le sac. Les supports crantes stabilisent la popote, la flamme se regle finement et le format plie disparait dans une tasse de trekking.",
    specifications:
      "Poids 48 g\nPuissance 2800 W\nTitane et acier inox\nAllumage manuel\nCompatible cartouches vissees\nHousse textile incluse",
    priceCents: 5990,
    imageUrl: "/products/rechaud-titane.svg",
  },
  {
    name: "Sac \u00e0 dos 45L",
    slug: "sac-dos-45l",
    shortDescription:
      "Portage stable pour treks legers de deux a quatre jours.",
    description:
      "Un sac 45L structure pour garder le poids pres du dos et acceder vite au materiel essentiel. La ceinture enveloppante, les poches laterales et le panneau dorsal ventile en font une base efficace pour les itineraires engages.",
    specifications:
      "Volume 45 L\nPoids 1260 g\nDos ventile reglable\nCeinture avec poches zippees\nFixations batons\nHousse pluie integree",
    priceCents: 21900,
    imageUrl: "/products/sac-dos-45l.svg",
  },
  {
    name: "Matelas gonflable isol\u00e9",
    slug: "matelas-gonflable-isole",
    shortDescription:
      "Confort compact et isolation serieuse pour nuits froides.",
    description:
      "Ce matelas gonflable isole apporte une vraie barriere contre le sol sans prendre de place. Les chambres stabilisent le couchage, la valve rapide simplifie le campement et le tissu silencieux limite les frottements sous la tente.",
    specifications:
      "R-Value 4,2\nPoids 520 g\nEpaisseur 7 cm\nDimensions 183 x 55 cm\nValve double flux\nSac pompe inclus",
    priceCents: 12900,
    imageUrl: "/products/matelas-isole.svg",
  },
  {
    name: "Lampe frontale rechargeable",
    slug: "lampe-frontale-rechargeable",
    shortDescription:
      "Eclairage puissant et rechargeable pour sentiers et campement.",
    description:
      "Une frontale compacte pour partir avant l'aube, lire une carte au camp ou terminer une etape tardive. Le faisceau mixte couvre la marche comme les gestes precis, avec une batterie USB-C simple a recharger.",
    specifications:
      "Puissance 450 lumens\nBatterie USB-C\nAutonomie jusqu'a 80 h\nMode rouge\nIPX4\nPoids 78 g",
    priceCents: 6990,
    imageUrl: "/products/lampe-frontale.svg",
  },
  {
    name: "Veste imperm\u00e9able compressible",
    slug: "veste-impermeable-compressible",
    shortDescription:
      "Protection pluie coupe-vent qui reste toujours au fond du sac.",
    description:
      "Une veste impermeable sobre et technique pour absorber les changements de meteo. La membrane respirante, les coutures etanches et la capuche ajustable protegent efficacement, puis la veste se compresse dans sa poche.",
    specifications:
      "Membrane 2,5 couches\nColonne d'eau 20 000 mm\nRespirabilite 15 000 g/m2/24 h\nCoutures etanchees\nPoids 260 g\nRangement poche interne",
    priceCents: 15900,
    imageUrl: "/products/veste-impermeable.svg",
  },
];

async function main() {
  await prisma.product.deleteMany();

  for (const product of products) {
    await prisma.product.create({
      data: product,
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
