"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ExternalLink,
  Loader2,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { useStore } from "@/lib/store";
import { routeHref } from "@/lib/router";
import { toast } from "sonner";

const CONTACT_CARDS = [
  {
    icon: Phone,
    title: "Phone",
    titleHi: "फ़ोन",
    value: "1800-234-5678",
    sub: "Toll free, 7 days a week",
    subHi: "टोल फ्री, सप्ताह में 7 दिन",
    href: "tel:18002345678",
  },
  {
    icon: Mail,
    title: "Email",
    titleHi: "ईमेल",
    value: "care@amrutang.com",
    sub: "We reply within 24 hours",
    subHi: "हम 24 घंटे में उत्तर देते हैं",
    href: "mailto:care@amrutang.com",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    titleHi: "व्हाट्सएप",
    value: "+91 98765 43210",
    sub: "Fastest response",
    subHi: "सबसे तेज़ उत्तर",
    href: "https://wa.me/919876543210",
  },
  {
    icon: MapPin,
    title: "Address",
    titleHi: "पता",
    value: "Indore, Madhya Pradesh",
    sub: "Amrutang Ayurved Pvt. Ltd.",
    subHi: "अमृतांग आयुर्वेद प्रा. लि.",
    href: "https://maps.google.com/?q=Indore+Madhya+Pradesh",
  },
];

const SUBJECTS = [
  { en: "General Inquiry", hi: "सामान्य पूछताछ" },
  { en: "Order Support", hi: "ऑर्डर सहायता" },
  { en: "Product Question", hi: "उत्पाद प्रश्न" },
  { en: "Wholesale / Bulk", hi: "थोक / बल्क" },
  { en: "Partnership", hi: "साझेदारी" },
  { en: "Other", hi: "अन्य" },
];

const HOURS = [
  { day: "Mon - Fri", dayHi: "सोम - शुक्र", time: "9:00 AM - 7:00 PM" },
  { day: "Saturday", dayHi: "शनिवार", time: "10:00 AM - 5:00 PM" },
  { day: "Sunday", dayHi: "रविवार", time: "Closed" },
];

