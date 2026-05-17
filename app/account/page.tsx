"use client";

import { Card } from "@/components/ui";
import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { useAppPreferences } from "@/components/theme-provider";

export default function AccountPage() {
  const { isSignedIn } = useAuth();
  const { language } = useAppPreferences();

  if (!isSignedIn) {
    return (
      <div className="space-y-6">
        <section className="animate-rise rounded-3xl border border-border p-6" style={{ background: "var(--hero-gradient)" }}>
          <h1 className="section-title text-3xl font-bold text-white">
            {language === "ar" ? "الحساب" : "Account"}
          </h1>
          <p className="mt-1 text-sm text-white/90">
            {language === "ar"
              ? "الرجاء تسجيل الدخول لعرض تفاصيل حسابك."
              : "Please sign in to view your account details."}
          </p>
        </section>
        <Card>
          <Link href="/login" className="inline-flex font-semibold text-primary">
            {language === "ar" ? "تسجيل الدخول" : "Sign in"}
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="animate-rise rounded-3xl border border-border p-6" style={{ background: "var(--hero-gradient)" }}>
        <h1 className="section-title text-3xl font-bold text-white">{language === "ar" ? "حسابي" : "My Account"}</h1>
        <p className="mt-1 text-sm text-white/90">
          {language === "ar"
            ? "إدارة الملف الشخصي والطلبات والمفضلة."
            : "Manage profile, orders, favorites, and personalized recommendations."}
        </p>
      </section>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="section-title text-xl font-semibold">Profile dashboard</h2>
          <p className="mt-2 text-sm text-text-muted">Account details, preferences, and saved payment methods.</p>
          <p className="mt-3 text-xs text-primary">Profile completion: 86%</p>
          <Link href="/account/dashboard" className="mt-3 inline-flex text-sm font-semibold text-primary">Open dashboard</Link>
        </Card>
        <Card>
          <h2 className="section-title text-xl font-semibold">Order history</h2>
          <p className="mt-2 text-sm text-text-muted">Track previous orders with shipping timeline and status badges.</p>
          <div className="mt-3 inline-flex rounded-full bg-surface-2 px-3 py-1 text-xs">3 active orders</div>
          <Link href="/account/orders" className="mt-3 inline-flex text-sm font-semibold text-primary">View all orders</Link>
        </Card>
        <Card>
          <h2 className="section-title text-xl font-semibold">Wishlist</h2>
          <p className="mt-2 text-sm text-text-muted">Saved favorites with stock alerts and promo updates.</p>
          <Link href="/products" className="mt-3 inline-flex text-sm font-semibold text-primary">Open wishlist picks</Link>
        </Card>
        <Card>
          <h2 className="section-title text-xl font-semibold">Recently viewed</h2>
          <p className="mt-2 text-sm text-text-muted">Quickly revisit products and continue where you left off.</p>
          <p className="mt-3 text-xs text-text-muted">Last seen: Pulse Watch 5, ZenBook Air 14</p>
          <Link href="/account/recently-viewed" className="mt-3 inline-flex text-sm font-semibold text-primary">Open recent items</Link>
        </Card>
      </div>
    </div>
  );
}
