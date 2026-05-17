<<<<<<< HEAD
import Link from "next/link";
import { Card } from "@/components/ui";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="section-title text-3xl font-bold">Profile Dashboard</h1>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-text-muted">Loyalty tier</p>
          <p className="mt-2 text-2xl font-bold text-primary">Platinum</p>
        </Card>
        <Card>
          <p className="text-sm text-text-muted">Total orders</p>
          <p className="mt-2 text-2xl font-bold">42</p>
        </Card>
        <Card>
          <p className="text-sm text-text-muted">Reward points</p>
          <p className="mt-2 text-2xl font-bold">12,800</p>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="section-title text-xl font-semibold">Personalization</h2>
          <p className="mt-2 text-sm text-text-muted">Top interests: Audio, Accessories, Gaming</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Audio", "Accessories", "Gaming"].map((x) => (
              <span key={x} className="rounded-full bg-surface-2 px-3 py-1 text-xs">
                {x}
              </span>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="section-title text-xl font-semibold">Saved preferences</h2>
          <p className="mt-2 text-sm text-text-muted">Fast shipping, premium brands, dark mode shopping.</p>
=======
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Card, Skeleton } from "@/components/ui";
import { useAuth } from "@/lib/auth-context";
import * as ordersService from "@/lib/services/orders";

export default function DashboardPage() {
  const { session, isSignedIn } = useAuth();
  const [orderCount, setOrderCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSignedIn) {
      setLoading(false);
      return;
    }
    void ordersService
      .getOrders()
      .then((orders) => setOrderCount(orders.length))
      .catch(() => setOrderCount(0))
      .finally(() => setLoading(false));
  }, [isSignedIn]);

  if (!isSignedIn) {
    return (
      <Card>
        <p className="text-sm text-text-muted">Sign in to view your dashboard.</p>
        <Link href="/login" className="mt-3 inline-flex text-sm font-semibold text-primary">Sign in</Link>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="section-title text-3xl font-bold">Profile Dashboard</h1>
      <p className="text-sm text-text-muted">Welcome, {session?.displayName}</p>
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <p className="text-sm text-text-muted">Account</p>
          <p className="mt-2 text-lg font-bold">{session?.email}</p>
        </Card>
        <Card>
          <p className="text-sm text-text-muted">Total orders</p>
          <p className="mt-2 text-2xl font-bold">{loading ? "…" : orderCount}</p>
        </Card>
        <Card>
          <p className="text-sm text-text-muted">TODO</p>
          <p className="mt-2 text-sm text-text-muted">Loyalty & rewards API not available</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        </Card>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Link href="/account/orders" className="rounded-xl border border-border bg-surface p-4 transition hover:-translate-y-1">
          Order history
        </Link>
        <Link href="/account/recently-viewed" className="rounded-xl border border-border bg-surface p-4 transition hover:-translate-y-1">
          Recently viewed
        </Link>
      </div>
    </div>
  );
}
