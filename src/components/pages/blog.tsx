"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Clock, ArrowRight, BookOpen, Sparkles, X } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { useStore } from "@/lib/store";
import { routeHref } from "@/lib/router";
import { blogPosts } from "@/lib/data";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  { id: "all", label: "All", labelHi: "सभी" },
  { id: "Lifestyle", label: "Lifestyle", labelHi: "जीवनशैली" },
  { id: "Nutrition", label: "Nutrition", labelHi: "पोषण" },
  { id: "Immunity", label: "Immunity", labelHi: "रोग प्रतिरोधक क्षमता" },
  { id: "Hair Care", label: "Hair Care", labelHi: "बाल देखभाल" },
  { id: "Skin Care", label: "Skin Care", labelHi: "त्वचा देखभाल" },
];

const extraPosts = [
  {
    title: "5 Ayurvedic Herbs for Healthy, Lustrous Hair",
    titleHi: "चमकदार बालों के लिए ५ आयुर्वेदिक जड़ी-बूटियाँ",
    category: "Hair Care",
    categoryHi: "बाल देखभाल",
    readTime: "5 min",
    image: "/images/products/p8.png",
    excerpt: "Bhringraj, Amla, Brahmi & more — classical herbs that nourish follicles and restore shine.",
    date: "Aug 2, 2025",
  },
  {
    title: "Turmeric for Glowing Skin: The Complete Guide",
    titleHi: "चमकती त्वचा के लिए हल्दी: संपूर्ण गाइड",
    category: "Skin Care",
    categoryHi: "त्वचा देखभाल",
    readTime: "6 min",
    image: "/images/products/p2.png",
    excerpt: "From Ubtan to golden milk — how this 4,000-year-old healer transforms your skin.",
    date: "Jul 28, 2025",
  },
  {
    title: "Eating for Your Dosha: Vata, Pitta & Kapha",
    titleHi: "अपने दोष के अनुसार भोजन: वात, पित्त और कफ",
    category: "Nutrition",
    categoryHi: "पोषण",
    readTime: "9 min",
    image: "/images/blog-3.png",
    excerpt: "Personalised nutrition based on your unique constitution — the heart of Ayurvedic eating.",
    date: "Jul 18, 2025",
  },
];

const allPosts = [...blogPosts.map((p) => ({ ...p, date: "Aug 10, 2025" })), ...extraPosts];

