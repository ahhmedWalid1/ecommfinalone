"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useAppPreferences } from "@/components/theme-provider";
import { Footer } from "@/components/footer";
import { useCart } from "@/lib/cart-context";
import { t } from "@/lib/i18n";
import { useAuth } from "@/lib/auth-context";

const navItems = [
  { href: "/", labelKey: "home" },
  { href: "/categories", labelKey: "categories" },
  { href: "/products", labelKey: "products" },
  { href: "/wishlist", labelKey: "wishlist" },
  { href: "/cart", labelKey: "cart" },
  { href: "/account", labelKey: "account" },
  { href: "/help", labelKey: "help" },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { toggleTheme, theme, toggleLanguage, language } = useAppPreferences();
  const { cartCount } = useCart();
  const { isSignedIn, isAdmin, signOut } = useAuth();

  return (
    <div className="min-h-screen text-text">
      <header className="sticky top-0 z-50 border-b border-border glass">
        <div className="container-premium flex h-16 items-center justify-between">
          <Link href="/" className="section-title text-xl font-bold">
            NovaCart <span className="text-primary">AI</span>
          </Link>
          <nav className="hidden items-center gap-5 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm ${pathname === item.href ? "text-primary font-semibold" : "text-text-muted"}`}
              >
                {item.labelKey === "cart" && cartCount > 0 ? (
                  <span className="inline-flex items-center gap-1" suppressHydrationWarning>
                    {t("cart", language)}
                    <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] font-bold text-white">
                      {cartCount}
                    </span>
                  </span>
                ) : (
                  <span suppressHydrationWarning>{t(item.labelKey, language)}</span>
                )}
              </Link>
            ))}
            {isSignedIn ? (
              <>
                {isAdmin ? (
                  <Link href="/admin" className="rounded-lg border border-border px-3 py-1.5 text-sm text-text-muted transition hover:bg-surface-2">
                    Admin
                  </Link>
                ) : null}
                <button
                  type="button"
                  className="rounded-lg border border-border px-3 py-1.5 text-sm text-text-muted transition hover:bg-surface-2"
                  onClick={signOut}
                  suppressHydrationWarning
                >
                  {language === "ar" ? "تسجيل الخروج" : "Sign out"}
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="rounded-lg border border-border px-3 py-1.5 text-sm text-text-muted transition hover:bg-surface-2">
                  <span suppressHydrationWarning>{t("signin", language)}</span>
                </Link>
                <Link href="/register" className="rounded-lg bg-primary px-3 py-1.5 text-sm font-semibold text-white transition hover:opacity-90">
                  <span suppressHydrationWarning>{t("register", language)}</span>
                </Link>
              </>
            )}
          </nav>
          <div className="flex items-center gap-2">
            <button className="rounded-lg border border-border px-2 py-1 text-xs" onClick={toggleLanguage}>
              <span suppressHydrationWarning>{language.toUpperCase()}</span>
            </button>
            <button className="rounded-lg border border-border px-2 py-1 text-xs" onClick={toggleTheme}>
              <span suppressHydrationWarning>{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
            <button className="rounded-lg border border-border px-2 py-1 text-xs md:hidden" onClick={() => setOpen((v) => !v)}>
              Menu
            </button>
          </div>
        </div>
        {open ? (
          <div className="container-premium flex flex-col gap-2 py-3 md:hidden">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-lg bg-surface-2 px-3 py-2 text-sm">
                {item.labelKey === "cart" && cartCount > 0
                  ? `${t("cart", language)} (${cartCount})`
                  : t(item.labelKey, language)}
              </Link>
            ))}
            {isSignedIn ? (
              <>
                {isAdmin ? (
                  <Link href="/admin" className="rounded-lg border border-border px-3 py-2 text-sm">
                    Admin
                  </Link>
                ) : null}
                <button type="button" className="rounded-lg border border-border px-3 py-2 text-sm" onClick={signOut}>
                  {language === "ar" ? "تسجيل الخروج" : "Sign out"}
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="rounded-lg border border-border px-3 py-2 text-sm">
                  <span suppressHydrationWarning>{t("signin", language)}</span>
                </Link>
                <Link href="/register" className="rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-white">
                  <span suppressHydrationWarning>{t("register", language)}</span>
                </Link>
              </>
            )}
          </div>
        ) : null}
      </header>
      <main className="container-premium py-8">{children}</main>
      <Footer />
    </div>
  );
}
