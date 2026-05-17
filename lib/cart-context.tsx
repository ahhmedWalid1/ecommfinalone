"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
<<<<<<< HEAD
import { products, type Product } from "@/lib/data";

const STORAGE_KEY = "novacart-cart";

export type CartLine = { productId: string; qty: number };

type CartContextValue = {
  lines: CartLine[];
  addToCart: (productId: string, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  setQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  cartCount: number;
  subtotal: number;
  lineItems: { product: Product; qty: number }[];
=======
import * as cartService from "@/lib/services/cart";
import type { BasketDTO, CartLineItem, Product } from "@/lib/types";
import { mapProductDTO } from "@/lib/utils/product";
import { getOrCreateBasketId, clearBasketId } from "@/lib/utils/basket";
import { getProductById } from "@/lib/services/products";
import { resolvePictureUrl } from "@/lib/utils/images";

type CartContextValue = {
  basketId: string | null;
  lineItems: CartLineItem[];
  isLoading: boolean;
  error: string | null;
  addToCart: (productId: number, qty?: number) => Promise<void>;
  removeFromCart: (productId: number) => Promise<void>;
  setQty: (productId: number, qty: number) => Promise<void>;
  clearCart: () => Promise<void>;
  refreshCart: () => Promise<void>;
  setDeliveryMethod: (deliveryMethodId: number) => Promise<void>;
  cartCount: number;
  subtotal: number;
  shippingPrice: number;
  basket: BasketDTO | null;
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
};

const CartContext = createContext<CartContextValue | null>(null);

<<<<<<< HEAD
function loadLines(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartLine[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(() => loadLines());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);

  const addToCart = useCallback((productId: string, qty = 1) => {
    setLines((prev) => {
      const found = prev.find((l) => l.productId === productId);
      if (found) {
        return prev.map((l) =>
          l.productId === productId ? { ...l, qty: l.qty + qty } : l,
        );
      }
      return [...prev, { productId, qty }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setLines((prev) => prev.filter((l) => l.productId !== productId));
  }, []);

  const setQty = useCallback(
    (productId: string, qty: number) => {
      if (qty < 1) {
        setLines((prev) => prev.filter((l) => l.productId !== productId));
        return;
      }
      setLines((prev) => {
        const found = prev.find((l) => l.productId === productId);
        if (!found) return [...prev, { productId, qty }];
        return prev.map((l) =>
          l.productId === productId ? { ...l, qty } : l,
        );
      });
    },
    [],
  );

  const clearCart = useCallback(() => setLines([]), []);

  const lineItems = useMemo(() => {
    return lines
      .map((line) => {
        const product = products.find((p) => p.id === line.productId);
        if (!product) return null;
        return { product, qty: line.qty };
      })
      .filter((x): x is { product: Product; qty: number } => x !== null);
  }, [lines]);

  const subtotal = useMemo(() => {
    return lineItems.reduce((sum, { product, qty }) => sum + product.price * qty, 0);
  }, [lineItems]);

  const cartCount = useMemo(
    () => lines.reduce((s, l) => s + l.qty, 0),
    [lines],
=======
function basketToLineItems(basket: BasketDTO): CartLineItem[] {
  return basket.items.map((item) => ({
    product: {
      id: item.id,
      name: item.productName ?? "Product",
      description: "",
      pictureUrl: resolvePictureUrl(item.pictureUrl ?? ""),
      price: item.price,
      productType: "",
      productBrand: "",
    },
    qty: item.quantity,
  }));
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [basket, setBasket] = useState<BasketDTO | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const persistBasket = useCallback(async (next: BasketDTO) => {
    const saved = await cartService.saveBasket(next);
    setBasket(saved);
    return saved;
  }, []);

  const refreshCart = useCallback(async () => {
    const id = getOrCreateBasketId();
    if (!id) return;
    try {
      setError(null);
      const data = await cartService.getBasket(id);
      setBasket(data);
    } catch {
      setBasket({ id, items: [], deliveryMethodId: null, shippingPrice: 0, paymentIntentID: null, clientSecret: null });
    }
  }, []);

  useEffect(() => {
    void (async () => {
      setIsLoading(true);
      await refreshCart();
      setIsLoading(false);
    })();
  }, [refreshCart]);

  const addToCart = useCallback(
    async (productId: number, qty = 1) => {
      const basketId = getOrCreateBasketId();
      let current = basket ?? {
        id: basketId,
        items: [],
        deliveryMethodId: null,
        shippingPrice: 0,
        paymentIntentID: null,
        clientSecret: null,
      };

      const existing = current.items.find((i) => i.id === productId);
      let items = [...current.items];

      if (existing) {
        items = items.map((i) =>
          i.id === productId ? { ...i, quantity: i.quantity + qty } : i,
        );
      } else {
        const product = await getProductById(productId);
        const mapped = mapProductDTO(product);
        items.push({
          id: productId,
          productName: mapped.name,
          pictureUrl: product.pictureUrl,
          price: mapped.price,
          quantity: qty,
        });
      }

      try {
        setError(null);
        await persistBasket({ ...current, id: basketId, items });
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to add to cart");
      }
    },
    [basket, persistBasket],
  );

  const removeFromCart = useCallback(
    async (productId: number) => {
      if (!basket) return;
      const items = basket.items.filter((i) => i.id !== productId);
      try {
        await persistBasket({ ...basket, items });
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to remove item");
      }
    },
    [basket, persistBasket],
  );

  const setQty = useCallback(
    async (productId: number, qty: number) => {
      if (!basket) return;
      if (qty < 1) {
        await removeFromCart(productId);
        return;
      }
      const items = basket.items.map((i) =>
        i.id === productId ? { ...i, quantity: qty } : i,
      );
      try {
        await persistBasket({ ...basket, items });
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to update quantity");
      }
    },
    [basket, persistBasket, removeFromCart],
  );

  const clearCart = useCallback(async () => {
    if (!basket?.id) return;
    try {
      await cartService.deleteBasket(basket.id);
      clearBasketId();
      setBasket(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to clear cart");
    }
  }, [basket]);

  const setDeliveryMethod = useCallback(
    async (deliveryMethodId: number) => {
      if (!basket) return;
      try {
        await persistBasket({ ...basket, deliveryMethodId });
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to set delivery method");
      }
    },
    [basket, persistBasket],
  );

  const lineItems = useMemo(() => (basket ? basketToLineItems(basket) : []), [basket]);

  const subtotal = useMemo(
    () => lineItems.reduce((sum, { product, qty }) => sum + product.price * qty, 0),
    [lineItems],
  );

  const cartCount = useMemo(
    () => lineItems.reduce((s, l) => s + l.qty, 0),
    [lineItems],
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
  );

  const value = useMemo(
    () => ({
<<<<<<< HEAD
      lines,
=======
      basketId: basket?.id ?? null,
      lineItems,
      isLoading,
      error,
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
      addToCart,
      removeFromCart,
      setQty,
      clearCart,
<<<<<<< HEAD
      cartCount,
      subtotal,
      lineItems,
    }),
    [
      lines,
=======
      refreshCart,
      setDeliveryMethod,
      cartCount,
      subtotal,
      shippingPrice: basket?.shippingPrice ?? 0,
      basket,
    }),
    [
      basket,
      lineItems,
      isLoading,
      error,
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
      addToCart,
      removeFromCart,
      setQty,
      clearCart,
<<<<<<< HEAD
      cartCount,
      subtotal,
      lineItems,
=======
      refreshCart,
      setDeliveryMethod,
      cartCount,
      subtotal,
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
