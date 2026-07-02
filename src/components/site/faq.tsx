"use client";

import { HelpCircle, MessageCircleQuestion } from "lucide-react";
import { faqs, products } from "@/lib/data";
import { useStore } from "@/lib/store";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { motion } from "framer-motion";

export function MarqueeStrip() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);
  const items = [
    t("100% Natural Herbs", "100% प्राकृतिक"),
    "GMP Certified",
    t("Lab-Tested Purity", "लैब-टेस्टेड शुद्धता"),
    t("No Artificial Additives", "कृत्रिम योजक नहीं"),
    t("Ethically Sourced", "नैतिक रूप से प्राप्त"),
    t("Made in India", "भारत में निर्मित"),
    "Ayurveda • आयुर्वेद",
    t("Vegan Capsules", "वीगन कैप्सूल"),
  ];
  const doubled = [...items, ...items];
  return (
    <div className="bg-[#4c8c4a] text-white py-3 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {doubled.map((item, i) => (
          <span key={i} className="inline-flex items-center gap-3 px-6 text-sm font-medium">
            <span className="text-[#c8a44d]">✦</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function FAQ() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center mb-10">
          <div className="inline-flex h-14 w-14 rounded-2xl bg-[#dce8d5] items-center justify-center mb-4">
            <MessageCircleQuestion className="h-7 w-7 text-[#4c8c4a]" />
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2a2419] tracking-tight">
            {t("Questions & Answers", "प्रश्न और उत्तर")}
          </h2>
          <p className="text-[#5a5142] mt-3">{t("Everything you need to know about our products", "हमारे उत्पादों के बारे में जानें")}</p>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
            >
              <AccordionItem value={`item-${i}`} className="border border-[#ece5d8] rounded-2xl px-5 bg-[#fffdf8] mb-0 data-[state=open]:border-[#4c8c4a]">
                <AccordionTrigger className="text-left font-serif text-base sm:text-lg text-[#2a2419] hover:no-underline py-5">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-[#5a5142] leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>

        <div className="text-center mt-10 p-6 rounded-2xl bg-[#fff8f0] border border-[#ece5d8]">
          <HelpCircle className="h-6 w-6 text-[#4c8c4a] mx-auto mb-2" />
          <p className="font-serif text-lg text-[#2a2419]">{t("Still have questions?", "अभी भी प्रश्न हैं?")}</p>
          <p className="text-sm text-[#5a5142] mt-1 mb-4">{t("Our Ayurvedic experts are here to help, 7 days a week.", "हमारे आयुर्वेदिक विशेषज्ञ सहायता के लिए उपलब्ध हैं।")}</p>
          <a href="https://wa.me/918000000000" className="inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] text-white px-6 py-2.5 text-sm font-semibold hover:bg-[#3a6b38] transition-colors">
            {t("Chat with an Expert", "विशेषज्ञ से चैट करें")}
          </a>
        </div>
      </div>
    </section>
  );
}

export function RecentlyViewed() {
  const { recentlyViewed, setQuickView, language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);
  if (recentlyViewed.length === 0) return null;

  // Map recently viewed ids to products
  const items = recentlyViewed.map((id) => products.find((p) => p.id === id)).filter(Boolean).slice(0, 4) as typeof products;
  if (items.length === 0) return null;

  return (
    <section className="bg-[#fffdf8] py-12 border-t border-[#ece5d8]">
      <div className="mx-auto max-w-7xl px-4">
        <h3 className="font-serif text-2xl text-[#2a2419] mb-6">{t("Recently Viewed", "हाल ही में देखा")}</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {items.map((p) => (
            <button
              key={p.id}
              onClick={() => setQuickView(p)}
              className="group flex items-center gap-3 p-3 rounded-2xl bg-white border border-[#ece5d8] hover:shadow-soft transition-all text-left"
            >
              <div className="h-16 w-16 rounded-xl bg-[#f4efe6] overflow-hidden shrink-0">
                <img src={p.image} alt={p.name} className="h-full w-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Crect fill=%22%23dce8d5%22 width=%2264%22 height=%2264%22/%3E%3C/svg%3E"; }} />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-[#2a2419] line-clamp-1">{p.name}</p>
                <p className="text-xs text-[#4c8c4a] font-semibold">₹{p.price}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
