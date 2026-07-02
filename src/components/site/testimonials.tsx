"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight, Stethoscope, Award } from "lucide-react";
import { testimonials } from "@/lib/data";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);
  const [idx, setIdx] = useState(0);
  const isDoctor = (i: number) => testimonials[i].role.toLowerCase().includes("bams") || testimonials[i].role.toLowerCase().includes("physician") || testimonials[i].role.toLowerCase().includes("doctor");

  const next = () => setIdx((i) => (i + 1) % testimonials.length);
  const prev = () => setIdx((i) => (i - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="bg-gradient-to-b from-[#fff8f0] to-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#dce8d5] px-4 py-1.5 mb-4">
            <Award className="h-3.5 w-3.5 text-[#4c8c4a]" />
            <span className="text-xs font-semibold text-[#3a5a36]">{t("Trusted by 50,000+ customers", "50,000+ ग्राहकों का विश्वास")}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2a2419] tracking-tight">
            {t("Loved by Customers & Doctors", "ग्राहकों और डॉक्टरों द्वारा पसंद")}
          </h2>
        </div>

        {/* Featured testimonial */}
        <div className="relative max-w-4xl mx-auto">
          <div className="relative bg-white rounded-3xl border border-[#ece5d8] shadow-premium p-8 sm:p-12 overflow-hidden">
            <Quote className="absolute top-6 right-6 h-16 w-16 text-[#dce8d5]" />
            <AnimatePresence mode="wait">
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="relative"
              >
                <div className="flex items-center gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-[#e49b25] text-[#e49b25]" />
                  ))}
                </div>
                <p className="font-serif text-xl sm:text-2xl lg:text-[1.7rem] leading-relaxed text-[#2a2419] mb-7">
                  &ldquo;{testimonials[idx].text}&rdquo;
                </p>
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "h-14 w-14 rounded-full flex items-center justify-center font-serif text-lg font-bold text-white shrink-0",
                    isDoctor(idx) ? "bg-gradient-to-br from-[#4c8c4a] to-[#3a6b38]" : "bg-gradient-to-br from-[#c8a44d] to-[#e49b25]"
                  )}>
                    {testimonials[idx].avatar}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-[#2a2419]">{testimonials[idx].name}</p>
                      {isDoctor(idx) && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#dce8d5] px-2 py-0.5 text-[10px] font-bold text-[#3a5a36]">
                          <Stethoscope className="h-2.5 w-2.5" /> {t("Verified Doctor", "सत्यापित डॉक्टर")}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-[#7a6f5c]">{t(testimonials[idx].role, testimonials[idx].roleHi)}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <button onClick={prev} className="h-11 w-11 rounded-full bg-white border border-[#ece5d8] flex items-center justify-center hover:bg-[#f4efe6] hover:border-[#4c8c4a] transition-colors" aria-label="Previous">
              <ChevronLeft className="h-5 w-5 text-[#2a2419]" />
            </button>
            <div className="flex items-center gap-1.5">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    i === idx ? "w-8 bg-[#4c8c4a]" : "w-2 bg-[#dce8d5] hover:bg-[#c8a44d]"
                  )}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="h-11 w-11 rounded-full bg-white border border-[#ece5d8] flex items-center justify-center hover:bg-[#f4efe6] hover:border-[#4c8c4a] transition-colors" aria-label="Next">
              <ChevronRight className="h-5 w-5 text-[#2a2419]" />
            </button>
          </div>
        </div>

        {/* Rating summary */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 mt-12 pt-10 border-t border-[#ece5d8]">
          <div className="text-center">
            <p className="font-serif text-3xl font-bold text-[#4c8c4a]">4.9/5</p>
            <div className="flex items-center gap-0.5 justify-center mt-1">
              {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-[#e49b25] text-[#e49b25]" />)}
            </div>
            <p className="text-xs text-[#7a6f5c] mt-1">{t("12,000+ reviews", "12,000+ समीक्षा")}</p>
          </div>
          <div className="h-12 w-px bg-[#ece5d8] hidden sm:block" />
          <div className="text-center">
            <p className="font-serif text-3xl font-bold text-[#4c8c4a]">98%</p>
            <p className="text-xs text-[#7a6f5c] mt-1">{t("Would recommend", "सिफारिश करेंगे")}</p>
          </div>
          <div className="h-12 w-px bg-[#ece5d8] hidden sm:block" />
          <div className="text-center">
            <p className="font-serif text-3xl font-bold text-[#4c8c4a]">50+</p>
            <p className="text-xs text-[#7a6f5c] mt-1">{t("Doctor endorsed", "डॉक्टर समर्थित")}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
