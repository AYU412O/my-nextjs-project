"use client";

import { Truck, ShieldCheck, Leaf, RefreshCw, BadgeCheck, Headphones } from "lucide-react";
import { useStore } from "@/lib/store";
import { categories } from "@/lib/data";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const trustBadges = [
  { icon: Leaf, title: "100% Natural", sub: "Pure herbal extracts", hi: "शुद्ध प्राकृतिक" },
  { icon: ShieldCheck, title: "Lab Tested", sub: "Heavy-metal free", hi: "लैब टेस्टेड" },
  { icon: Truck, title: "Free Shipping", sub: "Orders above ₹2,000", hi: "मुफ्त डिलीवरी" },
  { icon: RefreshCw, title: "Easy Returns", sub: "7-day return policy", hi: "आसान रिटर्न" },
  { icon: BadgeCheck, title: "GMP Certified", sub: "Quality assured", hi: "GMP प्रमाणित" },
  { icon: Headphones, title: "Expert Support", sub: "Ayurvedic doctors", hi: "विशेषज्ञ सहायता" },
];

export function TrustBadges() {
  return (
    <section className="bg-white border-y border-[#ece5d8]">
      <div className="mx-auto max-w-7xl px-4 py-6">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {trustBadges.map((b) => (
            <div key={b.title} className="flex items-center gap-3 group">
              <div className="h-10 w-10 rounded-full bg-[#f4efe6] flex items-center justify-center shrink-0 group-hover:bg-[#dce8d5] transition-colors">
                <b.icon className="h-5 w-5 text-[#4c8c4a]" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#2a2419] leading-tight">{b.title}</p>
                <p className="text-[11px] text-[#7a6f5c] truncate">{b.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Categories() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#c8a44d] uppercase mb-3">
            {t("Explore", "खोजें")}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2a2419] tracking-tight">
            {t("Shop by Wellness Goal", "स्वास्थ्य लक्ष्य अनुसार खरीदें")}
          </h2>
          <p className="text-[#5a5142] mt-4 text-base sm:text-lg">
            {t(
              "Targeted Ayurvedic solutions for every aspect of your wellbeing — rooted in centuries of wisdom.",
              "आपके स्वास्थ्य के हर पहलू के लिए आयुर्वेदिक समाधान — सदियों पुरानी ज्ञान परम्परा से।"
            )}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((c, i) => (
            <motion.a
              key={c.id}
              href="#shop"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#f4efe6] lift"
            >
              <div className="absolute inset-0 zoom-img">
                <img
                  src={c.image}
                  alt={c.name}
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 400'%3E%3Crect fill='%23dce8d5' width='300' height='400'/%3E%3C/svg%3E";
                  }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#2a2419]/85 via-[#2a2419]/20 to-transparent" />
              <div className="absolute inset-0 p-4 flex flex-col justify-end text-white">
                <p className="font-devanagari text-xs text-[#dce8d5] mb-0.5">{c.nameHi}</p>
                <h3 className="font-serif text-base sm:text-lg leading-tight">{c.name}</h3>
                <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-[#dce8d5]">
                  <span>{c.count} {t("items", "उत्पाद")}</span>
                  <ArrowUpRight className="h-3 w-3 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
