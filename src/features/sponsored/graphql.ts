export const SPONSORED_GRAPHQL_ENDPOINT =
  "http://graphqlstore.julienfroidefond.com";

export type SponsoredProduct = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  priceLabel: string;
};

export type SponsoredProductsSource = "external" | "fallback";

export type SponsoredProductsResult = {
  products: SponsoredProduct[];
  durationMs: number;
  error: string | null;
  source: SponsoredProductsSource;
  sourceLabel: string;
};

type GraphQLFetchOptions = {
  cache?: RequestCache;
  next?: NextFetchRequestConfig;
};

const sponsoredProductsQuery = /* GraphQL */ `
  query SponsoredProducts {
    products(first: 4) {
      edges {
        node {
          id
          title
          description
          featuredImage {
            url
            altText
          }
          priceRange {
            minVariantPrice {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
`;

type GraphQLResponse = {
  data?: {
    products?: {
      edges?: Array<{
        node?: {
          id?: string;
          title?: string;
          description?: string;
          featuredImage?: {
            url?: string | null;
          } | null;
          priceRange?: {
            minVariantPrice?: {
              amount?: string;
              currencyCode?: string;
            } | null;
          } | null;
        };
      }>;
    };
  };
  errors?: Array<{ message?: string }>;
};

export const FALLBACK_SPONSORED_PRODUCTS = [
  {
    id: "fallback-pack-nutrition-trek",
    title: "Pack nutrition trek",
    description:
      "Barres, boisson minerale et encas denses pour garder le rythme sur deux jours de marche.",
    imageUrl: "/products/rechaud-titane.svg",
    priceLabel: "34,90 €",
  },
  {
    id: "fallback-batterie-solaire-compacte",
    title: "Batterie solaire compacte",
    description:
      "Reserve USB-C robuste avec panneau d'appoint pour cartes, frontale et telephone au bivouac.",
    imageUrl: "/products/lampe-frontale.svg",
    priceLabel: "79,90 €",
  },
  {
    id: "fallback-chaussettes-merinos-longue-distance",
    title: "Chaussettes merinos longue distance",
    description:
      "Maille respirante et renforts talon-pointe pour limiter les frottements sur les longues etapes.",
    imageUrl: "/products/sac-dos-45l.svg",
    priceLabel: "24,90 €",
  },
  {
    id: "fallback-kit-reparation-bivouac",
    title: "Kit reparation bivouac",
    description:
      "Patchs textile, manchon arceau et ruban technique pour reparer vite tente, matelas ou sac.",
    imageUrl: "/products/tente-ultralight.svg",
    priceLabel: "18,90 €",
  },
] satisfies SponsoredProduct[];

function formatSponsoredPrice(amount: string | undefined, currency = "EUR") {
  const value = Number(amount);

  if (!Number.isFinite(value)) {
    return "Prix sponsorise";
  }

  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency,
  }).format(value);
}

function getResponsePreview(text: string) {
  return text.replace(/\s+/g, " ").trim().slice(0, 120);
}

function getFallbackResult(durationMs: number, error: unknown) {
  const reason = error instanceof Error ? error.message : "Unknown GraphQL error";
  console.log(
    `[sponsored] external source unavailable, using fallback: ${reason}`,
  );

  return {
    products: FALLBACK_SPONSORED_PRODUCTS,
    durationMs,
    error: "GraphQL external source unavailable",
    source: "fallback",
    sourceLabel: "Donnees de demonstration",
  } satisfies SponsoredProductsResult;
}

export async function fetchSponsoredProducts(
  options: GraphQLFetchOptions = {},
) {
  const start = performance.now();

  try {
    const response = await fetch(SPONSORED_GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ query: sponsoredProductsQuery }),
      cache: options.cache,
      next: options.next,
    });

    if (!response.ok) {
      throw new Error(`GraphQL endpoint returned HTTP ${response.status}`);
    }

    const contentType = response.headers.get("content-type") ?? "";

    if (!contentType.toLowerCase().includes("application/json")) {
      const preview = getResponsePreview(await response.text());

      throw new Error(
        `GraphQL endpoint returned non-JSON response${
          preview ? `: ${preview}` : ""
        }`,
      );
    }

    const payload = (await response.json()) as GraphQLResponse;

    if (payload.errors?.length) {
      throw new Error(payload.errors[0]?.message ?? "GraphQL error");
    }

    const products =
      payload.data?.products?.edges
        ?.map((edge) => edge.node)
        .filter((node): node is NonNullable<typeof node> => Boolean(node))
        .map<SponsoredProduct>((node) => ({
          id: node.id ?? "unknown",
          title: node.title ?? "Produit sponsorise",
          description:
            node.description ??
            "Produit externe recupere depuis la source GraphQL.",
          imageUrl: node.featuredImage?.url ?? null,
          priceLabel: formatSponsoredPrice(
            node.priceRange?.minVariantPrice?.amount,
            node.priceRange?.minVariantPrice?.currencyCode,
          ),
        })) ?? [];

    const duration = performance.now() - start;
    console.log(`[sponsored] fetch products ${duration.toFixed(1)}ms`);

    return {
      products,
      durationMs: duration,
      error: null,
      source: "external",
      sourceLabel: "GraphQL externe",
    } satisfies SponsoredProductsResult;
  } catch (error) {
    const duration = performance.now() - start;
    console.log(`[sponsored] fetch products ${duration.toFixed(1)}ms`);

    return getFallbackResult(duration, error);
  }
}
