"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutGrid,
  List,
  SlidersHorizontal,
  Heart,
  Eye,
  ShoppingBag,
  Star,
  Check,
  Zap,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  X,
  Search,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useStore } from "@/lib/store";
import { useMounted } from "@/lib/use-mounted";
import { routeHref } from "@/lib/router";
import { products, categories } from "@/lib/data";
import type { Product } from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const PRICE_FILTERS = [
  { id: "all", label: "All Prices", hi: "सभी मूल्य", test: () => true },
  { id: "under-500", label: "Under ₹500", hi: "₹500 से कम", test: (p: Product) => p.price < 500 },
  { id: "500-800", label: "₹500 – ₹800", hi: "₹500 – ₹800", test: (p: Product) => p.price >= 500 && p.price <= 800 },
  { id: "above-800", label: "Above ₹800", hi: "₹800 से अधिक", test: (p: Product) => p.price > 800 },
] as const;

const PAGE_SIZE = 8;

type SortKey = "popular" | "price-asc" | "price-desc" | "rating";

export function ShopPage() {
  const mounted = useMounted();
  const { language, addToCart, toggleWishlist, isWishlisted, setQuickView, addRecentlyViewed } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [priceFilter, setPriceFilter] = useState<string>("all");
  const [sort, setSort] = useState<SortKey>("popular");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let list = products.slice();
    if (activeCategory !== "all") {
      list = list.filter((p) => p.category === activeCategory);
    }
    const pf = PRICE_FILTERS.find((f) => f.id === priceFilter);
    if (pf) list = list.filter(pf.test);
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
  }, [activeCategory, priceFilter, sort]);

  // Reset to page 1 whenever the active filters change. Use the
  // "store info from previous renders" pattern from the React docs to
  // adjust state during render instead of inside an effect.
  const filterKey = `${activeCategory}|${priceFilter}|${sort}`;
  const [lastFilterKey, setLastFilterKey] = useState(filterKey);
  if (lastFilterKey !== filterKey) {
    setLastFilterKey(filterKey);
    setPage(1);
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const handleAdd = (e: React.MouseEvent, p: Product) => {
    e.stopPropagation();
    e.preventDefault();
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
      <PageHero
        hindi="खरीदें"
        title="Shop All Products"
        subtitle="Premium Ayurvedic formulations — pure botanicals, lab-tested potency, classical recipes crafted for modern wellness."
      />

      {/* Category pills */}
      <section className="border-b border-[#ece5d8] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 overflow-x-auto">
          <div className="flex items-center gap-2 min-w-max">
            <button
              onClick={() => setActiveCategory("all")}
              className={cn(
                "inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors",
                activeCategory === "all"
                  ? "bg-[#4c8c4a] text-white shadow-soft"
                  : "bg-[#f4efe6] text-[#2a2419] hover:bg-[#dce8d5]"
              )}
            >
              {t("All", "सभी")}
            </button>
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setActiveCategory(activeCategory === c.name ? "all" : c.name)}
                className={cn(
                  "inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap",
                  activeCategory === c.name
                    ? "bg-[#4c8c4a] text-white shadow-soft"
                    : "bg-[#f4efe6] text-[#2a2419] hover:bg-[#dce8d5]"
                )}
              >
                <span className="mr-1.5">{c.icon === "Shield" ? "🛡️" : c.icon === "Leaf" ? "🌿" : c.icon === "Brain" ? "🧠" : c.icon === "Sparkles" ? "✨" : c.icon === "Zap" ? "⚡" : "💧"}</span>
                {t(c.name, c.nameHi)}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex gap-8">
          {/* Sidebar (desktop) */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="lg:sticky lg:top-28 space-y-6">
              <FilterPanel
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                priceFilter={priceFilter}
                setPriceFilter={setPriceFilter}
                t={t}
              />
            </div>
          </aside>

          {/* Main column */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <p className="text-sm text-[#5a5142]">
                <span className="font-semibold text-[#2a2419]">{filtered.length}</span>{" "}
                {t("products", "उत्पाद")}
              </p>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-1.5 rounded-full border border-[#ece5d8] bg-white px-3 py-2 text-sm font-medium text-[#2a2419] hover:border-[#4c8c4a]"
                  aria-label="Open filters"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  {t("Filters", "फ़िल्टर")}
                </button>

                <Select value={sort} onValueChange={(v) => setSort(v as SortKey)}>
                  <SelectTrigger className="h-9 w-[170px] sm:w-[200px] rounded-full border-[#ece5d8] bg-white text-sm">
                    <SelectValue placeholder={t("Sort by", "क्रमबद्ध करें")} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">{t("Most Popular", "सबसे लोकप्रिय")}</SelectItem>
                    <SelectItem value="price-asc">{t("Price: Low to High", "मूल्य: कम से अधिक")}</SelectItem>
                    <SelectItem value="price-desc">{t("Price: High to Low", "मूल्य: अधिक से कम")}</SelectItem>
                    <SelectItem value="rating">{t("Top Rated", "शीर्ष रेटेड")}</SelectItem>
                  </SelectContent>
                </Select>

                <div className="hidden sm:flex items-center rounded-full border border-[#ece5d8] bg-white p-1">
                  <button
                    onClick={() => setView("grid")}
                    className={cn(
                      "h-7 w-7 rounded-full flex items-center justify-center transition-colors",
                      view === "grid" ? "bg-[#4c8c4a] text-white" : "text-[#2a2419] hover:bg-[#f4efe6]"
                    )}
                    aria-label="Grid view"
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => setView("list")}
                    className={cn(
                      "h-7 w-7 rounded-full flex items-center justify-center transition-colors",
                      view === "list" ? "bg-[#4c8c4a] text-white" : "text-[#2a2419] hover:bg-[#f4efe6]"
                    )}
                    aria-label="List view"
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active filter chips */}
            {(activeCategory !== "all" || priceFilter !== "all") && (
              <div className="flex flex-wrap items-center gap-2 mb-4">
                {activeCategory !== "all" && (
                  <Chip label={activeCategory} onClear={() => setActiveCategory("all")} />
                )}
                {priceFilter !== "all" && (
                  <Chip
                    label={PRICE_FILTERS.find((f) => f.id === priceFilter)?.label ?? ""}
                    onClear={() => setPriceFilter("all")}
                  />
                )}
              </div>
            )}

            {/* Empty state */}
            {filtered.length === 0 ? (
              <div className="text-center py-20 px-6 rounded-3xl border border-[#ece5d8] bg-white">
                <div className="inline-flex h-16 w-16 rounded-2xl bg-[#f4efe6] items-center justify-center mb-4">
                  <Search className="h-7 w-7 text-[#7a6f5c]" />
                </div>
                <h3 className="font-serif text-2xl text-[#2a2419]">{t("No products found", "कोई उत्पाद नहीं मिला")}</h3>
                <p className="text-[#5a5142] mt-2 max-w-md mx-auto">
                  {t("Try adjusting your filters or explore our full collection.", "अपने फ़िल्टर बदलें या हमारा संग्रह देखें।")}
                </p>
                <button
                  onClick={() => {
                    setActiveCategory("all");
                    setPriceFilter("all");
                  }}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3a6b38] transition-colors"
                >
                  {t("Reset Filters", "फ़िल्टर रीसेट करें")}
                </button>
              </div>
            ) : view === "grid" ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
                {pageItems.map((p, i) => (
                  <GridCard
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
            ) : (
              <div className="space-y-4">
                {pageItems.map((p, i) => (
                  <ListRow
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
            )}

            {/* Pagination */}
            {filtered.length > 0 && (
              <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-sm text-[#5a5142]">
                  {t("Showing", "दिखा रहे")} {(safePage - 1) * PAGE_SIZE + 1}–
                  {Math.min(safePage * PAGE_SIZE, filtered.length)} {t("of", "कुल")} {filtered.length}
                </p>
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                    disabled={safePage === 1}
                    className="h-9 w-9 rounded-full border border-[#ece5d8] bg-white flex items-center justify-center disabled:opacity-40 hover:border-[#4c8c4a] transition-colors"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  {Array.from({ length: totalPages }).map((_, i) => {
                    const num = i + 1;
                    return (
                      <button
                        key={num}
                        onClick={() => setPage(num)}
                        className={cn(
                          "h-9 w-9 rounded-full text-sm font-medium flex items-center justify-center transition-colors",
                          num === safePage
                            ? "bg-[#4c8c4a] text-white"
                            : "border border-[#ece5d8] bg-white text-[#2a2419] hover:border-[#4c8c4a]"
                        )}
                      >
                        {num}
                      </button>
                    );
                  })}
                  <button
                    onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                    disabled={safePage === totalPages}
                    className="h-9 w-9 rounded-full border border-[#ece5d8] bg-white flex items-center justify-center disabled:opacity-40 hover:border-[#4c8c4a] transition-colors"
                    aria-label="Next page"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      {mobileFiltersOpen && (
        <div className="lg:hidden fixed inset-0 z-[60] flex">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative ml-auto h-full w-[85%] max-w-sm bg-[#fffdf8] shadow-2xl overflow-y-auto">
            <div className="sticky top-0 flex items-center justify-between px-5 py-4 bg-white border-b border-[#ece5d8]">
              <h3 className="font-serif text-lg text-[#2a2419]">{t("Filters", "फ़िल्टर")}</h3>
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="h-8 w-8 rounded-full bg-[#f4efe6] flex items-center justify-center"
                aria-label="Close filters"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="p-5">
              <FilterPanel
                activeCategory={activeCategory}
                setActiveCategory={setActiveCategory}
                priceFilter={priceFilter}
                setPriceFilter={setPriceFilter}
                t={t}
              />
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="mt-6 w-full rounded-full bg-[#4c8c4a] py-3 text-sm font-semibold text-white hover:bg-[#3a6b38] transition-colors"
              >
                {t("Show", "दिखाएँ")} {filtered.length} {t("results", "परिणाम")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

/* ---------- Sub-components ---------- */

function FilterPanel({
  activeCategory,
  setActiveCategory,
  priceFilter,
  setPriceFilter,
  t,
}: {
  activeCategory: string;
  setActiveCategory: (v: string) => void;
  priceFilter: string;
  setPriceFilter: (v: string) => void;
  t: (en: string, hi: string) => string;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h4 className="font-serif text-base text-[#2a2419] mb-3">{t("Price Range", "मूल्य श्रेणी")}</h4>
        <div className="space-y-1.5">
          {PRICE_FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setPriceFilter(f.id)}
              className={cn(
                "w-full text-left rounded-xl px-3 py-2 text-sm transition-colors",
                priceFilter === f.id
                  ? "bg-[#4c8c4a] text-white font-medium"
                  : "text-[#2a2419] hover:bg-[#f4efe6]"
              )}
            >
              {t(f.label, f.hi)}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="font-serif text-base text-[#2a2419] mb-3">{t("Categories", "श्रेणियाँ")}</h4>
        <div className="space-y-1.5">
          <button
            onClick={() => setActiveCategory("all")}
            className={cn(
              "w-full flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors",
              activeCategory === "all"
                ? "bg-[#dce8d5] text-[#2a2419] font-medium"
                : "text-[#2a2419] hover:bg-[#f4efe6]"
            )}
          >
            <span>{t("All Categories", "सभी श्रेणियाँ")}</span>
            <span className="text-xs text-[#7a6f5c]">{products.length}</span>
          </button>
          {categories.map((c) => {
            const count = products.filter((p) => p.category === c.name).length;
            return (
              <button
                key={c.id}
                onClick={() => setActiveCategory(activeCategory === c.name ? "all" : c.name)}
                className={cn(
                  "w-full flex items-center justify-between rounded-xl px-3 py-2 text-sm transition-colors",
                  activeCategory === c.name
                    ? "bg-[#dce8d5] text-[#2a2419] font-medium"
                    : "text-[#2a2419] hover:bg-[#f4efe6]"
                )}
              >
                <span>{t(c.name, c.nameHi)}</span>
                <span className="text-xs text-[#7a6f5c]">{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Help card */}
      <div className="rounded-2xl bg-gradient-to-br from-[#4c8c4a] to-[#2a3b28] p-5 text-white">
        <div className="inline-flex h-10 w-10 rounded-xl bg-white/15 items-center justify-center mb-3">
          <MessageCircle className="h-5 w-5" />
        </div>
        <h4 className="font-serif text-base mb-1">{t("Need Help?", "मदद चाहिए?")}</h4>
        <p className="text-xs text-white/80 leading-relaxed mb-3">
          {t("Our Ayurvedic experts are one message away.", "हमारे आयुर्वेदिक विशेषज्ञ संपर्क में हैं।")}
        </p>
        <a
          href="https://wa.me/918000000000"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#2a3b28] hover:bg-[#dce8d5] transition-colors"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          {t("Chat on WhatsApp", "व्हाट्सऐप पर चैट")}
        </a>
      </div>
    </div>
  );
}

function Chip({ label, onClear }: { label: string; onClear: () => void }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dce8d5] px-3 py-1 text-xs font-medium text-[#2a2419]">
      {label}
      <button onClick={onClear} className="hover:text-[#4c8c4a]" aria-label="Clear filter">
        <X className="h-3 w-3" />
      </button>
    </span>
  );
}

function GridCard({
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
      transition={{ duration: 0.5, delay: (index % 4) * 0.07 }}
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

function ListRow({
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
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
      className="group flex flex-col sm:flex-row gap-4 bg-white rounded-3xl border border-[#ece5d8] overflow-hidden hover:shadow-premium hover:border-[#dce8d5] transition-all p-3"
    >
      <a
        href={routeHref(`/product/${product.id}`)}
        className="relative block sm:w-44 md:w-52 shrink-0 aspect-square sm:aspect-auto rounded-2xl overflow-hidden bg-[#f4efe6]"
      >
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
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {product.badge && (
            <span className={cn(
              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white",
              product.badge === "Bestseller" ? "bg-[#e49b25]" : product.badge === "New" ? "bg-[#4c8c4a]" : "bg-[#c8a44d]"
            )}>
              {product.badge === "Bestseller" && <Zap className="h-2 w-2" />}
              {product.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="inline-flex items-center rounded-full bg-[#2a3b28] px-2 py-0.5 text-[9px] font-bold text-white">
              -{discount}%
            </span>
          )}
        </div>
      </a>

      <div className="flex-1 flex flex-col py-1 pr-1 min-w-0">
        <p className="text-[11px] font-medium text-[#4c8c4a] uppercase tracking-wide">{t(product.category, product.categoryHi)}</p>
        <a href={routeHref(`/product/${product.id}`)}>
          <h3 className="font-serif text-xl text-[#2a2419] hover:text-[#4c8c4a] transition-colors mt-1">{product.name}</h3>
        </a>
        <p className="font-devanagari text-xs text-[#7a6f5c] mt-0.5">{product.nameHi}</p>
        <p className="text-sm text-[#5a5142] mt-2 line-clamp-2 leading-relaxed">{product.shortDesc}</p>

        <div className="flex items-center gap-1.5 mt-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "h-3.5 w-3.5",
                  i < Math.floor(product.rating) ? "fill-[#e49b25] text-[#e49b25]" : "fill-[#ece5d8] text-[#ece5d8]"
                )}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-[#2a2419]">{product.rating}</span>
          <span className="text-xs text-[#7a6f5c]">({product.reviews.toLocaleString()} {t("reviews", "समीक्षा")})</span>
        </div>

        <div className="mt-auto pt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-baseline gap-1.5">
            <span className="font-serif text-2xl font-bold text-[#2a2419]">₹{product.price}</span>
            <span className="text-sm text-[#7a6f5c] line-through">₹{product.mrp}</span>
            {mounted && product.subscription && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#4c8c4a] bg-[#dce8d5] rounded-full px-2 py-0.5 ml-1">
                <Check className="h-2.5 w-2.5" /> {t("Subscribe", "सब्सक्राइब")}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={onWishlist}
              className={cn(
                "h-10 w-10 rounded-full flex items-center justify-center border transition-colors",
                wished
                  ? "bg-[#e49b25] border-[#e49b25] text-white"
                  : "bg-white border-[#ece5d8] text-[#2a2419] hover:border-[#4c8c4a]"
              )}
              aria-label="Toggle wishlist"
            >
              <Heart className={cn("h-4 w-4", wished && "fill-current")} />
            </button>
            <button
              onClick={onQuickView}
              className="h-10 w-10 rounded-full bg-white border border-[#ece5d8] text-[#2a2419] flex items-center justify-center hover:border-[#4c8c4a] transition-colors"
              aria-label="Quick view"
            >
              <Eye className="h-4 w-4" />
            </button>
            <button
              onClick={onAdd}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#4c8c4a] text-white text-sm font-semibold px-4 py-2.5 hover:bg-[#3a6b38] transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              {t("Add to Cart", "कार्ट में जोड़ें")}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
