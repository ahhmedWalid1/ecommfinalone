<<<<<<< HEAD
import { Card } from "@/components/ui";
import Link from "next/link";

const orders = [
  { id: "NC-4821", date: "Apr 17, 2026", status: "In transit", total: "$188" },
  { id: "NC-4710", date: "Apr 09, 2026", status: "Delivered", total: "$219" },
  { id: "NC-4602", date: "Mar 28, 2026", status: "Delivered", total: "$99" },
];
=======
"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Card, Skeleton } from "@/components/ui";
import { useAuth } from "@/lib/auth-context";
import * as ordersService from "@/lib/services/orders";
import type { OrderToReturnDTO } from "@/lib/types";

function OrderHistoryContent() {
  const { isSignedIn } = useAuth();
  const searchParams = useSearchParams();
  const placed = searchParams.get("placed") === "1";
  const [orders, setOrders] = useState<OrderToReturnDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isSignedIn) {
      setLoading(false);
      return;
    }
    void ordersService
      .getOrders()
      .then(setOrders)
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load orders"))
      .finally(() => setLoading(false));
  }, [isSignedIn]);

  if (!isSignedIn) {
    return (
      <Card>
        <p className="text-sm text-text-muted">Sign in to view your orders.</p>
        <Link href="/login" className="mt-3 inline-flex text-sm font-semibold text-primary">Sign in</Link>
      </Card>
    );
  }

  return (
    <>
      {placed ? (
        <p className="rounded-lg bg-secondary/20 px-3 py-2 text-sm text-secondary">Order placed successfully.</p>
      ) : null}
      {error ? <p className="text-sm text-accent">{error}</p> : null}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <Card>
          <p className="text-sm text-text-muted">No orders yet.</p>
          <Link href="/products" className="mt-3 inline-flex text-sm font-semibold text-primary">Start shopping</Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link key={order.id} href={`/account/orders/${order.id}`} className="block">
              <Card>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-semibold">Order {order.id.slice(0, 8)}…</p>
                  <span className="rounded-full bg-surface-2 px-3 py-1 text-xs">{order.status}</span>
                </div>
                <p className="mt-1 text-sm text-text-muted">
                  {new Date(order.orderDate).toLocaleDateString()}
                </p>
                <p className="mt-2 text-sm font-semibold">${order.total.toFixed(2)}</p>
                <p className="mt-2 text-xs text-primary">Track order</p>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </>
  );
}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)

export default function OrderHistoryPage() {
  return (
    <div className="space-y-6">
      <h1 className="section-title text-3xl font-bold">Order History</h1>
<<<<<<< HEAD
      <div className="space-y-3">
        {orders.map((order) => (
          <Link key={order.id} href={`/account/orders/${order.id}`} className="block">
            <Card>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="font-semibold">{order.id}</p>
                <span className="rounded-full bg-surface-2 px-3 py-1 text-xs">{order.status}</span>
              </div>
              <p className="mt-1 text-sm text-text-muted">{order.date}</p>
              <p className="mt-2 text-sm font-semibold">{order.total}</p>
              <p className="mt-2 text-xs text-primary">Track order</p>
            </Card>
          </Link>
        ))}
      </div>
=======
      <Suspense fallback={<Skeleton className="h-32 w-full" />}>
        <OrderHistoryContent />
      </Suspense>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
    </div>
  );
}
