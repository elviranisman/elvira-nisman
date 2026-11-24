export type ShopVariant = {
  id: string;
  title: string;
  price: string;
  available: boolean;
  url: string;
};

export type ShopProduct = {
  id: string;
  title: string;
  description: string;
  image: { src: string; width: number; height: number } | null;
  available: boolean;
  variants: ShopVariant[];
  collections: string[];
};

export type ShopCollection = {
  handle: string;
  title: string;
};

export type ShopCatalog = {
  products: ShopProduct[];
  collections: ShopCollection[];
};

const domain = process.env.NEXT_PUBLIC_SHOPIFY_DOMAIN ?? "vh01uc-hi.myshopify.com";
const token =
  process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_TOKEN ??
  "2617e49d0eb8dcb07c2a567d972bc6b1";

const hiddenCollections = new Set(["frontpage", "all"]);

const query = `{
  collections(first: 50) {
    edges {
      node {
        handle
        title
      }
    }
  }
  products(first: 50, sortKey: CREATED_AT, reverse: true) {
    edges {
      node {
        id
        title
        description
        availableForSale
        featuredImage { url width height }
        collections(first: 20) {
          edges {
            node {
              handle
            }
          }
        }
        variants(first: 20) {
          edges {
            node {
              id
              title
              availableForSale
              price { amount currencyCode }
            }
          }
        }
      }
    }
  }
}`;

function formatPrice(amount: string, currency: string) {
  return new Intl.NumberFormat("de-DE", {
    style: "currency",
    currency,
    minimumFractionDigits: Number(amount) % 1 === 0 ? 0 : 2,
  }).format(Number(amount));
}

function variantUrl(gid: string) {
  const id = gid.split("/").pop();
  return `https://${domain}/cart/${id}:1`;
}

type RawVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  price: { amount: string; currencyCode: string };
};

type RawProduct = {
  id: string;
  title: string;
  description: string;
  availableForSale: boolean;
  featuredImage: { url: string; width: number; height: number } | null;
  variants: { edges: { node: RawVariant }[] };
  collections: { edges: { node: { handle: string } }[] };
};

type RawCollection = { handle: string; title: string };

const emptyCatalog: ShopCatalog = { products: [], collections: [] };

function mapProduct(node: RawProduct): ShopProduct {
  return {
    id: node.id,
    title: node.title,
    description: node.description ?? "",
    available: node.availableForSale,
    image: node.featuredImage
      ? {
          src: node.featuredImage.url,
          width: node.featuredImage.width,
          height: node.featuredImage.height,
        }
      : null,
    variants: node.variants.edges.map(({ node: variant }) => ({
      id: variant.id,
      title: variant.title,
      price: formatPrice(variant.price.amount, variant.price.currencyCode),
      available: variant.availableForSale,
      url: variantUrl(variant.id),
    })),
    collections: (node.collections?.edges ?? [])
      .map(({ node: collection }) => collection.handle)
      .filter((handle) => !hiddenCollections.has(handle)),
  };
}

function usedCollections(
  collections: RawCollection[],
  products: ShopProduct[]
): ShopCollection[] {
  const used = new Set(products.flatMap((product) => product.collections));
  return collections
    .filter((collection) => used.has(collection.handle))
    .map(({ handle, title }) => ({ handle, title }));
}

export async function getShopCatalog(): Promise<ShopCatalog> {
  if (!domain || !token) return emptyCatalog;
  try {
    const response = await fetch(`https://${domain}/api/2026-01/graphql.json`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": token,
      },
      body: JSON.stringify({ query }),
      cache: "force-cache",
    });
    if (!response.ok) return emptyCatalog;
    const json = await response.json();
    const productEdges: { node: RawProduct }[] =
      json?.data?.products?.edges ?? [];
    const collectionEdges: { node: RawCollection }[] =
      json?.data?.collections?.edges ?? [];
    const products = productEdges.map(({ node }) => mapProduct(node));
    const collections = usedCollections(
      collectionEdges.map(({ node }) => node),
      products
    );
    return { products, collections };
  } catch {
    return emptyCatalog;
  }
}
