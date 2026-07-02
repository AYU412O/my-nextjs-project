"use client";

import { motion } from "framer-motion";
import { ArrowRight, Leaf, ShieldCheck, Star, Sparkles } from "lucide-react";
import { useStore } from "@/lib/store";

export function Hero() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  return (
    <section id="top" className="relative overflow-hidden bg-gradient-to-b from-[#fff8f0] via-[#fffdf8] to-white">
      {/* Decorative organic blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#dce8d5] blur-3xl opacity-60" />
        <div className="absolute top-1/3 -left-32 h-80 w-80 rounded-full bg-[#f4efe6] blur-3xl opacity-70" />
        <div className="absolute -bottom-20 right-1/4 h-72 w-72 rounded-full bg-[#fff3e0] blur-3xl opacity-50" />
      </div>
      <div className="absolute inset-0 bg-sacred opacity-40 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-16 lg:pt-20 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-8 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left order-2 lg:order-1"
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-white/70 backdrop-blur border border-[#dce8d5] px-4 py-1.5 mb-6 shadow-soft">
              <span className="flex h-2 w-2 rounded-full bg-[#6faf52] animate-pulse" />
              <span className="text-xs font-semibold tracking-wide text-[#3a5a36]">
                {t("100% Natural • Lab-Tested • GMP Certified", "१००% प्राकृतिक • लैब-टेस्टेड • GMP प्रमाणित")}
              </span>
            </div>

            <h1 className="font-serif text-[2.5rem] sm:text-6xl lg:text-[4.2rem] leading-[1.05] text-[#2a2419] tracking-tight">
              {t("Nature's Wisdom,", "प्रकृति की ज्ञान,")}
              <br />
              <span className="text-gradient-herbal">{t("Pure Life Energy", "शुद्ध जीवन ऊर्जा")}</span>
            </h1>

            <p className="font-devanagari text-lg sm:text-xl text-[#4c8c4a] mt-3 mb-5">
              अमृतांग आयुर्वेद
            </p>

            <p className="text-base sm:text-lg text-[#5a5142] max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {t(
                "Authentic Ayurvedic nutraceuticals crafted from pure herbs — blending timeless wisdom with modern science for immunity, vitality & holistic wellness.",
                "शुद्ध जड़ी-बूटियों से निर्मित असली आयुर्वेदिक न्यूट्रास्युटिकल्स — रोग प्रतिरोधक क्षमता, ऊर्जा और संपूर्ण स्वास्थ्य के लिए प्राचीन ज्ञान और आधुनिक विज्ञान का संगम।"
              )}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mt-8 justify-center lg:justify-start">
              <a
                href="#shop"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-[#4c8c4a] px-7 py-3.5 text-white font-semibold shadow-premium hover:bg-[#3a6b38] transition-all hover:shadow-glow"
              >
                {t("Shop Collection", "संग्रह खरीदें")}
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#dce5d5] px-7 py-3.5 text-[#2a2419] font-semibold hover:border-[#4c8c4a] hover:text-[#4c8c4a] transition-colors"
              >
                {t("Our Story", "हमारी कहानी")}
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mt-10 pt-8 border-t border-[#ece5d8] max-w-lg mx-auto lg:mx-0">
              {[
                { v: "50K+", l: t("Happy Customers", "संतुष्ट ग्राहक") },
                { v: "4.9★", l: t("Avg Rating", "औसत रेटिंग") },
                { v: "100%", l: t("Pure Herbs", "शुद्ध जड़ी-बूटी") },
              ].map((s) => (
                <div key={s.l} className="text-center lg:text-left">
                  <p className="font-serif text-2xl sm:text-3xl text-[#4c8c4a] font-bold">{s.v}</p>
                  <p className="text-xs text-[#7a6f5c] mt-0.5">{s.l}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="relative order-1 lg:order-2"
          >
            <div className="relative aspect-square max-w-[520px] mx-auto">
              {/* Main image with organic shape */}
              <div className="absolute inset-0 blob overflow-hidden shadow-glow">
                <img
                  src="/images/hero-main.png"
                  alt="Premium Ayurvedic herbs and wellness"
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[#4c8c4a]/20 to-transparent" />
              </div>

              {/* Floating product card */}
              <motion.div
                className="absolute -left-4 sm:-left-8 top-1/4 glass rounded-2xl p-3 shadow-premium"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-[#dce8d5] overflow-hidden shrink-0">
                    <img src="/images/products/p7.png" alt="" className="h-full w-full object-cover" />
                  </div>
                  <div>
                    <p className="text-[11px] text-[#7a6f5c]">{t("Bestseller", "बेस्टसेलर")}</p>
                    <p className="text-sm font-semibold text-[#2a2419] whitespace-nowrap">Chyawanprash</p>
                    <div className="flex items-center gap-0.5 mt-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-2.5 w-2.5 fill-[#e49b25] text-[#e49b25]" />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating badge */}
              <motion.div
                className="absolute -right-2 sm:-right-6 bottom-1/4 glass rounded-2xl p-4 shadow-premium"
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="flex items-center gap-2">
                  <div className="h-9 w-9 rounded-full bg-[#4c8c4a] flex items-center justify-center">
                    <ShieldCheck className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#2a2419]">{t("Lab Tested", "लैब टेस्टेड")}</p>
                    <p className="text-[10px] text-[#7a6f5c]">{t("Heavy metal free", "शुद्ध और सुरक्षित")}</p>
                  </div>
                </div>
              </motion.div>

              {/* Floating leaf */}
              <motion.div
                className="absolute top-6 right-6 text-[#6faf52]"
                animate={{ rotate: [0, 8, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              >
                <Leaf className="h-7 w-7" />
              </motion.div>

              {/* Gold sparkles */}
              <motion.div
                className="absolute bottom-8 left-1/3 text-[#c8a44d]"
                animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Sparkles className="h-5 w-5" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="relative">
        <svg viewBox="0 0 1440 60" className="w-full h-[40px]" preserveAspectRatio="none">
          <path d="M0,40 C360,10 720,60 1080,30 C1260,15 1380,35 1440,25 L1440,60 L0,60 Z" fill="#ffffff" />
        </svg>
      </div>
    </section>
  );
}
