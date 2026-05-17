"use client";

import { ReactNode, useState } from "react";

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const variants = {
    primary: "bg-primary text-white hover:opacity-90 hover:-translate-y-0.5 pulse-glow",
    secondary: "bg-secondary text-slate-950 hover:opacity-90 hover:-translate-y-0.5",
    ghost: "bg-transparent border border-border hover:bg-surface-2 hover:-translate-y-0.5",
  };
  return (
    <button {...props} className={`rounded-xl px-4 py-2 text-sm font-semibold transition duration-200 ${variants[variant]} ${className}`}>
      {children}
    </button>
  );
}

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className="w-full rounded-xl border border-border bg-surface px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-primary/40"
    />
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`animate-rise hover-lift rounded-2xl border border-border bg-surface p-4 shadow-[var(--shadow)] ${className}`}>{children}</div>;
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-xl bg-surface-2 ${className}`} />;
}

export function Tabs({ items }: { items: string[] }) {
  const [active, setActive] = useState(items[0]);
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <button
          key={item}
          onClick={() => setActive(item)}
          className={`rounded-full px-4 py-2 text-sm ${active === item ? "bg-primary text-white" : "bg-surface-2 text-text-muted"}`}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

export function FeatureTabs() {
  const [active, setActive] = useState<"Overview" | "Specs" | "Reviews">("Overview");

  const tabContent = {
    Overview: {
      title: "Platform Overview",
      body: "NovaCart AI blends premium commerce design with intelligent assistance, personalized merchandising, and app-like performance.",
      points: ["AI chat-led discovery", "Real-time recommendation zones", "Consistent design tokens across pages"],
    },
    Specs: {
      title: "Technical Specs",
      body: "Built on Next.js App Router, Tailwind custom theming, component-based architecture, and an API integration layer scaffold.",
      points: ["Dark mode + EN/AR persistence", "Reusable UI primitives", "SEO-ready route structure"],
    },
    Reviews: {
      title: "User Reviews",
      body: "Early testers praise speed, visual quality, and the natural-language shopping assistant experience.",
      points: ['"Feels premium and smooth"', '"Search is surprisingly smart"', '"Checkout flow is very clear"'],
    },
  }[active];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        {(["Overview", "Specs", "Reviews"] as const).map((item) => (
          <button
            key={item}
            onClick={() => setActive(item)}
            className={`rounded-full px-4 py-2 text-sm transition ${
              active === item ? "bg-primary text-white shadow-lg shadow-primary/30" : "bg-surface-2 text-text-muted hover:bg-primary/10"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="animate-rise rounded-2xl border border-border bg-surface-2 p-4">
        <h3 className="section-title text-lg font-semibold">{tabContent.title}</h3>
        <p className="mt-2 text-sm text-text-muted">{tabContent.body}</p>
        <ul className="mt-3 space-y-1 text-sm">
          {tabContent.points.map((point) => (
            <li key={point}>- {point}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function ToastPreview() {
  return (
    <div className="fixed bottom-4 right-4 z-40 rounded-xl border border-border bg-surface px-4 py-3 text-sm shadow-[var(--shadow)]">
      Coupon NOVA20 applied successfully
    </div>
  );
}
