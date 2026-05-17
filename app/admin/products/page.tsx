<<<<<<< HEAD
import { Card } from "@/components/ui";
import { products } from "@/lib/data";

export default function AdminProductsPage() {
  return (
    <div className="space-y-6">
      <h1 className="section-title text-3xl font-bold">Manage Products</h1>
      <div className="space-y-3">
        {products.map((product) => (
          <Card key={product.id}>
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold">{product.title}</p>
                <p className="text-sm text-text-muted">{product.category} - {product.brand}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-primary">${product.price}</p>
                <p className="text-xs text-text-muted">Stock: {product.stock}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
=======
"use client";

import { useEffect, useState } from "react";
import { Card, Skeleton } from "@/components/ui";
import { getProducts } from "@/lib/services/products";
import type { Product } from "@/lib/types";
import { mapProductDTO } from "@/lib/utils/product";

/**
 * TODO: Backend missing admin product CRUD endpoints.
 * Required: POST/PUT/DELETE /api/Admin/products (or similar)
 */
export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void getProducts({ pageIndex: 1, pageSize: 10 })
      .then((r) => setProducts(r.data.map(mapProductDTO)))
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="section-title text-3xl font-bold">Manage Products</h1>
      <p className="rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm text-text-muted">
        Read-only view. Admin product create/edit/delete requires new backend endpoints.
      </p>
      {error ? <p className="text-sm text-accent">{error}</p> : null}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {products.map((product) => (
            <Card key={product.id}>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-semibold">{product.name}</p>
                  <p className="text-sm text-text-muted">
                    {product.productType} — {product.productBrand}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-primary">${product.price}</p>
                  <p className="text-xs text-text-muted">ID: {product.id}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
    </div>
  );
}
