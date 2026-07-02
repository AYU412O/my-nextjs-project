"use client";

import { useState } from "react";
import { SlidersHorizontal, ChevronDown, Flame, TrendingUp, Star, Clock } from "lucide-react";
import { products, categories } from "@/lib/data";
import { ProductCard } from "./product-card";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";

const tabs = [
  { id: "all", label: "All Products", labelHi: "सभी", icon: Star },
  { id: "bestseller", label: "Best Sellers", labelHi: "बेस्टसेलर", icon: Flame },
  { id: "new", label: "New Arrivals", labelHi: "नई आवक", icon: Clock },
  { id: "trending", label: "Trending", labelHi: "ट्रेंडिंग", icon: TrendingUp },
];

export function ProductsSection() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);
  const [activeTab, setActiveTab] = useState("all");
  const [activeCat, setActiveCat] = useState("all");
  const [sort, setSort] = useState("popular");

  let filtered = [...products];
  if (activeTab === "bestseller") filtered = filtered.filter((p) => p.bestseller);
  if (activeTab === "new") filtered = filtered.filter((p) => p.badge === "New");
  if (activeTab === "trending") filtered = filtered.filter((p) => p.rating >= 4.7);
  if (activeCat !== "all") filtered = filtered.filter((p) => p.category === activeCat);

  if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
  if (sort === "rating") filtered.sort((a, b) => b.rating - a.rating);

  return (
    <section id="shop" className="bg-[#fffdf8] py-16 lg:py-24 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#c8a44d] uppercase mb-3">
              {t("Our Collection", "हमारा संग्रह")}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2a2419] tracking-tight">
              {t("Premium Ayurvedic Formulations", "प्रीमियम आयुर्वेदिक उत्पाद")}
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:inline text-sm text-[#7a6f5c]">
              {filtered.length} {t("products", "उत्पाद")}
            </span>
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="w-[170px] bg-white border-[#ece5d8] rounded-full h-10">
                <SlidersHorizontal className="h-3.5 w-3.5 mr-1.5 text-[#7a6f5c]" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">{t("Most Popular", "सबसे लोकप्रिय")}</SelectItem>
                <SelectItem value="price-low">{t("Price: Low to High", "कीमम: कम से अधिक")}</SelectItem>
                <SelectItem value="price-high">{t("Price: High to Low", "कीमम: अधिक से कम")}</SelectItem>
                <SelectItem value="rating">{t("Top Rated", "टॉप रेटेड")}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all",
                activeTab === tab.id
                  ? "bg-[#4c8c4a] text-white shadow-soft"
                  : "bg-white text-[#2a2419] border border-[#ece5d8] hover:border-[#4c8c4a] hover:text-[#4c8c4a]"
              )}
            >
              <tab.icon className="h-3.5 w-3.5" />
              {t(tab.label, tab.labelHi)}
            </button>
          ))}
        </div>

        {/* Category filter pills */}
        <div className="flex flex-wrap items-center gap-2 mb-8 pb-6 border-b border-[#ece5d8]">
          <span className="text-xs font-semibold text-[#7a6f5c] uppercase tracking-wide mr-1">
            {t("Filter:", "फ़िल्टर:")}
          </span>
          <button
            onClick={() => setActiveCat("all")}
            className={cn(
              "rounded-full px-3 py-1 text-xs font-medium transition-all",
              activeCat === "all" ? "bg-[#dce8d5] text-[#3a5a36]" : "text-[#5a5142] hover:bg-[#f4efe6]"
            )}
          >
            {t("All", "सभी")}
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCat(c.name)}
              className={cn(
                "rounded-full px-3 py-1 text-xs font-medium transition-all",
                activeCat === c.name ? "bg-[#dce8d5] text-[#3a5a36]" : "text-[#5a5142] hover:bg-[#f4efe6]"
              )}
            >
              {t(c.name, c.nameHi)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="font-serif text-2xl text-[#2a2419]">{t("No products found", "कोई उत्पाद नहीं मिला")}</p>
            <p className="text-[#7a6f5c] mt-2">{t("Try a different filter", "भिन्न फ़िल्टर आज़माएं")}</p>
          </div>
        )}

        <div className="text-center mt-12">
          <button className="inline-flex items-center gap-2 rounded-full bg-white border border-[#4c8c4a] text-[#4c8c4a] px-7 py-3 font-semibold hover:bg-[#4c8c4a] hover:text-white transition-colors">
            {t("View All Products", "सभी उत्पाद देखें")}
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
