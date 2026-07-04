"use client";

import { motion } from "framer-motion";
import {
  Heart,
  Target,
  Compass,
  Leaf,
  Beaker,
  ShieldCheck,
  Recycle,
  BadgeCheck,
  Award,
  Sprout,
  Rabbit,
  Star,
  ArrowRight,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { useStore } from "@/lib/store";
import { routeHref } from "@/lib/router";

const PILLARS = [
  {
    icon: Target,
    title: "Mission",
    titleHi: "उद्देश्य",
    body: "To make authentic, lab-tested Ayurveda accessible to every Indian household — without compromise on purity, potency or tradition.",
    bodyHi: "प्रामाणिक, लैब-टेस्टेड आयुर्वेद को हर भारतीय घर तक पहुँचाना — शुद्धता, पोटेंसी और परंपरा पर कोई समझौता किए बिना।",
  },
  {
    icon: Compass,
    title: "Vision",
    titleHi: "दृष्टि",
    body: "A world where ancient Ayurvedic wisdom and modern science work hand-in-hand to deliver holistic, evidence-based wellness.",
    bodyHi: "एक ऐसी दुनिया जहाँ प्राचीन आयुर्वेदिक ज्ञान और आधुनिक विज्ञान मिलकर समग्र, प्रमाण-आधारित स्वास्थ्य दें।",
  },
  {
    icon: Heart,
    title: "Philosophy",
    titleHi: "दर्शन",
    body: "Heal the root, not the symptom. Every formulation honours the classical texts while meeting the highest modern purity standards.",
    bodyHi: "लक्षण नहीं, मूल का इलाज। हर फॉर्मूलेशन क्लासिकल ग्रंथों का सम्मान करता है और उच्चतम आधुनिक शुद्धता मानकों को पूरा करता है।",
  },
];

const TIMELINE = [
  {
    year: "5000 BCE",
    yearHi: "5000 ईसा पूर्व",
    title: "Ayurveda's Roots",
    titleHi: "आयुर्वेद की जड़ें",
    desc: "The wisdom of Ayurveda is codified in the Vedas — a 5,000-year-old science of life and longevity.",
    descHi: "आयुर्वेद का ज्ञान वेदों में लिखा गया — जीवन और दीर्घायु का 5,000 वर्ष पुराना विज्ञान।",
  },
  {
    year: "2018",
    yearHi: "2018",
    title: "Amrutang Born",
    titleHi: "अमृतांग की स्थापना",
    desc: "Founded in Indore with a single mission — to bring uncompromised, classical Ayurveda to modern homes.",
    descHi: "इंदौर में स्थापित, एकमात्र उद्देश्य के साथ — अविचलित, क्लासिकल आयुर्वेद को आधुनिक घरों तक लाना।",
  },
  {
    year: "2020",
    yearHi: "2020",
    title: "GMP Certified",
    titleHi: "GMP प्रमाणित",
    desc: "Our state-of-the-art facility earns GMP and FSSAI certifications, with full NABL-accredited lab testing.",
    descHi: "हमारी अत्याधुनिक फैक्ट्री GMP और FSSAI प्रमाणन प्राप्त करती है, पूर्ण NABL-प्रमाणित लैब टेस्टिंग के साथ।",
  },
  {
    year: "2023",
    yearHi: "2023",
    title: "50K+ Families",
    titleHi: "50,000+ परिवार",
    desc: "Over 50,000 families across India and 12 countries trust Amrutang for their daily wellness ritual.",
    descHi: "भारत और 12 देशों में 50,000 से अधिक परिवार अपनी दैनिक स्वास्थ्य दिनचर्या के लिए अमृतांग पर भरोसा करते हैं।",
  },
];

const STANDARDS = [
  {
    icon: Leaf,
    title: "Ethical Sourcing",
    titleHi: "नैतिक सोर्सिंग",
    body: "Herbs are wild-crafted or organically cultivated by partner farms across India, fair-trade and traceable to the source.",
  },
  {
    icon: Beaker,
    title: "Lab-Tested Purity",
    titleHi: "लैब-टेस्टेड शुद्धता",
    body: "Every batch is tested for heavy metals, microbes, and potency at NABL-accredited labs — certificates published for transparency.",
  },
  {
    icon: ShieldCheck,
    title: "GMP Manufacturing",
    titleHi: "GMP निर्माण",
    body: "Manufactured in a state-of-the-art GMP-certified facility with full quality control — from raw herb to finished capsule.",
  },
  {
    icon: Recycle,
    title: "Sustainable Packaging",
    titleHi: "सस्टेनेबल पैकेजिंग",
    body: "Recyclable glass and FSC-certified paper, minimal plastic, soy-based inks. The earth deserves the same care as your body.",
  },
];

const EXPERTS = [
  { name: "Dr. Anjali Sharma", role: "Chief Ayurvedic Officer", roleHi: "मुख्य आयुर्वेदिक अधिकारी", avatar: "AS", creds: "BAMS, MD (Rasayana)" },
  { name: "Dr. Vikram Nair", role: "Wellness Director", roleHi: "वेलनेस डायरेक्टर", avatar: "VN", creds: "BAMS, MD (Kayachikitsa)" },
  { name: "Dr. Meera Reddy", role: "R&D Lead", roleHi: "आर&डी लीड", avatar: "MR", creds: "PhD Pharmacognosy" },
  { name: "Dr. Arjun Iyer", role: "Quality Assurance", roleHi: "क्वालिटी अश्योरेंस", avatar: "AI", creds: "M.Pharm, QA Cert." },
];

const CERTIFICATIONS = [
  { label: "GMP Certified", labelHi: "GMP प्रमाणित", icon: BadgeCheck },
  { label: "FSSAI Approved", labelHi: "FSSAI स्वीकृत", icon: ShieldCheck },
  { label: "ISO 9001:2015", labelHi: "ISO 9001:2015", icon: Award },
  { label: "AYUSH Ministry", labelHi: "AYUSH मंत्रालय", icon: Sprout },
  { label: "Vegan Certified", labelHi: "वीगन प्रमाणित", icon: Leaf },
  { label: "Cruelty-Free", labelHi: "क्रूरता-मुक्त", icon: Rabbit },
];

export function AboutPage() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  return (
    <>
      <PageHero
        hindi="अमृतांग आयुर्वेद"
        title="Our Story"
        subtitle={t(
          "We believe Ayurveda is not a trend — it is a 5,000-year-old science of life. Our mission is to honour that wisdom with modern purity standards.",
          "हमारा मानना है कि आयुर्वेद कोई चलन नहीं — यह जीवन का 5,000 वर्ष पुराना विज्ञान है। हमारा उद्देश्य उस ज्ञान को आधुनिक शुद्धता मानकों के साथ सम्मानित करना है।"
        )}
        icon={<Heart className="h-7 w-7 text-[#4c8c4a]" />}
      />

      {/* Pillars */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILLARS.map((p, i) => {
              const Icon = p.icon;
              return (
                <motion.div
                  key={p.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="rounded-3xl border border-[#ece5d8] bg-white p-7 hover:shadow-premium hover:border-[#dce8d5] transition-all"
                >
                  <div className="inline-flex h-12 w-12 rounded-2xl bg-[#dce8d5] items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-[#4c8c4a]" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#2a2419]">{t(p.title, p.titleHi)}</h3>
                  <p className="text-sm text-[#5a5142] leading-relaxed mt-2">{t(p.body, p.bodyHi)}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-12 sm:py-16 bg-gradient-to-b from-[#fff8f0] to-[#fffdf8] border-y border-[#ece5d8]">
        <div className="mx-auto max-w-5xl px-4">
          <div className="text-center mb-12">
            <p className="font-devanagari text-base text-[#4c8c4a] mb-2">हमारी यात्रा</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2a2419]">{t("Our Journey", "हमारी यात्रा")}</h2>
            <p className="text-[#5a5142] mt-3 max-w-2xl mx-auto">
              {t(
                "From the roots of Ayurveda to modern wellness — a story of dedication, science, and trust.",
                "आयुर्वेद की जड़ों से आधुनिक स्वास्थ्य तक — समर्पण, विज्ञान और विश्वास की कहानी।"
              )}
            </p>
          </div>

          <div className="relative">
            {/* center line for desktop, left line for mobile */}
            <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-[#ece5d8]" />

            <div className="space-y-10 sm:space-y-0">
              {TIMELINE.map((m, i) => {
                const left = i % 2 === 0;
                return (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className={`relative sm:flex sm:items-center sm:justify-between sm:py-8 ${left ? "" : ""}`}
                  >
                    {/* dot */}
                    <div className="absolute left-4 sm:left-1/2 sm:-translate-x-1/2 -translate-x-1/2 top-1 sm:top-1/2 sm:-translate-y-1/2 z-10">
                      <div className="h-4 w-4 rounded-full bg-[#4c8c4a] ring-4 ring-[#dce8d5]" />
                    </div>

                    {/* mobile card */}
                    <div className="sm:hidden pl-12">
                      <div className="rounded-3xl border border-[#ece5d8] bg-white p-5">
                        <p className="font-serif text-xl text-[#4c8c4a]">{t(m.year, m.yearHi)}</p>
                        <h4 className="font-serif text-lg text-[#2a2419] mt-1">{t(m.title, m.titleHi)}</h4>
                        <p className="text-sm text-[#5a5142] mt-2 leading-relaxed">{t(m.desc, m.descHi)}</p>
                      </div>
                    </div>

                    {/* desktop alternating */}
                    <div className="hidden sm:block w-[calc(50%-2.5rem)]">
                      {!left && <span className="hidden" />}
                      {left && (
                        <div className="rounded-3xl border border-[#ece5d8] bg-white p-6">
                          <p className="font-serif text-2xl text-[#4c8c4a]">{t(m.year, m.yearHi)}</p>
                          <h4 className="font-serif text-xl text-[#2a2419] mt-1">{t(m.title, m.titleHi)}</h4>
                          <p className="text-sm text-[#5a5142] mt-2 leading-relaxed">{t(m.desc, m.descHi)}</p>
                        </div>
                      )}
                    </div>
                    <div className="hidden sm:block w-[calc(50%-2.5rem)]">
                      {left ? null : (
                        <div className="rounded-3xl border border-[#ece5d8] bg-white p-6">
                          <p className="font-serif text-2xl text-[#4c8c4a]">{t(m.year, m.yearHi)}</p>
                          <h4 className="font-serif text-xl text-[#2a2419] mt-1">{t(m.title, m.titleHi)}</h4>
                          <p className="text-sm text-[#5a5142] mt-2 leading-relaxed">{t(m.desc, m.descHi)}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing standards */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-10">
            <p className="font-devanagari text-base text-[#4c8c4a] mb-2">गुणवत्ता के मानक</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2a2419]">{t("Manufacturing Standards", "निर्माण मानक")}</h2>
            <p className="text-[#5a5142] mt-3 max-w-2xl mx-auto">
              {t(
                "Four pillars of quality behind every Amrutang product — from farm to capsule.",
                "हर अमृतांग उत्पाद के पीछे गुणवत्ता के चार स्तंभ — फार्म से कैप्सूल तक।"
              )}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STANDARDS.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="rounded-3xl border border-[#ece5d8] bg-white p-6 hover:shadow-premium transition-all"
                >
                  <div className="inline-flex h-12 w-12 rounded-2xl bg-[#dce8d5] items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-[#4c8c4a]" />
                  </div>
                  <h3 className="font-serif text-lg text-[#2a2419]">{t(s.title, s.titleHi)}</h3>
                  <p className="text-sm text-[#5a5142] mt-2 leading-relaxed">{s.body}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experts - dark herbal bg */}
      <section className="py-14 sm:py-20 bg-[#2a3b28] relative overflow-hidden">
        <div className="absolute inset-0 bg-sacred opacity-10 pointer-events-none" />
        <div className="pointer-events-none absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#4c8c4a] blur-3xl opacity-20" />
        <div className="relative mx-auto max-w-7xl px-4">
          <div className="text-center mb-12">
            <p className="font-devanagari text-base text-[#c8a44d] mb-2">हमारे विशेषज्ञ</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-white">{t("The Minds Behind Amrutang", "अमृतांग के पीछे के दिमाग")}</h2>
            <p className="text-white/70 mt-3 max-w-2xl mx-auto">
              {t(
                "A council of Ayurvedic doctors, researchers and pharmacists who shape every formulation.",
                "आयुर्वेदिक डॉक्टरों, शोधकर्ताओं और फार्मासिस्टों की एक परिषद जो हर फॉर्मूलेशन को आकार देती है।"
              )}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {EXPERTS.map((e, i) => (
              <motion.div
                key={e.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="rounded-3xl bg-white/[0.04] border border-white/10 p-6 text-center hover:bg-white/[0.07] transition-colors"
              >
                <div className="mx-auto h-20 w-20 rounded-full bg-gradient-to-br from-[#4c8c4a] to-[#6faf52] flex items-center justify-center font-serif text-2xl font-bold text-white mb-4">
                  {e.avatar}
                </div>
                <h3 className="font-serif text-lg text-white">{e.name}</h3>
                <p className="text-sm text-[#c8a44d] mt-1">{t(e.role, e.roleHi)}</p>
                <p className="text-xs text-white/60 mt-2">{e.creds}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4">
          <div className="text-center mb-10">
            <p className="font-devanagari text-base text-[#4c8c4a] mb-2">प्रमाणपत्र</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#2a2419]">{t("Certifications & Approvals", "प्रमाणपत्र और स्वीकृतियाँ")}</h2>
            <p className="text-[#5a5142] mt-3 max-w-2xl mx-auto">
              {t(
                "Audited, certified and approved by India's leading regulatory and quality bodies.",
                "भारत के प्रमुख नियामक और गुणवत्ता निकायों द्वारा ऑडिट, प्रमाणित और स्वीकृत।"
              )}
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {CERTIFICATIONS.map((c, i) => {
              const Icon = c.icon;
              return (
                <motion.div
                  key={c.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="rounded-2xl border border-[#ece5d8] bg-white p-5 text-center hover:border-[#4c8c4a] hover:shadow-soft transition-all"
                >
                  <div className="inline-flex h-10 w-10 rounded-xl bg-[#dce8d5] items-center justify-center mb-2">
                    <Icon className="h-5 w-5 text-[#4c8c4a]" />
                  </div>
                  <p className="text-xs font-semibold text-[#2a2419] leading-tight">{t(c.label, c.labelHi)}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-16">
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
              <Star className="h-8 w-8 text-[#c8a44d] mx-auto mb-3" />
              <h2 className="font-serif text-3xl sm:text-4xl text-white">
                {t("Experience the Amrutang Difference", "अमृतांग का अंतर महसूस करें")}
              </h2>
              <p className="text-white/80 mt-3 max-w-xl mx-auto">
                {t(
                  "Discover formulations trusted by 50,000+ families and endorsed by Ayurvedic doctors across India.",
                  "50,000+ परिवारों द्वारा भरोसेमंद और भारत भर के आयुर्वेदिक डॉक्टरों द्वारा समर्थित फॉर्मूलेशन खोजें।"
                )}
              </p>
              <a
                href={routeHref("/shop")}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-white text-[#2a3b28] px-7 py-3 font-semibold hover:bg-[#fff8f0] transition-colors"
              >
                {t("Shop Our Collection", "हमारा संग्रह देखें")}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
