<<<<<<< HEAD
import { Card } from "@/components/ui";

const orders = [
  { id: "NC-4821", customer: "Karim Ali", total: "$188", status: "In transit" },
  { id: "NC-4710", customer: "Lina Mohamed", total: "$219", status: "Delivered" },
  { id: "NC-4692", customer: "Omar Reda", total: "$129", status: "Processing" },
];

export default function AdminOrdersPage() {
  return (
    <div className="space-y-6">
      <h1 className="section-title text-3xl font-bold">View Orders</h1>
      <div className="space-y-3">
        {orders.map((order) => (
          <Card key={order.id}>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{order.id}</p>
                <p className="text-sm text-text-muted">{order.customer}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold">{order.total}</p>
                <p className="text-xs text-text-muted">{order.status}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
=======
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, Skeleton } from "@/components/ui";
import * as adminService from "@/lib/services/admin";
import type { OrderToReturnDTO } from "@/lib/types";

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<OrderToReturnDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void adminService
      .getAdminOrders()
      .then(setOrders)
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load orders"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="section-title text-3xl font-bold">View Orders</h1>
      {error ? <p className="text-sm text-accent">{error}</p> : null}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      ) : orders.length === 0 ? (
        <Card>
          <p className="text-sm text-text-muted">No orders found.</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <Link key={order.id} href={`/admin/orders/${order.id}`} className="block">
              <Card>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold">{order.id.slice(0, 8)}…</p>
                    <p className="text-sm text-text-muted">{order.userEmail}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">${order.total.toFixed(2)}</p>
                    <p className="text-xs text-text-muted">{order.status}</p>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
