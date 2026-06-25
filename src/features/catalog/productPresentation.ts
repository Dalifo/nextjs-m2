const productBadges: Record<string, string[]> = {
  "tente-ultralight-1-place": ["ultralight", "bivouac"],
  "sac-couchage-3-saisons": ["3 saisons", "isolation"],
  "filtre-eau-compact": ["trail", "autonomie"],
  "rechaud-titane": ["titane", "minimaliste"],
  "sac-dos-45l": ["trekking", "45L"],
  "matelas-gonflable-isole": ["bivouac", "isolé"],
  "lampe-frontale-rechargeable": ["rechargeable", "trail"],
  "veste-impermeable-compressible": ["imperméable", "compacte"],
};

const productUses: Record<string, string> = {
  "tente-ultralight-1-place":
    "Les nuits solo au-dessus de la limite des arbres, quand chaque gramme compte.",
  "sac-couchage-3-saisons":
    "Les départs frais de printemps, les bivouacs d'altitude et les nuits de mi-saison.",
  "filtre-eau-compact":
    "Les longues étapes où les points d'eau deviennent une partie de l'itinéraire.",
  "rechaud-titane":
    "Les repas chauds rapides sur crête, en refuge non gardé ou sous tarp.",
  "sac-dos-45l":
    "Les treks de deux à quatre jours avec une charge contenue et bien stabilisée.",
  "matelas-gonflable-isole":
    "Les bivouacs confortables sur sol froid, humide ou minéral.",
  "lampe-frontale-rechargeable":
    "Les départs avant l'aube, les arrivées tardives et la vie au camp.",
  "veste-impermeable-compressible":
    "Les couches de protection toujours disponibles sans alourdir le sac.",
};

export function getProductBadges(slug: string) {
  return productBadges[slug] ?? ["outdoor"];
}

export function getProductUse(slug: string) {
  return (
    productUses[slug] ??
    "Les sorties engagées avec un équipement simple et fiable."
  );
}
