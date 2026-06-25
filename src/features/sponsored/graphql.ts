export const SPONSORED_GRAPHQL_ENDPOINT =
  "http://graphqlstore.julienfroidefond.com";

export type SponsoredProduct = {
  id: string;
  title: string;
  description: string;
  imageUrl: string | null;
  priceLabel: string;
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

export async function fetchSponsoredProducts(
  options: GraphQLFetchOptions = {},
) {
  const start = performance.now();

  try {
    const response = await fetch(SPONSORED_GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query: sponsoredProductsQuery }),
      cache: options.cache,
      next: options.next,
    });

    if (!response.ok) {
      throw new Error(`GraphQL HTTP ${response.status}`);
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

    return { products, durationMs: duration, error: null };
  } catch (error) {
    const duration = performance.now() - start;
    console.log(`[sponsored] fetch products ${duration.toFixed(1)}ms`);

    return {
      products: [],
      durationMs: duration,
      error: error instanceof Error ? error.message : "Unknown GraphQL error",
    };
  }
}
