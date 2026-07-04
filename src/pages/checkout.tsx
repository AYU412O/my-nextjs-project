"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Truck,
  RefreshCw,
  Lock,
  Mail,
  Phone,
  User,
  MapPin,
  Building2,
  CreditCard,
  Smartphone,
  Wallet,
  Landmark,
  Banknote,
  Check,
  ChevronRight,
  ChevronLeft,
  ShoppingBag,
  PartyPopper,
  ArrowRight,
  Package,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { useStore } from "@/lib/store";
import { useMounted } from "@/lib/use-mounted";
import { routeHref } from "@/lib/router";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const PAYMENT_METHODS = [
  { id: "upi", label: "UPI", desc: "GPay, PhonePe, Paytm", icon: Smartphone },
  { id: "credit", label: "Credit Card", desc: "Visa, Mastercard, Amex", icon: CreditCard },
  { id: "debit", label: "Debit Card", desc: "All major banks", icon: Wallet },
  { id: "netbanking", label: "Net Banking", desc: "50+ banks supported", icon: Landmark },
  { id: "cod", label: "Cash on Delivery", desc: "Pay when it arrives", icon: Banknote },
];

export function CheckoutPage() {
  const mounted = useMounted();
  const { cart, language, cartTotal, cartCount, clearCart } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [placed, setPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  // Form state
  const [contact, setContact] = useState({ email: "", phone: "" });
  const [shipping, setShipping] = useState({
    name: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
  });
  const [payment, setPayment] = useState("upi");

  // Cart math — mirror cart-drawer
  const subtotal = cartTotal();
  const discount = 0; // coupons applied on cart page; keep neutral here
  const giftFee = 0;
  const shipCost = subtotal >= 2000 || subtotal === 0 ? 0 : 79;
  const shippingFee = subtotal === 0 ? 0 : shipCost;
  const tax = Math.round((subtotal - discount) * 0.05);
  const total = subtotal - discount + giftFee + shippingFee + tax;

  const generateOrderId = () => {
    const n = Math.floor(1000 + Math.random() * 9000);
    return `AMR-2025-${n}`;
  };

  const handlePlaceOrder = () => {
    if (!contact.email || !contact.phone) {
      toast.error(t("Please complete contact details", "कृपया संपर्क विवरण पूरा करें"));
      setStep(1);
      return;
    }
    if (!shipping.name || !shipping.address || !shipping.pincode) {
      toast.error(t("Please complete shipping details", "कृपया शिपिंग विवरण पूरा करें"));
      setStep(2);
      return;
    }
    const id = generateOrderId();
    setOrderId(id);
    setPlaced(true);
    toast.success(t("Order placed successfully!", "ऑर्डर सफलतापूर्वक लगाया गया!"), {
      description: `${t("Order ID", "ऑर्डर आईडी")}: ${id}`,
    });
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Empty cart state (gate on mounted)
  if (mounted && cart.length === 0 && !placed) {
    return (
      <>
        <PageHero
          hindi="चेकआउट"
          title="Secure Checkout"
          subtitle={t(
            "Complete your order in a few simple steps.",
            "कुछ आसान चरणों में अपना ऑर्डर पूरा करें।"
          )}
        />
        <section className="mx-auto max-w-3xl px-4 py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-[#ece5d8] bg-white p-10 sm:p-16 text-center"
          >
            <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#f4efe6]">
              <ShoppingBag className="h-10 w-10 text-[#c9bfa8]" />
            </div>
            <h2 className="font-serif text-3xl text-[#2a2419]">
              {t("Your cart is empty", "आपका कार्ट खाली है")}
            </h2>
            <p className="mt-3 text-[#7a6f5c] max-w-md mx-auto">
              {t(
                "Add items to your cart before proceeding to checkout.",
                "चेकआउट पर जाने से पहले कार्ट में वस्तुएँ जोड़ें।"
              )}
            </p>
            <a
              href={routeHref("/shop")}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] px-7 py-3.5 font-semibold text-white hover:bg-[#3a6b38] transition-colors shadow-soft"
            >
              {t("Browse Products", "उत्पाद देखें")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>
        </section>
      </>
    );
  }

  // Success state
  if (placed) {
    return (
      <>
        <PageHero
          hindi="धन्यवाद"
          title="Order Confirmed"
          subtitle={t(
            "Thank you for your purchase. A confirmation has been sent to your email.",
            "आपकी खरीदारी के लिए धन्यवाद। पुष्टि आपके ईमेल पर भेजी गई है।"
          )}
        />
        <section className="mx-auto max-w-2xl px-4 py-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-[#ece5d8] bg-white p-8 sm:p-12 text-center"
          >
            {/* Animated check */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#4c8c4a] text-white"
            >
              <Check className="h-10 w-10" strokeWidth={3} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#e49b25] bg-[#e49b25]/10 rounded-full px-3 py-1 mb-3">
                <PartyPopper className="h-4 w-4" />
                {t("Order Placed", "ऑर्डर लगाया गया")}
              </div>
              <h2 className="font-serif text-3xl text-[#2a2419]">
                {t("Thank You!", "धन्यवाद!")}
              </h2>
              <p className="mt-2 text-[#7a6f5c]">
                {t("Your order has been confirmed", "आपका ऑर्डर कन्फर्म हो गया है")}
              </p>

              <div className="mt-6 rounded-2xl bg-[#fff8f0] border border-[#ece5d8] p-5">
                <p className="text-xs text-[#7a6f5c] uppercase tracking-wide">
                  {t("Order ID", "ऑर्डर आईडी")}
                </p>
                <p className="font-serif text-2xl font-bold text-[#2a2419] mt-1">
                  #{orderId}
                </p>
                <div className="mt-3 pt-3 border-t border-[#ece5d8] grid grid-cols-2 gap-3 text-left text-sm">
                  <div>
                    <p className="text-[#7a6f5c] text-xs">{t("Total Paid", "कुल भुगतान")}</p>
                    <p className="font-semibold text-[#2a2419]">₹{total}</p>
                  </div>
                  <div>
                    <p className="text-[#7a6f5c] text-xs">{t("Est. Delivery", "अनुमानित डिलीवरी")}</p>
                    <p className="font-semibold text-[#2a2419]">
                      {t("3-5 days", "3-5 दिन")}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={routeHref("/track-order")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4c8c4a] text-white px-6 py-3 font-semibold hover:bg-[#3a6b38] transition-colors shadow-soft"
                >
                  <Package className="h-4 w-4" />
                  {t("Track Order", "ऑर्डर ट्रैक करें")}
                </a>
                <a
                  href={routeHref("/shop")}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-[#ece5d8] text-[#2a2419] px-6 py-3 font-semibold hover:border-[#4c8c4a] transition-colors"
                >
                  {t("Continue Shopping", "खरीदारी जारी रखें")}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </section>
      </>
    );
  }

  const steps = [
    { id: 1, label: t("Contact", "संपर्क"), icon: Mail },
    { id: 2, label: t("Shipping", "शिपिंग"), icon: Truck },
    { id: 3, label: t("Payment", "भुगतान"), icon: CreditCard },
  ];

  return (
    <>
      <PageHero
        hindi="चेकआउट"
        title="Secure Checkout"
        subtitle={t(
          "Complete your order in a few simple steps.",
          "कुछ आसान चरणों में अपना ऑर्डर पूरा करें।"
        )}
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        {/* Trust badges */}
        <div className="mb-8 grid grid-cols-3 gap-3">
          {[
            { icon: Lock, label: t("SSL Encrypted", "SSL एन्क्रिप्टेड") },
            { icon: ShieldCheck, label: t("Secure Payments", "सुरक्षित भुगतान") },
            { icon: RefreshCw, label: t("Easy Returns", "आसान रिटर्न") },
          ].map((b, i) => (
            <div
              key={i}
              className="flex items-center justify-center gap-2 rounded-2xl border border-[#ece5d8] bg-white p-3 sm:p-4"
            >
              <b.icon className="h-4 w-4 sm:h-5 sm:w-5 text-[#4c8c4a]" />
              <span className="text-xs sm:text-sm font-medium text-[#5a5142]">
                {b.label}
              </span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: steps */}
          <div className="lg:col-span-2 space-y-6">
            {/* Stepper */}
            <div className="flex items-center justify-between rounded-3xl border border-[#ece5d8] bg-white p-4">
              {steps.map((s, i) => {
                const done = step > s.id;
                const active = step === s.id;
                const Icon = s.icon;
                return (
                  <div key={s.id} className="flex items-center flex-1">
                    <button
                      onClick={() => setStep(s.id as 1 | 2 | 3)}
                      className="flex items-center gap-2 group"
                    >
                      <div
                        className={cn(
                          "h-9 w-9 rounded-full flex items-center justify-center transition-colors",
                          done && "bg-[#4c8c4a] text-white",
                          active && "bg-[#e49b25] text-white ring-4 ring-[#e49b25]/15",
                          !done && !active && "bg-[#f4efe6] text-[#7a6f5c]"
                        )}
                      >
                        {done ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                      </div>
                      <div className="hidden sm:block text-left">
                        <p className="text-[10px] text-[#7a6f5c] uppercase">
                          {t("Step", "चरण")} {s.id}
                        </p>
                        <p
                          className={cn(
                            "text-sm font-semibold",
                            active ? "text-[#2a2419]" : "text-[#7a6f5c]"
                          )}
                        >
                          {s.label}
                        </p>
                      </div>
                    </button>
                    {i < steps.length - 1 && (
                      <div className="flex-1 mx-2 sm:mx-3 h-0.5 bg-[#ece5d8] relative overflow-hidden rounded-full">
                        <div
                          className={cn(
                            "h-full bg-[#4c8c4a] transition-all duration-500",
                            done ? "w-full" : "w-0"
                          )}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Step content */}
            <div className="rounded-3xl border border-[#ece5d8] bg-white p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-serif text-2xl text-[#2a2419]">
                        {t("Contact Information", "संपर्क जानकारी")}
                      </h3>
                      <p className="text-sm text-[#7a6f5c] mt-1">
                        {t(
                          "We'll send your order updates here.",
                          "हम यहाँ आपके ऑर्डर अपडेट भेजेंगे।"
                        )}
                      </p>
                    </div>
                    <Field
                      icon={Mail}
                      label={t("Email Address", "ईमेल पता")}
                      type="email"
                      value={contact.email}
                      onChange={(v) => setContact({ ...contact, email: v })}
                      placeholder="anjali.sharma@example.com"
                    />
                    <Field
                      icon={Phone}
                      label={t("Phone Number", "फ़ोन नंबर")}
                      type="tel"
                      value={contact.phone}
                      onChange={(v) => setContact({ ...contact, phone: v })}
                      placeholder="+91 98765 43210"
                    />
                    <div className="flex justify-end pt-2">
                      <button
                        onClick={() => {
                          if (!contact.email || !contact.phone) {
                            toast.error(t("Please fill all fields", "कृपया सभी फ़ील्ड भरें"));
                            return;
                          }
                          setStep(2);
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] text-white px-6 py-3 font-semibold hover:bg-[#3a6b38] transition-colors"
                      >
                        {t("Continue to Shipping", "शिपिंग पर जाएँ")}
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-serif text-2xl text-[#2a2419]">
                        {t("Shipping Address", "शिपिंग पता")}
                      </h3>
                      <p className="text-sm text-[#7a6f5c] mt-1">
                        {t(
                          "Where should we deliver your order?",
                          "हम आपका ऑर्डर कहाँ डिलीवर करें?"
                        )}
                      </p>
                    </div>
                    <Field
                      icon={User}
                      label={t("Full Name", "पूरा नाम")}
                      value={shipping.name}
                      onChange={(v) => setShipping({ ...shipping, name: v })}
                      placeholder="Anjali Sharma"
                    />
                    <Field
                      icon={MapPin}
                      label={t("Street Address", "गली पता")}
                      value={shipping.address}
                      onChange={(v) => setShipping({ ...shipping, address: v })}
                      placeholder="Flat 12B, Green Residency, MG Road"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <Field
                        icon={Building2}
                        label={t("City", "शहर")}
                        value={shipping.city}
                        onChange={(v) => setShipping({ ...shipping, city: v })}
                        placeholder="Mumbai"
                      />
                      <Field
                        icon={MapPin}
                        label={t("State", "राज्य")}
                        value={shipping.state}
                        onChange={(v) => setShipping({ ...shipping, state: v })}
                        placeholder="Maharashtra"
                      />
                      <Field
                        icon={MapPin}
                        label={t("Pincode", "पिन कोड")}
                        value={shipping.pincode}
                        onChange={(v) => setShipping({ ...shipping, pincode: v })}
                        placeholder="400001"
                      />
                    </div>
                    <div className="flex justify-between pt-2">
                      <button
                        onClick={() => setStep(1)}
                        className="inline-flex items-center gap-2 rounded-full bg-white border border-[#ece5d8] text-[#2a2419] px-6 py-3 font-semibold hover:border-[#4c8c4a] transition-colors"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        {t("Back", "पीछे")}
                      </button>
                      <button
                        onClick={() => {
                          if (!shipping.name || !shipping.address || !shipping.pincode) {
                            toast.error(t("Please fill all fields", "कृपया सभी फ़ील्ड भरें"));
                            return;
                          }
                          setStep(3);
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] text-white px-6 py-3 font-semibold hover:bg-[#3a6b38] transition-colors"
                      >
                        {t("Continue to Payment", "भुगतान पर जाएँ")}
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    className="space-y-5"
                  >
                    <div>
                      <h3 className="font-serif text-2xl text-[#2a2419]">
                        {t("Payment Method", "भुगतान विधि")}
                      </h3>
                      <p className="text-sm text-[#7a6f5c] mt-1">
                        {t(
                          "All transactions are encrypted & secure.",
                          "सभी लेन-देन एन्क्रिप्टेड और सुरक्षित हैं।"
                        )}
                      </p>
                    </div>
                    <div className="space-y-2.5">
                      {PAYMENT_METHODS.map((m) => {
                        const Icon = m.icon;
                        const active = payment === m.id;
                        return (
                          <button
                            key={m.id}
                            onClick={() => setPayment(m.id)}
                            className={cn(
                              "w-full flex items-center gap-3 p-4 rounded-2xl border transition-all text-left",
                              active
                                ? "border-[#4c8c4a] bg-[#dce8d5]/40 ring-1 ring-[#4c8c4a]"
                                : "border-[#ece5d8] bg-white hover:border-[#dce8d5]"
                            )}
                          >
                            <div
                              className={cn(
                                "h-10 w-10 rounded-xl flex items-center justify-center",
                                active ? "bg-[#4c8c4a] text-white" : "bg-[#f4efe6] text-[#7a6f5c]"
                              )}
                            >
                              <Icon className="h-5 w-5" />
                            </div>
                            <div className="flex-1">
                              <p className="font-semibold text-[#2a2419]">{t(m.label, m.label)}</p>
                              <p className="text-xs text-[#7a6f5c]">{m.desc}</p>
                            </div>
                            <div
                              className={cn(
                                "h-5 w-5 rounded-full border-2 flex items-center justify-center",
                                active ? "bg-[#4c8c4a] border-[#4c8c4a]" : "border-[#c9bfa8]"
                              )}
                            >
                              {active && <Check className="h-3 w-3 text-white" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                    <div className="flex justify-between pt-2">
                      <button
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 rounded-full bg-white border border-[#ece5d8] text-[#2a2419] px-6 py-3 font-semibold hover:border-[#4c8c4a] transition-colors"
                      >
                        <ChevronLeft className="h-4 w-4" />
                        {t("Back", "पीछे")}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Right: order summary */}
          <div className="lg:col-span-1">
            <div className="sticky top-6 space-y-4">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl border border-[#ece5d8] bg-white p-6"
              >
                <h3 className="font-serif text-xl text-[#2a2419] mb-4">
                  {t("Your Order", "आपका ऑर्डर")}
                </h3>

                {/* Items */}
                <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                  {mounted ? (
                    cart.map((item) => (
                      <div
                        key={item.product.id}
                        className="flex gap-3 items-center"
                      >
                        <div className="h-14 w-14 rounded-xl bg-[#f4efe6] overflow-hidden shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="h-full w-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 56 56'%3E%3Crect fill='%23f4efe6' width='56' height='56'/%3E%3C/svg%3E";
                            }}
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-[#2a2419] line-clamp-1">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-[#7a6f5c]">
                            {t("Qty", "मात्रा")}: {item.quantity}
                            {item.subscription && (
                              <span className="ml-1 text-[#e49b25]">↻ {t("Sub", "सब्स")}</span>
                            )}
                          </p>
                        </div>
                        <p className="font-semibold text-sm text-[#2a2419]">
                          ₹{item.product.price * item.quantity}
                        </p>
                      </div>
                    ))
                  ) : (
                    <div className="h-20 animate-pulse rounded-xl bg-[#f4efe6]" />
                  )}
                </div>

                {/* Totals */}
                <div className="mt-4 pt-4 border-t border-[#ece5d8] space-y-2 text-sm">
                  <div className="flex justify-between text-[#5a5142]">
                    <span>{t("Subtotal", "उप-योग")}</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#4c8c4a]">
                      <span>{t("Discount", "छूट")}</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5a5142]">
                    <span>{t("Shipping", "डिलीवरी")}</span>
                    <span>
                      {shippingFee === 0 ? t("FREE", "मुफ्त") : `₹${shippingFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5a5142]">
                    <span>{t("Tax (GST 5%)", "कर (GST 5%)")}</span>
                    <span>₹{tax}</span>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-[#ece5d8] flex justify-between items-center">
                  <span className="font-serif text-lg text-[#2a2419]">
                    {t("Total", "कुल")}
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#2a2419]">
                    ₹{total}
                  </span>
                </div>

                <button
                  onClick={handlePlaceOrder}
                  disabled={step !== 3}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#4c8c4a] text-white py-3.5 font-semibold hover:bg-[#3a6b38] transition-colors shadow-soft disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Lock className="h-4 w-4" />
                  {t("Place Order", "ऑर्डर दें")}
                  <ArrowRight className="h-4 w-4" />
                </button>
                {step !== 3 && (
                  <p className="text-center text-[11px] text-[#7a6f5c] mt-2">
                    {t(
                      `Complete steps 1-3 to place your order (currently step ${step})`,
                      `ऑर्डर देने के लिए चरण 1-3 पूरे करें (वर्तमान चरण ${step})`
                    )}
                  </p>
                )}
                <p className="text-center text-[11px] text-[#7a6f5c] pt-2 flex items-center justify-center gap-1.5">
                  <Lock className="h-3 w-3" />
                  {t(
                    "256-bit SSL • PCI DSS Compliant",
                    "256-bit SSL • PCI DSS कम्प्लायंट"
                  )}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function Field({
  icon: Icon,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#2a2419] mb-1.5">
        {label}
      </label>
      <div className="flex items-center gap-2.5 rounded-2xl border border-[#ece5d8] bg-white px-4 py-3 focus-within:border-[#4c8c4a] focus-within:ring-2 focus-within:ring-[#4c8c4a]/10 transition-all">
        <Icon className="h-4 w-4 text-[#7a6f5c]" />
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#a89c83]"
        />
      </div>
    </div>
  );
}
