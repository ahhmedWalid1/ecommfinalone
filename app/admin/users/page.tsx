<<<<<<< HEAD
import { Card } from "@/components/ui";

const users = [
  { name: "Karim Ali", role: "Customer", status: "Active", orders: 14 },
  { name: "Lina Mohamed", role: "Customer", status: "Active", orders: 9 },
  { name: "Admin Team", role: "Admin", status: "Active", orders: 0 },
];

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <h1 className="section-title text-3xl font-bold">Manage Users</h1>
      <div className="space-y-3">
        {users.map((user) => (
          <Card key={user.name}>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold">{user.name}</p>
                <p className="text-sm text-text-muted">{user.role}</p>
              </div>
              <div className="text-right">
                <p className="text-sm">{user.status}</p>
                <p className="text-xs text-text-muted">{user.orders} orders</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
=======
"use client";

import { useEffect, useState } from "react";
import { Card, Skeleton } from "@/components/ui";
import * as adminService from "@/lib/services/admin";
import type { AdminUserDTO } from "@/lib/types";

export default function AdminUsersPage() {
  const [users, setUsers] = useState<AdminUserDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    void adminService
      .getAdminUsers()
      .then(setUsers)
      .catch((e) => setError(e instanceof Error ? e.message : "Failed to load users"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="section-title text-3xl font-bold">Manage Users</h1>
      {error ? <p className="text-sm text-accent">{error}</p> : null}
      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-20 w-full" />
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {users.map((user) => (
            <Card key={user.id}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{user.displayName}</p>
                  <p className="text-sm text-text-muted">{user.email}</p>
                  <p className="text-xs text-text-muted">{user.roles.join(", ")}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm">{user.phoneNumber ?? "—"}</p>
                  <p className="text-xs text-text-muted">{user.ordersCount} orders</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
    </div>
  );
}
