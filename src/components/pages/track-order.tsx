"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Package,
  Search,
  Check,
  Loader2,
  Circle,
  Truck,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  PackageCheck,
  Box,
  Ship,
  Home,
  ClipboardList,
  Calendar,
  Hash,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { useStore } from "@/lib/store";
import { routeHref } from "@/lib/router";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type StepStatus = "done" | "current" | "pending";

const TRACKING_STEPS = [
  { id: 1, label: "Order Placed", labelHi: "ऑर्डर लगाया गया", icon: ClipboardList, date: "Mon, 12 Aug • 10:32 AM" },
  { id: 2, label: "Confirmed", labelHi: "पुष्टि की गई", icon: Check, date: "Mon, 12 Aug • 11:45 AM" },
  { id: 3, label: "Packed", labelHi: "पैक किया गया", icon: Box, date: "Tue, 13 Aug • 9:15 AM" },
  { id: 4, label: "Shipped", labelHi: "शिप किया गया", icon: Ship, date: "Tue, 13 Aug • 4:20 PM" },
  { id: 5, label: "Out for Delivery", labelHi: "डिलीवरी के लिए रवाना", icon: Truck, date: "Expected today" },
  { id: 6, label: "Delivered", labelHi: "डिलीवर हुआ", icon: Home, date: "Expected by 7 PM" },
];

