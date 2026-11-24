import { ShopGrid } from "@/components/ShopGrid";
import { getShopCatalog } from "@/lib/shopify";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Shop",
  description:
    "Limited edition fine art prints by Elvira Nisman — each one a moment caught between honesty and beauty, printed and shipped by Elvira.",
  path: "/shop",
});

export default async function ShopPage() {
  const { products, collections } = await getShopCatalog();

  if (products.length === 0) {
    return (
      <div className="main">
        <p className="empty">[ Coming soon ]</p>
      </div>
    );
  }

  return (
    <div className="shopPage">
      <h1 className="pageTitle">Shop</h1>
      <p className="note">Limited edition prints — printed and shipped by Elvira.</p>
      <ShopGrid products={products} collections={collections} />
    </div>
  );
}
