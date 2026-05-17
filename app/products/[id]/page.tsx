import Image from "next/image";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui";
import { ProductPurchaseActions } from "@/components/product-purchase-actions";
<<<<<<< HEAD
import { getProductById } from "@/lib/api";
import { products, reviews } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { ProductDetailsTabs } from "@/components/product-details-tabs";

export default async function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = await getProductById(id);
  if (!product) notFound();

  return (
    <div className="space-y-6">
      <section className="grid gap-5 lg:grid-cols-2">
        <div className="relative h-96 overflow-hidden rounded-2xl border border-border">
          <Image src={product.image} alt={product.title} fill sizes="700px" className="object-cover" />
        </div>
        <Card>
          <p className="text-xs uppercase tracking-wider text-text-muted">{product.brand}</p>
          <h1 className="section-title mt-2 text-3xl font-bold">{product.title}</h1>
          <p className="mt-3 text-sm text-text-muted">{product.description}</p>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-2xl font-bold text-primary">${product.price}</p>
            <p className="text-sm text-text-muted">Stock: {product.stock}</p>
=======
import { ProductCard } from "@/components/product-card";
import { ProductDetailsTabs } from "@/components/product-details-tabs";
import { ProductViewTracker } from "@/components/product-view-tracker";
import { PLACEHOLDER_REVIEWS } from "@/lib/constants/reviews";
import { getProductByIdServer, getProductsServer } from "@/lib/services/products";
import { mapProductDTO } from "@/lib/utils/product";

export default async function ProductDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const productId = Number(id);
  if (!Number.isFinite(productId)) notFound();

  let product;
  let related: ReturnType<typeof mapProductDTO>[] = [];
  try {
    const dto = await getProductByIdServer(productId);
    product = mapProductDTO(dto);
    const list = await getProductsServer({ typeId: undefined, pageIndex: 1, pageSize: 10 });
    related = list.data.map(mapProductDTO).filter((p) => p.id !== productId).slice(0, 3);
  } catch {
    notFound();
  }

  return (
    <div className="space-y-6">
      <ProductViewTracker productId={product.id} />

      <section className="grid gap-5 lg:grid-cols-2">
        <div className="relative h-96 overflow-hidden rounded-2xl border border-border">
          <Image src={product.pictureUrl} alt={product.name} fill sizes="700px" className="object-cover" />
        </div>
        <Card>
          <p className="text-xs uppercase tracking-wider text-text-muted">{product.productBrand}</p>
          <h1 className="section-title mt-2 text-3xl font-bold">{product.name}</h1>
          <p className="mt-3 text-sm text-text-muted">{product.description}</p>
          <div className="mt-4 flex items-center justify-between">
            <p className="text-2xl font-bold text-primary">${product.price}</p>
            <p className="text-sm text-text-muted">{product.productType}</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
          </div>
          <ProductPurchaseActions productId={product.id} />
        </Card>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h2 className="section-title text-xl font-semibold">Ratings & reviews</h2>
<<<<<<< HEAD
          <div className="mt-3 space-y-3">
            {reviews.map((review) => (
=======
          <p className="mt-1 text-xs text-text-muted">TODO: Connect reviews API when available.</p>
          <div className="mt-3 space-y-3">
            {PLACEHOLDER_REVIEWS.map((review) => (
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
              <div key={review.user} className="rounded-xl bg-surface-2 p-3">
                <p className="text-sm font-semibold">{review.user} - {review.rating}/5</p>
                <p className="text-sm text-text-muted">{review.comment}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="section-title text-xl font-semibold">Sticky purchase panel</h2>
          <p className="mt-2 text-sm text-text-muted">
<<<<<<< HEAD
            This block models a sticky add-to-cart / buy-now behavior with premium CTA hierarchy.
          </p>
          <div className="mt-4 rounded-xl bg-surface-2 p-3">
            <p className="text-xs uppercase tracking-wide text-text-muted">Manufacturer</p>
            <p className="mt-1 text-sm font-semibold">{product.manufacturer ?? "Official global manufacturing partner"}</p>
          </div>
        </Card>
      </section>

      <ProductDetailsTabs specs={product.specs ?? []} reviews={reviews} productId={product.id} />

      <section className="space-y-4">
        <h2 className="section-title text-2xl font-bold">You may also like</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.filter((item) => item.id !== product.id).slice(0, 3).map((item) => <ProductCard key={item.id} product={item} />)}
        </div>
      </section>
=======
            Premium CTA hierarchy with live inventory from the catalog API.
          </p>
        </Card>
      </section>

      <ProductDetailsTabs productId={product.id} />

      {related.length > 0 ? (
        <section className="space-y-4">
          <h2 className="section-title text-2xl font-bold">You may also like</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      ) : null}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
    </div>
  );
}
