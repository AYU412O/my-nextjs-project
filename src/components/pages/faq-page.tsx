"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  HelpCircle,
  Search,
  X,
  MessageCircle,
  Mail,
  MessageCircleQuestion,
  ShoppingCart,
  Package,
  Truck,
  RotateCcw,
  User,
  Leaf,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { useStore } from "@/lib/store";
import { routeHref } from "@/lib/router";
import { faqs } from "@/lib/data";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

type Faq = { q: string; a: string; category: string };

const CATEGORIES = [
  { id: "all", label: "All", labelHi: "सभी", icon: MessageCircleQuestion },
  { id: "Orders", label: "Orders", labelHi: "ऑर्डर", icon: ShoppingCart },
  { id: "Products", label: "Products", labelHi: "उत्पाद", icon: Package },
  { id: "Shipping", label: "Shipping", labelHi: "शिपिंग", icon: Truck },
  { id: "Returns", label: "Returns", labelHi: "रिटर्न", icon: RotateCcw },
  { id: "Account", label: "Account", labelHi: "अकाउंट", icon: User },
  { id: "Ayurveda", label: "Ayurveda", labelHi: "आयुर्वेद", icon: Leaf },
];

// The 5 existing FAQs assigned to Ayurveda / Products
const baseFaqs: Faq[] = faqs.map((f, i) => ({
  ...f,
  category: i < 4 ? "Ayurveda" : "Shipping",
}));

const extraFaqs: Faq[] = [
  // Orders
  { q: "How do I place an order?", a: "Simply browse our shop, add products to your cart, and proceed to checkout. You can pay via UPI, cards, net banking, or Cash on Delivery. New accounts earn 100 welcome points.", category: "Orders" },
  { q: "Can I modify my order after placing it?", a: "Orders can be modified within 2 hours of placing. Go to My Account → Orders, or WhatsApp us your order ID. After 2 hours, the order enters processing and cannot be changed.", category: "Orders" },
  { q: "What payment methods do you accept?", a: "We accept UPI (PhonePe, GPay, Paytm), all major credit/debit cards, net banking, and Cash on Delivery. All online payments are secured via 256-bit SSL encryption.", category: "Orders" },
  // Products
  { q: "Are your capsules vegetarian?", a: "Yes — 100%. We use only plant-based HPMC vegetarian capsules, never gelatin. All products are also vegan-certified and cruelty-free.", category: "Products" },
  { q: "Where can I find the ingredient list?", a: "Complete ingredient lists, with Latin names and quantities, are on each product page under the 'Ingredients' tab. You can also visit our Ingredients Hub for detailed herb profiles.", category: "Products" },
  { q: "Do products contain any allergens?", a: "Our products are free from common allergens — gluten, soy, dairy, and nuts. Manufactured in a facility that handles only Ayurvedic herbs. Full allergen info is on each product label.", category: "Products" },
  // Shipping
  { q: "What are the delivery timelines?", a: "Standard delivery: 3-7 business days (India), 7-21 days (international). Express delivery (1-3 days) available at checkout for metro cities. Free shipping on orders above ₹2,000.", category: "Shipping" },
  { q: "Do you ship internationally?", a: "Yes, we ship worldwide via DHL and India Post. Customs duties and import taxes (if any) are the recipient's responsibility. Tracking is provided for all international shipments.", category: "Shipping" },
  { q: "How do I track my order?", a: "Once dispatched, you'll receive a tracking number via email and SMS. Use our Track Order page with your Order ID + email/phone to see real-time status.", category: "Shipping" },
  // Returns
  { q: "What is your return policy?", a: "Returns accepted within 7 days of delivery for unopened products in original packaging. Damaged or wrong items are eligible for free return shipping. See our Return Policy page for full details.", category: "Returns" },
  { q: "How are refunds processed?", a: "Approved refunds are credited to the original payment method within 7-10 business days. COD orders are refunded to your UPI/bank account. You'll receive an email confirmation once processed.", category: "Returns" },
  { q: "Can I cancel my order?", a: "Yes — orders can be cancelled for a full refund before dispatch. Once shipped, cancellation isn't possible but you can return the product after delivery per our return policy.", category: "Returns" },
  // Account
  { q: "How do I create an account?", a: "Click the account icon at the top right and select 'Sign Up'. You'll need an email and phone number. New members earn 100 welcome loyalty points instantly.", category: "Account" },
  { q: "What are loyalty points and how do I use them?", a: "Earn 1 point per ₹10 spent, plus points for reviews and referrals. Redeem at checkout (1 point = ₹0.50). Points expire 12 months after the last order.", category: "Account" },
  { q: "How does Subscribe & Save work?", a: "Subscribe to your favourite products for automatic monthly delivery and save 15%. Skip, pause or cancel anytime from your account dashboard — no commitments.", category: "Account" },
  // Ayurveda
  { q: "Can I take multiple Amrutang products together?", a: "Generally yes — most of our products complement each other. However, we recommend spacing intake by 30 minutes and consulting our Ayurvedic experts for a personalised regimen, especially if combining 4+ products.", category: "Ayurveda" },
  { q: "Are these products safe during pregnancy?", a: "Some Ayurvedic herbs are contraindicated during pregnancy and nursing. Please consult your gynaecologist before starting any supplement. Our team can suggest pregnancy-safe alternatives on WhatsApp.", category: "Ayurveda" },
  { q: "How should I store Ayurvedic products?", a: "Store in a cool, dry place away from direct sunlight. Capsules: below 30°C. Powders: airtight after opening. Juices: refrigerate after opening and consume within 30 days. Keep out of reach of children.", category: "Ayurveda" },
];

