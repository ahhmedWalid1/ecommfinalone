"use client";

<<<<<<< HEAD
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button, Card, Input } from "@/components/ui";
import { products } from "@/lib/data";
import { useCart } from "@/lib/cart-context";

const steps = ["Address", "Payment", "Review"] as const;
const VALID_COUPONS: Record<string, number> = { NOVA20: 0.2, SAVE10: 0.1 };

export function CheckoutFlow({ selectedProductId }: { selectedProductId?: string }) {
  const router = useRouter();
  const { lineItems, subtotal: cartSubtotal, clearCart } = useCart();
  const [step, setStep] = useState(0);
  const [couponInput, setCouponInput] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  const fallbackProduct = useMemo(
    () => products.find((p) => p.id === selectedProductId) ?? null,
    [selectedProductId],
  );

  const displayLines = useMemo(() => {
    if (lineItems.length > 0) return lineItems;
    if (fallbackProduct) return [{ product: fallbackProduct, qty: 1 }];
    return [];
  }, [lineItems, fallbackProduct]);

  const subtotal = useMemo(() => {
    if (lineItems.length > 0) return cartSubtotal;
    if (fallbackProduct) return fallbackProduct.price;
    return 0;
  }, [lineItems.length, cartSubtotal, fallbackProduct]);

  const discountRate = appliedCode ? VALID_COUPONS[appliedCode] ?? 0 : 0;
  const discount = Math.round(subtotal * discountRate);
  const shipping = displayLines.length > 0 ? 12 : 0;
  const total = Math.max(0, subtotal + shipping - discount);

  const applyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) {
      setCouponError("Enter a code");
      setAppliedCode(null);
      return;
    }
    if (VALID_COUPONS[code] !== undefined) {
      setAppliedCode(code);
      setCouponError(null);
    } else {
      setAppliedCode(null);
      setCouponError("Invalid code. Try NOVA20 or SAVE10.");
    }
  };

  const handlePrimaryAction = () => {
    if (step < 2) {
      setStep((s) => s + 1);
      return;
    }
    clearCart();
    router.push("/?ordered=1");
  };

  const handleBack = () => {
    if (step === 0) {
      router.push("/cart");
      return;
    }
    setStep((s) => s - 1);
  };

  if (displayLines.length === 0) {
=======
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button, Card, Input, Skeleton } from "@/components/ui";
import { StripePaymentForm } from "@/components/stripe-payment-form";
import { useAuth } from "@/lib/auth-context";
import { useCart } from "@/lib/cart-context";
import * as ordersService from "@/lib/services/orders";
import * as paymentsService from "@/lib/services/payments";
import type { AddressDTO, DeliveryMethodDTO } from "@/lib/types";

const steps = ["Address", "Delivery", "Payment", "Review"] as const;

const emptyAddress: AddressDTO = {
  firstName: "",
  lastName: "",
  city: "",
  street: "",
  country: "",
};

