"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Home as HomeIcon,
  ChevronRight,
  ShoppingBag,
  Check,
  Leaf,
  ScrollText,
  Beaker,
  Sparkles,
  History,
  ArrowRight,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { routeHref } from "@/lib/router";
import { ingredientDetails } from "@/lib/expanded-data";
import { cn } from "@/lib/utils";

type TabKey = "benefits" | "history" | "usage" | "research" | "ayurveda";

const TABS: { key: TabKey; label: string; labelHi: string; icon: React.ReactNode }[] = [
  { key: "benefits", label: "Benefits", labelHi: "लाभ", icon: <Check className="h-4 w-4" /> },
  { key: "history", label: "History", labelHi: "इतिहास", icon: <History className="h-4 w-4" /> },
  { key: "usage", label: "Usage", labelHi: "उपयोग", icon: <Sparkles className="h-4 w-4" /> },
  { key: "research", label: "Scientific Research", labelHi: "वैज्ञानिक अनुसंधान", icon: <Beaker className="h-4 w-4" /> },
  { key: "ayurveda", label: "Ayurvedic Importance", labelHi: "आयुर्वेदिक महत्व", icon: <ScrollText className="h-4 w-4" /> },
];

export function IngredientDetailPage({ slug }: { slug: string }) {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const ingredient = useMemo(() => ingredientDetails.find((i) => i.slug === slug), [slug]);
  const related = useMemo(
    () => ingredientDetails.filter((i) => i.slug !== slug).slice(0, 4),
    [slug]
  );
  const [tab, setTab] = useState<TabKey>("benefits");

  if (!ingredient) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="inline-flex h-16 w-16 rounded-2xl bg-[#f4efe6] items-center justify-center mb-4">
          <Leaf className="h-7 w-7 text-[#7a6f5c]" />
        </div>
        <h1 className="font-serif text-3xl text-[#2a2419]">{t("Ingredient not found", "सामग्री नहीं मिली")}</h1>
        <p className="text-[#5a5142] mt-3">
          {t("We couldn't find the ingredient you were looking for.", "आप जो सामग्री ढूंढ रहे हैं वह नहीं मिली।")}
        </p>
        <a
          href={routeHref("/ingredients")}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3a6b38] transition-colors"
        >
          <Leaf className="h-4 w-4" />
          {t("Back to Ingredients", "सामग्री पर वापस")}
        </a>
      </div>
    );
  }

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-[#ece5d8] bg-white">
        <div className="mx-auto max-w-7xl px-4 py-3">
          <nav className="flex items-center text-xs text-[#7a6f5c] gap-1 overflow-x-auto">
            <a href={routeHref("/")} className="inline-flex items-center gap-1 hover:text-[#4c8c4a] whitespace-nowrap">
              <HomeIcon className="h-3.5 w-3.5" />
              {t("Home", "होम")}
            </a>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <a href={routeHref("/ingredients")} className="hover:text-[#4c8c4a] whitespace-nowrap">
              {t("Ingredients", "सामग्री")}
            </a>
            <ChevronRight className="h-3 w-3 shrink-0" />
            <span className="text-[#2a2419] font-medium whitespace-nowrap">{t(ingredient.name, ingredient.nameHi)}</span>
          </nav>
        </div>
      </div>

      {/* Hero / two-column */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left — image */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-[#f4efe6] border border-[#ece5d8]">
                <div className="absolute inset-0 bg-sacred opacity-30" />
                <div className="absolute inset-0 zoom-img">
                  <img
                    src={ingredient.image}
                    alt={ingredient.name}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23dce8d5' width='400' height='400'/%3E%3Cg fill='%234c8c4a' opacity='0.4'%3E%3Cpath d='M200 80 C140 110 120 200 140 280 C160 260 200 260 200 260 C200 260 240 260 260 280 C280 200 260 110 200 80 Z'/%3E%3Cpath d='M200 110 L200 270' stroke='%232a3b28' stroke-width='4' fill='none'/%3E%3C/g%3E%3C/svg%3E";
                    }}
                  />
                </div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 backdrop-blur px-3 py-1.5 text-xs font-bold uppercase tracking-wide text-[#2a3b28]">
                    <Leaf className="h-3.5 w-3.5 text-[#4c8c4a]" />
                    {ingredient.family}
                  </span>
                </div>
              </div>
              <div className="pointer-events-none absolute -bottom-6 -right-6 h-32 w-32 rounded-full bg-[#dce8d5] blur-2xl opacity-60" />
            </motion.div>

            {/* Right — info */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <p className="font-devanagari text-base text-[#4c8c4a] mb-1">{ingredient.nameHi}</p>
              <h1 className="font-serif text-4xl sm:text-5xl text-[#2a2419] tracking-tight">{ingredient.name}</h1>
              <p className="text-sm italic text-[#7a6f5c] mt-2">{ingredient.latin}</p>

              <div className="flex flex-wrap items-center gap-2 mt-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dce8d5] px-3 py-1 text-xs font-semibold text-[#2a3b28]">
                  <Leaf className="h-3 w-3" />
                  {t("Plant Family:", "कुल:")} {ingredient.family}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fff8f0] border border-[#ece5d8] px-3 py-1 text-xs font-semibold text-[#2a2419]">
                  <Sparkles className="h-3 w-3 text-[#e49b25]" />
                  {ingredient.benefits.length} {t("key benefits", "मुख्य लाभ")}
                </span>
              </div>

              <p className="text-base text-[#5a5142] mt-5 leading-relaxed">{ingredient.shortDesc}</p>

              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={routeHref("/shop")}
                  className="inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] text-white px-6 py-3 text-sm font-semibold hover:bg-[#3a6b38] transition-colors shadow-soft"
                >
                  <ShoppingBag className="h-4 w-4" />
                  {t("Shop Related Products", "संबंधित उत्पाद खरीदें")}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href={routeHref("/ingredients")}
                  className="inline-flex items-center gap-2 rounded-full border border-[#ece5d8] bg-white text-[#2a2419] px-6 py-3 text-sm font-semibold hover:border-[#4c8c4a] transition-colors"
                >
                  <Leaf className="h-4 w-4" />
                  {t("All Ingredients", "सभी सामग्री")}
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Tabbed sections */}
      <section className="bg-white border-y border-[#ece5d8]">
        <div className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
          {/* Tab nav */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 -mx-1 px-1 mb-6">
            {TABS.map((tb) => (
              <button
                key={tb.key}
                onClick={() => setTab(tb.key)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors",
                  tab === tb.key
                    ? "bg-[#4c8c4a] text-white shadow-soft"
                    : "bg-[#f4efe6] text-[#2a2419] hover:bg-[#dce8d5]"
                )}
              >
                {tb.icon}
                {t(tb.label, tb.labelHi)}
              </button>
            ))}
          </div>

          {/* Tab body */}
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-[#ece5d8] bg-[#fffdf8] p-6 sm:p-8"
          >
            {tab === "benefits" && (
              <div>
                <h2 className="font-serif text-2xl text-[#2a2419] mb-1">{t("Key Benefits", "मुख्य लाभ")}</h2>
                <p className="text-sm text-[#7a6f5c] mb-5">
                  {t("What this powerful herb can do for you, supported by classical wisdom and modern science.", "इस शक्तिशाली जड़ी-बूटी से आपको क्या लाभ मिल सकता है।")}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {ingredient.benefits.map((b, i) => (
                    <motion.div
                      key={b}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="flex items-start gap-3 rounded-2xl bg-white border border-[#ece5d8] p-4"
                    >
                      <div className="flex h-7 w-7 shrink-0 rounded-full bg-[#4c8c4a] text-white items-center justify-center">
                        <Check className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-[#2a2419]">{b}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {tab === "history" && (
              <ProseBlock
                title={t("History & Origins", "इतिहास और उत्पत्ति")}
                body={ingredient.history}
              />
            )}

            {tab === "usage" && (
              <ProseBlock
                title={t("How to Use", "उपयोग का तरीका")}
                body={ingredient.usage}
                accent
              />
            )}

            {tab === "research" && (
              <ProseBlock
                title={t("Scientific Research", "वैज्ञानिक अनुसंधान")}
                body={ingredient.research}
                icon={<Beaker className="h-5 w-5 text-[#4c8c4a]" />}
              />
            )}

            {tab === "ayurveda" && (
              <ProseBlock
                title={t("Ayurvedic Importance", "आयुर्वेदिक महत्व")}
                body={ingredient.ayurveda}
                icon={<ScrollText className="h-5 w-5 text-[#4c8c4a]" />}
              />
            )}
          </motion.div>
        </div>
      </section>

      {/* Related ingredients */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex items-end justify-between mb-7">
            <div>
              <p className="font-devanagari text-sm text-[#4c8c4a] mb-1">{t("और सामग्री", "More Herbs")}</p>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#2a2419]">
                {t("Related Ingredients", "संबंधित सामग्री")}
              </h2>
            </div>
            <a
              href={routeHref("/ingredients")}
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-[#4c8c4a] hover:gap-2 transition-all"
            >
              {t("View all", "सभी देखें")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((ing, i) => (
              <motion.a
                key={ing.slug}
                href={routeHref(`/ingredients/${ing.slug}`)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex flex-col bg-white rounded-3xl border border-[#ece5d8] overflow-hidden hover:shadow-premium hover:border-[#dce8d5] transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#f4efe6]">
                  <div className="absolute inset-0 bg-sacred opacity-20" />
                  <div className="absolute inset-0 zoom-img">
                    <img
                      src={ing.image}
                      alt={ing.name}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23dce8d5' width='400' height='300'/%3E%3Cg fill='%234c8c4a' opacity='0.4'%3E%3Cpath d='M200 60 C140 80 120 160 140 220 C160 200 200 200 200 200 C200 200 240 200 260 220 C280 160 260 80 200 60 Z'/%3E%3Cpath d='M200 80 L200 220' stroke='%232a3b28' stroke-width='3' fill='none'/%3E%3C/g%3E%3C/svg%3E";
                      }}
                    />
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-lg text-[#2a2419] group-hover:text-[#4c8c4a] transition-colors">
                      {ing.name}
                    </h3>
                    <span className="font-devanagari text-sm text-[#4c8c4a]">{ing.nameHi}</span>
                  </div>
                  <p className="text-[11px] italic text-[#7a6f5c] mt-0.5">{ing.latin}</p>
                  <p className="text-xs text-[#5a5142] mt-2 line-clamp-2 leading-relaxed">{ing.shortDesc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#4c8c4a]">
                    {t("Explore", "देखें")}
                    <ArrowRight className="h-3 w-3 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function ProseBlock({
  title,
  body,
  icon,
  accent,
}: {
  title: string;
  body: string;
  icon?: React.ReactNode;
  accent?: boolean;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        {icon && (
          <span className="inline-flex h-9 w-9 rounded-xl bg-[#dce8d5] items-center justify-center">{icon}</span>
        )}
        <h2 className="font-serif text-2xl text-[#2a2419]">{title}</h2>
      </div>
      <div
        className={cn(
          "rounded-2xl p-5 sm:p-6 leading-relaxed text-[#2a2419]",
          accent ? "bg-[#fff8f0] border border-[#ece5d8]" : "bg-white border border-[#ece5d8]"
        )}
      >
        <p className="text-base leading-relaxed">{body}</p>
      </div>
    </div>
  );
}
