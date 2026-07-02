"use client";

import { motion } from "framer-motion";
import { Play, ArrowRight, BookOpen, Clock } from "lucide-react";
import { ingredients, blogPosts } from "@/lib/data";
import { useStore } from "@/lib/store";
import { useState } from "react";

export function Ingredients() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  return (
    <section id="ingredients" className="bg-white py-16 lg:py-24 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#c8a44d] uppercase mb-3">
              {t("Pure Botanicals", "शुद्ध वनस्पतियाँ")}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2a2419] tracking-tight">
              {t("Hero Ingredients of Ayurveda", "आयुर्वेद की मुख्य जड़ी-बूटियाँ")}
            </h2>
          </div>
          <p className="text-[#5a5142] lg:max-w-sm">
            {t("Sourced from their native habitats, each herb is traceable from farm to capsule.", "हर जड़ी-बूटी खेत से कैप्सूल तक खोजी जा सकती है।")}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {ingredients.map((ing, i) => (
            <motion.div
              key={ing.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative rounded-3xl overflow-hidden bg-[#f4efe6] aspect-[3/4] lift"
            >
              <div className="absolute inset-0 zoom-img">
                <img
                  src={ing.image}
                  alt={ing.name}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 400'%3E%3Crect fill='%23dce8d5' width='300' height='400'/%3E%3C/svg%3E";
                  }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a2419]/90 via-[#2a2419]/30 to-transparent" />
              <div className="absolute inset-0 p-5 flex flex-col justify-end text-white">
                <p className="font-devanagari text-sm text-[#dce8d5] mb-0.5">{ing.nameHi}</p>
                <h3 className="font-serif text-xl sm:text-2xl">{ing.name}</h3>
                <p className="text-[11px] italic text-[#c8a44d] mb-2">{ing.latin}</p>
                <p className="text-xs text-[#dce8d5]/85 leading-relaxed line-clamp-3">{ing.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function VideoSection() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);
  const [playing, setPlaying] = useState(false);

  return (
    <section className="relative bg-[#2a3b28] text-white py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-sacred opacity-[0.06] pointer-events-none" />
      <div className="absolute -top-20 left-1/4 h-72 w-72 rounded-full bg-[#4c8c4a] blur-3xl opacity-20 pointer-events-none" />
      <div className="relative mx-auto max-w-5xl px-4 text-center">
        <p className="text-xs font-semibold tracking-[0.2em] text-[#c8a44d] uppercase mb-3">
          {t("The Amrutang Difference", "अमृतांग का अंतर")}
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-4">
          {t("From Farm to Capsule", "खेत से कैप्सूल तक")}
        </h2>
        <p className="text-[#dce8d5]/80 max-w-2xl mx-auto mb-10">
          {t("Witness the journey of purity — how we source, test, and craft every Amrutang product.", "शुद्धता की यात्रा देखें — हम कैसे हर उत्पाद को बनाते हैं।")}
        </p>

        <div className="relative aspect-video rounded-3xl overflow-hidden shadow-glow group cursor-pointer" onClick={() => setPlaying(true)}>
          <img
            src="/images/lifestyle-1.png"
            alt="From farm to capsule"
            className="absolute inset-0 h-full w-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1280 720'%3E%3Crect fill='%234c8c4a' width='1280' height='720'/%3E%3C/svg%3E";
            }}
          />
          <div className="absolute inset-0 bg-[#2a3b28]/40 group-hover:bg-[#2a3b28]/30 transition-colors flex items-center justify-center">
            <button className="relative h-20 w-20 rounded-full bg-white/90 backdrop-blur flex items-center justify-center group-hover:scale-110 transition-transform shadow-glow" aria-label="Play video">
              <span className="absolute inset-0 rounded-full bg-white/40 animate-ping" />
              <Play className="h-8 w-8 text-[#4c8c4a] fill-[#4c8c4a] ml-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function BlogPreview() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  return (
    <section id="blog" className="bg-[#fffdf8] py-16 lg:py-24 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#c8a44d] uppercase mb-3">
              {t("Wellness Journal", "स्वास्थ्य जर्नल")}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2a2419] tracking-tight">
              {t("Wisdom for Modern Living", "आधुनिक जीवन के लिए ज्ञान")}
            </h2>
          </div>
          <a href="#blog" className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4c8c4a] hover:gap-2.5 transition-all">
            {t("Read all articles", "सभी लेख पढ़ें")} <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {blogPosts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-white rounded-3xl overflow-hidden border border-[#ece5d8] lift hover:shadow-premium"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#f4efe6]">
                <div className="absolute inset-0 zoom-img h-full">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 250'%3E%3Crect fill='%23dce8d5' width='400' height='250'/%3E%3C/svg%3E";
                    }}
                  />
                </div>
                <span className="absolute top-3 left-3 rounded-full bg-white/90 backdrop-blur px-3 py-1 text-[11px] font-semibold text-[#4c8c4a]">
                  {t(post.category, post.categoryHi)}
                </span>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-3 text-xs text-[#7a6f5c] mb-2.5">
                  <span className="inline-flex items-center gap-1"><BookOpen className="h-3 w-3" /> {t("Article", "लेख")}</span>
                  <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
                </div>
                <h3 className="font-serif text-lg text-[#2a2419] group-hover:text-[#4c8c4a] transition-colors leading-snug mb-2">
                  {post.title}
                </h3>
                <p className="text-sm text-[#5a5142] line-clamp-2 leading-relaxed">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-[#4c8c4a] group-hover:gap-2 transition-all">
                  {t("Read more", "और पढ़ें")} <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
