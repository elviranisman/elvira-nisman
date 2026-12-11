export type ShopImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type ShopVariant = {
  id: string;
  title: string;
  price: string;
  amount: string;
  currency: string;
  available: boolean;
  url: string;
};

export type ShopProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  image: ShopImage | null;
  images: ShopImage[];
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
  products(first: 100, sortKey: CREATED_AT, reverse: true) {
    edges {
      node {
        id
        handle
        title
        description
        descriptionHtml
        availableForSale
        images(first: 100) {
          edges {
            node {
              url
              width
              height
              altText
            }
          }
        }
        collections(first: 20) {
          edges {
            node {
              handle
            }
          }
        }
        variants(first: 100) {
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

type RawImage = {
  url: string;
  width: number;
  height: number;
  altText: string | null;
};

type RawProduct = {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  availableForSale: boolean;
  images: { edges: { node: RawImage }[] };
  variants: { edges: { node: RawVariant }[] };
  collections: { edges: { node: { handle: string } }[] };
};

type RawCollection = { handle: string; title: string };

const emptyCatalog: ShopCatalog = { products: [], collections: [] };

function mapImages(node: RawProduct): ShopImage[] {
  return (node.images?.edges ?? [])
    .map(({ node: image }) => image)
    .filter((image) => image.url && image.width && image.height)
    .map((image, index) => ({
      src: image.url,
      width: image.width,
      height: image.height,
      alt: image.altText || `${node.title}, print by Elvira Nisman, image ${index + 1}`,
    }));
}

function mapProduct(node: RawProduct): ShopProduct {
  const images = mapImages(node);
  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description ?? "",
    descriptionHtml: node.descriptionHtml ?? "",
    available: node.availableForSale,
    image: images[0] ?? null,
    images,
    variants: node.variants.edges.map(({ node: variant }) => ({
      id: variant.id,
      title: variant.title,
      price: formatPrice(variant.price.amount, variant.price.currencyCode),
      amount: variant.price.amount,
      currency: variant.price.currencyCode,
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

export async function getShopProduct(handle: string) {
  const { products, collections } = await getShopCatalog();
  const product = products.find((entry) => entry.handle === handle);
  if (!product) return null;
  const collection = collections.find((entry) =>
    product.collections.includes(entry.handle)
  );
  return { product, collection: collection ?? null };
}
