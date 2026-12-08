"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Star,
  Stethoscope,
  BadgeCheck,
  Play,
  ThumbsUp,
  Sparkles,
  Quote,
  TrendingDown,
  TrendingUp,
  MessageSquare,
  PenLine,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { useStore } from "@/lib/store";
import { routeHref } from "@/lib/router";
import { testimonials } from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const SUMMARY_STATS = [
  { num: "4.9/5", label: "Average Rating", labelHi: "औसत रेटिंग", stars: true },
  { num: "12,000+", label: "Reviews", labelHi: "समीक्षाएँ" },
  { num: "98%", label: "Recommend", labelHi: "सिफारिश करते हैं" },
  { num: "50+", label: "Doctors Endorsed", labelHi: "डॉक्टर समर्थित" },
];

const FILTERS = [
  { id: "all", label: "All", labelHi: "सभी" },
  { id: "verified", label: "Verified Buyers", labelHi: "सत्यापित खरीदार" },
  { id: "doctors", label: "Doctors", labelHi: "डॉक्टर" },
  { id: "video", label: "Video Reviews", labelHi: "वीडियो समीक्षा" },
  { id: "before-after", label: "Before & After", labelHi: "पहले और बाद" },
];

type Review = {
  name: string;
  role: string;
  roleHi: string;
  avatar: string;
  rating: number;
  text: string;
  date: string;
  type: "verified" | "doctor" | "video" | "before-after";
  helpful: number;
  product?: string;
  metrics?: { label: string; before: string; after: string };
};

const extraReviews: Review[] = [
  {
    name: "Sneha Patel",
    role: "Verified Buyer",
    roleHi: "सत्यापित खरीदार",
    avatar: "SP",
    rating: 5,
    text: "I was skeptical at first, but after 6 weeks of Chyawanprash my energy levels are through the roof. Even my family noticed the difference.",
    date: "Aug 5, 2025",
    type: "verified",
    helpful: 42,
    product: "Chyawanprash Immunity Gold",
  },
  {
    name: "Karan Malhotra",
    role: "Verified Buyer",
    roleHi: "सत्यापित खरीदार",
    avatar: "KM",
    rating: 5,
    text: "The Brahmi Brain Elixir genuinely helped me focus during my CA finals. Memory recall felt sharper and the afternoon fog lifted completely.",
    date: "Jul 30, 2025",
    type: "verified",
    helpful: 28,
    product: "Brahmi Brain Elixir",
  },
  {
    name: "Dr. Meera Reddy",
    role: "BAMS, R&D Specialist",
    roleHi: "आयुर्वेदिक विशेषज्ञ",
    avatar: "MR",
    rating: 5,
    text: "As someone working in Ayurvedic R&D, I'm genuinely impressed by Amrutang's standardization. Their turmeric extract is one of the few I'd personally consume daily.",
    date: "Jul 22, 2025",
    type: "doctor",
    helpful: 67,
  },
  {
    name: "Aishwarya Nair",
    role: "Video Reviewer",
    roleHi: "वीडियो समीक्षक",
    avatar: "AN",
    rating: 5,
    text: "Documented my 90-day Ashwagandha journey on my channel. Real, transparent results — sleep quality, stress, gym recovery all visibly improved.",
    date: "Jul 15, 2025",
    type: "video",
    helpful: 95,
    product: "Ashwagandha Root Extract",
  },
];

// Map existing testimonials to Review shape
const baseReviews: Review[] = testimonials.map((t, i) => ({
  name: t.name,
  role: t.role,
  roleHi: t.roleHi,
  avatar: t.avatar,
  rating: t.rating,
  text: t.text,
  date: ["Aug 10, 2025", "Aug 3, 2025", "Jul 28, 2025", "Jul 20, 2025", "Jul 10, 2025"][i] || "Jul 2025",
  type: t.role.toLowerCase().includes("bams") || t.role.toLowerCase().includes("physician") || t.role.toLowerCase().includes("doctor")
    ? "doctor"
    : "verified",
  helpful: [38, 24, 51, 19, 33][i] || 20,
}));

const allReviews: Review[] = [...baseReviews, ...extraReviews];

