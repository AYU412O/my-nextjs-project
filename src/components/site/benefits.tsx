"use client";

import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";
import { Heart, Brain, Shield, Sparkles, Sun, Droplet, Leaf, Wind } from "lucide-react";
import { useStore } from "@/lib/store";

const benefits = [
  { icon: Shield, title: "Immunity", desc: "Strengthens your body's natural defenses", hi: "रोग प्रतिरोधक क्षमता बढ़ाता है", color: "#4c8c4a" },
  { icon: Sun, title: "Vitality", desc: "Restores energy & daily stamina", hi: "ऊर्जा और स्फूर्ति देता है", color: "#e49b25" },
  { icon: Brain, title: "Clarity", desc: "Calms mind & sharpens focus", hi: "मन शांत और तेज करता है", color: "#6faf52" },
  { icon: Heart, title: "Balance", desc: "Harmonizes body, mind & spirit", hi: "शरीर, मन और आत्मा संतुलित करता है", color: "#c8a44d" },
  { icon: Droplet, title: "Detox", desc: "Gentle, natural purification", hi: "प्राकृतिक शुद्धि", color: "#8c6b45" },
  { icon: Wind, title: "Digestion", desc: "Optimizes gut & metabolism", hi: "पाचन और चयापचय सुधारता है", color: "#4c8c4a" },
];

function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v));

  useEffect(() => {
    if (inView) {
      const controls = animate(count, value, { duration: 2, ease: "easeOut" });
      return controls.stop;
    }
  }, [inView, value, count]);

  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

export function Benefits() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  return (
    <section id="benefits" className="relative bg-gradient-to-b from-white to-[#fff8f0] py-16 lg:py-24 overflow-hidden">
      <div className="absolute top-0 right-0 h-72 w-72 rounded-full bg-[#dce8d5] blur-3xl opacity-40 pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#c8a44d] uppercase mb-3">
            {t("Why Ayurveda", "आयुर्वेद क्यों")}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2a2419] tracking-tight">
            {t("Benefits Rooted in 5000 Years", "५००० वर्षों के ज्ञान के लाभ")}
          </h2>
          <p className="text-[#5a5142] mt-4 text-base sm:text-lg">
            {t(
              "Ayurveda treats the whole person — body, mind, and spirit — for lasting wellness, not just symptom relief.",
              "आयुर्वेद संपूर्ण व्यक्ति — शरीर, मन और आत्मा — का उपचार करता है, केवल लक्षण नहीं।"
            )}
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group text-center p-5 rounded-2xl bg-white border border-[#ece5d8] hover:border-transparent hover:shadow-premium transition-all lift"
            >
              <div
                className="h-14 w-14 rounded-2xl mx-auto flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${b.color}15` }}
              >
                <b.icon className="h-7 w-7" style={{ color: b.color }} />
              </div>
              <h3 className="font-serif text-lg text-[#2a2419]">{t(b.title, b.title)}</h3>
              <p className="text-xs text-[#7a6f5c] mt-1.5 leading-relaxed">{t(b.desc, b.hi)}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const stats = [
    { value: 5000, suffix: "+", label: t("Years of Wisdom", "वर्षों का ज्ञान") },
    { value: 50, suffix: "K+", label: t("Happy Customers", "संतुष्ट ग्राहक") },
    { value: 40, suffix: "+", label: t("Pure Herbs", "शुद्ध जड़ी-बूटी") },
    { value: 100, suffix: "%", label: t("Lab Tested", "लैब टेस्टेड") },
  ];

  const features = [
    { title: t("Authentic Sourcing", "असली सोर्सिंग"), desc: t("Herbs ethically sourced from their native regions for maximum potency.", "जड़ी-बूटियाँ उनके मूल क्षेत्रों से नैतिक रूप से प्राप्त।") },
    { title: t("Clinical Dosages", "क्लिनिकल खुराक"), desc: t("Meaningful amounts based on traditional texts & modern research.", "पारंपरिक ग्रंथों और आधुनिक शोध पर आधारित प्रभावी मात्रा।") },
    { title: t("Rigorous Testing", "कड़ी परीक्षण"), desc: t("Every batch tested for heavy metals, microbes & potency.", "हर बैच भारी धातु, सूक्ष्मजीव और पोटेंसी के लिए जाँचा जाता है।") },
    { title: t("Sustainable Practice", "टिकाऊ प्रथाएँ"), desc: t("Eco-friendly packaging & responsible manufacturing.", "पर्यावरण-अनुकूल पैकेजिंग और जिम्मेदार निर्माण।") },
  ];

  return (
    <section id="about" className="relative bg-[#2a3b28] text-white py-16 lg:py-24 overflow-hidden">
      <div className="absolute inset-0 bg-sacred opacity-[0.07] pointer-events-none" />
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#4c8c4a] blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#c8a44d] blur-3xl opacity-15 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-4">
        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-16 pb-16 border-b border-white/10">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-gradient-gold">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="text-sm text-[#dce8d5] mt-2">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#c8a44d] uppercase mb-3">
              {t("Why Amrutang", "अमृतांग क्यों")}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-5">
              {t("Where Ancient Wisdom Meets Modern Science", "प्राचीन ज्ञान और आधुनिक विज्ञान का मिलन")}
            </h2>
            <p className="text-[#dce8d5]/80 text-base sm:text-lg leading-relaxed mb-8">
              {t(
                "We bridge the gap between classical Ayurvedic texts and contemporary wellness. Every formulation is crafted in GMP-certified facilities, validated by modern testing, and rooted in the timeless principles of Ayurveda.",
                "हम शास्त्रीय आयुर्वेदिक ग्रंथों और आधुनिक स्वास्थ्य के बीच का पुल हैं। हर उत्पाद GMP-प्रमाणित सुविधाओं में बनता है।"
              )}
            </p>
            <a href="#shop" className="inline-flex items-center gap-2 rounded-full bg-[#c8a44d] text-[#2a2419] px-7 py-3 font-semibold hover:bg-[#e49b25] hover:text-white transition-colors">
              {t("Discover Our Range", "हमारी रेंज देखें")}
              <Leaf className="h-4 w-4" />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-5 rounded-2xl bg-white/5 backdrop-blur border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="h-10 w-10 rounded-xl bg-[#c8a44d]/20 flex items-center justify-center mb-3">
                  <Sparkles className="h-5 w-5 text-[#c8a44d]" />
                </div>
                <h3 className="font-serif text-lg mb-1.5">{f.title}</h3>
                <p className="text-sm text-[#dce8d5]/70 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
