"use client";

import { motion } from "framer-motion";
import {
  FileText,
  ChevronRight,
  Calendar,
  MessageCircle,
  HelpCircle,
  ArrowRight,
  Home,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { useStore } from "@/lib/store";
import { routeHref } from "@/lib/router";
import { policyPages } from "@/lib/expanded-data";
import { cn } from "@/lib/utils";

export function PolicyPage({ slug }: { slug: string }) {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const policy = policyPages.find((p) => p.slug === slug);

  if (!policy) {
    return (
      <>
        <PageHero
          hindi="नीति नहीं मिली"
          title="Policy Not Found"
          subtitle={t("The policy you're looking for doesn't exist.", "आप जिस नीति की तलाश कर रहे हैं वह मौजूद नहीं है।")}
          icon={<HelpCircle className="h-7 w-7 text-[#4c8c4a]" />}
        />
        <section className="py-16">
          <div className="mx-auto max-w-md px-4 text-center">
            <div className="rounded-3xl border border-[#ece5d8] bg-white p-8">
              <p className="text-sm text-[#5a5142] mb-5">
                {t("Browse our policies to find what you need.", "अपनी आवश्यकता की नीति खोजने के लिए ब्राउज़ करें।")}
              </p>
              <div className="flex flex-col gap-2">
                <a
                  href={routeHref("/")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4c8c4a] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#3a6b38] transition-colors"
                >
                  <Home className="h-4 w-4" />
                  {t("Back to Home", "होम पर जाएँ")}
                </a>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        hindi={policy.titleHi}
        title={policy.title}
        subtitle={policy.intro}
        icon={<FileText className="h-7 w-7 text-[#4c8c4a]" />}
      />

      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-8">
            {/* Sidebar - sticky on desktop, horizontal scroll on mobile */}
            <aside className="lg:sticky lg:top-6 lg:self-start space-y-4">
              {/* Mobile: horizontal scroll pills */}
              <div className="lg:hidden -mx-4 px-4">
                <div className="flex gap-2 overflow-x-auto pb-2 -webkit-overflow-scrolling-touch">
                  {policyPages.map((p) => (
                    <a
                      key={p.slug}
                      href={routeHref(`/policies/${p.slug}`)}
                      className={cn(
                        "whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all",
                        p.slug === slug
                          ? "bg-[#4c8c4a] text-white"
                          : "bg-white border border-[#ece5d8] text-[#5a5142]"
                      )}
                    >
                      {t(p.title, p.titleHi)}
                    </a>
                  ))}
                </div>
              </div>

              {/* Desktop: vertical list */}
              <div className="hidden lg:block">
                <div className="rounded-3xl border border-[#ece5d8] bg-white p-4">
                  <h3 className="font-serif text-sm uppercase tracking-wide text-[#7a6f5c] px-3 mb-2">
                    {t("All Policies", "सभी नीतियाँ")}
                  </h3>
                  <nav className="space-y-1">
                    {policyPages.map((p) => (
                      <a
                        key={p.slug}
                        href={routeHref(`/policies/${p.slug}`)}
                        className={cn(
                          "flex items-center justify-between gap-2 rounded-2xl px-3 py-2.5 text-sm transition-all",
                          p.slug === slug
                            ? "bg-[#dce8d5] text-[#2a3b28] font-semibold"
                            : "text-[#5a5142] hover:bg-[#f4efe6] hover:text-[#2a2419]"
                        )}
                      >
                        <span>{t(p.title, p.titleHi)}</span>
                        {p.slug === slug && <ChevronRight className="h-3.5 w-3.5" />}
                      </a>
                    ))}
                  </nav>
                </div>

                {/* Last updated note */}
                <div className="rounded-3xl border border-[#ece5d8] bg-gradient-to-br from-[#fff8f0] to-[#fffdf8] p-5">
                  <div className="flex items-center gap-2 text-xs text-[#7a6f5c]">
                    <Calendar className="h-3.5 w-3.5 text-[#4c8c4a]" />
                    <span>{t("Last updated", "अंतिम अपडेट")}: <span className="font-semibold text-[#2a2419]">{policy.updated}</span></span>
                  </div>
                </div>

                {/* Need help WhatsApp card */}
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#2a3b28] to-[#4c8c4a] p-5">
                  <div className="absolute inset-0 bg-sacred opacity-10" />
                  <div className="relative">
                    <div className="h-10 w-10 rounded-full bg-white/15 flex items-center justify-center mb-3">
                      <MessageCircle className="h-5 w-5 text-white" />
                    </div>
                    <h4 className="font-serif text-base text-white">{t("Need help?", "मदद चाहिए?")}</h4>
                    <p className="text-xs text-white/70 mt-1 mb-3">
                      {t("Our team is here 7 days a week to clarify any policy questions.", "हमारी टीम किसी भी नीति प्रश्न को स्पष्ट करने के लिए सप्ताह में 7 दिन यहाँ है।")}
                    </p>
                    <a
                      href="https://wa.me/918000000000"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white text-[#2a3b28] py-2.5 text-xs font-semibold hover:bg-[#fff8f0] transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      {t("WhatsApp Us", "व्हाट्सएप करें")}
                    </a>
                  </div>
                </div>
              </div>
            </aside>

            {/* Main content */}
            <div className="min-w-0">
              {/* Breadcrumb */}
              <nav className="flex items-center gap-1.5 text-xs text-[#7a6f5c] mb-5 flex-wrap">
                <a href={routeHref("/")} className="hover:text-[#4c8c4a] transition-colors">{t("Home", "होम")}</a>
                <ChevronRight className="h-3 w-3" />
                <a href={routeHref("/policies/privacy-policy")} className="hover:text-[#4c8c4a] transition-colors">{t("Policies", "नीतियाँ")}</a>
                <ChevronRight className="h-3 w-3" />
                <span className="text-[#2a2419] font-semibold">{t(policy.title, policy.titleHi)}</span>
              </nav>

              {/* Updated badge */}
              <div className="flex items-center gap-2 mb-6">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dce8d5] text-[#3a5a36] px-3 py-1 text-xs font-semibold">
                  <Calendar className="h-3 w-3" />
                  {t("Updated", "अपडेटेड")} {policy.updated}
                </span>
              </div>

              {/* Intro paragraph */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl bg-gradient-to-br from-[#fff8f0] to-[#fffdf8] border border-[#ece5d8] p-6 sm:p-8 mb-6"
              >
                <p className="text-base sm:text-lg text-[#2a2419] leading-relaxed font-serif italic">
                  {policy.intro}
                </p>
              </motion.div>

              {/* Sections */}
              <div className="space-y-5">
                {policy.sections.map((s, i) => (
                  <motion.div
                    key={s.heading}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.5, delay: i * 0.06 }}
                    className="rounded-3xl bg-white border border-[#ece5d8] p-6 sm:p-7 hover:shadow-soft transition-shadow"
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <div className="inline-flex h-8 w-8 rounded-xl bg-[#dce8d5] items-center justify-center shrink-0 mt-0.5">
                        <span className="font-serif text-sm font-bold text-[#4c8c4a]">{i + 1}</span>
                      </div>
                      <h2 className="font-serif text-xl text-[#2a2419] leading-tight">{s.heading}</h2>
                    </div>
                    <p className="text-[#5a5142] leading-relaxed text-sm sm:text-base pl-11">{s.body}</p>
                  </motion.div>
                ))}
              </div>

              {/* Contact CTA */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="mt-8 rounded-3xl bg-gradient-to-br from-[#4c8c4a] to-[#2a3b28] p-7 sm:p-9 text-center relative overflow-hidden"
              >
                <div className="absolute inset-0 bg-sacred opacity-10" />
                <div className="relative">
                  <h3 className="font-serif text-2xl text-white">{t("Questions about this policy?", "इस नीति के बारे में प्रश्न?")}</h3>
                  <p className="text-white/80 mt-2 max-w-md mx-auto text-sm">
                    {t("Our support team is happy to clarify any detail. Reach out any time.", "हमारी सहायता टीम किसी भी विवरण को स्पष्ट करने में प्रसन्न है। कभी भी संपर्क करें।")}
                  </p>
                  <a
                    href={routeHref("/contact")}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-white text-[#2a3b28] px-6 py-3 text-sm font-semibold hover:bg-[#fff8f0] transition-colors"
                  >
                    {t("Contact Us", "संपर्क करें")}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
