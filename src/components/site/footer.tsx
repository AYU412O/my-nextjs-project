"use client";

import { motion } from "framer-motion";
import { Instagram, ArrowRight, Mail, Send, Check } from "lucide-react";
import { useState } from "react";
import { useStore } from "@/lib/store";
import { routeHref } from "@/lib/router";
import { BrandLogo } from "./brand-logo";
import { toast } from "sonner";

const galleryImages = [
  "/images/products/p1.png",
  "/images/ingredients/turmeric.png",
  "/images/products/p7.png",
  "/images/blog-2.png",
  "/images/products/p3.png",
  "/images/ingredients/tulsi.png",
];

export function InstagramGallery() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  return (
    <section className="bg-white py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#fff0e6] px-4 py-1.5 mb-4">
            <Instagram className="h-4 w-4 text-[#e49b25]" />
            <span className="text-xs font-semibold text-[#8c6b45]">@amrutang.ayurved</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#2a2419] tracking-tight">
            {t("Join Our Wellness Community", "हमारे स्वास्थ्य समुदाय से जुड़ें")}
          </h2>
          <p className="text-[#5a5142] mt-3">{t("Follow us for daily Ayurvedic tips & rituals", "आयुर्वेदिक टिप्स के लिए हमें फॉलो करें")}</p>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3">
          {galleryImages.map((img, i) => (
            <motion.a
              key={i}
              href="#"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[#f4efe6]"
            >
              <img
                src={img}
                alt="Instagram post"
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect fill='%23dce8d5' width='300' height='300'/%3E%3C/svg%3E";
                }}
              />
              <div className="absolute inset-0 bg-[#4c8c4a]/0 group-hover:bg-[#4c8c4a]/40 transition-colors flex items-center justify-center">
                <Instagram className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Newsletter() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setDone(true);
    toast.success(t("Welcome to the Amrutang family!", "अमृतांग परिवार में आपका स्वागत है!"), {
      description: t("Check your inbox for 10% off your first order.", "अपने इनबॉक्स में 10% छूट देखें।"),
    });
    setEmail("");
    setTimeout(() => setDone(false), 3000);
  };

  return (
    <section className="relative bg-gradient-to-br from-[#4c8c4a] to-[#3a6b38] py-16 lg:py-20 overflow-hidden">
      <div className="absolute inset-0 bg-sacred opacity-[0.08] pointer-events-none" />
      <div className="absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#c8a44d] blur-3xl opacity-20 pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-[#6faf52] blur-3xl opacity-30 pointer-events-none" />

      <div className="relative mx-auto max-w-3xl px-4 text-center text-white">
        <div className="inline-flex h-14 w-14 rounded-2xl bg-white/15 backdrop-blur items-center justify-center mb-5">
          <Mail className="h-7 w-7 text-[#c8a44d]" />
        </div>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-tight mb-3">
          {t("Get 10% Off Your First Order", "पहले ऑर्डर पर 10% छूट पाएं")}
        </h2>
        <p className="text-[#dce8d5]/90 max-w-xl mx-auto mb-8">
          {t("Join 50,000+ wellness seekers. Receive Ayurvedic tips, exclusive offers & early access to new launches.", "50,000+ स्वास्थ्य प्रेमियों से जुड़ें। आयुर्वेदिक टिप्स और विशेष ऑफर पाएं।")}
        </p>

        <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("Enter your email", "अपना ईमेल दर्ज करें")}
            className="flex-1 h-12 rounded-full bg-white/95 backdrop-blur px-5 text-[#2a2419] placeholder:text-[#7a6f5c] outline-none focus:ring-2 focus:ring-[#c8a44d]"
          />
          <button
            type="submit"
            className="h-12 px-6 rounded-full bg-[#c8a44d] text-[#2a2419] font-semibold hover:bg-white transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            {done ? <><Check className="h-4 w-4" /> {t("Subscribed", "सब्सक्राइब किया")}</> : <>{t("Subscribe", "सब्सक्राइब")} <Send className="h-4 w-4" /></>}
          </button>
        </form>
        <p className="text-xs text-[#dce8d5]/70 mt-4">
          {t("No spam. Unsubscribe anytime.", "कोई स्पैम नहीं। कभी भी अनसब्सक्राइब करें।")}
        </p>
      </div>
    </section>
  );
}