export function TrackOrderPage() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const [orderIdInput, setOrderIdInput] = useState("");
  const [contactInput, setContactInput] = useState("");
  const [tracked, setTracked] = useState(false);
  const [loading, setLoading] = useState(false);

  // Current step is 5 (Out for Delivery) for the demo
  const currentStep = 5;

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderIdInput.trim() || !contactInput.trim()) {
      toast.error(t("Please enter both Order ID and email/phone", "कृपया ऑर्डर आईडी और ईमेल/फोन दर्ज करें"));
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setTracked(true);
      toast.success(t("Order found!", "ऑर्डर मिल गया!"), {
        description: `${t("Tracking", "ट्रैकिंग")}: #${orderIdInput}`,
      });
    }, 900);
  };

  const getStatus = (stepId: number): StepStatus => {
    if (stepId < currentStep) return "done";
    if (stepId === currentStep) return "current";
    return "pending";
  };

  return (
    <>
      <PageHero
        hindi="ऑर्डर ट्रैक"
        title="Track Your Order"
        subtitle={t(
          "Follow your Ayurvedic wellness package from our door to yours, in real time.",
          "अपने आयुर्वेदिक पैकेज को हमारे दरवाज़े से आपके तक, रियल-टाइम में ट्रैक करें।"
        )}
        icon={<Package className="h-7 w-7 text-[#4c8c4a]" />}
      />

      <section className="mx-auto max-w-5xl px-4 py-10 sm:py-14">
        {/* Tracking form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl border border-[#ece5d8] bg-white p-6 sm:p-8"
        >
          <h2 className="font-serif text-2xl text-[#2a2419] mb-1">
            {t("Enter Your Details", "अपना विवरण दर्ज करें")}
          </h2>
          <p className="text-sm text-[#7a6f5c] mb-5">
            {t(
              "Use your Order ID and registered email or phone to track your shipment.",
              "अपने शिपमेंट को ट्रैक करने के लिए ऑर्डर आईडी और पंजीकृत ईमेल या फ़ोन का उपयोग करें।"
            )}
          </p>
          <form onSubmit={handleTrack} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-1">
              <label className="block text-sm font-medium text-[#2a2419] mb-1.5">
                {t("Order ID", "ऑर्डर आईडी")}
              </label>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#ece5d8] bg-white px-4 py-3 focus-within:border-[#4c8c4a] focus-within:ring-2 focus-within:ring-[#4c8c4a]/10 transition-all">
                <Hash className="h-4 w-4 text-[#7a6f5c]" />
                <input
                  value={orderIdInput}
                  onChange={(e) => setOrderIdInput(e.target.value)}
                  placeholder="AMR-2025-1234"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#a89c83]"
                />
              </div>
            </div>
            <div className="sm:col-span-1">
              <label className="block text-sm font-medium text-[#2a2419] mb-1.5">
                {t("Email / Phone", "ईमेल / फ़ोन")}
              </label>
              <div className="flex items-center gap-2.5 rounded-2xl border border-[#ece5d8] bg-white px-4 py-3 focus-within:border-[#4c8c4a] focus-within:ring-2 focus-within:ring-[#4c8c4a]/10 transition-all">
                <Mail className="h-4 w-4 text-[#7a6f5c]" />
                <input
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  placeholder="anjali@example.com"
                  className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#a89c83]"
                />
              </div>
            </div>
            <div className="sm:col-span-1 flex items-end">
              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#4c8c4a] text-white py-3 font-semibold hover:bg-[#3a6b38] transition-colors shadow-soft disabled:opacity-70"
              >
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {t("Tracking...", "ट्रैक हो रहा है...")}
                  </>
                ) : (
                  <>
                    <Search className="h-4 w-4" />
                    {t("Track Order", "ऑर्डर ट्रैक करें")}
                  </>
                )}
              </button>
            </div>
          </form>
          <p className="text-xs text-[#7a6f5c] mt-3 flex items-center gap-1.5">
            <Package className="h-3.5 w-3.5" />
            {t(
              "Demo mode: any Order ID & email will show live tracking data.",
              "डेमो मोड: कोई भी ऑर्डर आईडी और ईमेल लाइव ट्रैकिंग दिखाएगा।"
            )}
          </p>
        </motion.div>

        {/* Tracking result */}
        {tracked && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Timeline */}
            <div className="lg:col-span-2">
              <div className="rounded-3xl border border-[#ece5d8] bg-white p-6 sm:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="font-serif text-2xl text-[#2a2419]">
                      {t("Shipment Timeline", "शिपमेंट टाइमलाइन")}
                    </h3>
                    <p className="text-sm text-[#7a6f5c] mt-0.5">
                      {t(
                        "Currently out for delivery",
                        "वर्तमान में डिलीवरी के लिए रवाना"
                      )}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 rounded-full bg-[#e49b25]/10 text-[#e49b25] px-3 py-1.5">
                    <Truck className="h-4 w-4" />
                    <span className="text-xs font-semibold">
                      {t("In Transit", "ट्रांज़िट में")}
                    </span>
                  </div>
                </div>

                <div className="relative">
                  {/* Vertical line */}
                  <div className="absolute left-5 top-2 bottom-2 w-0.5 bg-[#ece5d8]" />
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${((currentStep - 1) / (TRACKING_STEPS.length - 1)) * 100}%` }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="absolute left-5 top-2 w-0.5 bg-[#4c8c4a]"
                  />

                  <div className="space-y-6">
                    {TRACKING_STEPS.map((step, i) => {
                      const status = getStatus(step.id);
                      const Icon = step.icon;
                      return (
                        <motion.div
                          key={step.id}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * i, duration: 0.3 }}
                          className="relative flex items-start gap-4"
                        >
                          {/* Icon */}
                          <div
                            className={cn(
                              "relative z-10 h-10 w-10 rounded-full flex items-center justify-center shrink-0 border-2",
                              status === "done" && "bg-[#4c8c4a] border-[#4c8c4a] text-white",
                              status === "current" && "bg-[#e49b25] border-[#e49b25] text-white ring-4 ring-[#e49b25]/15",
                              status === "pending" && "bg-white border-[#ece5d8] text-[#c9bfa8]"
                            )}
                          >
                            {status === "done" && <Check className="h-4 w-4" strokeWidth={3} />}
                            {status === "current" && (
                              <Loader2 className="h-4 w-4 animate-spin" />
                            )}
                            {status === "pending" && <Circle className="h-2.5 w-2.5 fill-[#ece5d8]" />}
                          </div>

                          {/* Content */}
                          <div className="flex-1 pt-1.5">
                            <div className="flex items-center gap-2 flex-wrap">
                              <p
                                className={cn(
                                  "font-semibold",
                                  status === "pending" ? "text-[#a89c83]" : "text-[#2a2419]"
                                )}
                              >
                                {t(step.label, step.labelHi)}
                              </p>
                              {status === "current" && (
                                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-[#e49b25] bg-[#e49b25]/10 rounded-full px-2 py-0.5">
                                  <Loader2 className="h-2.5 w-2.5 animate-spin" />
                                  {t("Now", "अभी")}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-[#7a6f5c] mt-0.5 flex items-center gap-1.5">
                              <Calendar className="h-3 w-3" />
                              {step.date}
                            </p>
                            {status === "current" && (
                              <p className="text-xs text-[#4c8c4a] mt-1.5 italic">
                                {t(
                                  "Your package is on the way and should arrive today.",
                                  "आपका पैकेज रास्ते में है और आज पहुँच जाना चाहिए।"
                                )}
                              </p>
                            )}
                          </div>

                          {/* Side icon */}
                          <div className="hidden sm:flex h-9 w-9 rounded-xl bg-[#f4efe6] items-center justify-center shrink-0">
                            <Icon className="h-4 w-4 text-[#4c8c4a]" />
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Right: tracking details + help */}
            <div className="lg:col-span-1 space-y-4">
              {/* Details card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="rounded-3xl border border-[#ece5d8] bg-white p-6"
              >
                <h3 className="font-serif text-lg text-[#2a2419] mb-4 flex items-center gap-2">
                  <PackageCheck className="h-5 w-5 text-[#4c8c4a]" />
                  {t("Tracking Details", "ट्रैकिंग विवरण")}
                </h3>
                <div className="space-y-3 text-sm">
                  <DetailRow
                    label={t("Order ID", "ऑर्डर आईडी")}
                    value={`#${orderIdInput || "AMR-2025-1234"}`}
                  />
                  <DetailRow
                    label={t("Courier", "कूरियर")}
                    value="Delhivery"
                  />
                  <DetailRow
                    label={t("AWB Number", "AWB नंबर")}
                    value="DLV14283567IN"
                  />
                  <DetailRow
                    label={t("Est. Delivery", "अनुमानित डिलीवरी")}
                    value={t("Today, by 7 PM", "आज, शाम 7 बजे तक")}
                  />
                  <div className="pt-3 border-t border-[#ece5d8]">
                    <p className="text-xs text-[#7a6f5c] mb-1.5 flex items-center gap-1">
                      <MapPin className="h-3 w-3" />
                      {t("Delivery Address", "डिलीवरी पता")}
                    </p>
                    <p className="text-sm text-[#2a2419] leading-relaxed">
                      Anjali Sharma
                      <br />
                      Flat 12B, Green Residency,
                      <br />
                      MG Road, Mumbai, Maharashtra 400001
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Help card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="rounded-3xl border border-[#ece5d8] bg-gradient-to-br from-[#fff8f0] to-[#fffdf8] p-6"
              >
                <h3 className="font-serif text-lg text-[#2a2419] mb-1">
                  {t("Need Help?", "मदद चाहिए?")}
                </h3>
                <p className="text-xs text-[#7a6f5c] mb-4">
                  {t(
                    "Our support team is here for you 7 days a week.",
                    "हमारी सहायता टीम सप्ताह में 7 दिन आपके लिए यहाँ है।"
                  )}
                </p>
                <div className="space-y-2.5">
                  <a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-2xl bg-[#4c8c4a] text-white p-3 hover:bg-[#3a6b38] transition-colors"
                  >
                    <div className="h-9 w-9 rounded-full bg-white/20 flex items-center justify-center">
                      <MessageCircle className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">{t("WhatsApp", "व्हाट्सएप")}</p>
                      <p className="text-[11px] text-white/80">+91 98765 43210</p>
                    </div>
                  </a>
                  <a
                    href="tel:+918002345678"
                    className="flex items-center gap-3 rounded-2xl bg-white border border-[#ece5d8] p-3 hover:border-[#4c8c4a] transition-colors"
                  >
                    <div className="h-9 w-9 rounded-full bg-[#dce8d5] flex items-center justify-center">
                      <Phone className="h-4 w-4 text-[#4c8c4a]" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#2a2419]">{t("Call Us", "कॉल करें")}</p>
                      <p className="text-[11px] text-[#7a6f5c]">1800-234-5678 (toll free)</p>
                    </div>
                  </a>
                  <a
                    href="mailto:support@amrutang.in"
                    className="flex items-center gap-3 rounded-2xl bg-white border border-[#ece5d8] p-3 hover:border-[#4c8c4a] transition-colors"
                  >
                    <div className="h-9 w-9 rounded-full bg-[#dce8d5] flex items-center justify-center">
                      <Mail className="h-4 w-4 text-[#4c8c4a]" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-[#2a2419]">{t("Email", "ईमेल")}</p>
                      <p className="text-[11px] text-[#7a6f5c]">support@amrutang.in</p>
                    </div>
                  </a>
                </div>
                <a
                  href={routeHref("/contact")}
                  className="mt-4 block text-center text-xs font-semibold text-[#4c8c4a] hover:underline"
                >
                  {t("Visit Contact Page →", "संपर्क पेज देखें →")}
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </section>
    </>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-xs text-[#7a6f5c]">{label}</span>
      <span className="text-sm font-semibold text-[#2a2419] text-right">{value}</span>
    </div>
  );
}
