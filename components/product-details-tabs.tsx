"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { useCart } from "@/lib/cart-context";
<<<<<<< HEAD

type Spec = { label: string; value: string };
type Review = { user: string; rating: number; comment: string };

export function ProductDetailsTabs({
  specs,
  reviews,
  productId,
}: {
  specs: Spec[];
  reviews: Review[];
  productId: string;
}) {
=======
import { PLACEHOLDER_REVIEWS } from "@/lib/constants/reviews";

export function ProductDetailsTabs({ productId }: { productId: number }) {
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
  const [tab, setTab] = useState<"specs" | "reviews" | "checkout">("specs");
  const { addToCart } = useCart();
  const router = useRouter();

  return (
    <section className="space-y-4">
      <div className="flex gap-2">
        {[
          { id: "specs", label: "Specs" },
          { id: "reviews", label: "Reviews" },
          { id: "checkout", label: "Checkout" },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setTab(item.id as "specs" | "reviews" | "checkout")}
            className={`rounded-full px-4 py-2 text-sm transition ${tab === item.id ? "bg-primary text-white" : "bg-surface-2 text-text-muted"}`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "specs" ? (
        <div className="animate-rise rounded-2xl border border-border bg-surface p-4">
<<<<<<< HEAD
          <h2 className="section-title text-xl font-semibold">Technical Specifications</h2>
          <div className="mt-3 space-y-2">
            {specs.map((spec) => (
              <p key={spec.label} className="flex justify-between rounded-lg bg-surface-2 px-3 py-2 text-sm">
                <span className="text-text-muted">{spec.label}</span>
                <span className="font-semibold">{spec.value}</span>
              </p>
            ))}
          </div>
=======
          <h2 className="section-title text-xl font-semibold">Product details</h2>
          <p className="mt-2 text-sm text-text-muted">Full specifications are loaded from the catalog API.</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        </div>
      ) : null}

      {tab === "reviews" ? (
        <div className="animate-rise rounded-2xl border border-border bg-surface p-4">
          <h2 className="section-title text-xl font-semibold">Ratings & Reviews</h2>
<<<<<<< HEAD
          <div className="mt-3 space-y-2">
            {reviews.map((review) => (
=======
          <p className="mt-1 text-xs text-text-muted">TODO: Connect reviews API when available on backend.</p>
          <div className="mt-3 space-y-2">
            {PLACEHOLDER_REVIEWS.map((review) => (
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
              <div key={review.user} className="rounded-lg bg-surface-2 p-3 text-sm">
                <p className="font-semibold">
                  {review.user} - {review.rating}/5
                </p>
                <p className="text-text-muted">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {tab === "checkout" ? (
        <div className="animate-rise rounded-2xl border border-border bg-surface p-4">
          <h2 className="section-title text-xl font-semibold">Instant Checkout</h2>
          <p className="mt-2 text-sm text-text-muted">
<<<<<<< HEAD
            Continue to secure checkout with this product pre-selected and coupon support available.
=======
            Continue to secure checkout with this product pre-selected.
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
          </p>
          <Button
            type="button"
            className="mt-4"
            onClick={() => {
<<<<<<< HEAD
              addToCart(productId, 1);
=======
              void addToCart(productId, 1);
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
              router.push("/checkout");
            }}
          >
            Proceed to checkout
          </Button>
        </div>
      ) : null}
    </section>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
