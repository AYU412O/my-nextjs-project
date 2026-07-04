"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product } from "@/lib/data";

export type CartItem = {
  product: Product;
  quantity: number;
  subscription?: boolean;
};

type StoreState = {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  cartOpen: boolean;
  searchOpen: boolean;
  quickView: Product | null;
  language: "en" | "hi";

  addToCart: (product: Product, quantity?: number, subscription?: boolean) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;

  toggleWishlist: (id: string) => void;
  isWishlisted: (id: string) => boolean;

  addRecentlyViewed: (id: string) => void;

  setCartOpen: (open: boolean) => void;
  setSearchOpen: (open: boolean) => void;
  setQuickView: (product: Product | null) => void;
  setLanguage: (lang: "en" | "hi") => void;

  cartCount: () => number;
  cartTotal: () => number;
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      cart: [],
      wishlist: [],
      recentlyViewed: [],
      cartOpen: false,
      searchOpen: false,
      quickView: null,
      language: "en",

      addToCart: (product, quantity = 1, subscription = false) =>
        set((state) => {
          const existing = state.cart.find((i) => i.product.id === product.id);
          if (existing) {
            return {
              cart: state.cart.map((i) =>
                i.product.id === product.id
                  ? { ...i, quantity: i.quantity + quantity, subscription }
                  : i
              ),
            };
          }
          return { cart: [...state.cart, { product, quantity, subscription }] };
        }),

      removeFromCart: (id) =>
        set((state) => ({ cart: state.cart.filter((i) => i.product.id !== id) })),

      updateQuantity: (id, quantity) =>
        set((state) => ({
          cart: state.cart.map((i) =>
            i.product.id === id
              ? { ...i, quantity: Math.max(1, quantity) }
              : i
          ),
        })),

      clearCart: () => set({ cart: [] }),

      toggleWishlist: (id) =>
        set((state) => ({
          wishlist: state.wishlist.includes(id)
            ? state.wishlist.filter((w) => w !== id)
            : [...state.wishlist, id],
        })),

      isWishlisted: (id) => get().wishlist.includes(id),

      addRecentlyViewed: (id) =>
        set((state) => ({
          recentlyViewed: [id, ...state.recentlyViewed.filter((r) => r !== id)].slice(0, 8),
        })),

      setCartOpen: (open) => set({ cartOpen: open }),
      setSearchOpen: (open) => set({ searchOpen: open }),
      setQuickView: (product) => set({ quickView: product }),
      setLanguage: (lang) => set({ language: lang }),

      cartCount: () => get().cart.reduce((sum, i) => sum + i.quantity, 0),
      cartTotal: () => get().cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    }),
    {
      name: "amrutang-store",
      // Defer rehydration from localStorage until after mount so SSR HTML and
      // the first client render match (prevents hydration mismatches).
      skipHydration: true,
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        recentlyViewed: state.recentlyViewed,
        language: state.language,
      }),
    }
  )
);

/**
 * Call once on the client (inside useEffect) after mount to load persisted
 * state from localStorage. Safe to call repeatedly.
 */
export function hydrateStore() {
  if (typeof window !== "undefined") {
    useStore.persist.rehydrate();
  }
}
