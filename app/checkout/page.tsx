import { CheckoutFlow } from "@/components/checkout-flow";

<<<<<<< HEAD
export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const params = await searchParams;
  return (
    <div className="space-y-6">
      <h1 className="section-title text-3xl font-bold">Checkout</h1>
      <CheckoutFlow selectedProductId={params.product} />
=======
export default function CheckoutPage() {
  return (
    <div className="space-y-6">
      <h1 className="section-title text-3xl font-bold">Checkout</h1>
      <CheckoutFlow />
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
    </div>
  );
}
