import { ProductsCatalog } from "@/components/products-catalog";
<<<<<<< HEAD
import { products } from "@/lib/data";
=======
import { getTypesServer } from "@/lib/services/products";
import { findTypeBySlug } from "@/lib/utils/product";
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)

export default async function ProductsPage({
  searchParams,
}: {
<<<<<<< HEAD
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;

  return (
    <ProductsCatalog products={products} initialCategory={params.category} />
=======
  searchParams: Promise<{ type?: string; search?: string }>;
}) {
  const params = await searchParams;
  let initialTypeId: number | undefined;
  if (params.type) {
    try {
      const types = await getTypesServer();
      const match = findTypeBySlug(types, params.type);
      initialTypeId = match?.id;
    } catch {
      initialTypeId = undefined;
    }
  }

  return (
    <ProductsCatalog
      initialTypeId={initialTypeId}
      initialSearch={params.search}
    />
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
  );
}