const allFaqs: Faq[] = [...baseFaqs, ...extraFaqs];

export function FAQPage() {
  const { language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allFaqs.filter((f) => {
      const matchCat = category === "all" || f.category === category;
      const matchSearch =
        !q ||
        f.q.toLowerCase().includes(q) ||
        f.a.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [search, category]);

  // When "all" selected, group by category for sectioned display
  const grouped = useMemo(() => {
    if (category !== "all") return null;
    const map: Record<string, Faq[]> = {};
    filtered.forEach((f) => {
      if (!map[f.category]) map[f.category] = [];
      map[f.category].push(f);
    });
    return map;
  }, [filtered, category]);

  return (
    <>
      <PageHero
        hindi="प्रश्न"
        title="Frequently Asked Questions"
        subtitle={t(
          "Answers to everything you wanted to know about our products, ordering, shipping and Ayurveda.",
          "हमारे उत्पादों, ऑर्डर, शिपिंग और आयुर्वेद के बारे में जानना चाहते थे, उन सभी के उत्तर।"
        )}
        icon={<HelpCircle className="h-7 w-7 text-[#4c8c4a]" />}
      />

      {/* Search */}
      <section className="py-8">
        <div className="mx-auto max-w-3xl px-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7a6f5c]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t("Search FAQs... e.g. 'shipping', 'return', 'ashwagandha'", "FAQ खोजें... जैसे 'शिपिंग', 'रिटर्न', 'अश्वगंधा'")}
              className="w-full rounded-full border border-[#ece5d8] bg-white pl-11 pr-10 py-3.5 text-sm outline-none focus:border-[#4c8c4a] focus:ring-2 focus:ring-[#4c8c4a]/10 transition-all"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a6f5c] hover:text-[#2a2419]"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category pills */}
          <div className="flex flex-wrap gap-2 justify-center mt-5">
            {CATEGORIES.map((c) => {
              const Icon = c.icon;
              return (
                <button
                  key={c.id}
                  onClick={() => setCategory(c.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all",
                    category === c.id
                      ? "bg-[#4c8c4a] text-white"
                      : "bg-white border border-[#ece5d8] text-[#5a5142] hover:border-[#4c8c4a] hover:text-[#2a2419]"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t(c.label, c.labelHi)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ list */}
      <section className="pb-16">
        <div className="mx-auto max-w-3xl px-4">
          {filtered.length === 0 ? (
            <div className="text-center py-16 rounded-3xl border border-dashed border-[#ece5d8] bg-white">
              <div className="inline-flex h-14 w-14 rounded-2xl bg-[#dce8d5] items-center justify-center mb-4">
                <Search className="h-7 w-7 text-[#4c8c4a]" />
              </div>
              <h3 className="font-serif text-xl text-[#2a2419]">{t("No matching questions", "कोई मेल खाता प्रश्न नहीं")}</h3>
              <p className="text-sm text-[#7a6f5c] mt-2 max-w-sm mx-auto">
                {t("Try a different search or category. Still stuck? Reach out to our team below.", "कोई अलग खोज या श्रेणी आज़माएँ। अभी भी समस्या? नीचे हमारी टीम से संपर्क करें।")}
              </p>
              <button
                onClick={() => { setSearch(""); setCategory("all"); }}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#3a6b38] transition-colors"
              >
                {t("Reset filters", "फ़िल्टर रीसेट करें")}
              </button>
            </div>
          ) : grouped ? (
            // Grouped view when "All"
            <div className="space-y-10">
              {Object.entries(grouped).map(([cat, items]) => {
                const catMeta = CATEGORIES.find((c) => c.label === cat);
                const Icon = catMeta?.icon || MessageCircleQuestion;
                return (
                  <div key={cat}>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="inline-flex h-9 w-9 rounded-xl bg-[#dce8d5] items-center justify-center">
                        <Icon className="h-4 w-4 text-[#4c8c4a]" />
                      </div>
                      <h2 className="font-serif text-xl text-[#2a2419]">{t(catMeta?.label || cat, catMeta?.labelHi || cat)}</h2>
                      <span className="text-xs text-[#7a6f5c]">({items.length})</span>
                    </div>
                    <Accordion type="single" collapsible className="space-y-3">
                      {items.map((f, i) => (
                        <motion.div
                          key={`${cat}-${i}`}
                          initial={{ opacity: 0, y: 12 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.4, delay: i * 0.04 }}
                        >
                          <AccordionItem
                            value={`${cat}-${i}`}
                            className="border border-[#ece5d8] rounded-2xl px-5 bg-[#fffdf8] mb-0 data-[state=open]:border-[#4c8c4a]"
                          >
                            <AccordionTrigger className="text-left font-serif text-base sm:text-lg text-[#2a2419] hover:no-underline py-5">
                              {f.q}
                            </AccordionTrigger>
                            <AccordionContent className="text-sm text-[#5a5142] leading-relaxed pb-5">
                              {f.a}
                            </AccordionContent>
                          </AccordionItem>
                        </motion.div>
                      ))}
                    </Accordion>
                  </div>
                );
              })}
            </div>
          ) : (
            // Flat view when filtered by category
            <Accordion type="single" collapsible className="space-y-3">
              {filtered.map((f, i) => (
                <motion.div
                  key={`flat-${i}`}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                >
                  <AccordionItem
                    value={`flat-${i}`}
                    className="border border-[#ece5d8] rounded-2xl px-5 bg-[#fffdf8] mb-0 data-[state=open]:border-[#4c8c4a]"
                  >
                    <AccordionTrigger className="text-left font-serif text-base sm:text-lg text-[#2a2419] hover:no-underline py-5">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-[#5a5142] leading-relaxed pb-5">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          )}
        </div>
      </section>

      {/* Still have questions CTA */}
      <section className="pb-16">
        <div className="mx-auto max-w-5xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#fff8f0] to-[#fffdf8] border border-[#ece5d8] p-8 sm:p-10 text-center"
          >
            <div className="inline-flex h-14 w-14 rounded-2xl bg-[#4c8c4a] items-center justify-center mb-4">
              <HelpCircle className="h-7 w-7 text-white" />
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#2a2419]">{t("Still have questions?", "अभी भी प्रश्न हैं?")}</h2>
            <p className="text-[#5a5142] mt-2 max-w-xl mx-auto">
              {t(
                "Our Ayurvedic experts and support team are here to help, 7 days a week.",
                "हमारे आयुर्वेदिक विशेषज्ञ और सहायता टीम सप्ताह में 7 दिन आपकी मदद के लिए यहाँ हैं।"
              )}
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6">
              <a
                href="https://wa.me/918000000000"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4c8c4a] text-white px-6 py-3 text-sm font-semibold hover:bg-[#3a6b38] transition-colors"
              >
                <MessageCircle className="h-4 w-4" />
                {t("Chat on WhatsApp", "व्हाट्सएप पर चैट करें")}
              </a>
              <a
                href={routeHref("/contact")}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#ece5d8] text-[#2a2419] px-6 py-3 text-sm font-semibold hover:border-[#4c8c4a] hover:text-[#4c8c4a] transition-colors"
              >
                <Mail className="h-4 w-4" />
                {t("Contact Support", "सहायता से संपर्क करें")}
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