const BEFORE_AFTER = [
  {
    name: "Rohit Verma",
    role: "45-day journey with Ashwagandha",
    roleHi: "अश्वगंधा के साथ 45 दिन की यात्रा",
    avatar: "RV",
    metrics: [
      { label: "Stress Score", before: "82/100", after: "41/100" },
      { label: "Sleep Quality", before: "4/10", after: "9/10" },
      { label: "Energy", before: "Low", after: "High" },
    ],
    summary: "From chronic burnout to calm focus — a 45-day transformation my doctor confirmed.",
  },
  {
    name: "Divya Iyer",
    role: "60-day journey with Neem Skin Guard",
    roleHi: "नीम स्किन गार्ड के साथ 60 दिन की यात्रा",
    avatar: "DI",
    metrics: [
      { label: "Acne Breakouts", before: "Severe", after: "Rare" },
      { label: "Skin Clarity", before: "5/10", after: "9/10" },
      { label: "Confidence", before: "Low", after: "High" },
    ],
    summary: "My dermatologist noticed the change before I even mentioned the supplement.",
  },
];

export function TestimonialsPage() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);
  const [filter, setFilter] = useState("all");
  const [helpfulClicks, setHelpfulClicks] = useState<Record<string, boolean>>({});

  const filtered = allReviews.filter((r) => {
    if (filter === "all") return true;
    if (filter === "video") return r.type === "video";
    if (filter === "doctors") return r.type === "doctor";
    if (filter === "verified") return r.type === "verified";
    if (filter === "before-after") return false; // shown in separate section
    return true;
  });

  const handleHelpful = (name: string) => {
    if (helpfulClicks[name]) return;
    setHelpfulClicks({ ...helpfulClicks, [name]: true });
    toast.success(t("Thanks for your feedback!", "आपकी प्रतिक्रिया के लिए धन्यवाद!"));
  };

  return (
    <>
      <PageHero
        hindi="समीक्षाएँ"
        title="Customer Stories"
        subtitle={t(
          "Real stories from real people — 12,000+ verified reviews from customers and doctors who trust Amrutang.",
          "वास्तविक लोगों की वास्तविक कहानियाँ — ग्राहकों और डॉक्टरों की 12,000+ सत्यापित समीक्षाएँ जो अमृतांग पर भरोसा करते हैं।"
        )}
        icon={<Star className="h-7 w-7 text-[#4c8c4a]" />}
      />

      {/* Rating summary banner */}
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-[#ece5d8] bg-gradient-to-br from-[#fff8f0] to-[#fffdf8] p-6 sm:p-8"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {SUMMARY_STATS.map((s) => (
                <div key={s.label} className="text-center">
                  <p className="font-serif text-3xl sm:text-4xl font-bold text-[#4c8c4a]">{s.num}</p>
                  {s.stars && (
                    <div className="flex items-center gap-0.5 justify-center mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#e49b25] text-[#e49b25]" />
                      ))}
                    </div>
                  )}
                  <p className="text-xs sm:text-sm text-[#5a5142] mt-1">{t(s.label, s.labelHi)}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured video review */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-3xl overflow-hidden border border-[#ece5d8] bg-[#2a3b28] aspect-video sm:aspect-[21/9] flex items-center justify-center"
          >
            <div className="absolute inset-0 bg-sacred opacity-10" />
            <div className="pointer-events-none absolute -top-20 -left-20 h-72 w-72 rounded-full bg-[#4c8c4a] blur-3xl opacity-30" />
            <div className="relative text-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => toast.info(t("Video coming soon!", "वीडियो जल्द आ रहा है!"))}
                className="relative inline-flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#2a3b28] shadow-premium"
                aria-label="Play video"
              >
                <span className="absolute inset-0 rounded-full bg-white/40 animate-ping" />
                <Play className="h-8 w-8 fill-current ml-1" />
              </motion.button>
              <p className="font-serif text-xl sm:text-2xl text-white mt-4">{t("Aishwarya's 90-Day Journey", "ऐश्वर्या की 90-दिन की यात्रा")}</p>
              <p className="text-sm text-white/70 mt-1">{t("Watch how Ashwagandha transformed her life", "देखें कि अश्वगंधा ने उनकी ज़िंदगी कैसे बदली")}</p>
              <span className="inline-flex items-center gap-1.5 mt-3 rounded-full bg-[#e49b25] text-white px-3 py-1 text-[10px] font-bold uppercase tracking-wide">
                <Play className="h-3 w-3 fill-current" />
                {t("Video Review", "वीडियो समीक्षा")}
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter pills */}
      <section className="pb-4">
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex flex-wrap gap-2 justify-center">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition-all",
                  filter === f.id
                    ? "bg-[#4c8c4a] text-white"
                    : "bg-white border border-[#ece5d8] text-[#5a5142] hover:border-[#4c8c4a] hover:text-[#2a2419]"
                )}
              >
                {t(f.label, f.labelHi)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews grid */}
      <section className="py-8">
        <div className="mx-auto max-w-7xl px-4">
          {filter === "before-after" ? (
            <div className="text-center py-16 rounded-3xl border border-dashed border-[#ece5d8] bg-white">
              <TrendingUp className="h-10 w-10 text-[#4c8c4a] mx-auto mb-3" />
              <p className="text-sm text-[#5a5142] max-w-md mx-auto">
                {t("Scroll down to explore our featured Before & After transformation stories.", "नीचे स्क्रॉल करके हमारी विशेष पहले और बाद की यात्रा देखें।")}
              </p>
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-16 rounded-3xl border border-dashed border-[#ece5d8] bg-white">
              <p className="font-serif text-xl text-[#2a2419]">{t("No reviews match this filter", "इस फ़िल्टर से कोई समीक्षा मेल नहीं खाती")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((r, i) => (
                <motion.div
                  key={`${r.name}-${i}`}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                  className="flex flex-col rounded-3xl border border-[#ece5d8] bg-white p-6 hover:shadow-premium transition-all"
                >
                  <Quote className="h-7 w-7 text-[#dce8d5] mb-2" />
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className={cn(
                          "h-4 w-4",
                          idx < r.rating ? "fill-[#e49b25] text-[#e49b25]" : "fill-[#ece5d8] text-[#ece5d8]"
                        )}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-[#2a2419] leading-relaxed flex-1">{r.text}</p>
                  {r.product && (
                    <p className="text-xs text-[#4c8c4a] font-semibold mt-3 flex items-center gap-1">
                      <BadgeCheck className="h-3.5 w-3.5" />
                      {r.product}
                    </p>
                  )}
                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-[#ece5d8]">
                    <div className={cn(
                      "h-11 w-11 rounded-full flex items-center justify-center font-serif text-sm font-bold text-white shrink-0",
                      r.type === "doctor"
                        ? "bg-gradient-to-br from-[#4c8c4a] to-[#3a6b38]"
                        : r.type === "video"
                        ? "bg-gradient-to-br from-[#c8a44d] to-[#e49b25]"
                        : "bg-gradient-to-br from-[#c8a44d] to-[#e49b25]"
                    )}>
                      {r.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <p className="text-sm font-semibold text-[#2a2419] truncate">{r.name}</p>
                        {r.type === "doctor" && <Stethoscope className="h-3.5 w-3.5 text-[#4c8c4a] shrink-0" />}
                        {r.type === "verified" && <BadgeCheck className="h-3.5 w-3.5 text-[#4c8c4a] shrink-0" />}
                        {r.type === "video" && <Play className="h-3 w-3 text-[#e49b25] fill-current shrink-0" />}
                      </div>
                      <p className="text-[11px] text-[#7a6f5c] truncate">{t(r.role, r.roleHi)}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-[11px] text-[#7a6f5c]">{r.date}</span>
                    <button
                      onClick={() => handleHelpful(r.name)}
                      className={cn(
                        "inline-flex items-center gap-1.5 text-xs font-medium rounded-full px-3 py-1.5 transition-colors",
                        helpfulClicks[r.name]
                          ? "bg-[#4c8c4a] text-white"
                          : "bg-[#f4efe6] text-[#5a5142] hover:bg-[#dce8d5]"
                      )}
                    >
                      <ThumbsUp className="h-3 w-3" />
                      {r.helpful + (helpfulClicks[r.name] ? 1 : 0)} {t("Helpful", "उपयोगी")}
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Before/After stories */}
      <section className="py-12 bg-gradient-to-b from-[#fff8f0] to-[#fffdf8] border-y border-[#ece5d8]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-10">
            <p className="font-devanagari text-base text-[#4c8c4a] mb-2">पहले और बाद</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2a2419]">{t("Transformation Stories", "बदलाव की कहानियाँ")}</h2>
            <p className="text-[#5a5142] mt-3 max-w-2xl mx-auto">
              {t("Real metrics from real customers, before and after their Amrutang journey.", "अमृतांग यात्रा से पहले और बाद में वास्तविक ग्राहकों के वास्तविक आंकड़े।")}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BEFORE_AFTER.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-3xl border border-[#ece5d8] bg-white p-6 sm:p-7"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[#4c8c4a] to-[#6faf52] flex items-center justify-center font-serif text-base font-bold text-white">
                    {s.avatar}
                  </div>
                  <div>
                    <p className="font-serif text-lg text-[#2a2419]">{s.name}</p>
                    <p className="text-xs text-[#7a6f5c]">{t(s.role, s.roleHi)}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  {s.metrics.map((m) => (
                    <div key={m.label} className="grid grid-cols-3 items-center gap-2 rounded-2xl bg-[#fffdf8] border border-[#ece5d8] p-3">
                      <span className="text-xs font-medium text-[#5a5142]">{m.label}</span>
                      <div className="flex items-center gap-1.5 text-xs">
                        <TrendingDown className="h-3.5 w-3.5 text-[#c9bfa8]" />
                        <span className="font-semibold text-[#7a6f5c]">{m.before}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-xs">
                        <TrendingUp className="h-3.5 w-3.5 text-[#4c8c4a]" />
                        <span className="font-semibold text-[#2a2419]">{m.after}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-sm text-[#2a2419] italic mt-4 leading-relaxed border-l-2 border-[#4c8c4a] pl-3">
                  &ldquo;{s.summary}&rdquo;
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-5xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#4c8c4a] to-[#2a3b28] p-8 sm:p-12 text-center"
          >
            <div className="absolute inset-0 bg-sacred opacity-10" />
            <div className="pointer-events-none absolute -top-16 -right-16 h-56 w-56 rounded-full bg-[#c8a44d] blur-3xl opacity-20" />
            <div className="relative">
              <Sparkles className="h-8 w-8 text-[#c8a44d] mx-auto mb-3" />
              <h2 className="font-serif text-3xl sm:text-4xl text-white">{t("Share Your Story", "अपनी कहानी साझा करें")}</h2>
              <p className="text-white/80 mt-3 max-w-xl mx-auto">
                {t(
                  "Your experience can inspire thousands. Submit your story or write a review — every voice matters.",
                  "आपका अनुभव हज़ारों को प्रेरित कर सकता है। अपनी कहानी सबमिट करें या समीक्षा लिखें — हर आवाज़ मायने रखती है।"
                )}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
                <a
                  href={routeHref("/contact")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-[#2a3b28] px-6 py-3 text-sm font-semibold hover:bg-[#fff8f0] transition-colors"
                >
                  <MessageSquare className="h-4 w-4" />
                  {t("Share Your Story", "अपनी कहानी साझा करें")}
                </a>
                <button
                  onClick={() => toast.success(t("Thanks for your interest!", "रुचि के लिए धन्यवाद!"), { description: t("Review form coming soon.", "समीक्षा फ़ॉर्म जल्द आ रहा है।") })}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/30 text-white px-6 py-3 text-sm font-semibold hover:bg-white/20 transition-colors"
                >
                  <PenLine className="h-4 w-4" />
                  {t("Write a Review", "समीक्षा लिखें")}
                </button>
              </div>
              <p className="text-xs text-white/60 mt-5 flex items-center justify-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {t("Verified reviews earn loyalty points", "सत्यापित समीक्षाएँ लॉयल्टी पॉइंट कमाती हैं")}
                <ArrowRight className="h-3 w-3" />
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