export function BlogPage() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const featured = allPosts[0];
  const rest = allPosts.slice(1);

  const filtered = useMemo(() => {
    return rest.filter((p) => {
      const matchCat = category === "all" || p.category === category;
      const matchSearch =
        !search.trim() ||
        p.title.toLowerCase().includes(search.toLowerCase()) ||
        p.excerpt.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [search, category]);

  const featuredMatches =
    category === "all" || featured.category === category
      ? featured
      : null;

  const placeholderImg =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23dce8d5' width='400' height='300'/%3E%3Cg fill='%234c8c4a' opacity='0.4'%3E%3Cpath d='M200 60 C140 80 120 160 140 220 C160 200 200 200 200 200 C200 200 240 200 260 220 C280 160 260 80 200 60 Z'/%3E%3C/g%3E%3C/svg%3E";

  return (
    <>
      <PageHero
        hindi="अमृतांग जर्नल"
        title="Wellness Journal"
        subtitle={t(
          "Stories, science and rituals from the heart of Ayurveda — written by our doctors and wellness experts.",
          "आयुर्वेद के मूल से कहानियाँ, विज्ञान और रिटुअल्स — हमारे डॉक्टरों और वेलनेस विशेषज्ञों द्वारा लिखित।"
        )}
        icon={<BookOpen className="h-7 w-7 text-[#4c8c4a]" />}
      />

      {/* Featured article */}
      {featuredMatches && (
        <section className="py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 rounded-3xl border border-[#ece5d8] bg-white overflow-hidden hover:shadow-premium transition-all"
            >
              <div className="relative aspect-[4/3] md:aspect-auto bg-[#f4efe6] overflow-hidden">
                <div className="absolute inset-0 bg-sacred opacity-20" />
                <div className="absolute inset-0 zoom-img">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    className="h-full w-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = placeholderImg; }}
                  />
                </div>
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e49b25] text-white px-3 py-1 text-[10px] font-bold uppercase tracking-wide">
                    <Sparkles className="h-3 w-3" />
                    {t("Featured", "विशेष")}
                  </span>
                </div>
              </div>
              <div className="p-7 sm:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                  <span className="inline-flex items-center rounded-full bg-[#dce8d5] px-3 py-1 text-[11px] font-semibold text-[#3a5a36]">
                    {t(featured.category, featured.categoryHi)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#7a6f5c]">
                    <Clock className="h-3 w-3" />
                    {featured.readTime}
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl text-[#2a2419] leading-tight">
                  {t(featured.title, featured.titleHi)}
                </h2>
                <p className="text-sm text-[#5a5142] mt-3 leading-relaxed">{featured.excerpt}</p>
                <a
                  href={routeHref("/blog")}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#4c8c4a] hover:gap-3 transition-all"
                >
                  {t("Read article", "लेख पढ़ें")}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Search + filter */}
      <section className="pb-4">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
            <div className="relative w-full md:max-w-sm">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7a6f5c]" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("Search articles...", "लेख खोजें...")}
                className="w-full rounded-full border border-[#ece5d8] bg-white pl-11 pr-10 py-3 text-sm outline-none focus:border-[#4c8c4a] focus:ring-2 focus:ring-[#4c8c4a]/10 transition-all"
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a6f5c] hover:text-[#2a2419]"
                  aria-label="Clear search"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold transition-all",
                    category === c.id
                      ? "bg-[#4c8c4a] text-white"
                      : "bg-white border border-[#ece5d8] text-[#5a5142] hover:border-[#4c8c4a] hover:text-[#2a2419]"
                  )}
                >
                  {t(c.label, c.labelHi)}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Article grid */}
      <section className="py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4">
          {filtered.length === 0 ? (
            <div className="text-center py-16 rounded-3xl border border-dashed border-[#ece5d8] bg-white">
              <div className="inline-flex h-14 w-14 rounded-2xl bg-[#dce8d5] items-center justify-center mb-4">
                <Search className="h-7 w-7 text-[#4c8c4a]" />
              </div>
              <h3 className="font-serif text-xl text-[#2a2419]">{t("No articles found", "कोई लेख नहीं मिला")}</h3>
              <p className="text-sm text-[#7a6f5c] mt-2 max-w-sm mx-auto">
                {t(
                  "Try a different search term or category filter.",
                  "कोई अलग खोज शब्द या श्रेणी फ़िल्टर आज़माएँ।"
                )}
              </p>
              <button
                onClick={() => { setSearch(""); setCategory("all"); }}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#3a6b38] transition-colors"
              >
                {t("Reset filters", "फ़िल्टर रीसेट करें")}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p, i) => (
                <motion.article
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                  className="group flex flex-col rounded-3xl border border-[#ece5d8] bg-white overflow-hidden hover:shadow-premium hover:border-[#dce8d5] transition-all"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#f4efe6]">
                    <div className="absolute inset-0 bg-sacred opacity-20" />
                    <div className="absolute inset-0 zoom-img">
                      <img
                        src={p.image}
                        alt={p.title}
                        className="h-full w-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).src = placeholderImg; }}
                      />
                    </div>
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center rounded-full bg-white/90 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#2a3b28]">
                        {t(p.category, p.categoryHi)}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col flex-1 p-5">
                    <div className="flex items-center gap-3 text-xs text-[#7a6f5c] mb-2">
                      <span>{p.date}</span>
                      <span className="h-1 w-1 rounded-full bg-[#c9bfa8]" />
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {p.readTime}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg text-[#2a2419] group-hover:text-[#4c8c4a] transition-colors leading-snug">
                      {t(p.title, p.titleHi)}
                    </h3>
                    <p className="text-sm text-[#5a5142] mt-2 leading-relaxed line-clamp-2 flex-1">{p.excerpt}</p>
                    <a
                      href={routeHref("/blog")}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#4c8c4a] hover:gap-2.5 transition-all"
                    >
                      {t("Read more", "और पढ़ें")}
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="pb-16">
        <div className="mx-auto max-w-5xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-[#ece5d8] bg-gradient-to-br from-[#fff8f0] to-[#fffdf8] p-8 sm:p-12 text-center"
          >
            <Sparkles className="h-8 w-8 text-[#e49b25] mx-auto mb-3" />
            <h2 className="font-serif text-3xl text-[#2a2419]">{t("Get Wellness in Your Inbox", "अपने इनबॉक्स में स्वास्थ्य पाएँ")}</h2>
            <p className="text-[#5a5142] mt-2 max-w-xl mx-auto">
              {t(
                "Weekly Ayurvedic rituals, recipes and exclusive offers — straight from our doctors to you.",
                "साप्ताहिक आयुर्वेदिक रिटुअल्स, रेसिपी और विशेष ऑफर — हमारे डॉक्टरों से सीधे आप तक।"
              )}
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder={t("your@email.com", "आपका@ईमेल.com")}
                className="flex-1 rounded-full border border-[#ece5d8] bg-white px-5 py-3 text-sm outline-none focus:border-[#4c8c4a] focus:ring-2 focus:ring-[#4c8c4a]/10"
              />
              <button
                type="submit"
                className="rounded-full bg-[#4c8c4a] text-white px-6 py-3 text-sm font-semibold hover:bg-[#3a6b38] transition-colors whitespace-nowrap"
              >
                {t("Subscribe", "सब्सक्राइब करें")}
              </button>
            </form>
          </motion.div>
        </div>
      </section>
    </>
  );
}
