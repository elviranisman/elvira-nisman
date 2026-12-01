"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ShopCollection, ShopProduct } from "@/lib/shopify";

const allPrints = "all";

function priceLabel(product: ShopProduct) {
  const available = product.variants.filter((variant) => variant.available);
  if (available.length === 0) return null;
  const cheapest = available.reduce((low, variant) =>
    Number(variant.amount) < Number(low.amount) ? variant : low
  );
  const varied = available.some((variant) => variant.amount !== cheapest.amount);
  return varied ? `From ${cheapest.price}` : cheapest.price;
}

function ProductCard({ product }: { product: ShopProduct }) {
  const price = product.available ? priceLabel(product) : null;

  return (
    <li className={`product${product.available ? "" : " -soldOut"}`}>
      <Link href={`/shop/${product.handle}`} className="card">
        {product.image && (
          <div className="media">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              width={product.image.width}
              height={product.image.height}
              sizes="(min-width: 769px) 50vw, 100vw"
            />
          </div>
        )}
        <div className="info">
          <h2 className="title">{product.title}</h2>
          {price ? (
            <p className="price">{price}</p>
          ) : (
            <p className="soldOut">Edition sold out</p>
          )}
        </div>
      </Link>
    </li>
  );
}

export function ShopGrid({
  products,
  collections,
}: {
  products: ShopProduct[];
  collections: ShopCollection[];
}) {
  const [active, setActive] = useState(allPrints);

  const visible =
    active === allPrints
      ? products
      : products.filter((product) => product.collections.includes(active));

  return (
    <>
      {collections.length > 0 && (
        <div className="filters">
          {[{ handle: allPrints, title: "All" }, ...collections].map(
            (collection) => (
              <button
                key={collection.handle}
                className={`filter${active === collection.handle ? " -active" : ""}`}
                aria-pressed={active === collection.handle}
                onClick={() => setActive(collection.handle)}
              >
                {collection.title}
              </button>
            )
          )}
        </div>
      )}
      <ul className="grid">
        {visible.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </ul>
    </>
  );
}
