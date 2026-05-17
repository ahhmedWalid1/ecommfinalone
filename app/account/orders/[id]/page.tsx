<<<<<<< HEAD
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui";

const orders = [
  { id: "NC-4821", date: "Apr 17, 2026", status: "In transit", total: "$188" },
  { id: "NC-4710", date: "Apr 09, 2026", status: "Delivered", total: "$219" },
  { id: "NC-4602", date: "Mar 28, 2026", status: "Delivered", total: "$99" },
];

const steps = ["Fulfilled", "In transit", "Last mile", "Delivered"];

export default async function OrderTrackingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const order = orders.find((o) => o.id === id);
  if (!order) notFound();

  const activeIndex = Math.max(0, steps.findIndex((s) => s.toLowerCase() === order.status.toLowerCase()));
=======
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, Skeleton } from "@/components/ui";
import { useAuth } from "@/lib/auth-context";
import * as ordersService from "@/lib/services/orders";
import type { OrderToReturnDTO } from "@/lib/types";

const steps = ["Pending", "Payment Received", "In transit", "Delivered"];

export default function OrderTrackingPage({ params }: { params: Promise<{ id: string }> }) {
  const { isSignedIn } = useAuth();
  const [orderId, setOrderId] = useState<string | null>(null);
  const [order, setOrder] = useState<OrderToReturnDTO | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void params.then((p) => setOrderId(p.id));
  }, [params]);

  useEffect(() => {
    if (!orderId || !isSignedIn) return;
    void ordersService
      .getOrderById(orderId)
      .then(setOrder)
      .catch((e) => setError(e instanceof Error ? e.message : "Order not found"))
      .finally(() => setLoading(false));
  }, [orderId, isSignedIn]);

  if (!isSignedIn) {
    return (
      <Card>
        <p className="text-sm text-text-muted">Sign in to view order details.</p>
        <Link href="/login" className="mt-3 inline-flex text-sm font-semibold text-primary">Sign in</Link>
      </Card>
    );
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-10 w-64" />
        <Skeleton className="h-48 w-full" />
      </div>
    );
  }

  if (error || !order) {
    notFound();
  }

  const activeIndex = Math.max(0, steps.findIndex((s) => order.status.toLowerCase().includes(s.toLowerCase().split(" ")[0] ?? "")));
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
<<<<<<< HEAD
          <h1 className="section-title text-3xl font-bold">Order {order.id}</h1>
          <p className="mt-1 text-sm text-text-muted">{order.date} • Total {order.total}</p>
=======
          <h1 className="section-title text-3xl font-bold">Order {order.id.slice(0, 8)}…</h1>
          <p className="mt-1 text-sm text-text-muted">
            {new Date(order.orderDate).toLocaleDateString()} • Total ${order.total.toFixed(2)}
          </p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        </div>
        <Link href="/account/orders" className="text-sm font-semibold text-primary">
          Back to orders
        </Link>
      </div>

      <Card>
        <h2 className="section-title text-xl font-semibold">Tracking</h2>
<<<<<<< HEAD
=======
        <p className="mt-1 text-sm text-text-muted">Status: {order.status}</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        <div className="mt-4 grid gap-2">
          {steps.map((step, idx) => (
            <div key={step} className="flex items-center justify-between rounded-xl bg-surface-2 px-4 py-3">
              <span className="text-sm font-semibold">{step}</span>
              <span className={`text-xs ${idx <= activeIndex ? "text-secondary" : "text-text-muted"}`}>
                {idx <= activeIndex ? "Done" : "Pending"}
              </span>
            </div>
          ))}
        </div>
      </Card>

      <Card>
<<<<<<< HEAD
        <h2 className="section-title text-xl font-semibold">Shipping details</h2>
        <p className="mt-2 text-sm text-text-muted">Carrier: Nova Express • ETA: 1–2 business days • Updates in notifications.</p>
=======
        <h2 className="section-title text-xl font-semibold">Items</h2>
        <ul className="mt-3 space-y-2 text-sm">
          {order.items.map((item, i) => (
            <li key={i} className="flex justify-between">
              <span>{item.productName} × {item.quantity}</span>
              <span>${(item.price * item.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </Card>

      <Card>
        <h2 className="section-title text-xl font-semibold">Shipping details</h2>
        <p className="mt-2 text-sm text-text-muted">
          {order.address.firstName} {order.address.lastName}, {order.address.street}, {order.address.city},{" "}
          {order.address.country}
        </p>
        <p className="mt-1 text-sm text-text-muted">Delivery: {order.deliveryMethod}</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
      </Card>
    </div>
  );
}
<<<<<<< HEAD

=======
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
