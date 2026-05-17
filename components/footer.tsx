import Link from "next/link";

const links = [
  { href: "/categories", label: "Categories" },
  { href: "/products", label: "Products" },
  { href: "/wishlist", label: "Wishlist" },
  { href: "/account/dashboard", label: "Dashboard" },
];

export function Footer() {
  return (
    <footer className="mt-14 border-t border-border bg-surface/80 backdrop-blur-md">
      <div className="container-premium grid gap-6 py-8 md:grid-cols-3">
        <div>
          <p className="section-title text-lg font-bold">
            NovaCart <span className="text-primary">AI</span>
          </p>
          <p className="mt-2 text-sm text-text-muted">
            Premium AI-first commerce experience with smooth, modern interaction design.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold">Explore</p>
          <div className="mt-2 flex flex-wrap gap-3">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-text-muted transition hover:text-primary">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold">Status</p>
          <p className="mt-2 text-sm text-text-muted">Fast checkout, dark mode, smart recommendations, EN/AR ready.</p>
        </div>
      </div>
    </footer>
  );
}
