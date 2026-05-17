"use client";

import Image from "next/image";
import Link from "next/link";
<<<<<<< HEAD
import { useMemo } from "react";
import { Button, Card } from "@/components/ui";
import { products } from "@/lib/data";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
=======
import { useEffect, useState } from "react";
import { Button, Card, Skeleton } from "@/components/ui";
import { getProductById } from "@/lib/services/products";
import type { Product } from "@/lib/types";
import { mapProductDTO } from "@/lib/utils/product";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { useAuth } from "@/lib/auth-context";
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
import { useAppPreferences } from "@/components/theme-provider";
import { t } from "@/lib/i18n";

export default function WishlistPage() {
<<<<<<< HEAD
  const { ids, remove } = useWishlist();
  const { addToCart, lines } = useCart();
  const { language } = useAppPreferences();

  const saved = useMemo(
    () => products.filter((p) => ids.includes(p.id)),
    [ids],
  );
  const inCart = (id: string) => lines.some((l) => l.productId === id);
=======
  const { ids, remove, isLoading, error } = useWishlist();
  const { addToCart, lineItems } = useCart();
  const { isSignedIn } = useAuth();
  const { language } = useAppPreferences();
  const [products, setProducts] = useState<Product[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);

  useEffect(() => {
    if (!isSignedIn || ids.length === 0) {
      setProducts([]);
      return;
    }
    setLoadingProducts(true);
    void Promise.all(ids.map((id) => getProductById(id).then(mapProductDTO).catch(() => null)))
      .then((list) => setProducts(list.filter((p): p is Product => p !== null)))
      .finally(() => setLoadingProducts(false));
  }, [ids, isSignedIn]);

  const inCart = (id: number) => lineItems.some((l) => l.product.id === id);

  if (!isSignedIn) {
    return (
      <Card>
        <p className="text-sm text-text-muted">Sign in to save and view your wishlist.</p>
        <Link href="/login" className="mt-3 inline-flex text-sm font-semibold text-primary">Sign in</Link>
      </Card>
    );
  }
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)

  return (
    <div className="space-y-6">
      <section className="animate-rise rounded-3xl border border-border p-6" style={{ background: "var(--hero-gradient)" }}>
        <h1 className="section-title text-3xl font-bold text-white">{t("wishlist", language)}</h1>
<<<<<<< HEAD
        <p className="mt-1 text-sm text-white/90">Saved products with stock alerts and quick move-to-cart actions.</p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {saved.length === 0 ? (
=======
        <p className="mt-1 text-sm text-white/90">Synced with your account via the API.</p>
      </section>

      {error ? <p className="text-sm text-accent">{error}</p> : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {isLoading || loadingProducts ? (
          Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-64 w-full" />)
        ) : products.length === 0 ? (
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
          <Card>
            <p className="text-sm text-text-muted">No items in your wishlist yet.</p>
            <Link href="/products" className="mt-3 inline-flex text-sm font-semibold text-primary">
              Browse products
            </Link>
          </Card>
<<<<<<< HEAD
        ) : null}
        {saved.map((product) => (
          <Card key={product.id}>
            <div className="relative h-44 overflow-hidden rounded-xl">
              <Image src={product.image} alt={product.title} fill sizes="400px" className="object-cover" />
            </div>
            <p className="mt-3 text-xs text-text-muted">{product.category}</p>
            <h2 className="section-title text-lg font-semibold">{product.title}</h2>
            <p className="mt-1 text-sm text-text-muted">{product.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <Button type="button" variant="secondary" onClick={() => addToCart(product.id, 1)}>
                {inCart(product.id) ? "Added to cart" : "Add to cart"}
              </Button>
              <Button type="button" variant="ghost" onClick={() => remove(product.id)}>
                {t("remove", language)}
              </Button>
              <Link href={`/products/${product.id}`} className="inline-flex items-center rounded-lg border border-border px-3 py-2 text-sm transition hover:bg-surface-2">
                {t("view", language)}
              </Link>
            </div>
          </Card>
        ))}
=======
        ) : (
          products.map((product) => (
            <Card key={product.id}>
              <div className="relative h-44 overflow-hidden rounded-xl">
                <Image src={product.pictureUrl} alt={product.name} fill sizes="400px" className="object-cover" />
              </div>
              <p className="mt-3 text-xs text-text-muted">{product.productType}</p>
              <h2 className="section-title text-lg font-semibold">{product.name}</h2>
              <p className="mt-1 text-sm text-text-muted line-clamp-2">{product.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button type="button" variant="secondary" onClick={() => void addToCart(product.id, 1)}>
                  {inCart(product.id) ? "Added to cart" : "Add to cart"}
                </Button>
                <Button type="button" variant="ghost" onClick={() => void remove(product.id)}>
                  {t("remove", language)}
                </Button>
                <Link href={`/products/${product.id}`} className="inline-flex items-center rounded-lg border border-border px-3 py-2 text-sm transition hover:bg-surface-2">
                  {t("view", language)}
                </Link>
              </div>
            </Card>
          ))
        )}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
      </div>
    </div>
  );
}
