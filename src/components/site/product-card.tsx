"use client";

import { Heart, Eye, ShoppingBag, Star, Check, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { useStore } from "@/lib/store";
import { useMounted } from "@/lib/use-mounted";
import { routeHref } from "@/lib/router";
import type { Product } from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { language, toggleWishlist, isWishlisted, addToCart, setQuickView, addRecentlyViewed } = useStore();
  const mounted = useMounted();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);
  const wished = mounted ? isWishlisted(product.id) : false;
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 1);
    addRecentlyViewed(product.id);
    toast.success(t("Added to cart", "कार्ट में जोड़ा गया"), {
      description: product.name,
    });
  };

  const handleQuickView = (e: React.MouseEvent) => {
    e.stopPropagation();
    setQuickView(product);
    addRecentlyViewed(product.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.07 }}
      className="group relative flex flex-col bg-white rounded-3xl border border-[#ece5d8] overflow-hidden lift hover:shadow-premium hover:border-[#dce8d5]"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-[#f4efe6]">
        <div className="absolute inset-0 zoom-img">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23f4efe6' width='400' height='400'/%3E%3Cg fill='%234c8c4a' opacity='0.3'%3E%3Ccircle cx='200' cy='200' r='80'/%3E%3C/g%3E%3C/svg%3E";
            }}
          />
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && (
            <span className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-soft",
              product.badge === "Bestseller" ? "bg-[#e49b25]" : product.badge === "New" ? "bg-[#4c8c4a]" : "bg-[#c8a44d]"
            )}>
              {product.badge === "Bestseller" && <Zap className="h-2.5 w-2.5" />}
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="inline-flex items-center rounded-full bg-[#2a3b28] px-2.5 py-1 text-[10px] font-bold text-white">
              -{discount}%
            </span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={() => toggleWishlist(product.id)}
          className={cn(
            "absolute top-3 right-3 h-9 w-9 rounded-full flex items-center justify-center backdrop-blur transition-all shadow-soft",
            wished ? "bg-[#e49b25] text-white" : "bg-white/80 text-[#2a2419] hover:bg-white"
          )}
          aria-label="Toggle wishlist"
        >
          <Heart className={cn("h-4 w-4", wished && "fill-current")} />
        </button>

        {/* Hover actions */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={handleAdd}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4c8c4a] text-white text-sm font-semibold py-2.5 hover:bg-[#3a6b38] transition-colors shadow-soft"
          >
            <ShoppingBag className="h-4 w-4" />
            {t("Add", "जोड़ें")}
          </button>
          <button
            onClick={handleQuickView}
            className="h-10 w-10 rounded-full bg-white text-[#2a2419] flex items-center justify-center hover:bg-[#f4efe6] transition-colors shadow-soft"
            aria-label="Quick view"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        {/* Low stock indicator */}
        {product.stockLevel < 30 && (
          <div className="absolute top-3 right-14">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#c0392b]/95 px-2 py-0.5 text-[9px] font-bold text-white">
              {t("Low Stock", "स्टॉक कम")}
            </span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4">
        <p className="text-[11px] font-medium text-[#4c8c4a] uppercase tracking-wide">{t(product.category, product.categoryHi)}</p>
        <a href={routeHref(`/product/${product.id}`)} onClick={(e) => { e.stopPropagation(); addRecentlyViewed(product.id); }} className="text-left mt-1 block">
          <h3 className="font-serif text-[17px] leading-snug text-[#2a2419] group-hover:text-[#4c8c4a] transition-colors line-clamp-2">
            {product.name}
          </h3>
        </a>
        <p className="font-devanagari text-xs text-[#7a6f5c] mt-0.5">{product.nameHi}</p>

        <p className="text-xs text-[#5a5142] mt-2 line-clamp-2 leading-relaxed flex-1">{product.shortDesc}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mt-2.5">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "h-3 w-3",
                  i < Math.floor(product.rating) ? "fill-[#e49b25] text-[#e49b25]" : "fill-[#ece5d8] text-[#ece5d8]"
                )}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-[#2a2419]">{product.rating}</span>
          <span className="text-xs text-[#7a6f5c]">({product.reviews.toLocaleString()})</span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between mt-3 pt-3 border-t border-[#f0e9da]">
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif text-xl font-bold text-[#2a2419]">₹{product.price}</span>
            <span className="text-xs text-[#7a6f5c] line-through">₹{product.mrp}</span>
          </div>
          {product.subscription && (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#4c8c4a] bg-[#dce8d5] rounded-full px-2 py-0.5">
              <Check className="h-2.5 w-2.5" /> {t("Subscribe", "सब्सक्राइब")}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
