const productBadges: Record<string, string[]> = {
  "tente-ultralight-1-place": ["ultralight", "bivouac"],
  "sac-couchage-3-saisons": ["3 saisons", "isolation"],
  "filtre-eau-compact": ["trail", "autonomie"],
  "rechaud-titane": ["titane", "minimaliste"],
  "sac-dos-45l": ["trekking", "45L"],
  "matelas-gonflable-isole": ["bivouac", "isole"],
  "lampe-frontale-rechargeable": ["rechargeable", "trail"],
  "veste-impermeable-compressible": ["impermeable", "compacte"],
};

const productUses: Record<string, string> = {
  "tente-ultralight-1-place":
    "Les nuits solo au-dessus de la limite des arbres, quand chaque gramme compte.",
  "sac-couchage-3-saisons":
    "Les departs frais de printemps, les bivouacs d'altitude et les nuits de mi-saison.",
  "filtre-eau-compact":
    "Les longues etapes ou les points d'eau deviennent une partie de l'itineraire.",
  "rechaud-titane":
    "Les repas chauds rapides sur crete, en refuge non garde ou sous tarp.",
  "sac-dos-45l":
    "Les treks de deux a quatre jours avec une charge contenue et bien stabilisee.",
  "matelas-gonflable-isole":
    "Les bivouacs confortables sur sol froid, humide ou mineral.",
  "lampe-frontale-rechargeable":
    "Les departs avant l'aube, les arrivees tardives et la vie au camp.",
  "veste-impermeable-compressible":
    "Les couches de protection toujours disponibles sans alourdir le sac.",
};

export function getProductBadges(slug: string) {
  return productBadges[slug] ?? ["outdoor"];
}

export function getProductUse(slug: string) {
  return (
    productUses[slug] ??
    "Les sorties engagees avec un equipement simple et fiable."
  );
}
