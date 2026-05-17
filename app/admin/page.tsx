"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
<<<<<<< HEAD
import { FormEvent, useState } from "react";
import { Button, Card, Input } from "@/components/ui";
import { useAuth } from "@/lib/auth-context";

export default function AdminPage() {
  const { isAdmin, signIn, signOut, session } = useAuth();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
=======
import { FormEvent, useEffect, useState } from "react";
import { Button, Card, Input, Skeleton } from "@/components/ui";
import { useAuth } from "@/lib/auth-context";
import * as adminService from "@/lib/services/admin";

export default function AdminPage() {
  const { isAdmin, signIn, signOut, session, isSignedIn, isLoading } = useAuth();
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({ users: 0, orders: 0, revenue: 0 });
  const [statsLoading, setStatsLoading] = useState(false);

  useEffect(() => {
    if (!isAdmin) return;
    setStatsLoading(true);
    void Promise.all([adminService.getAdminUsers(), adminService.getAdminOrders()])
      .then(([users, orders]) => {
        const revenue = orders.reduce((sum, o) => sum + o.total, 0);
        setStats({ users: users.length, orders: orders.length, revenue });
      })
      .catch(() => {})
      .finally(() => setStatsLoading(false));
  }, [isAdmin]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const email = String(form.get("email") ?? "");
    const password = String(form.get("password") ?? "");
<<<<<<< HEAD
    const res = signIn(email, password);
=======
    const res = await signIn(email, password);
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
    if (!res.ok) {
      setError(res.error ?? "Invalid credentials");
      return;
    }
    router.refresh();
  };

<<<<<<< HEAD
  if (!isAdmin) {
=======
  if (isLoading) {
    return <Skeleton className="h-64 w-full" />;
  }

  if (!isSignedIn || !isAdmin) {
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
    return (
      <div className="mx-auto max-w-md space-y-5">
        <h1 className="section-title text-3xl font-bold">Admin Login</h1>
        <Card>
          <form className="space-y-3" onSubmit={handleSubmit}>
            <Input name="email" placeholder="Admin email" type="email" required />
            <Input name="password" placeholder="Password" type="password" required />
            <Button type="submit" className="w-full">Sign in</Button>
            {error ? <p className="text-sm text-accent">{error}</p> : null}
<<<<<<< HEAD
            <p className="text-xs text-text-muted">Demo admin: admin@novacart.ai / Admin1234</p>
=======
            <p className="text-xs text-text-muted">Use an account with Admin or SuperAdmin role.</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="section-title text-3xl font-bold">Admin Panel</h1>
          <p className="text-sm text-text-muted">{session?.email}</p>
        </div>
        <button className="rounded-lg border border-border px-3 py-2 text-sm" onClick={signOut}>
          Sign out
        </button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
<<<<<<< HEAD
          <p className="text-sm text-text-muted">Revenue</p>
          <p className="section-title mt-2 text-2xl font-bold">$124,540</p>
        </Card>
        <Card>
          <p className="text-sm text-text-muted">Orders</p>
          <p className="section-title mt-2 text-2xl font-bold">1,842</p>
        </Card>
        <Card>
          <p className="text-sm text-text-muted">Conversion</p>
          <p className="section-title mt-2 text-2xl font-bold">5.2%</p>
        </Card>
        <Card>
          <p className="text-sm text-text-muted">Returning users</p>
          <p className="section-title mt-2 text-2xl font-bold">68%</p>
=======
          <p className="text-sm text-text-muted">Revenue (orders total)</p>
          <p className="section-title mt-2 text-2xl font-bold">
            {statsLoading ? "…" : `$${stats.revenue.toFixed(0)}`}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-text-muted">Orders</p>
          <p className="section-title mt-2 text-2xl font-bold">{statsLoading ? "…" : stats.orders}</p>
        </Card>
        <Card>
          <p className="text-sm text-text-muted">Users</p>
          <p className="section-title mt-2 text-2xl font-bold">{statsLoading ? "…" : stats.users}</p>
        </Card>
        <Card>
          <p className="text-sm text-text-muted">TODO</p>
          <p className="section-title mt-2 text-sm font-bold text-text-muted">Dashboard analytics API</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        </Card>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card>
          <h2 className="section-title text-xl font-semibold">Manage products</h2>
<<<<<<< HEAD
          <p className="mt-2 text-sm text-text-muted">Create, edit, inventory, and discount rules.</p>
=======
          <p className="mt-2 text-sm text-text-muted">
            {/* TODO: Backend missing — POST/PUT/DELETE /api/Admin/products */}
            Read-only list until admin product CRUD endpoints exist.
          </p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
          <Link href="/admin/products" className="mt-3 inline-flex text-sm font-semibold text-primary">Open</Link>
        </Card>
        <Card>
          <h2 className="section-title text-xl font-semibold">Manage users</h2>
<<<<<<< HEAD
          <p className="mt-2 text-sm text-text-muted">Roles, access policies, and customer lifecycle metrics.</p>
=======
          <p className="mt-2 text-sm text-text-muted">Live data from GET /api/Admin/users</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
          <Link href="/admin/users" className="mt-3 inline-flex text-sm font-semibold text-primary">Open</Link>
        </Card>
        <Card>
          <h2 className="section-title text-xl font-semibold">View orders</h2>
<<<<<<< HEAD
          <p className="mt-2 text-sm text-text-muted">Status pipeline, fulfillment alerts, and refunds queue.</p>
=======
          <p className="mt-2 text-sm text-text-muted">Live data from GET /api/Admin/orders</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
          <Link href="/admin/orders" className="mt-3 inline-flex text-sm font-semibold text-primary">Open</Link>
        </Card>
      </div>
    </div>
  );
}
