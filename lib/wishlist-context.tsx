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

const STORAGE_KEY = "novacart-wishlist";

type WishlistContextValue = {
  ids: string[];
  add: (productId: string) => void;
  remove: (productId: string) => void;
  toggle: (productId: string) => void;
  has: (productId: string) => boolean;
  count: number;
=======
import * as wishlistService from "@/lib/services/wishlist";
import { useAuth } from "@/lib/auth-context";

type WishlistContextValue = {
  ids: number[];
  isLoading: boolean;
  error: string | null;
  add: (productId: number) => Promise<void>;
  remove: (productId: number) => Promise<void>;
  toggle: (productId: number) => Promise<void>;
  has: (productId: number) => boolean;
  count: number;
  refresh: () => Promise<void>;
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
};

const WishlistContext = createContext<WishlistContextValue | null>(null);

<<<<<<< HEAD
function loadIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((x): x is string => typeof x === "string");
  } catch {
    return [];
  }
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(() => loadIds());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  }, [ids]);

  const add = useCallback((productId: string) => {
    setIds((prev) => (prev.includes(productId) ? prev : [...prev, productId]));
  }, []);

  const remove = useCallback((productId: string) => {
    setIds((prev) => prev.filter((id) => id !== productId));
  }, []);

  const toggle = useCallback((productId: string) => {
    setIds((prev) => (prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId]));
  }, []);

  const has = useCallback((productId: string) => ids.includes(productId), [ids]);
=======
export function WishlistProvider({ children }: { children: ReactNode }) {
  const { isSignedIn } = useAuth();
  const [ids, setIds] = useState<number[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    if (!isSignedIn) {
      setIds([]);
      return;
    }
    setIsLoading(true);
    try {
      const data = await wishlistService.getWishlist();
      setIds(data.productIds ?? []);
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load wishlist");
      setIds([]);
    } finally {
      setIsLoading(false);
    }
  }, [isSignedIn]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const add = useCallback(
    async (productId: number) => {
      if (!isSignedIn) return;
      try {
        const data = await wishlistService.addToWishlist(productId);
        setIds(data.productIds ?? []);
        setError(null);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to add to wishlist");
      }
    },
    [isSignedIn],
  );

  const remove = useCallback(
    async (productId: number) => {
      if (!isSignedIn) return;
      try {
        const data = await wishlistService.removeFromWishlist(productId);
        setIds(data.productIds ?? []);
        setError(null);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to remove from wishlist");
      }
    },
    [isSignedIn],
  );

  const toggle = useCallback(
    async (productId: number) => {
      if (ids.includes(productId)) await remove(productId);
      else await add(productId);
    },
    [ids, add, remove],
  );

  const has = useCallback((productId: number) => ids.includes(productId), [ids]);
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)

  const value = useMemo(
    () => ({
      ids,
<<<<<<< HEAD
=======
      isLoading,
      error,
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
      add,
      remove,
      toggle,
      has,
      count: ids.length,
<<<<<<< HEAD
    }),
    [add, has, ids, remove, toggle],
=======
      refresh,
    }),
    [ids, isLoading, error, add, remove, toggle, has, refresh],
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
  );

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within WishlistProvider");
  return ctx;
}
<<<<<<< HEAD

=======
>>>>>>> 3b2bd30 (Update e-commerce API fixes and improvements)
