"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Home as HomeIcon,
  ChevronRight,
  Heart,
  Eye,
  ShoppingBag,
  Star,
  Check,
  Zap,
  Loader2,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useStore } from "@/lib/store";
import { useMounted } from "@/lib/use-mounted";
import { routeHref } from "@/lib/router";
import { products } from "@/lib/data";
import type { Product } from "@/lib/data";
import { categoryPages } from "@/lib/expanded-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type SortKey = "popular" | "price-asc" | "price-desc" | "rating";

export function CategoryPage({ slug }: { slug: string }) {
  const mounted = useMounted();
  const { language, addToCart, toggleWishlist, isWishlisted, setQuickView, addRecentlyViewed } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const category = useMemo(() => categoryPages.find((c) => c.slug === slug), [slug]);

  const baseList = useMemo(() => {
    if (!category) return [] as Product[];
    switch (slug) {
      case "best-sellers":
        return products.filter((p) => p.bestseller);
      case "new-arrivals":
        return products.filter((p) => p.badge === "New");
      case "offers":
        return products.filter((p) => p.mrp > p.price);
      default:
        // Map by category name. expanded-data has slugs like 'immunity',
        // 'skin-care' etc. Try to match against product.category names.
        return products.filter(
          (p) =>
            p.category.toLowerCase().includes(category.name.toLowerCase()) ||
            category.name.toLowerCase().includes(p.category.toLowerCase())
        );
    }
  }, [slug, category]);

  const [sort, setSort] = useState<SortKey>("popular");
  const [visible, setVisible] = useState(6);

  const sorted = useMemo(() => {
    const list = baseList.slice();
    switch (sort) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        list.sort((a, b) => b.rating - a.rating);
        break;
      default:
        list.sort((a, b) => Number(!!b.bestseller) - Number(!!a.bestseller) || b.reviews - a.reviews);
    }
    return list;
  }, [baseList, sort]);

  const shown = sorted.slice(0, visible);

  if (!category) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="inline-flex h-16 w-16 rounded-2xl bg-[#f4efe6] items-center justify-center mb-4">
          <span className="text-3xl">🔍</span>
        </div>
        <h1 className="font-serif text-3xl text-[#2a2419]">{t("Category not found", "श्रेणी नहीं मिली")}</h1>
        <p className="text-[#5a5142] mt-3">
          {t("We couldn't find the category you were looking for.", "आप जो श्रेणी ढूंढ रहे हैं वह नहीं मिली।")}
        </p>
        <a
          href={routeHref("/shop")}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3a6b38] transition-colors"
        >
          <ShoppingBag className="h-4 w-4" />
          {t("Browse All Products", "सभी उत्पाद देखें")}
        </a>
      </div>
    );
  }

  const handleAdd = (e: React.MouseEvent, p: Product) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(p, 1);
    addRecentlyViewed(p.id);
    toast.success(t("Added to cart", "कार्ट में जोड़ा गया"), { description: p.name });
  };

  const handleQuickView = (p: Product) => {
    setQuickView(p);
    addRecentlyViewed(p.id);
  };

  const handleWishlist = (p: Product) => {
    toggleWishlist(p.id);
    toast.success(
      mounted && isWishlisted(p.id) ? t("Removed from wishlist", "विशलिस्ट से हटाया") : t("Saved to wishlist", "विशलिस्ट में जोड़ा"),
      { description: p.name }
    );
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-[#ece5d8] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <nav className="flex items-center text-xs text-[#7a6f5c] gap-1">
            <a href={routeHref("/")} className="inline-flex items-center gap-1 hover:text-[#4c8c4a]">
              <HomeIcon className="h-3.5 w-3.5" />
              {t("Home", "होम")}
            </a>
            <ChevronRight className="h-3 w-3" />
            <a href={routeHref("/shop")} className="hover:text-[#4c8c4a]">{t("Shop", "खरीदें")}</a>
            <ChevronRight className="h-3 w-3" />
            <span className="text-[#2a2419] font-medium">{t(category.name, category.nameHi)}</span>
          </nav>
        </div>
      </div>

      <PageHero
        hindi={category.nameHi}
        title={category.name}
        subtitle={t(category.desc, category.descHi)}
        icon={<span className="text-3xl">{category.icon}</span>}
      />

      {/* Info banner */}
      <section className="bg-white border-b border-[#ece5d8]">
        <div className="mx-auto max-w-7xl px-4 py-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-start gap-4 rounded-3xl border border-[#ece5d8] bg-[#fffdf8] p-5 sm:p-6"
          >
            <div className="hidden sm:flex h-12 w-12 shrink-0 rounded-2xl bg-[#dce8d5] items-center justify-center text-2xl">
              {category.icon}
            </div>
            <div className="flex-1">
              <p className="text-sm sm:text-base text-[#2a2419] leading-relaxed">{category.longDesc}</p>
              <p className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#4c8c4a] bg-[#dce8d5] rounded-full px-3 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4c8c4a]" />
                {baseList.length} {t("products available", "उत्पाद उपलब्ध")}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <aside className="hidden lg:block w-60 shrink-0">
            <div className="lg:sticky lg:top-28">
              <h4 className="font-serif text-base text-[#2a2419] mb-3">{t("Other Categories", "अन्य श्रेणियाँ")}</h4>
              <div className="space-y-1">
                {categoryPages
                  .filter((c) => c.slug !== slug)
                  .slice(0, 10)
                  .map((c) => (
                    <a
                      key={c.slug}
                      href={routeHref(`/categories/${c.slug}`)}
                      className="flex items-center justify-between rounded-xl px-3 py-2 text-sm text-[#2a2419] hover:bg-[#f4efe6] transition-colors group"
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-base">{c.icon}</span>
                        {t(c.name, c.nameHi)}
                      </span>
                      <ChevronRight className="h-3.5 w-3.5 text-[#7a6f5c] group-hover:text-[#4c8c4a] transition-colors" />
                    </a>
                  ))}
              </div>

              <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#4c8c4a] to-[#2a3b28] p-5 text-white">
                <h4 className="font-serif text-base mb-2">{t("Not sure what you need?", "क्या लेना है निर्णय नहीं?")}</h4>
                <p className="text-xs text-white/80 leading-relaxed mb-3">
                  {t("Take our 60-second wellness quiz for personalized recommendations.", "व्यक्तिगत सुझाव के लिए हमारी वेलनेस क्विज़ दें।")}
                </p>
                <a
                  href={routeHref("/contact")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#2a3b28] hover:bg-[#dce8d5] transition-colors"
                >
                  {t("Talk to an expert", "विशेषज्ञ से बात करें")}
                </a>
              </div>
            </div>
          </aside>

          {/* Main column */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <p className="text-sm text-[#5a5142]">
                <span className="font-semibold text-[#2a2419]">{baseList.length}</span>{" "}
                {t("products", "उत्पाद")}
              </p>
              <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
                <SelectTrigger className="h-9 w-[180px] sm:w-[210px] rounded-full border-[#ece5d8] bg-white text-sm">
                  <SelectValue placeholder={t("Sort by", "क्रमबद्ध करें")} />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="popular">{t("Most Popular", "सबसे लोकप्रिय")}</SelectItem>
                  <SelectItem value="price-asc">{t("Price: Low to High", "मूल्य: कम से अधिक")}</SelectItem>
                  <SelectItem value="price-desc">{t("Price: High to Low", "मूल्य: अधिक से कम")}</SelectItem>
                  <SelectItem value="rating">{t("Top Rated", "शीर्ष रेटेड")}</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {sorted.length === 0 ? (
              <div className="text-center py-20 px-6 rounded-3xl border border-[#ece5d8] bg-white">
                <div className="inline-flex h-16 w-16 rounded-2xl bg-[#f4efe6] items-center justify-center mb-4">
                  <span className="text-3xl">📦</span>
                </div>
                <h3 className="font-serif text-2xl text-[#2a2419]">{t("Products coming soon", "उत्पाद जल्द आ रहे हैं")}</h3>
                <p className="text-[#5a5142] mt-2 max-w-md mx-auto">
                  {t("We're curating the finest Ayurvedic formulations for this category. Explore our other categories meanwhile.", "हम इस श्रेणी के लिए सर्वश्रेष्ठ आयुर्वेदिक उत्पाद तैयार कर रहे हैं। अन्य श्रेणियाँ देखें।")}
                </p>
                <a
                  href={routeHref("/shop")}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3a6b38] transition-colors"
                >
                  {t("Browse All Products", "सभी उत्पाद देखें")}
                </a>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
                  {shown.map((p, i) => (
                    <ProductTile
                      key={p.id}
                      product={p}
                      index={i}
                      mounted={mounted}
                      wished={mounted && isWishlisted(p.id)}
                      onAdd={(e) => handleAdd(e, p)}
                      onQuickView={() => handleQuickView(p)}
                      onWishlist={() => handleWishlist(p)}
                      t={t}
                    />
                  ))}
                </div>

                {visible < sorted.length && (
                  <div className="mt-10 text-center">
                    <button
                      onClick={() => setVisible((v) => v + 6)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#4c8c4a] bg-white px-6 py-3 text-sm font-semibold text-[#4c8c4a] hover:bg-[#4c8c4a] hover:text-white transition-colors"
                    >
                      <Loader2 className="h-4 w-4" />
                      {t("Load More", "और देखें")} ({sorted.length - visible} {t("more", "और")})
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function ProductTile({
  product,
  index,
  mounted,
  wished,
  onAdd,
  onQuickView,
  onWishlist,
  t,
}: {
  product: Product;
  index: number;
  mounted: boolean;
  wished: boolean;
  onAdd: (e: React.MouseEvent) => void;
  onQuickView: () => void;
  onWishlist: () => void;
  t: (en: string, hi: string) => string;
}) {
  const discount = Math.round(((product.mrp - product.price) / product.mrp) * 100);
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.07 }}
      className="group relative flex flex-col bg-white rounded-3xl border border-[#ece5d8] overflow-hidden hover:shadow-premium hover:border-[#dce8d5] transition-all"
    >
      <div className="relative aspect-square overflow-hidden bg-[#f4efe6]">
        <a href={routeHref(`/product/${product.id}`)} className="block h-full w-full">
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
        </a>

        <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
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

        <button
          onClick={onWishlist}
          className={cn(
            "absolute top-3 right-3 h-9 w-9 rounded-full flex items-center justify-center backdrop-blur transition-all shadow-soft",
            wished ? "bg-[#e49b25] text-white" : "bg-white/80 text-[#2a2419] hover:bg-white"
          )}
          aria-label="Toggle wishlist"
        >
          <Heart className={cn("h-4 w-4", wished && "fill-current")} />
        </button>

        <div className="absolute inset-x-3 bottom-3 flex gap-2 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <button
            onClick={onAdd}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4c8c4a] text-white text-sm font-semibold py-2.5 hover:bg-[#3a6b38] transition-colors shadow-soft"
          >
            <ShoppingBag className="h-4 w-4" />
            {t("Add", "जोड़ें")}
          </button>
          <button
            onClick={onQuickView}
            className="h-10 w-10 rounded-full bg-white text-[#2a2419] flex items-center justify-center hover:bg-[#f4efe6] transition-colors shadow-soft"
            aria-label="Quick view"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-4">
        <p className="text-[11px] font-medium text-[#4c8c4a] uppercase tracking-wide">{t(product.category, product.categoryHi)}</p>
        <a href={routeHref(`/product/${product.id}`)} className="text-left mt-1">
          <h3 className="font-serif text-[17px] leading-snug text-[#2a2419] hover:text-[#4c8c4a] transition-colors line-clamp-2">
            {product.name}
          </h3>
        </a>
        <p className="font-devanagari text-xs text-[#7a6f5c] mt-0.5">{product.nameHi}</p>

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

        <div className="flex items-end justify-between mt-3 pt-3 border-t border-[#f0e9da]">
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif text-xl font-bold text-[#2a2419]">₹{product.price}</span>
            <span className="text-xs text-[#7a6f5c] line-through">₹{product.mrp}</span>
          </div>
          {mounted && product.subscription && (
            <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#4c8c4a] bg-[#dce8d5] rounded-full px-2 py-0.5">
              <Check className="h-2.5 w-2.5" /> {t("Subscribe", "सब्सक्राइब")}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