export function CheckoutFlow() {
  const router = useRouter();
  const { isSignedIn, getAddress } = useAuth();
  const {
    lineItems,
    subtotal,
    shippingPrice,
    basket,
    setDeliveryMethod,
    refreshCart,
    clearCart,
    isLoading: cartLoading,
  } = useCart();

  const [step, setStep] = useState(0);
  const [address, setAddress] = useState<AddressDTO>(emptyAddress);
  const [deliveryMethods, setDeliveryMethods] = useState<DeliveryMethodDTO[]>([]);
  const [selectedDeliveryId, setSelectedDeliveryId] = useState<number | null>(null);
  const [clientSecret, setClientSecret] = useState<string | null>(null);
  const [paymentReady, setPaymentReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void ordersService.getDeliveryMethods().then(setDeliveryMethods).catch(() => setDeliveryMethods([]));
  }, []);

  useEffect(() => {
    if (!isSignedIn) return;
    void getAddress().then((addr) => {
      if (addr) setAddress(addr);
    });
  }, [isSignedIn, getAddress]);

  const total = useMemo(() => subtotal + shippingPrice, [subtotal, shippingPrice]);

  const handleAddressContinue = () => {
    if (!address.firstName || !address.lastName || !address.city || !address.street || !address.country) {
      setError("Please fill in all address fields.");
      return;
    }
    setError(null);
    setStep(1);
  };

  const handleDeliveryContinue = async () => {
    if (!selectedDeliveryId) {
      setError("Select a delivery method.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await setDeliveryMethod(selectedDeliveryId);
      setStep(2);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to save delivery method");
    } finally {
      setLoading(false);
    }
  };

  const initPayment = async () => {
    if (!basket?.id) {
      setError("Cart not found.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const updated = await paymentsService.createOrUpdatePaymentIntent(basket.id);
      if (!updated.clientSecret) {
        setError("Payment could not be initialized. Check Stripe configuration.");
        return;
      }
      setClientSecret(updated.clientSecret);
      await refreshCart();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Payment initialization failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (step === 2 && !clientSecret && basket?.id) {
      void initPayment();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, basket?.id]);

  const placeOrder = async () => {
    if (!basket?.id || !selectedDeliveryId) return;
    setLoading(true);
    setError(null);
    try {
      await ordersService.createOrder({
        basketId: basket.id,
        deliveryMethodId: selectedDeliveryId,
        shipToAddress: address,
      });
      await clearCart();
      router.push("/account/orders?placed=1");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  if (!isSignedIn) {
    return (
      <Card>
        <p className="text-sm text-text-muted">Please sign in to complete checkout.</p>
        <Link href="/login" className="mt-3 inline-flex text-sm font-semibold text-primary">
          Sign in
        </Link>
      </Card>
    );
  }

  if (cartLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (lineItems.length === 0) {
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
    return (
      <Card>
        <p className="text-sm text-text-muted">Your cart is empty. Add items or return to shop.</p>
        <div className="mt-4 flex gap-2">
          <Button type="button" onClick={() => router.push("/products")}>
            Browse products
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {steps.map((item, index) => (
          <button
            key={item}
            type="button"
<<<<<<< HEAD
            onClick={() => setStep(index)}
=======
            onClick={() => index < step && setStep(index)}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
            className={`rounded-full px-3 py-1 text-sm transition ${step === index ? "bg-primary text-white" : "bg-surface-2 text-text-muted"}`}
          >
            {index + 1}. {item}
          </button>
        ))}
      </div>

<<<<<<< HEAD
      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Card>
          <h2 className="section-title text-xl font-semibold">{steps[step]} details</h2>
          {step === 0 ? (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Input placeholder="Full name" autoComplete="name" />
              <Input placeholder="Phone number" type="tel" />
              <Input placeholder="City" />
              <Input placeholder="Street address" />
            </div>
          ) : null}
          {step === 1 ? (
            <div className="mt-3 grid gap-3">
              <Input placeholder="Cardholder name" />
              <Input placeholder="Card number" inputMode="numeric" />
              <div className="grid grid-cols-2 gap-3">
                <Input placeholder="MM/YY" />
                <Input placeholder="CVV" inputMode="numeric" />
              </div>
            </div>
          ) : null}
          {step === 2 ? (
            <div className="mt-3 space-y-3 text-sm">
              {displayLines.map(({ product, qty }) => (
                <div key={product.id} className="flex items-center gap-3 rounded-xl bg-surface-2 p-3">
                  <div className="relative h-14 w-14 overflow-hidden rounded-lg">
                    <Image src={product.image} alt={product.title} fill sizes="56px" className="object-cover" />
                  </div>
                  <div>
                    <p className="font-semibold">{product.title}</p>
                    <p className="text-text-muted">Qty {qty} - ${product.price * qty}</p>
                  </div>
                </div>
              ))}
              <p className="text-text-muted">Secure encryption, tracked shipping, instant confirmation.</p>
            </div>
          ) : null}
          <div className="mt-4 flex flex-wrap gap-2">
            <Button type="button" variant="ghost" onClick={handleBack}>
              {step === 0 ? "Back to cart" : "Back"}
            </Button>
            <Button type="button" onClick={handlePrimaryAction}>
              {step === 2 ? "Place order" : "Continue"}
            </Button>
=======
      {error ? <p className="rounded-lg bg-accent/10 px-3 py-2 text-sm text-accent">{error}</p> : null}

      <div className="grid gap-4 lg:grid-cols-[1fr_320px]">
        <Card>
          <h2 className="section-title text-xl font-semibold">{steps[step]} details</h2>

          {step === 0 ? (
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Input placeholder="First name" value={address.firstName} onChange={(e) => setAddress({ ...address, firstName: e.target.value })} />
              <Input placeholder="Last name" value={address.lastName} onChange={(e) => setAddress({ ...address, lastName: e.target.value })} />
              <Input placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
              <Input placeholder="Country" value={address.country} onChange={(e) => setAddress({ ...address, country: e.target.value })} />
              <Input placeholder="Street address" className="sm:col-span-2" value={address.street} onChange={(e) => setAddress({ ...address, street: e.target.value })} />
            </div>
          ) : null}

          {step === 1 ? (
            <div className="mt-3 space-y-2">
              {deliveryMethods.length === 0 ? (
                <p className="text-sm text-text-muted">Loading delivery options…</p>
              ) : (
                deliveryMethods.map((m) => (
                  <label
                    key={m.id}
                    className={`flex cursor-pointer items-center justify-between rounded-xl border p-3 ${selectedDeliveryId === m.id ? "border-primary bg-primary/5" : "border-border"}`}
                  >
                    <div>
                      <p className="font-semibold">{m.shortName}</p>
                      <p className="text-xs text-text-muted">{m.description} — {m.deliveryTime}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold">${m.price}</span>
                      <input type="radio" name="delivery" checked={selectedDeliveryId === m.id} onChange={() => setSelectedDeliveryId(m.id)} />
                    </div>
                  </label>
                ))
              )}
            </div>
          ) : null}

          {step === 2 ? (
            <div className="mt-3">
              {loading && !clientSecret ? (
                <Skeleton className="h-32 w-full" />
              ) : clientSecret ? (
                <StripePaymentForm
                  clientSecret={clientSecret}
                  onSuccess={() => {
                    setPaymentReady(true);
                    setStep(3);
                    setError(null);
                  }}
                  onError={(msg) => setError(msg)}
                />
              ) : (
                <p className="text-sm text-text-muted">Preparing payment…</p>
              )}
            </div>
          ) : null}

          {step === 3 ? (
            <div className="mt-3 space-y-3 text-sm">
              {lineItems.map(({ product, qty }) => (
                <div key={product.id} className="flex items-center gap-3 rounded-xl bg-surface-2 p-3">
                  <div className="relative h-14 w-14 overflow-hidden rounded-lg">
                    <Image src={product.pictureUrl} alt={product.name} fill sizes="56px" className="object-cover" />
                  </div>
                  <div>
                    <p className="font-semibold">{product.name}</p>
                    <p className="text-text-muted">Qty {qty} — ${product.price * qty}</p>
                  </div>
                </div>
              ))}
              <p className="text-text-muted">
                {paymentReady ? "Payment confirmed. Place your order to finish." : "Complete payment before placing order."}
              </p>
            </div>
          ) : null}

          <div className="mt-4 flex flex-wrap gap-2">
            <Button type="button" variant="ghost" onClick={() => (step === 0 ? router.push("/cart") : setStep((s) => s - 1))}>
              {step === 0 ? "Back to cart" : "Back"}
            </Button>
            {step === 0 ? <Button type="button" onClick={handleAddressContinue}>Continue</Button> : null}
            {step === 1 ? (
              <Button type="button" onClick={handleDeliveryContinue} disabled={loading}>
                Continue
              </Button>
            ) : null}
            {step === 3 ? (
              <Button type="button" onClick={placeOrder} disabled={loading || !paymentReady}>
                {loading ? "Placing order…" : "Place order"}
              </Button>
            ) : null}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
          </div>
        </Card>

        <Card>
          <h2 className="section-title text-lg font-semibold">Summary</h2>
          <div className="mt-3 max-h-48 space-y-2 overflow-y-auto text-sm">
<<<<<<< HEAD
            {displayLines.map(({ product, qty }) => (
              <div key={product.id} className="flex justify-between gap-2">
                <span className="line-clamp-1">{product.title}</span>
=======
            {lineItems.map(({ product, qty }) => (
              <div key={product.id} className="flex justify-between gap-2">
                <span className="line-clamp-1">{product.name}</span>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
                <span>${product.price * qty}</span>
              </div>
            ))}
          </div>
          <div className="mt-3 space-y-2 border-t border-border pt-3 text-sm">
<<<<<<< HEAD
            <p className="flex justify-between"><span>Subtotal</span><span>${subtotal}</span></p>
            <p className="flex justify-between"><span>Shipping</span><span>${shipping}</span></p>
            <p className="flex justify-between"><span>Discount</span><span>-${discount}</span></p>
            <p className="flex justify-between font-bold"><span>Total</span><span>${total}</span></p>
          </div>
          <div className="mt-3 space-y-2">
            <Input
              value={couponInput}
              onChange={(e) => {
                setCouponInput(e.target.value.toUpperCase());
                setCouponError(null);
              }}
              placeholder="Code (NOVA20, SAVE10)"
            />
            <Button type="button" variant="secondary" className="w-full" onClick={applyCoupon}>
              Apply code
            </Button>
          </div>
          {appliedCode ? (
            <p className="mt-2 text-xs text-secondary">Code {appliedCode} applied ({Math.round(discountRate * 100)}% off).</p>
          ) : null}
          {couponError ? <p className="mt-2 text-xs text-accent">{couponError}</p> : null}
=======
            <p className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></p>
            <p className="flex justify-between"><span>Shipping</span><span>${shippingPrice.toFixed(2)}</span></p>
            <p className="flex justify-between font-bold"><span>Total</span><span>${total.toFixed(2)}</span></p>
          </div>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        </Card>
      </div>
    </div>
  );
}
