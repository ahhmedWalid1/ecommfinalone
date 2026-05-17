import Link from "next/link";
import { notFound } from "next/navigation";
<<<<<<< HEAD
import { ProductCard } from "@/components/product-card";
import { categories, products } from "@/lib/data";

function toSlug(value: string) {
  return value.toLowerCase().replace(/\s+/g, "-");
}

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  const matched = categories.find((item) => toSlug(item) === category);
  if (!matched) notFound();
  const items = products.filter((product) => product.category === matched);
=======
import { ProductsCatalog } from "@/components/products-catalog";
import { getTypesServer } from "@/lib/services/products";
import { findTypeBySlug } from "@/lib/utils/product";

export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params;
  let typeId: number | undefined;
  let typeName: string | undefined;
  try {
    const types = await getTypesServer();
    const match = findTypeBySlug(types, category);
    if (!match) notFound();
    typeId = match.id;
    typeName = match.name;
  } catch {
    notFound();
  }
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)

  return (
    <div className="space-y-6">
      <section className="animate-rise rounded-3xl border border-border p-6" style={{ background: "var(--hero-gradient)" }}>
<<<<<<< HEAD
        <h1 className="section-title text-3xl font-bold text-white">{matched}</h1>
        <p className="mt-2 text-sm text-white/90">{items.length} products curated for this category.</p>
        <Link href={`/products?category=${encodeURIComponent(matched)}`} className="mt-4 inline-flex rounded-lg bg-white/20 px-3 py-2 text-sm text-white transition hover:bg-white/30">
          Open full listing with filters
        </Link>
      </section>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
=======
        <h1 className="section-title text-3xl font-bold text-white">{typeName}</h1>
        <p className="mt-2 text-sm text-white/90">Products filtered by type from the API.</p>
        <Link
          href={`/products?type=${encodeURIComponent(category)}`}
          className="mt-4 inline-flex rounded-lg bg-white/20 px-3 py-2 text-sm text-white transition hover:bg-white/30"
        >
          Open full listing with filters
        </Link>
      </section>
      <ProductsCatalog initialTypeId={typeId} />
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
    </div>
  );
}
