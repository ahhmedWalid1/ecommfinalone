"use client";

<<<<<<< HEAD
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { Button, Card, Input } from "@/components/ui";
import { Product, categories } from "@/lib/data";
import { useCart } from "@/lib/cart-context";

type SortBy = "popular" | "price-low" | "price-high" | "rating";
type ViewMode = "grid" | "list";

export function ProductsCatalog({ products, initialCategory }: { products: Product[]; initialCategory?: string }) {
  const { addToCart } = useCart();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory ?? "All");
  const [minRating, setMinRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(2000);
  const [sortBy, setSortBy] = useState<SortBy>("popular");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const filtered = useMemo(() => {
    const query = search.toLowerCase().trim();
    const result = products
      .filter((p) => (selectedCategory === "All" ? true : p.category === selectedCategory))
      .filter((p) => p.rating >= minRating)
      .filter((p) => p.price <= maxPrice)
      .filter((p) => (query ? `${p.title} ${p.brand} ${p.category}`.toLowerCase().includes(query) : true));

    const sorted = [...result];
    if (sortBy === "price-low") sorted.sort((a, b) => a.price - b.price);
    if (sortBy === "price-high") sorted.sort((a, b) => b.price - a.price);
    if (sortBy === "rating") sorted.sort((a, b) => b.rating - a.rating);
    if (sortBy === "popular") sorted.sort((a, b) => b.reviews - a.reviews);
    return sorted;
  }, [maxPrice, minRating, products, search, selectedCategory, sortBy]);
=======
import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { Button, Card, Input, Skeleton } from "@/components/ui";
import { getBrands, getProducts, getTypes } from "@/lib/services/products";
import type { BrandDTO, Product, TypeDTO } from "@/lib/types";
import { ProductSortingOptions } from "@/lib/types";
import { mapProductDTO } from "@/lib/utils/product";
import { useCart } from "@/lib/cart-context";

type SortBy = "popular" | "price-low" | "price-high" | "name";

const sortMap: Record<SortBy, ProductSortingOptions | undefined> = {
  popular: undefined,
  "price-low": ProductSortingOptions.PriceAsc,
  "price-high": ProductSortingOptions.PriceDesc,
  name: ProductSortingOptions.NameAsc,
};

type ViewMode = "grid" | "list";

export function ProductsCatalog({
  initialTypeId,
  initialSearch,
}: {
  initialTypeId?: number;
  initialSearch?: string;
}) {
  const { addToCart } = useCart();
  const [search, setSearch] = useState(initialSearch ?? "");
  const [selectedTypeId, setSelectedTypeId] = useState<number | "all">(initialTypeId ?? "all");
  const [selectedBrandId, setSelectedBrandId] = useState<number | "all">("all");
  const [sortBy, setSortBy] = useState<SortBy>("popular");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [pageIndex, setPageIndex] = useState(1);
  const [products, setProducts] = useState<Product[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [types, setTypes] = useState<TypeDTO[]>([]);
  const [brands, setBrands] = useState<BrandDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const pageSize = 9;

  useEffect(() => {
    void Promise.all([getTypes(), getBrands()])
      .then(([t, b]) => {
        setTypes(t);
        setBrands(b);
      })
      .catch(() => {});
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await getProducts({
        search: search.trim() || undefined,
        typeId: selectedTypeId === "all" ? undefined : selectedTypeId,
        brandId: selectedBrandId === "all" ? undefined : selectedBrandId,
        sort: sortMap[sortBy],
        pageIndex,
        pageSize,
      });
      setProducts(result.data.map(mapProductDTO));
      setTotalCount(result.count);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load products");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [search, selectedTypeId, selectedBrandId, sortBy, pageIndex]);

  useEffect(() => {
    void fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    setPageIndex(1);
  }, [search, selectedTypeId, selectedBrandId, sortBy]);

  const totalPages = useMemo(() => Math.max(1, Math.ceil(totalCount / pageSize)), [totalCount, pageSize]);
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)

  return (
    <div className="space-y-6">
      <div className="animate-rise flex flex-col gap-4 rounded-2xl border border-border bg-surface p-4 md:flex-row md:items-center md:justify-between">
        <h1 className="section-title text-3xl font-bold">Product Listing</h1>
        <div className="w-full md:w-80">
<<<<<<< HEAD
          <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Smart search with typo tolerance..." />
=======
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products, brands, types…"
          />
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card>
          <h2 className="section-title text-lg font-semibold">Filters</h2>
          <div className="mt-3 space-y-4 text-sm text-text-muted">
            <div>
<<<<<<< HEAD
              <p className="mb-2 font-medium text-text">Category</p>
              <div className="flex flex-wrap gap-2">
                {["All", ...categories].map((item) => (
                  <button
                    key={item}
                    onClick={() => setSelectedCategory(item)}
                    className={`rounded-full px-3 py-1 text-xs transition ${selectedCategory === item ? "bg-primary text-white" : "bg-surface-2 hover:bg-primary/10"}`}
                  >
                    {item}
=======
              <p className="mb-2 font-medium text-text">Type</p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setSelectedTypeId("all")}
                  className={`rounded-full px-3 py-1 text-xs transition ${selectedTypeId === "all" ? "bg-primary text-white" : "bg-surface-2 hover:bg-primary/10"}`}
                >
                  All
                </button>
                {types.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedTypeId(item.id)}
                    className={`rounded-full px-3 py-1 text-xs transition ${selectedTypeId === item.id ? "bg-primary text-white" : "bg-surface-2 hover:bg-primary/10"}`}
                  >
                    {item.name}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
                  </button>
                ))}
              </div>
            </div>
<<<<<<< HEAD
            <label className="block">
              <p className="font-medium text-text">Minimum rating: {minRating.toFixed(1)}</p>
              <input type="range" min={0} max={5} step={0.5} value={minRating} onChange={(e) => setMinRating(Number(e.target.value))} className="mt-2 w-full" />
            </label>
            <label className="block">
              <p className="font-medium text-text">Max price: ${maxPrice}</p>
              <input type="range" min={50} max={2000} step={10} value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="mt-2 w-full" />
            </label>
          </div>
        </Card>
        <section className="space-y-4">
          <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-3 text-sm">
            <p>{filtered.length} results</p>
=======
            <div>
              <p className="mb-2 font-medium text-text">Brand</p>
              <select
                value={selectedBrandId === "all" ? "" : selectedBrandId}
                onChange={(e) => setSelectedBrandId(e.target.value ? Number(e.target.value) : "all")}
                className="w-full rounded-lg border border-border bg-surface-2 px-2 py-2 text-sm"
              >
                <option value="">All brands</option>
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </Card>

        <section className="space-y-4">
          <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-3 text-sm">
            <p>{loading ? "Loading…" : `${totalCount} results`}</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode("grid")}
                className={`rounded-md px-2 py-1 text-xs ${viewMode === "grid" ? "bg-primary text-white" : "bg-surface-2"}`}
              >
                Grid
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`rounded-md px-2 py-1 text-xs ${viewMode === "list" ? "bg-primary text-white" : "bg-surface-2"}`}
              >
                List
              </button>
              <label className="flex items-center gap-2">
                Sort by
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortBy)}
                  className="rounded-lg border border-border bg-surface-2 px-2 py-1"
                >
