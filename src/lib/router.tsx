"use client";

import { useEffect, useState, useCallback } from "react";

/**
 * Hash-based router. Stays on the `/` route (project constraint) but gives a
 * real multi-page experience with distinct URLs, back/forward support, and
 * deep-linking. Routes:
 *   #/                          -> home
 *   #/about                     -> about us
 *   #/shop                       -> shop (product listing)
 *   #/categories/:slug          -> category page
 *   #/product/:id               -> product detail
 *   #/ingredients                -> ingredients hub
 *   #/ingredients/:slug         -> ingredient detail
 *   #/blog                       -> wellness journal
 *   #/testimonials               -> customer reviews
 *   #/faq                        -> faqs
 *   #/contact                    -> contact
 *   #/cart                       -> cart
 *   #/checkout                   -> checkout
 *   #/wishlist                   -> wishlist
 *   #/track-order                -> track order
 *   #/account                    -> my account
 *   #/policies/:slug             -> policy pages
 */
export type Route =
  | { name: "home" }
  | { name: "about" }
  | { name: "shop" }
  | { name: "category"; slug: string }
  | { name: "product"; id: string }
  | { name: "ingredients" }
  | { name: "ingredient"; slug: string }
  | { name: "blog" }
  | { name: "testimonials" }
  | { name: "faq" }
  | { name: "contact" }
  | { name: "cart" }
  | { name: "checkout" }
  | { name: "wishlist" }
  | { name: "track-order" }
  | { name: "account" }
  | { name: "policy"; slug: string };

function parseHash(): Route {
  if (typeof window === "undefined") return { name: "home" };
  const raw = window.location.hash.replace(/^#/, "");
  const parts = raw.replace(/^\//, "").split("/").filter(Boolean);
  if (parts.length === 0) return { name: "home" };
  switch (parts[0]) {
    case "about": return { name: "about" };
    case "shop":
    case "products": return { name: "shop" };
    case "categories": return parts[1] ? { name: "category", slug: parts[1] } : { name: "shop" };
    case "product": return parts[1] ? { name: "product", id: parts[1] } : { name: "shop" };
    case "ingredients": return parts[1] ? { name: "ingredient", slug: parts[1] } : { name: "ingredients" };
    case "blog": return { name: "blog" };
    case "testimonials": return { name: "testimonials" };
    case "faq": return { name: "faq" };
    case "contact": return { name: "contact" };
    case "cart": return { name: "cart" };
    case "checkout": return { name: "checkout" };
    case "wishlist": return { name: "wishlist" };
    case "track-order": return { name: "track-order" };
    case "account": return { name: "account" };
    case "policies": return parts[1] ? { name: "policy", slug: parts[1] } : { name: "home" };
    default: return { name: "home" };
  }
}

export function useHashRoute(): [Route, (path: string) => void] {
  // CRITICAL: initialize with `home` so SSR + first client render match.
  // Reading window.location.hash during lazy init would render the hashed
  // page on client while server renders home → hydration mismatch.
  const [route, setRoute] = useState<Route>({ name: "home" });

  useEffect(() => {
    // Read the real hash once mounted (post-hydration), then keep in sync.
    // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional post-hydration route resolution
    setRoute(parseHash());
    const onChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);

  const navigate = useCallback((path: string) => {
    const target = path.startsWith("#") ? path : `#${path}`;
    if (window.location.hash === target) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.location.hash = target;
    }
  }, []);

  return [route, navigate];
}

export function routeHref(path: string): string {
  return path.startsWith("#") ? path : `#${path}`;
}
