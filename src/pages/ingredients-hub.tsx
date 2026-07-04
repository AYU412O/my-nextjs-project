"use client";

import { motion } from "framer-motion";
import { Boxes, ArrowRight, Leaf, ShoppingBag } from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { useStore } from "@/lib/store";
import { routeHref } from "@/lib/router";
import { ingredientDetails } from "@/lib/expanded-data";

export function IngredientsHubPage() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  return (
    <>
      <PageHero
        hindi="सामग्री"
        title="Our Ingredients"
        subtitle="Pure botanicals, time-tested herbs and classical extracts — every ingredient traced, lab-tested and formulated in clinically meaningful dosages."
        icon={<span className="inline-flex h-14 w-14 rounded-2xl bg-[#dce8d5] items-center justify-center"><Leaf className="h-7 w-7 text-[#4c8c4a]" /></span>}
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          {/* Intro stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
            {[
              { num: "9", label: t("Hero Ingredients", "मुख्य सामग्री"), hi: null },
              { num: "5,000+", label: t("Years of Wisdom", "वर्षों का ज्ञान"), hi: null },
              { num: "100%", label: t("Natural & Pure", "प्राकृतिक और शुद्ध"), hi: null },
              { num: "GMP", label: t("Certified Quality", "प्रमाणित गुणवत्ता"), hi: null },
            ].map((s, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-2xl border border-[#ece5d8] bg-white p-4 sm:p-5 text-center"
              >
                <p className="font-serif text-2xl sm:text-3xl text-[#4c8c4a]">{s.num}</p>
                <p className="text-xs sm:text-sm text-[#5a5142] mt-1">{s.label}</p>
              </motion.div>
            ))}
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ingredientDetails.map((ing, i) => (
              <motion.div
                key={ing.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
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
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/85 backdrop-blur px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-[#2a3b28]">
                      <Leaf className="h-3 w-3 text-[#4c8c4a]" />
                      {ing.family}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col flex-1 p-5">
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl text-[#2a2419] group-hover:text-[#4c8c4a] transition-colors">
                      {ing.name}
                    </h3>
                    <span className="font-devanagari text-base text-[#4c8c4a]">{ing.nameHi}</span>
                  </div>
                  <p className="text-xs italic text-[#7a6f5c] mt-0.5">{ing.latin}</p>
                  <p className="text-sm text-[#5a5142] mt-3 leading-relaxed line-clamp-3 flex-1">{ing.shortDesc}</p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {ing.benefits.slice(0, 3).map((b) => (
                      <span
                        key={b}
                        className="inline-flex items-center rounded-full bg-[#f4efe6] px-2.5 py-1 text-[11px] font-medium text-[#2a2419]"
                      >
                        {b}
                      </span>
                    ))}
                  </div>

                  <a
                    href={routeHref(`/ingredients/${ing.slug}`)}
                    className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#4c8c4a] text-white text-sm font-semibold px-4 py-2.5 hover:bg-[#3a6b38] transition-colors group/btn"
                  >
                    <Boxes className="h-4 w-4" />
                    {t("Explore in 3D", "3D में देखें")}
                    <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-14 rounded-3xl bg-gradient-to-br from-[#4c8c4a] to-[#2a3b28] p-8 sm:p-12 text-center text-white"
          >
            <div className="absolute inset-0 bg-sacred opacity-20 rounded-3xl pointer-events-none" />
            <h2 className="relative font-serif text-3xl sm:text-4xl mb-3">
              {t("Experience These Herbs in Action", "इन जड़ी-बूटियों का अनुभव करें")}
            </h2>
            <p className="relative text-white/80 max-w-xl mx-auto leading-relaxed">
              {t("Browse our complete collection of Ayurvedic formulations crafted with these powerful botanicals.", "इन शक्तिशाली जड़ी-बूटियों से निर्मित हमारा संपूर्ण आयुर्वेदिक संग्रह देखें।")}
            </p>
            <a
              href={routeHref("/shop")}
              className="relative mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#2a3b28] hover:bg-[#dce8d5] transition-colors"
            >
              <ShoppingBag className="h-4 w-4" />
              {t("Shop Our Products", "उत्पाद खरीदें")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
