import type { Product, ProductDTO } from "@/lib/types";
import { resolvePictureUrl } from "@/lib/utils/images";

export function mapProductDTO(dto: ProductDTO): Product {
  return {
    id: dto.id,
    name: dto.name,
    description: dto.description,
    pictureUrl: resolvePictureUrl(dto.pictureUrl),
    price: dto.price,
    productType: dto.productType,
    productBrand: dto.productBrand,
  };
}

export function toTypeSlug(name: string): string {
  return name.toLowerCase().replace(/\s+/g, "-");
}

export function findTypeBySlug<T extends { id: number; name: string }>(
  types: T[],
  slug: string,
): T | undefined {
  return types.find((t) => toTypeSlug(t.name) === slug);
}
