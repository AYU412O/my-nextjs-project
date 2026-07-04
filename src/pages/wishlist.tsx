"use client";

import { motion } from "framer-motion";
import {
  Heart,
  ShoppingBag,
  Plus,
  Star,
  Trash2,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { useStore } from "@/lib/store";
import { useMounted } from "@/lib/use-mounted";
import { routeHref } from "@/lib/router";
import { products } from "@/lib/data";
import { toast } from "sonner";

export function WishlistPage() {
  const mounted = useMounted();
  const {
    wishlist,
    language,
    addToCart,
    toggleWishlist,
    cart,
  } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const items = products.filter((p) => wishlist.includes(p.id));
  const cartIds = new Set(cart.map((c) => c.product.id));
  const recommended = products.filter((p) => !wishlist.includes(p.id)).slice(0, 4);

  const handleAddToCart = (p: (typeof products)[number]) => {
    addToCart(p, 1);
    toast.success(t("Added to cart", "कार्ट में जोड़ा गया"), {
      description: p.name,
    });
  };

  const handleRemove = (p: (typeof products)[number]) => {
    toggleWishlist(p.id);
    toast.success(t("Removed from wishlist", "विशलिस्ट से हटाया गया"), {
      description: p.name,
    });
  };

  const handleMoveAllToCart = () => {
    let added = 0;
    items.forEach((p) => {
      if (!cartIds.has(p.id)) {
        addToCart(p, 1);
        added++;
      }
    });
    if (added > 0) {
      toast.success(
        t(`${added} item${added > 1 ? "s" : ""} moved to cart`, `${added} वस्तुएँ कार्ट में जोड़ी गईं`)
      );
    } else {
      toast.info(
        t("All items already in cart", "सभी वस्तुएँ पहले से कार्ट में हैं")
      );
    }
  };

  // Empty state — gate on mounted
  if (mounted && items.length === 0) {
    return (
      <>
        <PageHero
          hindi="इच्छा सूची"
          title="Your Wishlist"
          subtitle={t(
            "Save your favourite Ayurvedic essentials for later.",
            "अपने पसंदीदा आयुर्वेदिक उत्पाद बाद के लिए सहेजें।"
          )}
        />
        <section className="mx-auto max-w-3xl px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-[#ece5d8] bg-white p-10 sm:p-16 text-center"
          >
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#f4efe6]">
              <Heart className="h-10 w-10 text-[#c9bfa8]" />
            </div>
            <h2 className="font-serif text-3xl text-[#2a2419]">
              {t("Your wishlist is empty", "आपकी इच्छा सूची खाली है")}
            </h2>
            <p className="mt-3 text-[#7a6f5c] max-w-md mx-auto">
              {t(
                "Tap the heart icon on any product to save it here for later.",
                "किसी भी उत्पाद पर हार्ट आइकन टैप करके उसे यहाँ सहेजें।"
              )}
            </p>
            <a
              href={routeHref("/shop")}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] px-7 py-3.5 font-semibold text-white hover:bg-[#3a6b38] transition-colors shadow-soft"
            >
              {t("Discover Products", "उत्पाद खोजें")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Recommended */}
          <div className="mt-14">
            <h3 className="font-serif text-2xl text-[#2a2419] mb-6 text-center">
              {t("Trending Now", "अभी ट्रेंडिंग")}
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {recommended.map((p) => (
                <RecommendedCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        hindi="इच्छा सूची"
        title="Your Wishlist"
        subtitle={t(
          "Save your favourite Ayurvedic essentials for later.",
          "अपने पसंदीदा आयुर्वेदिक उत्पाद बाद के लिए सहेजें।"
        )}
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        {/* Breadcrumb + actions */}
        <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-[#7a6f5c]">
            <a href={routeHref("/")} className="hover:text-[#4c8c4a]">
              {t("Home", "होम")}
            </a>
            <span>/</span>
            <span className="text-[#2a2419] font-medium">{t("Wishlist", "इच्छा सूची")}</span>
          </div>
          <div className="flex items-center gap-3">
            <a
              href={routeHref("/shop")}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4c8c4a] hover:gap-2 transition-all"
            >
              <ArrowLeft className="h-4 w-4" />
              {t("Continue Shopping", "खरीदारी जारी रखें")}
            </a>
            {items.length > 0 && (
              <button
                onClick={handleMoveAllToCart}
                className="inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#3a6b38] transition-colors shadow-soft"
              >
                <ShoppingBag className="h-4 w-4" />
                {t("Move All to Cart", "सभी को कार्ट में जोड़ें")}
              </button>
            )}
          </div>
        </div>

        <div className="mb-6">
          <h2 className="font-serif text-2xl text-[#2a2419]">
            {t("Saved Items", "सहेजी गई वस्तुएँ")}
            <span className="ml-2 text-sm font-sans text-[#7a6f5c]">
              ({mounted ? items.length : 0})
            </span>
          </h2>
        </div>

        {/* Grid */}
        {mounted ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {items.map((p, idx) => {
              const inCart = cartIds.has(p.id);
              const discount = Math.round(
                ((p.mrp - p.price) / p.mrp) * 100
              );
              return (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="group flex flex-col rounded-3xl border border-[#ece5d8] bg-white overflow-hidden hover:shadow-soft transition-shadow"
                >
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden bg-[#f4efe6]">
                    <a href={routeHref(`/product/${p.id}`)}>
                      <img
                        src={p.image}
                        alt={p.name}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23f4efe6' width='200' height='200'/%3E%3C/svg%3E";
                        }}
                      />
                    </a>
                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                      {p.badge && (
                        <span
                          className={`inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-soft ${
                            p.badge === "Bestseller"
                              ? "bg-[#e49b25]"
                              : p.badge === "New"
                              ? "bg-[#4c8c4a]"
                              : "bg-[#c8a44d]"
                          }`}
                        >
                          {p.badge}
                        </span>
                      )}
                      {discount > 0 && (
                        <span className="inline-flex items-center rounded-full bg-[#2a3b28] px-2.5 py-1 text-[10px] font-bold text-white">
                          -{discount}%
                        </span>
                      )}
                    </div>
                    {/* Remove */}
                    <button
                      onClick={() => handleRemove(p)}
                      className="absolute top-3 right-3 h-9 w-9 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-soft text-[#c0392b] hover:bg-[#c0392b] hover:text-white transition-colors"
                      aria-label="Remove"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Body */}
                  <div className="flex flex-col flex-1 p-4">
                    <p className="text-[11px] font-medium text-[#4c8c4a] uppercase tracking-wide">
                      {t(p.category, p.categoryHi)}
                    </p>
                    <a href={routeHref(`/product/${p.id}`)}>
                      <h3 className="font-serif text-[17px] leading-snug text-[#2a2419] hover:text-[#4c8c4a] transition-colors line-clamp-2 mt-1">
                        {p.name}
                      </h3>
                    </a>
                    <p className="font-devanagari text-xs text-[#7a6f5c] mt-0.5">
                      {p.nameHi}
                    </p>

                    {/* Rating */}
                    <div className="flex items-center gap-1.5 mt-2.5">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < Math.floor(p.rating)
                                ? "fill-[#e49b25] text-[#e49b25]"
                                : "fill-[#ece5d8] text-[#ece5d8]"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs font-medium text-[#2a2419]">
                        {p.rating}
                      </span>
                      <span className="text-xs text-[#7a6f5c]">
                        ({p.reviews.toLocaleString()})
                      </span>
                    </div>

                    {/* Price */}
                    <div className="flex items-baseline gap-1.5 mt-3">
                      <span className="font-serif text-xl font-bold text-[#2a2419]">
                        ₹{p.price}
                      </span>
                      <span className="text-xs text-[#7a6f5c] line-through">
                        ₹{p.mrp}
                      </span>
                    </div>

                    {/* Actions */}
                    <div className="mt-auto pt-4 flex gap-2">
                      <button
                        onClick={() => handleAddToCart(p)}
                        disabled={inCart}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4c8c4a] text-white text-sm font-semibold py-2.5 hover:bg-[#3a6b38] transition-colors shadow-soft disabled:opacity-60 disabled:cursor-not-allowed"
                      >
                        {inCart ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            {t("In Cart", "कार्ट में")}
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            {t("Add to Cart", "कार्ट में जोड़ें")}
                          </>
                        )}
                      </button>
                      <a
                        href={routeHref(`/product/${p.id}`)}
                        className="h-10 px-4 rounded-full border border-[#ece5d8] text-[#2a2419] text-sm font-semibold flex items-center justify-center hover:border-[#4c8c4a] hover:text-[#4c8c4a] transition-colors"
                      >
                        {t("View", "देखें")}
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="aspect-[3/4] rounded-3xl border border-[#ece5d8] bg-white animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Recommended */}
        {recommended.length > 0 && (
          <div className="mt-16">
            <div className="flex items-end justify-between mb-6">
              <h3 className="font-serif text-2xl text-[#2a2419]">
                {t("You May Also Like", "आपको यह भी पसंद आएगा")}
              </h3>
              <a
                href={routeHref("/shop")}
                className="text-sm font-semibold text-[#4c8c4a] hover:underline"
              >
                {t("View all", "सभी देखें")}
              </a>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {recommended.map((p) => (
                <RecommendedCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );

  function RecommendedCard({
    product,
  }: {
    product: (typeof products)[number];
  }) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="group flex flex-col rounded-3xl border border-[#ece5d8] bg-white overflow-hidden hover:shadow-soft transition-shadow"
      >
        <a
          href={routeHref(`/product/${product.id}`)}
          className="relative aspect-square overflow-hidden bg-[#f4efe6]"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23f4efe6' width='200' height='200'/%3E%3C/svg%3E";
            }}
          />
          {product.badge && (
            <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-[#4c8c4a] px-2 py-0.5 text-[9px] font-bold uppercase text-white">
              <Sparkles className="h-2 w-2" />
              {product.badge}
            </span>
          )}
        </a>
        <div className="p-3 flex flex-col flex-1">
          <div className="flex items-center gap-1 mb-1">
            <Star className="h-3 w-3 fill-[#e49b25] text-[#e49b25]" />
            <span className="text-[11px] font-medium text-[#2a2419]">
              {product.rating}
            </span>
          </div>
          <h4 className="font-serif text-sm text-[#2a2419] line-clamp-2 leading-snug">
            {product.name}
          </h4>
          <div className="mt-auto pt-2 flex items-center justify-between">
            <span className="font-serif font-bold text-[#2a2419]">
              ₹{product.price}
            </span>
            <button
              onClick={() => handleAddToCart(product)}
              className="h-8 w-8 rounded-full bg-[#4c8c4a] text-white flex items-center justify-center hover:bg-[#3a6b38] transition-colors"
              aria-label="Add to cart"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }
}
