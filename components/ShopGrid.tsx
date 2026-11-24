"use client";

import Image from "next/image";
import { useState } from "react";
import type { ShopCollection, ShopProduct } from "@/lib/shopify";

const allPrints = "all";

function variantLabel(title: string, price: string) {
  return title === "Default Title" ? `Buy — ${price}` : `${title} — ${price}`;
}

function ProductCard({ product }: { product: ShopProduct }) {
  return (
    <li className={`product${product.available ? "" : " -soldOut"}`}>
      {product.image && (
        <div className="media">
          <Image
            src={product.image.src}
            alt={product.title}
            width={product.image.width}
            height={product.image.height}
            sizes="(min-width: 769px) 50vw, 100vw"
          />
        </div>
      )}
      <div className="info">
        <h2 className="title">{product.title}</h2>
        {product.available ? (
          <ul className="variants">
            {product.variants
              .filter((variant) => variant.available)
              .map((variant) => (
                <li key={variant.id}>
                  <a href={variant.url}>
                    {variantLabel(variant.title, variant.price)}
                  </a>
                </li>
              ))}
          </ul>
        ) : (
          <p className="soldOut">Edition sold out</p>
        )}
      </div>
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
