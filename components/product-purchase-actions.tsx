"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui";
import { useCart } from "@/lib/cart-context";

<<<<<<< HEAD
export function ProductPurchaseActions({ productId }: { productId: string }) {
=======
export function ProductPurchaseActions({ productId }: { productId: number }) {
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
  const { addToCart } = useCart();
  const router = useRouter();

  return (
    <div className="mt-5 flex flex-wrap gap-3">
<<<<<<< HEAD
      <Button
        type="button"
        onClick={() => addToCart(productId, 1)}
      >
=======
      <Button type="button" onClick={() => void addToCart(productId, 1)}>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        Add to cart
      </Button>
      <Button
        type="button"
        variant="secondary"
        onClick={() => {
<<<<<<< HEAD
          addToCart(productId, 1);
=======
          void addToCart(productId, 1);
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
          router.push("/checkout");
        }}
      >
        Buy now
      </Button>
      <Button type="button" variant="ghost" onClick={() => router.push("/cart")}>
        View cart
      </Button>
    </div>
  );
}
