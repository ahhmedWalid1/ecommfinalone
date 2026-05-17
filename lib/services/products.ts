import { apiClient, serverApiClient } from "@/lib/services/api-client";
import type {
  BrandDTO,
  PaginatedResult,
  ProductDTO,
  ProductQueryParams,
  TypeDTO,
} from "@/lib/types";

function toQueryParams(params: ProductQueryParams): Record<string, string | number> {
  const q: Record<string, string | number> = {};
  if (params.brandId != null) q.brandId = params.brandId;
  if (params.typeId != null) q.typeId = params.typeId;
  if (params.search) q.search = params.search;
  if (params.sort != null) q.sort = params.sort;
  if (params.pageIndex != null) q.pageIndex = params.pageIndex;
  if (params.pageSize != null) q.pageSize = params.pageSize;
  return q;
}

export async function getProducts(params: ProductQueryParams = {}) {
  return apiClient<PaginatedResult<ProductDTO>>("/Products", {
    params: toQueryParams(params),
    skipAuth: true,
  });
}

export async function getProductsServer(params: ProductQueryParams = {}) {
  return serverApiClient<PaginatedResult<ProductDTO>>("/Products", toQueryParams(params));
}

export async function getProductById(id: number) {
  return apiClient<ProductDTO>(`/Products/${id}`, { skipAuth: true });
}

export async function getProductByIdServer(id: number) {
  return serverApiClient<ProductDTO>(`/Products/${id}`);
}

export async function getBrands() {
  return apiClient<BrandDTO[]>("/Products/brands", { skipAuth: true });
}

export async function getBrandsServer() {
  return serverApiClient<BrandDTO[]>("/Products/brands");
}

export async function getTypes() {
  return apiClient<TypeDTO[]>("/Products/types", { skipAuth: true });
}

export async function getTypesServer() {
  return serverApiClient<TypeDTO[]>("/Products/types");
}
