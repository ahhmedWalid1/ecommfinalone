import { categories, products } from "@/lib/data";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getProducts(query?: string) {
  await wait(220);
  if (!query) return products;
  const q = query.toLowerCase();
  return products.filter(
    (product) =>
      product.title.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.brand.toLowerCase().includes(q),
  );
}

export async function getProductById(id: string) {
  await wait(140);
  return products.find((product) => product.id === id) ?? null;
}

export async function getSearchSuggestions(input: string) {
  await wait(120);
  const q = input.toLowerCase().trim();
  if (!q) return [];
  const suggestions = new Set<string>();
  products.forEach((product) => {
    if (product.title.toLowerCase().includes(q)) suggestions.add(product.title);
    if (product.category.toLowerCase().includes(q)) suggestions.add(product.category);
  });
  return Array.from(suggestions).slice(0, 6);
}

export async function getCategories() {
  await wait(90);
  return categories;
}
