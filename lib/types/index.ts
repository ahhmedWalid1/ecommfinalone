/** Mirrors backend DTOs — keep in sync with ECommerce.Shared */

export type ProductDTO = {
  id: number;
  name: string;
  description: string;
  pictureUrl: string;
  price: number;
  productType: string;
  productBrand: string;
};

export type BrandDTO = {
  id: number;
  name: string;
};

export type TypeDTO = {
  id: number;
  name: string;
};

export type PaginatedResult<T> = {
  pageIndex: number;
  pageSize: number;
  count: number;
  data: T[];
};

export enum ProductSortingOptions {
  NameAsc = 1,
  NameDesc = 2,
  PriceAsc = 3,
  PriceDesc = 4,
}

export type ProductQueryParams = {
  brandId?: number;
  typeId?: number;
  search?: string;
  sort?: ProductSortingOptions;
  pageIndex?: number;
  pageSize?: number;
};

export type UserDTO = {
  email: string;
  displayName: string;
  token: string;
  roles: string[];
};

export type LoginDTO = {
  email: string;
  password: string;
};

export type RegisterDTO = {
  email: string;
  displayName: string;
  userName: string;
  password: string;
  phoneNumber: string;
};

export type AddressDTO = {
  firstName: string;
  lastName: string;
  city: string;
  street: string;
  country: string;
};

export type BasketItemDTO = {
  id: number;
  productName: string | null;
  pictureUrl: string | null;
  price: number;
  quantity: number;
};

export type BasketDTO = {
  id: string;
  deliveryMethodId: number | null;
  shippingPrice: number;
  paymentIntentID: string | null;
  clientSecret: string | null;
  items: BasketItemDTO[];
};

export type DeliveryMethodDTO = {
  id: number;
  shortName: string;
  description: string;
  deliveryTime: string;
  price: number;
};

export type OrderDTO = {
  basketId: string;
  deliveryMethodId: number;
  shipToAddress: AddressDTO;
};

export type OrderItemDTO = {
  productName: string;
  pictureUrl: string;
  price: number;
  quantity: number;
};

export type OrderToReturnDTO = {
  id: string;
  userEmail: string;
  items: OrderItemDTO[];
  address: AddressDTO;
  deliveryMethod: string;
  paymentIntentId: string;
  status: string;
  orderDate: string;
  subtotal: number;
  total: number;
};

export type WishlistDTO = {
  userEmail: string;
  productIds: number[];
};

export type AdminUserDTO = {
  id: string;
  email: string;
  displayName: string;
  phoneNumber: string | null;
  roles: string[];
  ordersCount: number;
};

export type AdminOrderQueryParams = {
  userEmail?: string;
  status?: string;
};

/** UI-friendly product shape used across components */
export type Product = {
  id: number;
  name: string;
  description: string;
  pictureUrl: string;
  price: number;
  productType: string;
  productBrand: string;
};

export type CartLineItem = {
  product: Product;
  qty: number;
};
