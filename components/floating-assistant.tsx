"use client";

import { useMemo, useState } from "react";
<<<<<<< HEAD
import { products } from "@/lib/data";
=======
import Link from "next/link";
import { getProducts } from "@/lib/services/products";
import type { Product } from "@/lib/types";
import { mapProductDTO } from "@/lib/utils/product";
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
import { Input } from "@/components/ui";

export function FloatingAssistant() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
<<<<<<< HEAD

  const suggestions = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    return products
      .filter((p) => `${p.title} ${p.category} ${p.brand}`.toLowerCase().includes(q))
      .slice(0, 3);
  }, [query]);
=======
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  const debouncedSearch = useMemo(() => {
    let timer: ReturnType<typeof setTimeout>;
    return (q: string) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const trimmed = q.trim();
        if (!trimmed) {
          setSuggestions([]);
          return;
        }
        setLoading(true);
        void getProducts({ search: trimmed, pageIndex: 1, pageSize: 3 })
          .then((r) => setSuggestions(r.data.map(mapProductDTO)))
          .catch(() => setSuggestions([]))
          .finally(() => setLoading(false));
      }, 300);
    };
  }, []);
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {open ? (
        <div className="glass mb-3 w-[320px] rounded-2xl p-4">
          <p className="section-title text-sm font-semibold">AI Shopping Assistant</p>
<<<<<<< HEAD
          <p className="mt-1 text-xs text-text-muted">Try: find me cheap gaming headphones</p>
          <div className="mt-3">
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search naturally..." />
          </div>
          <div className="mt-3 space-y-2">
            {suggestions.length === 0 ? (
              <p className="text-xs text-text-muted">No suggestions yet. Keep typing.</p>
            ) : (
              suggestions.map((item) => (
                <div key={item.id} className="rounded-xl bg-surface-2 px-3 py-2 text-xs">
                  <p className="font-semibold">{item.title}</p>
                  <p className="text-text-muted">${item.price} - {item.category}</p>
                </div>
=======
          <p className="mt-1 text-xs text-text-muted">Search the live catalog</p>
          <div className="mt-3">
            <Input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                debouncedSearch(e.target.value);
              }}
              placeholder="Search naturally..."
            />
          </div>
          <div className="mt-3 space-y-2">
            {loading ? (
              <p className="text-xs text-text-muted">Searching…</p>
            ) : suggestions.length === 0 ? (
              <p className="text-xs text-text-muted">No suggestions yet. Keep typing.</p>
            ) : (
              suggestions.map((item) => (
                <Link key={item.id} href={`/products/${item.id}`} className="block rounded-xl bg-surface-2 px-3 py-2 text-xs hover:bg-primary/10">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-text-muted">${item.price} — {item.productType}</p>
                </Link>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
              ))
            )}
          </div>
        </div>
      ) : null}
<<<<<<< HEAD
      <button className="rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white shadow-[var(--shadow)]" onClick={() => setOpen((v) => !v)}>
=======
      <button
        className="rounded-full bg-primary px-4 py-3 text-sm font-semibold text-white shadow-[var(--shadow)]"
        onClick={() => setOpen((v) => !v)}
      >
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        {open ? "Close AI" : "Ask AI"}
      </button>
    </div>
  );
}