const footerLinks = {
  shop: {
    title: "Shop",
    titleHi: "खरीदें",
    links: [
      { label: "All Products", labelHi: "सभी उत्पाद", href: "/shop" },
      { label: "Immunity", labelHi: "रोग प्रतिरोधक", href: "/categories/immunity" },
      { label: "Skin & Hair", labelHi: "त्वचा और केश", href: "/categories/skin-care" },
      { label: "Best Sellers", labelHi: "बेस्टसेलर", href: "/categories/best-sellers" },
      { label: "New Arrivals", labelHi: "नई आवक", href: "/categories/new-arrivals" },
      { label: "Offers & Deals", labelHi: "ऑफर", href: "/categories/offers" },
    ],
  },
  about: {
    title: "Company",
    titleHi: "कंपनी",
    links: [
      { label: "Our Story", labelHi: "हमारी कहानी", href: "/about" },
      { label: "Our Ingredients", labelHi: "हमारी सामग्री", href: "/ingredients" },
      { label: "Wellness Journal", labelHi: "जर्नल", href: "/blog" },
      { label: "Customer Reviews", labelHi: "समीक्षाएँ", href: "/testimonials" },
      { label: "FAQs", labelHi: "प्रश्न", href: "/faq" },
      { label: "Contact Us", labelHi: "संपर्क करें", href: "/contact" },
    ],
  },
  support: {
    title: "Support",
    titleHi: "सहायता",
    links: [
      { label: "My Account", labelHi: "मेरा खाता", href: "/account" },
      { label: "Track Order", labelHi: "ऑर्डर ट्रैक", href: "/track-order" },
      { label: "Wishlist", labelHi: "इच्छा सूची", href: "/wishlist" },
      { label: "Shopping Cart", labelHi: "कार्ट", href: "/cart" },
      { label: "Shipping Policy", labelHi: "शिपिंग नीति", href: "/policies/shipping-policy" },
      { label: "Returns & Refunds", labelHi: "रिटर्न और रिफंड", href: "/policies/return-policy" },
    ],
  },
  legal: {
    title: "Legal",
    titleHi: "कानूनी",
    links: [
      { label: "Privacy Policy", labelHi: "गोपनीयता नीति", href: "/policies/privacy-policy" },
      { label: "Terms & Conditions", labelHi: "नियम और शर्तें", href: "/policies/terms-conditions" },
      { label: "Refund Policy", labelHi: "रिफंड नीति", href: "/policies/refund-policy" },
      { label: "Return Policy", labelHi: "रिटर्न नीति", href: "/policies/return-policy" },
      { label: "Cookie Policy", labelHi: "कुकी नीति", href: "/policies/cookie-policy" },
      { label: "Disclaimer", labelHi: "अस्वीकरण", href: "/policies/disclaimer" },
    ],
  },
};

export function Footer() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  return (
    <footer className="bg-[#1f2b1d] text-[#dce8d5]">
      {/* Trust row */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { icon: "🚚", title: t("Free Shipping", "मुफ्त डिलीवरी"), sub: t("On orders above ₹2,000", "₹2,000 से अधिक पर") },
            { icon: "🔒", title: t("Secure Payments", "सुरक्षित भुगतान"), sub: t("100% encrypted checkout", "100% एन्क्रिप्टेड") },
            { icon: "↩️", title: t("Easy Returns", "आसान रिटर्न"), sub: t("7-day return policy", "7-दिन रिटर्न नीति") },
            { icon: "🌿", title: t("100% Natural", "100% प्राकृतिक"), sub: t("Lab-tested purity", "लैब-टेस्टेड शुद्धता") },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <span className="text-2xl">{item.icon}</span>
              <div>
                <p className="font-semibold text-sm text-white">{item.title}</p>
                <p className="text-xs text-[#dce8d5]/60">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr] gap-10">
          <div>
            <div className="[&_*]:!text-white">
              <BrandLogo />
            </div>
            <p className="font-devanagari text-sm text-[#c8a44d] mt-3">अमृतांग आयुर्वेद</p>
            <p className="text-sm text-[#dce8d5]/70 mt-4 leading-relaxed max-w-xs">
              {t("Authentic Ayurvedic nutraceuticals crafted with nature's wisdom — for immunity, vitality & holistic wellness.", "असली आयुर्वेदिक न्यूट्रास्युटिकल्स — रोग प्रतिरोधक क्षमता, ऊर्जा और संपूर्ण स्वास्थ्य के लिए।")}
            </p>
            <div className="flex items-center gap-3 mt-6">
              {["Instagram", "Facebook", "YouTube", "Twitter"].map((s) => (
                <a key={s} href="#" className="h-9 w-9 rounded-full bg-white/10 hover:bg-[#4c8c4a] flex items-center justify-center transition-colors" aria-label={s}>
                  <span className="text-xs font-semibold">{s[0]}</span>
                </a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([key, section]) => (
            <div key={key}>
              <h4 className="font-serif text-base text-white mb-4">{t(section.title, section.titleHi)}</h4>
              <ul className="space-y-2.5">
                {section.links.map((l) => (
                  <li key={l.label}>
                    <a href={routeHref((l as any).href)} className="text-sm text-[#dce8d5]/70 hover:text-[#c8a44d] transition-colors">
                      {t(l.label, l.labelHi)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div className="grid sm:grid-cols-3 gap-6 mt-12 pt-8 border-t border-white/10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#c8a44d] mb-1">{t("Call Us", "कॉल करें")}</p>
            <p className="text-sm text-white">+91 80000 00000</p>
            <p className="text-xs text-[#dce8d5]/60 mt-1">{t("Mon–Sat, 9am–7pm IST", "सोम–शनि, 9am–7pm")}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#c8a44d] mb-1">{t("Email", "ईमेल")}</p>
            <p className="text-sm text-white">care@amrutang.com</p>
            <p className="text-xs text-[#dce8d5]/60 mt-1">{t("We reply within 24 hours", "24 घंटे में उत्तर")}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#c8a44d] mb-1">{t("WhatsApp", "व्हाट्सएप")}</p>
            <p className="text-sm text-white">+91 80000 00000</p>
            <p className="text-xs text-[#dce8d5]/60 mt-1">{t("Chat with Ayurvedic experts", "आयुर्वेदिक विशेषज्ञ से चैट")}</p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-[#dce8d5]/50">
            © 2025 Amrutang Ayurved. {t("All rights reserved.", "सर्वाधिकार सुरक्षित।")}
          </p>
          <div className="flex items-center gap-3 text-xs text-[#dce8d5]/50">
            <span>{t("We accept:", "हम स्वीकार करते हैं:")}</span>
            {["UPI", "Visa", "MC", "RuPay", "PayPal"].map((p) => (
              <span key={p} className="px-2 py-0.5 rounded bg-white/10 text-[#dce8d5]/80 font-medium">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
