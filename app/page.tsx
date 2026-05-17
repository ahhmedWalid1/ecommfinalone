import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui";
<<<<<<< HEAD
import { products } from "@/lib/data";

export default function Home() {
  const hero = products[0];
  const trending = products.filter((p) => p.isTrending).slice(0, 6);
  const featured = products.slice(6, 12);

  return (
    <div className="space-y-10">
      <section className="animate-float sheen-hover glass rounded-3xl p-6 md:p-8">
        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">New arrivals</p>
            <h1 className="section-title mt-3 text-balance text-4xl font-bold md:text-5xl">
              {hero.title}
            </h1>
            <p className="mt-3 max-w-xl text-sm text-text-muted">{hero.description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href={`/products/${hero.id}`}><Button>Shop this</Button></Link>
              <Link href="/products"><Button variant="ghost">Browse</Button></Link>
              <Link href="/categories"><Button variant="secondary">Categories</Button></Link>
            </div>
          </div>
          <div className="relative h-72 overflow-hidden rounded-2xl border border-border md:h-96">
            <Image src={hero.image} alt={hero.title} fill sizes="900px" className="object-cover" priority />
          </div>
        </div>
      </section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="section-title text-2xl font-bold">Trending</h2>
          <Link href="/products" className="text-sm font-semibold text-primary">View all</Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {trending.map((product) => <ProductCard key={product.id} product={product} />)}
        </div>
      </section>
=======
import { getProductsServer } from "@/lib/services/products";
import { mapProductDTO } from "@/lib/utils/product";

export default async function Home() {
  let products: ReturnType<typeof mapProductDTO>[] = [];
  try {
    const result = await getProductsServer({ pageIndex: 1, pageSize: 10 });
    products = result.data.map(mapProductDTO);
  } catch {
    products = [];
  }

  const hero = products[0];
  const featured = products.slice(1, 7);

  return (
    <div className="space-y-10">
      {hero ? (
        <section className="animate-float sheen-hover glass rounded-3xl p-6 md:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-text-muted">New arrivals</p>
              <h1 className="section-title mt-3 text-balance text-4xl font-bold md:text-5xl">{hero.name}</h1>
              <p className="mt-3 max-w-xl text-sm text-text-muted">{hero.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href={`/products/${hero.id}`}><Button>Shop this</Button></Link>
                <Link href="/products"><Button variant="ghost">Browse</Button></Link>
                <Link href="/categories"><Button variant="secondary">Categories</Button></Link>
              </div>
            </div>
            <div className="relative h-72 overflow-hidden rounded-2xl border border-border md:h-96">
              <Image src={hero.pictureUrl} alt={hero.name} fill sizes="900px" className="object-cover" priority />
            </div>
          </div>
        </section>
      ) : (
        <section className="rounded-3xl border border-border bg-surface p-8 text-center">
          <p className="text-text-muted">Start the API server to load products.</p>
          <Link href="/products" className="mt-3 inline-block text-primary font-semibold">Browse catalog</Link>
        </section>
      )}

      {products.length > 0 ? (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="section-title text-2xl font-bold">Trending</h2>
            <Link href="/products" className="text-sm font-semibold text-primary">View all</Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      ) : null}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="sheen-hover animate-rise rounded-3xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Fast checkout</p>
<<<<<<< HEAD
          <p className="mt-2 text-sm text-text-muted">Cart, coupons, and a step-based checkout that stays clean on mobile.</p>
=======
          <p className="mt-2 text-sm text-text-muted">Cart synced with the API, delivery methods, and Stripe payments.</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
          <Link href="/cart" className="mt-4 inline-flex text-sm font-semibold text-primary">Open cart</Link>
        </div>
        <div className="sheen-hover animate-rise rounded-3xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Smart browsing</p>
<<<<<<< HEAD
          <p className="mt-2 text-sm text-text-muted">Filter by category, rating and price. Switch grid/list instantly.</p>
=======
          <p className="mt-2 text-sm text-text-muted">Filter by type, brand, search, and sort with server pagination.</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
          <Link href="/products" className="mt-4 inline-flex text-sm font-semibold text-primary">Browse products</Link>
        </div>
        <div className="sheen-hover animate-rise rounded-3xl border border-border bg-surface p-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary">Premium details</p>
<<<<<<< HEAD
          <p className="mt-2 text-sm text-text-muted">Specs, reviews, manufacturer, and “you may also like” on every product page.</p>
=======
          <p className="mt-2 text-sm text-text-muted">Live product data from your .NET catalog API.</p>
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
          <Link href="/products" className="mt-4 inline-flex text-sm font-semibold text-primary">Explore</Link>
        </div>
      </section>

<<<<<<< HEAD
      <section className="space-y-4">
        <h2 className="section-title text-2xl font-bold">Featured</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <Link key={p.id} href={`/products/${p.id}`} className="animate-rise sheen-hover rounded-2xl border border-border bg-surface p-4">
              <div className="relative h-36 overflow-hidden rounded-xl">
                <Image src={p.image} alt={p.title} fill sizes="360px" className="object-cover" />
              </div>
              <p className="mt-3 line-clamp-2 text-sm font-semibold">{p.title}</p>
              <p className="mt-1 text-sm font-bold text-primary">${p.price}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
=======
      {featured.length > 0 ? (
        <section className="space-y-4">
          <h2 className="section-title text-2xl font-bold">Featured</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <Link key={p.id} href={`/products/${p.id}`} className="animate-rise sheen-hover rounded-2xl border border-border bg-surface p-4">
                <div className="relative h-36 overflow-hidden rounded-xl">
                  <Image src={p.pictureUrl} alt={p.name} fill sizes="360px" className="object-cover" />
                </div>
                <p className="mt-3 line-clamp-2 text-sm font-semibold">{p.name}</p>
                <p className="mt-1 text-sm font-bold text-primary">${p.price}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
