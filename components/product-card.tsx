"use client";

import Image from "next/image";
import Link from "next/link";
<<<<<<< HEAD
import { Product } from "@/lib/data";
import { Button } from "@/components/ui";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
=======
import { Product } from "@/lib/types";
import { Button } from "@/components/ui";
import { useCart } from "@/lib/cart-context";
import { useWishlist } from "@/lib/wishlist-context";
import { useAuth } from "@/lib/auth-context";
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
import { useAppPreferences } from "@/components/theme-provider";
import { t } from "@/lib/i18n";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const { toggle, has } = useWishlist();
<<<<<<< HEAD
=======
  const { isSignedIn } = useAuth();
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
  const { language } = useAppPreferences();

  return (
    <article className="group sheen-hover rounded-2xl border border-border bg-surface p-3 shadow-[var(--shadow)] transition hover:-translate-y-1">
      <div className="relative mb-3 h-44 overflow-hidden rounded-xl">
<<<<<<< HEAD
        <Image src={product.image} alt={product.title} fill sizes="320px" className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <p className="text-xs text-text-muted">{product.category}</p>
      <Link href={`/products/${product.id}`} className="section-title line-clamp-2 text-base font-semibold">
        {product.title}
      </Link>
      <div className="mt-2 flex items-center justify-between">
        <span className="font-bold text-primary">${product.price}</span>
        <span className="text-xs text-text-muted">{product.rating} ({product.reviews})</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button type="button" variant="primary" onClick={() => addToCart(product.id, 1)}>
          {t("addToCart", language)}
        </Button>
        <Button type="button" variant="ghost" onClick={() => toggle(product.id)}>
          {has(product.id) ? `${t("wishlist", language)} ✓` : t("wishlist", language)}
        </Button>
=======
        <Image src={product.pictureUrl} alt={product.name} fill sizes="320px" className="object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <p className="text-xs text-text-muted">{product.productType}</p>
      <Link href={`/products/${product.id}`} className="section-title line-clamp-2 text-base font-semibold">
        {product.name}
      </Link>
      <div className="mt-2 flex items-center justify-between">
        <span className="font-bold text-primary">${product.price}</span>
        <span className="text-xs text-text-muted">{product.productBrand}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button type="button" variant="primary" onClick={() => void addToCart(product.id, 1)}>
          {t("addToCart", language)}
        </Button>
        {isSignedIn ? (
          <Button type="button" variant="ghost" onClick={() => void toggle(product.id)}>
            {has(product.id) ? `${t("wishlist", language)} ✓` : t("wishlist", language)}
          </Button>
        ) : null}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        <Link href={`/products/${product.id}`}>
          <Button type="button" variant="ghost">{t("view", language)}</Button>
        </Link>
      </div>
    </article>
  );
}
