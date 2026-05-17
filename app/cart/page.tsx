"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
<<<<<<< HEAD
import { useMemo, useState } from "react";
import { Button, Card, Input } from "@/components/ui";
import { useCart } from "@/lib/cart-context";

const CART_COUPONS: Record<string, number> = { NOVA20: 0.2, SAVE10: 0.1 };

export default function CartPage() {
  const router = useRouter();
  const { lineItems, setQty, removeFromCart, subtotal } = useCart();
  const [couponInput, setCouponInput] = useState("");
  const [applied, setApplied] = useState<string | null>(null);
  const [couponMsg, setCouponMsg] = useState<string | null>(null);

  const discountRate = applied ? CART_COUPONS[applied] ?? 0 : 0;
  const discount = Math.round(subtotal * discountRate);
  const shipping = lineItems.length > 0 ? 12 : 0;
  const total = Math.max(0, subtotal + shipping - discount);

  const applyCartCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setApplied(null);
      setCouponMsg("Enter a code");
      return;
    }
    if (CART_COUPONS[code] !== undefined) {
      setApplied(code);
      setCouponMsg(null);
    } else {
      setApplied(null);
      setCouponMsg("Invalid code. Use NOVA20 or SAVE10.");
    }
  };

  const lineCount = useMemo(() => lineItems.reduce((s, l) => s + l.qty, 0), [lineItems]);
=======
import { Button, Card, Skeleton } from "@/components/ui";
import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const router = useRouter();
  const { lineItems, setQty, removeFromCart, subtotal, shippingPrice, isLoading, error } = useCart();

  const total = subtotal + shippingPrice;
  const lineCount = lineItems.reduce((s, l) => s + l.qty, 0);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)

  return (
    <div className="space-y-6">
      <div className="animate-rise">
        <h1 className="section-title text-3xl font-bold">Your Cart</h1>
        <p className="mt-1 text-sm text-text-muted">
<<<<<<< HEAD
          {lineCount > 0 ? `${lineCount} items` : "Your cart is empty"} — review and checkout when ready.
        </p>
      </div>
=======
          {lineCount > 0 ? `${lineCount} items` : "Your cart is empty"} — synced with the API basket.
        </p>
      </div>
      {error ? <p className="text-sm text-accent">{error}</p> : null}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Card>
          {lineItems.length === 0 ? (
            <div className="py-6 text-center text-sm text-text-muted">
              <p>Nothing here yet.</p>
              <Link href="/products" className="mt-3 inline-block font-semibold text-primary">
                Continue shopping
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {lineItems.map(({ product, qty }) => (
                <div key={product.id} className="rounded-xl bg-surface-2 p-4 transition hover:bg-primary/10">
                  <div className="flex gap-3">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
<<<<<<< HEAD
                      <Image src={product.image} alt={product.title} fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold">{product.title}</p>
                        <p className="shrink-0 text-sm font-semibold text-primary">${product.price * qty}</p>
                      </div>
                      <p className="mt-1 line-clamp-2 text-sm text-text-muted">{product.description}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <div className="inline-flex items-center gap-2 rounded-lg border border-border px-2 py-1 text-xs">
                          <button type="button" aria-label="Decrease" onClick={() => setQty(product.id, qty - 1)}>-</button>
                          <span>{qty}</span>
                          <button type="button" aria-label="Increase" onClick={() => setQty(product.id, qty + 1)}>+</button>
=======
                      <Image src={product.pictureUrl} alt={product.name} fill sizes="80px" className="object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold">{product.name}</p>
                        <p className="shrink-0 text-sm font-semibold text-primary">${(product.price * qty).toFixed(2)}</p>
                      </div>
                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        <div className="inline-flex items-center gap-2 rounded-lg border border-border px-2 py-1 text-xs">
                          <button type="button" aria-label="Decrease" onClick={() => void setQty(product.id, qty - 1)}>-</button>
                          <span>{qty}</span>
                          <button type="button" aria-label="Increase" onClick={() => void setQty(product.id, qty + 1)}>+</button>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
                        </div>
                        <button
                          type="button"
                          className="text-xs font-semibold text-text-muted underline"
<<<<<<< HEAD
                          onClick={() => removeFromCart(product.id)}
=======
                          onClick={() => void removeFromCart(product.id)}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>
        <Card>
          <h2 className="section-title text-xl font-semibold">Summary</h2>
          <div className="mt-3 space-y-2 text-sm">
<<<<<<< HEAD
            <p className="flex justify-between"><span>Subtotal</span><span>${subtotal}</span></p>
            <p className="flex justify-between"><span>Shipping</span><span>${shipping}</span></p>
            <p className="flex justify-between"><span>Discount</span><span>-${discount}</span></p>
            <p className="flex justify-between font-bold"><span>Total</span><span>${total}</span></p>
          </div>
          <div className="mt-4 space-y-2">
            <Input
              value={couponInput}
              onChange={(e) => {
                setCouponInput(e.target.value.toUpperCase());
                setCouponMsg(null);
              }}
              placeholder="Coupon code"
            />
            <Button type="button" variant="ghost" className="w-full" onClick={applyCartCoupon}>
              Apply
            </Button>
          </div>
          {applied ? <p className="text-xs text-secondary">Code {applied} applied.</p> : null}
          {couponMsg ? <p className="text-xs text-accent">{couponMsg}</p> : null}
=======
            <p className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></p>
            <p className="flex justify-between"><span>Shipping</span><span>${shippingPrice.toFixed(2)}</span></p>
            <p className="flex justify-between font-bold"><span>Total</span><span>${total.toFixed(2)}</span></p>
          </div>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
          <div className="mt-4">
            <Button
              type="button"
              className="w-full"
              disabled={lineItems.length === 0}
              onClick={() => router.push("/checkout")}
            >
              Checkout
            </Button>
          </div>
<<<<<<< HEAD
          <p className="mt-3 text-xs text-text-muted">Secure checkout with encryption and order confirmation.</p>
=======
          <p className="mt-3 text-xs text-text-muted">Secure checkout with Stripe and order confirmation.</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        </Card>
      </div>
    </div>
  );
}
