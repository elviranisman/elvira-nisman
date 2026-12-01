import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BackToTop } from "@/components/BackToTop";
import { JsonLd } from "@/components/JsonLd";
import { getShopCatalog, getShopProduct, type ShopProduct } from "@/lib/shopify";
import { pageMetadata, siteUrl } from "@/lib/seo";

export const dynamicParams = false;

const placeholderHandle = "coming-soon";

export async function generateStaticParams() {
  const { products } = await getShopCatalog();
  if (products.length === 0) return [{ handle: placeholderHandle }];
  return products.map((product) => ({ handle: product.handle }));
}

function summary(product: ShopProduct) {
  const text = product.description.replace(/\s+/g, " ").trim();
  if (!text) return `${product.title}, a limited edition fine art print by Elvira Nisman.`;
  return text.length > 160 ? `${text.slice(0, 157).trimEnd()}...` : text;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const entry = await getShopProduct(handle);
  if (!entry) return {};
  const { product } = entry;
  return pageMetadata({
    title: product.title,
    description: summary(product),
    path: `/shop/${product.handle}`,
    images: product.image
      ? [
          {
            url: product.image.src,
            width: product.image.width,
            height: product.image.height,
            alt: product.image.alt,
          },
        ]
      : undefined,
  });
}

function productJsonLd(product: ShopProduct) {
  const url = `${siteUrl}/shop/${product.handle}`;
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    "@id": `${url}#product`,
    url,
    name: product.title,
    description: summary(product),
    image: product.images.map((image) => image.src),
    brand: { "@type": "Brand", name: "Elvira Nisman" },
    offers: product.variants.map((variant) => ({
      "@type": "Offer",
      name: variant.title === "Default Title" ? product.title : variant.title,
      price: variant.amount,
      priceCurrency: variant.currency,
      availability: variant.available
        ? "https://schema.org/InStock"
        : "https://schema.org/SoldOut",
      url,
    })),
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const entry = await getShopProduct(handle);
  if (!entry) notFound();
  const { product, collection } = entry;
  const singleVariant =
    product.variants.length === 1 &&
    product.variants[0].title === "Default Title";

  return (
    <div className="productPage">
      <JsonLd data={productJsonLd(product)} />
      <div className="gallery">
        {product.images.map((image, index) => (
          <div key={image.src} className="frame">
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1025px) 55vw, 100vw"
              priority={index === 0}
            />
          </div>
        ))}
      </div>
      <aside className="details">
        <Link href="/shop" className="back">
          Back to shop
        </Link>
        <h1 className="title">{product.title}</h1>
        {collection && <p className="collection">{collection.title}</p>}
        {product.descriptionHtml && (
          <div
            className="description"
            dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
          />
        )}
        {product.available ? (
          <ul className="variants">
            {product.variants.map((variant) => (
              <li
                key={variant.id}
                className={`variant${variant.available ? "" : " -soldOut"}`}
              >
                <span className="name">
                  {singleVariant ? "Print" : variant.title}
                </span>
                <span className="price">{variant.price}</span>
                {variant.available ? (
                  <a href={variant.url} className="buy">
                    Buy
                  </a>
                ) : (
                  <span className="buy">Sold out</span>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <p className="soldOut">Edition sold out</p>
        )}
      </aside>
      <BackToTop />
    </div>
  );
}
