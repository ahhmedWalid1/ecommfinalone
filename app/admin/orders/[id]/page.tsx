"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card, Skeleton } from "@/components/ui";
import * as adminService from "@/lib/services/admin";
import type { OrderToReturnDTO } from "@/lib/types";

export default function AdminOrderDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [orderId, setOrderId] = useState<string | null>(null);
  const [order, setOrder] = useState<OrderToReturnDTO | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    void params.then((p) => setOrderId(p.id));
  }, [params]);

  useEffect(() => {
    if (!orderId) return;
    void adminService
      .getAdminOrderById(orderId)
      .then(setOrder)
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [orderId]);

  if (loading) return <Skeleton className="h-48 w-full" />;
  if (!order) notFound();

  return (
    <div className="space-y-6">
      <Link href="/admin/orders" className="text-sm font-semibold text-primary">← Back to orders</Link>
      <h1 className="section-title text-3xl font-bold">Order {order.id.slice(0, 8)}…</h1>
      <Card>
        <p className="text-sm"><span className="text-text-muted">Customer:</span> {order.userEmail}</p>
        <p className="text-sm"><span className="text-text-muted">Status:</span> {order.status}</p>
        <p className="text-sm"><span className="text-text-muted">Total:</span> ${order.total.toFixed(2)}</p>
        <p className="text-sm"><span className="text-text-muted">Date:</span> {new Date(order.orderDate).toLocaleString()}</p>
      </Card>
      <Card>
        <h2 className="font-semibold">Items</h2>
        <ul className="mt-2 space-y-1 text-sm">
          {order.items.map((item, i) => (
            <li key={i}>{item.productName} × {item.quantity} — ${(item.price * item.quantity).toFixed(2)}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
