<<<<<<< HEAD
import { ProductCard } from "@/components/product-card";
import { products } from "@/lib/data";

export default function RecentlyViewedPage() {
  return (
    <div className="space-y-6">
      <h1 className="section-title text-3xl font-bold">Recently Viewed</h1>
      <p className="text-sm text-text-muted">Continue browsing from where you stopped.</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.slice(1, 5).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
=======
"use client";

import { useEffect, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { Card, Skeleton } from "@/components/ui";
import { getProductById } from "@/lib/services/products";
import type { Product } from "@/lib/types";
import { mapProductDTO } from "@/lib/utils/product";
import { getRecentlyViewedIds } from "@/lib/utils/recently-viewed";

/** TODO: Replace with GET /api/Account/recently-viewed when backend adds it */
export default function RecentlyViewedPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ids = getRecentlyViewedIds();
    if (ids.length === 0) {
      setLoading(false);
      return;
    }
    void Promise.all(ids.map((id) => getProductById(id).then(mapProductDTO).catch(() => null)))
      .then((list) => setProducts(list.filter((p): p is Product => p !== null)))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="section-title text-3xl font-bold">Recently Viewed</h1>
      <p className="text-sm text-text-muted">Stored locally until a backend endpoint exists.</p>
      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-64 w-full" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <Card>
          <p className="text-sm text-text-muted">No recently viewed products yet.</p>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
    </div>
  );
}