<<<<<<< HEAD
                  <option value="popular">Popularity</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="rating">Rating</option>
=======
                  <option value="popular">Default</option>
                  <option value="price-low">Price: low to high</option>
                  <option value="price-high">Price: high to low</option>
                  <option value="name">Name</option>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
                </select>
              </label>
            </div>
          </div>
<<<<<<< HEAD
          {viewMode === "grid" ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filtered.map((product) => (
=======

          {error ? <p className="text-sm text-accent">{error}</p> : null}

          {loading ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-64 w-full" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <Card>
              <p className="text-sm text-text-muted">No products match your filters.</p>
            </Card>
          ) : viewMode === "grid" ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {products.map((product) => (
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
<<<<<<< HEAD
              {filtered.map((product) => (
                <article key={product.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-3 md:flex-row">
                  <div className="relative h-44 w-full overflow-hidden rounded-xl md:h-28 md:w-40">
                    <Image src={product.image} alt={product.title} fill sizes="320px" className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-text-muted">{product.category}</p>
                    <h3 className="section-title text-lg font-semibold">{product.title}</h3>
                    <p className="mt-1 text-sm text-text-muted">{product.description}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-bold text-primary">${product.price}</span>
                      <span className="text-xs text-text-muted">{product.rating} ({product.reviews})</span>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button type="button" variant="primary" onClick={() => addToCart(product.id, 1)}>
=======
              {products.map((product) => (
                <article key={product.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-3 md:flex-row">
                  <div className="relative h-44 w-full overflow-hidden rounded-xl md:h-28 md:w-40">
                    <Image src={product.pictureUrl} alt={product.name} fill sizes="320px" className="object-cover" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs text-text-muted">{product.productType}</p>
                    <h3 className="section-title text-lg font-semibold">{product.name}</h3>
                    <p className="mt-1 text-sm text-text-muted line-clamp-2">{product.description}</p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="font-bold text-primary">${product.price}</span>
                      <span className="text-xs text-text-muted">{product.productBrand}</span>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button type="button" variant="primary" onClick={() => void addToCart(product.id, 1)}>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
                        Add to Cart
                      </Button>
                      <Link href={`/products/${product.id}`}>
                        <Button type="button" variant="ghost">View</Button>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
<<<<<<< HEAD
=======

          {totalPages > 1 ? (
            <div className="flex items-center justify-center gap-2">
              <Button type="button" variant="ghost" disabled={pageIndex <= 1} onClick={() => setPageIndex((p) => p - 1)}>
                Previous
              </Button>
              <span className="text-sm text-text-muted">
                Page {pageIndex} of {totalPages}
              </span>
              <Button type="button" variant="ghost" disabled={pageIndex >= totalPages} onClick={() => setPageIndex((p) => p + 1)}>
                Next
              </Button>
            </div>
          ) : null}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
        </section>
      </div>
    </div>
  );
<<<<<<< HEAD
}
=======
}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