export function ContactPage() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const [form, setForm] = useState({ name: "", email: "", subject: SUBJECTS[0].en, message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error(t("Please fill in all required fields", "कृपया सभी आवश्यक फ़ील्ड भरें"));
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success(t("Message sent!", "संदेश भेजा गया!"), {
        description: t(
          "Our team will respond within 24 hours.",
          "हमारी टीम 24 घंटे में उत्तर देगी।"
        ),
      });
      setForm({ name: "", email: "", subject: SUBJECTS[0].en, message: "" });
    }, 800);
  };

  return (
    <>
      <PageHero
        hindi="संपर्क करें"
        title="Get in Touch"
        subtitle={t(
          "Questions, feedback or just want to say hello? Our Ayurvedic experts are here to help, 7 days a week.",
          "प्रश्न, प्रतिक्रिया या बस हैलो कहना चाहते हैं? हमारे आयुर्वेदिक विशेषज्ञ सहायता के लिए यहाँ हैं, सप्ताह में 7 दिन।"
        )}
        icon={<MessageCircle className="h-7 w-7 text-[#4c8c4a]" />}
      />

      {/* Contact info cards */}
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CONTACT_CARDS.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.a
                  key={c.title}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group rounded-3xl border border-[#ece5d8] bg-white p-6 hover:shadow-premium hover:border-[#4c8c4a] transition-all"
                >
                  <div className="inline-flex h-12 w-12 rounded-2xl bg-[#dce8d5] items-center justify-center mb-4 group-hover:bg-[#4c8c4a] transition-colors">
                    <Icon className="h-6 w-6 text-[#4c8c4a] group-hover:text-white transition-colors" />
                  </div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#7a6f5c]">{t(c.title, c.titleHi)}</p>
                  <p className="font-serif text-lg text-[#2a2419] mt-1">{c.value}</p>
                  <p className="text-xs text-[#7a6f5c] mt-1">{t(c.sub, c.subHi)}</p>
                </motion.a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + map */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-3xl border border-[#ece5d8] bg-white p-6 sm:p-8"
            >
              <h2 className="font-serif text-2xl text-[#2a2419] mb-1">{t("Send us a message", "हमें संदेश भेजें")}</h2>
              <p className="text-sm text-[#7a6f5c] mb-6">
                {t("Fill in the form and we'll get back within 24 hours.", "फ़ॉर्म भरें और हम 24 घंटे में उत्तर देंगे।")}
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-[#2a2419] mb-1.5">
                    {t("Your Name", "आपका नाम")} <span className="text-[#e49b25]">*</span>
                  </label>
                  <input
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={t("Anjali Sharma", "अंजली शर्मा")}
                    className="w-full rounded-2xl border border-[#ece5d8] bg-white px-4 py-3 text-sm outline-none focus:border-[#4c8c4a] focus:ring-2 focus:ring-[#4c8c4a]/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2a2419] mb-1.5">
                    {t("Email", "ईमेल")} <span className="text-[#e49b25]">*</span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="anjali@example.com"
                    className="w-full rounded-2xl border border-[#ece5d8] bg-white px-4 py-3 text-sm outline-none focus:border-[#4c8c4a] focus:ring-2 focus:ring-[#4c8c4a]/10 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2a2419] mb-1.5">{t("Subject", "विषय")}</label>
                  <select
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    className="w-full rounded-2xl border border-[#ece5d8] bg-white px-4 py-3 text-sm outline-none focus:border-[#4c8c4a] focus:ring-2 focus:ring-[#4c8c4a]/10 transition-all appearance-none"
                  >
                    {SUBJECTS.map((s) => (
                      <option key={s.en} value={s.en}>{t(s.en, s.hi)}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#2a2419] mb-1.5">
                    {t("Message", "संदेश")} <span className="text-[#e49b25]">*</span>
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    rows={5}
                    placeholder={t("How can we help you?", "हम आपकी कैसे मदद कर सकते हैं?")}
                    className="w-full rounded-2xl border border-[#ece5d8] bg-white px-4 py-3 text-sm outline-none focus:border-[#4c8c4a] focus:ring-2 focus:ring-[#4c8c4a]/10 transition-all resize-none"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#4c8c4a] text-white py-3 font-semibold hover:bg-[#3a6b38] transition-colors disabled:opacity-70"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {t("Sending...", "भेजा जा रहा है...")}
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      {t("Send Message", "संदेश भेजें")}
                    </>
                  )}
                </button>
                <p className="text-xs text-[#7a6f5c] flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#4c8c4a]" />
                  {t("Your information stays private. We never share it.", "आपकी जानकारी निजी रहती है। हम कभी साझा नहीं करते।")}
                </p>
              </form>
            </motion.div>

            {/* Map + hours + WhatsApp */}
            <div className="space-y-5">
              {/* Map */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="relative rounded-3xl border border-[#ece5d8] bg-sacred-dense overflow-hidden h-64 sm:h-72"
              >
                <div className="absolute inset-0 bg-sacred opacity-20" />
                <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-[#4c8c4a]/10 blur-3xl" />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <motion.div
                    initial={{ scale: 0, y: 10 }}
                    whileInView={{ scale: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3, type: "spring" }}
                    className="relative"
                  >
                    <div className="absolute inset-0 animate-ping bg-[#4c8c4a]/30 rounded-full" />
                    <div className="relative h-14 w-14 rounded-full bg-[#4c8c4a] flex items-center justify-center shadow-premium">
                      <MapPin className="h-7 w-7 text-white" />
                    </div>
                  </motion.div>
                  <p className="font-serif text-lg text-[#2a2419] mt-4">Amrutang Ayurved</p>
                  <p className="text-xs text-[#5a5142] mt-1">MG Road, Indore, Madhya Pradesh 452001</p>
                  <a
                    href="https://maps.google.com/?q=Indore+Madhya+Pradesh"
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4c8c4a] hover:underline"
                  >
                    {t("Open in Google Maps", "गूगल मैप्स में खोलें")}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </motion.div>

              {/* Business hours */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-3xl border border-[#ece5d8] bg-white p-6"
              >
                <div className="flex items-center gap-2 mb-4">
                  <div className="inline-flex h-10 w-10 rounded-2xl bg-[#dce8d5] items-center justify-center">
                    <Clock className="h-5 w-5 text-[#4c8c4a]" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg text-[#2a2419]">{t("Business Hours", "व्यापार घंटे")}</h3>
                    <p className="text-xs text-[#7a6f5c]">Indian Standard Time (IST)</p>
                  </div>
                </div>
                <div className="space-y-2.5">
                  {HOURS.map((h) => (
                    <div key={h.day} className="flex items-center justify-between text-sm">
                      <span className="text-[#5a5142]">{t(h.day, h.dayHi)}</span>
                      <span className={`font-semibold ${h.time === "Closed" ? "text-[#c9bfa8]" : "text-[#2a2419]"}`}>
                        {h.time}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* WhatsApp CTA - dark herbal */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2a3b28] to-[#4c8c4a] p-6 sm:p-7"
              >
                <div className="absolute inset-0 bg-sacred opacity-10" />
                <div className="relative flex items-center gap-4">
                  <div className="h-14 w-14 rounded-full bg-white/15 flex items-center justify-center shrink-0">
                    <MessageCircle className="h-7 w-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-serif text-xl text-white">{t("Prefer to chat?", "चैट करना पसंद है?")}</h3>
                    <p className="text-sm text-white/80 mt-1">
                      {t("Talk to our Ayurvedic experts on WhatsApp — instant replies.", "व्हाट्सएप पर हमारे आयुर्वेदिक विशेषज्ञों से बात करें — तुरंत उत्तर।")}
                    </p>
                  </div>
                </div>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noreferrer"
                  className="relative mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white text-[#2a3b28] py-3 font-semibold hover:bg-[#fff8f0] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t("Chat on WhatsApp", "व्हाट्सएप पर चैट करें")}
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
