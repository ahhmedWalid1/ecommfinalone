import Image from "next/image";
import Link from "next/link";
<<<<<<< HEAD
import { categories, products } from "@/lib/data";

function toSlug(value: string) {
  return value.toLowerCase().replace(/\s+/g, "-");
}

export default function CategoriesPage() {
  const categoryImages: Record<string, string> = {
    Audio: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=1200&q=80",
    Gaming: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=1200&q=80",
    Wearables: "https://images.unsplash.com/photo-1523475496153-3d6cc6c22a18?auto=format&fit=crop&w=1200&q=80",
    "Smart Home": "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1200&q=80",
    Laptops: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1200&q=80",
    Accessories: "https://images.unsplash.com/photo-1512508561942-18fbe1d1cf0c?auto=format&fit=crop&w=1200&q=80",
  };
=======
import { getProductsServer, getTypesServer } from "@/lib/services/products";
import { toTypeSlug } from "@/lib/utils/product";

export default async function CategoriesPage() {
  let types: { id: number; name: string; count: number }[] = [];
  try {
    const [typeList, products] = await Promise.all([
      getTypesServer(),
      getProductsServer({ pageIndex: 1, pageSize: 100 }),
    ]);
    types = typeList.map((t) => ({
      id: t.id,
      name: t.name,
      count: products.data.filter((p) => p.productType === t.name).length,
    }));
  } catch {
    types = [];
  }
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)

  return (
    <div className="space-y-6">
      <section className="animate-float sheen-hover glass rounded-3xl p-6 md:p-8">
        <h1 className="section-title text-3xl font-bold">Categories</h1>
<<<<<<< HEAD
        <p className="mt-2 text-sm text-text-muted">Photo-led collections. Tap one to start browsing.</p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category, index) => {
          const count = products.filter((p) => p.category === category).length;
          const img = `${categoryImages[category]}&sig=${index + 1}`;
          return (
            <Link
              key={category}
              href={`/categories/${toSlug(category)}`}
              className="animate-rise sheen-hover group overflow-hidden rounded-3xl border border-border bg-surface shadow-[var(--shadow)]"
            >
              <div className="relative h-44">
                <Image src={img} alt={category} fill sizes="600px" className="object-cover transition duration-500 group-hover:scale-[1.03]" />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">{count} products</p>
                <h2 className="section-title mt-1 text-xl font-semibold">{category}</h2>
                <p className="mt-2 text-sm text-text-muted">Open collection</p>
              </div>
            </Link>
          );
        })}
      </section>
=======
        <p className="mt-2 text-sm text-text-muted">Product types from the catalog API. Tap one to browse.</p>
      </section>

      {types.length === 0 ? (
        <p className="text-sm text-text-muted">No categories available. Ensure the API is running.</p>
      ) : (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {types.map((type, index) => (
            <Link
              key={type.id}
              href={`/categories/${toTypeSlug(type.name)}`}
              className="animate-rise sheen-hover group overflow-hidden rounded-3xl border border-border bg-surface shadow-[var(--shadow)]"
            >
              <div className="relative h-44 bg-gradient-to-br from-primary/20 to-secondary/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-4xl font-bold text-primary/40">{type.name.charAt(0)}</span>
                </div>
                <Image
                  src={`https://images.unsplash.com/photo-1518444065439-e933c06ce9cd?auto=format&fit=crop&w=600&q=80&sig=${index}`}
                  alt={type.name}
                  fill
                  sizes="600px"
                  className="object-cover opacity-60 transition duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-primary">{type.count} products</p>
                <h2 className="section-title mt-1 text-xl font-semibold">{type.name}</h2>
                <p className="mt-2 text-sm text-text-muted">Open collection</p>
              </div>
            </Link>
          ))}
        </section>
      )}
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
    </div>
  );
}
