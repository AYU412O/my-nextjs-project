"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  Tag,
  Gift,
  ArrowRight,
  ArrowLeft,
  ShieldCheck,
  Truck,
  Check,
  Star,
  Sparkles,
  Heart,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { useStore } from "@/lib/store";
import { useMounted } from "@/lib/use-mounted";
import { routeHref } from "@/lib/router";
import { products } from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export function CartPage() {
  const mounted = useMounted();
  const {
    cart,
    language,
    updateQuantity,
    removeFromCart,
    addToCart,
    toggleWishlist,
    isWishlisted,
    cartTotal,
    cartCount,
  } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(false);
  const [giftWrap, setGiftWrap] = useState(false);

  const subtotal = cartTotal();
  const discount = applied ? Math.round(subtotal * 0.1) : 0;
  const giftFee = giftWrap ? 49 : 0;
  const shipping = subtotal >= 2000 || subtotal === 0 ? 0 : 79;
  const tax = Math.round((subtotal - discount) * 0.05);
  const total = subtotal - discount + giftFee + shipping + tax;

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "AMRUT10") {
      setApplied(true);
      toast.success(t("Coupon applied!", "कूपन लागू हुआ!"), {
        description: t("10% off your order", "आपके ऑर्डर पर 10% छूट"),
      });
    } else {
      toast.error(t("Invalid coupon code", "अमान्य कूपन कोड"));
    }
  };

  const cartIds = new Set(cart.map((i) => i.product.id));
  const recommended = products.filter((p) => !cartIds.has(p.id)).slice(0, 4);

  // Empty state — gate on mounted so SSR HTML matches first client render.
  if (mounted && cart.length === 0) {
    return (
      <>
        <PageHero
          hindi="कार्ट"
          title="Your Shopping Cart"
          subtitle={t(
            "Review your selections before secure checkout.",
            "सुरक्षित चेकआउट से पहले अपनी चयनित वस्तुएँ देखें।"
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
                "Looks like you haven't added anything yet. Explore our premium Ayurvedic collection.",
                "लगता है आपने अभी तक कुछ नहीं जोड़ा है। हमारा प्रीमियम आयुर्वेदिक संग्रह देखें।"
              )}
            </p>
            <a
              href={routeHref("/shop")}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] px-7 py-3.5 font-semibold text-white hover:bg-[#3a6b38] transition-colors shadow-soft"
            >
              {t("Start Shopping", "खरीदारी शुरू करें")}
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>

          {/* Recommended when empty */}
          <div className="mt-14">
            <h3 className="font-serif text-2xl text-[#2a2419] mb-6 text-center">
              {t("Popular Right Now", "अभी लोकप्रिय")}
            </h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {recommended.map((p) => (
                <RecommendedCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <PageHero
        hindi="कार्ट"
        title="Your Shopping Cart"
        subtitle={t(
          "Review your selections before secure checkout.",
          "सुरक्षित चेकआउट से पहले अपनी चयनित वस्तुएँ देखें।"
        )}
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        {/* Breadcrumb */}
        <div className="mb-6 flex items-center gap-2 text-sm text-[#7a6f5c]">
          <a href={routeHref("/")} className="hover:text-[#4c8c4a]">
            {t("Home", "होम")}
          </a>
          <span>/</span>
          <a href={routeHref("/shop")} className="hover:text-[#4c8c4a]">
            {t("Shop", "शॉप")}
          </a>
          <span>/</span>
          <span className="text-[#2a2419] font-medium">{t("Cart", "कार्ट")}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items list */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-serif text-2xl text-[#2a2419]">
                {t("Cart Items", "कार्ट वस्तुएँ")}
                <span className="ml-2 text-sm font-sans text-[#7a6f5c]">
                  ({mounted ? cartCount() : 0})
                </span>
              </h2>
            </div>

            {mounted ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.4 }}
                className="space-y-4"
              >
                {cart.map((item, idx) => (
                  <motion.div
                    key={item.product.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="flex flex-col sm:flex-row gap-4 p-4 sm:p-5 rounded-3xl border border-[#ece5d8] bg-white hover:shadow-soft transition-shadow"
                  >
                    {/* Image */}
                    <a
                      href={routeHref(`/product/${item.product.id}`)}
                      className="h-28 w-full sm:h-28 sm:w-28 rounded-2xl bg-[#f4efe6] overflow-hidden shrink-0"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src =
                            "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 112 112'%3E%3Crect fill='%23f4efe6' width='112' height='112'/%3E%3C/svg%3E";
                        }}
                      />
                    </a>

                    {/* Details */}
                    <div className="flex-1 min-w-0 flex flex-col">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-wide text-[#4c8c4a] font-semibold">
                            {t(item.product.category, item.product.categoryHi)}
                          </p>
                          <a
                            href={routeHref(`/product/${item.product.id}`)}
                            className="block"
                          >
                            <h3 className="font-serif text-lg text-[#2a2419] hover:text-[#4c8c4a] transition-colors line-clamp-1">
                              {item.product.name}
                            </h3>
                          </a>
                          {item.subscription && (
                            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#e49b25] bg-[#e49b25]/10 rounded-full px-2 py-0.5">
                              ↻ {t("Subscription", "सब्सक्रिप्शन")}
                            </span>
                          )}
                        </div>
                        <button
                          onClick={() => {
                            removeFromCart(item.product.id);
                            toast(t("Removed from cart", "कार्ट से हटाया गया"));
                          }}
                          className="text-[#7a6f5c] hover:text-[#c0392b] p-1.5 rounded-full hover:bg-[#f4efe6] transition-colors"
                          aria-label="Remove"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="mt-auto pt-3 flex items-end justify-between gap-3">
                        {/* Qty */}
                        <div className="flex items-center gap-1 rounded-full border border-[#ece5d8] bg-white">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity - 1)
                            }
                            className="h-8 w-8 flex items-center justify-center hover:bg-[#f4efe6] rounded-full transition-colors"
                            aria-label="Decrease"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-8 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.quantity + 1)
                            }
                            className="h-8 w-8 flex items-center justify-center hover:bg-[#f4efe6] rounded-full transition-colors"
                            aria-label="Increase"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="font-serif font-bold text-lg text-[#2a2419]">
                            ₹{item.product.price * item.quantity}
                          </p>
                          <p className="text-xs text-[#7a6f5c]">
                            ₹{item.product.price} {t("each", "प्रति नग")}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <div className="space-y-4">
                {[1, 2].map((i) => (
                  <div
                    key={i}
                    className="h-32 rounded-3xl border border-[#ece5d8] bg-white animate-pulse"
                  />
                ))}
              </div>
            )}

            <a
              href={routeHref("/shop")}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#4c8c4a] hover:gap-3 transition-all mt-2"
            >
              <ArrowLeft className="h-4 w-4" />
              {t("Continue Shopping", "खरीदारी जारी रखें")}
            </a>
          </div>

          {/* Order summary */}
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
                  {t("Order Summary", "ऑर्डर सारांश")}
                </h3>

                {/* Free shipping progress */}
                {shipping > 0 && (
                  <div className="rounded-2xl bg-[#dce8d5]/60 p-3 mb-4">
                    <p className="text-xs text-[#3a5a36] flex items-center gap-1.5 mb-2">
                      <Truck className="h-3.5 w-3.5 shrink-0" />
                      {t(
                        `Add ₹${2000 - subtotal} more for FREE shipping`,
                        `मुफ्त डिलीवरी के लिए ₹${2000 - subtotal} और जोड़ें`
                      )}
                    </p>
                    <div className="h-1.5 rounded-full bg-white overflow-hidden">
                      <div
                        className="h-full bg-[#4c8c4a] rounded-full transition-all"
                        style={{
                          width: `${Math.min(100, (subtotal / 2000) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
                {shipping === 0 && subtotal > 0 && (
                  <div className="rounded-2xl bg-[#4c8c4a]/10 p-3 mb-4 text-center">
                    <p className="text-xs text-[#3a5a36] font-semibold flex items-center justify-center gap-1.5">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      {t(
                        "You've unlocked FREE shipping!",
                        "मुफ्त डिलीवरी अनलॉक हुई!"
                      )}
                    </p>
                  </div>
                )}

                {/* Lines */}
                <div className="space-y-2.5 text-sm">
                  <div className="flex justify-between text-[#5a5142]">
                    <span>{t("Subtotal", "उप-योग")}</span>
                    <span>₹{subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#4c8c4a]">
                      <span>{t("Discount (AMRUT10)", "छूट (AMRUT10)")}</span>
                      <span>-₹{discount}</span>
                    </div>
                  )}
                  <button
                    onClick={() => setGiftWrap(!giftWrap)}
                    className={cn(
                      "w-full flex items-center gap-2 p-2.5 rounded-xl border transition-colors text-left",
                      giftWrap
                        ? "border-[#4c8c4a] bg-[#dce8d5]/40"
                        : "border-[#ece5d8] bg-white"
                    )}
                  >
                    <Gift
                      className={cn(
                        "h-4 w-4",
                        giftWrap ? "text-[#4c8c4a]" : "text-[#7a6f5c]"
                      )}
                    />
                    <div className="flex-1">
                      <p className="text-xs font-medium text-[#2a2419]">
                        {t("Gift Wrapping", "गिफ्ट रैपिंग")}
                      </p>
                      <p className="text-[10px] text-[#7a6f5c]">
                        {t("Eco-friendly wrap", "पर्यावरण-मित्र रैप")}
                      </p>
                    </div>
                    <span className="text-xs font-semibold text-[#4c8c4a]">
                      +₹49
                    </span>
                    <div
                      className={cn(
                        "h-4 w-4 rounded-full border-2 flex items-center justify-center",
                        giftWrap
                          ? "bg-[#4c8c4a] border-[#4c8c4a]"
                          : "border-[#c9bfa8]"
                      )}
                    >
                      {giftWrap && <Check className="h-2.5 w-2.5 text-white" />}
                    </div>
                  </button>
                  <div className="flex justify-between text-[#5a5142]">
                    <span>{t("Shipping", "डिलीवरी")}</span>
                    <span>
                      {shipping === 0 ? t("FREE", "मुफ्त") : `₹${shipping}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#5a5142]">
                    <span>{t("Tax (GST 5%)", "कर (GST 5%)")}</span>
                    <span>₹{tax}</span>
                  </div>
                </div>

                {/* Total */}
                <div className="mt-4 pt-4 border-t border-[#ece5d8] flex justify-between items-center">
                  <span className="font-serif text-lg text-[#2a2419]">
                    {t("Total", "कुल")}
                  </span>
                  <span className="font-serif text-2xl font-bold text-[#2a2419]">
                    ₹{total}
                  </span>
                </div>

                {/* Coupon */}
                <div className="mt-5 flex gap-2 p-3 rounded-2xl bg-[#fff8f0] border border-[#ece5d8]">
                  <div className="flex-1 flex items-center gap-2">
                    <Tag className="h-4 w-4 text-[#7a6f5c]" />
                    <input
                      value={coupon}
                      onChange={(e) => setCoupon(e.target.value)}
                      placeholder={t("Coupon code (try AMRUT10)", "कूपन कोड (AMRUT10)")}
                      className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#a89c83]"
                    />
                  </div>
                  <button
                    onClick={applyCoupon}
                    disabled={applied}
                    className="rounded-full bg-[#2a2419] text-white px-4 py-1.5 text-xs font-semibold hover:bg-[#4c8c4a] transition-colors disabled:opacity-60"
                  >
                    {applied ? t("Applied", "लागू") : t("Apply", "लागू करें")}
                  </button>
                </div>
                {applied && (
                  <p className="text-xs text-[#4c8c4a] mt-1.5 px-1 flex items-center gap-1">
                    <Check className="h-3 w-3" />
                    {t("AMRUT10 applied — 10% off", "AMRUT10 लागू — 10% छूट")}
                  </p>
                )}

                {/* Checkout */}
                <a
                  href={routeHref("/checkout")}
                  className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#4c8c4a] text-white py-3.5 font-semibold hover:bg-[#3a6b38] transition-colors shadow-soft"
                >
                  <ShieldCheck className="h-4 w-4" />
                  {t("Proceed to Checkout", "चेकआउट पर जाएँ")}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <p className="text-center text-[11px] text-[#7a6f5c] pt-2">
                  {t(
                    "🔒 256-bit SSL encrypted • UPI, Cards, Wallets",
                    "🔒 256-bit SSL एन्क्रिप्टेड • UPI, कार्ड, वॉलेट"
                  )}
                </p>
              </motion.div>

              {/* Trust badges */}
              <div className="grid grid-cols-3 gap-2 text-center">
                {[
                  { icon: ShieldCheck, label: t("Secure", "सुरक्षित") },
                  { icon: Truck, label: t("Free Ship", "मुफ्त शिप") },
                  { icon: Sparkles, label: t("Easy Returns", "आसान रिटर्न") },
                ].map((b, i) => (
                  <div
                    key={i}
                    className="rounded-2xl border border-[#ece5d8] bg-white p-3"
                  >
                    <b.icon className="h-4 w-4 text-[#4c8c4a] mx-auto mb-1" />
                    <p className="text-[10px] font-medium text-[#5a5142]">
                      {b.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Recommended */}
        {recommended.length > 0 && (
          <div className="mt-16">
            <div className="flex items-end justify-between mb-6">
              <h3 className="font-serif text-2xl text-[#2a2419]">
                {t("You May Also Like", "आपको यह भी पसंद आएगा")}
              </h3>
              <a
                href={routeHref("/shop")}
                className="text-sm font-semibold text-[#4c8c4a] hover:underline"
              >
                {t("View all", "सभी देखें")}
              </a>
            </div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {recommended.map((p) => (
                <RecommendedCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </section>
    </>
  );

  function RecommendedCard({ product }: { product: (typeof products)[number] }) {
    const handleAdd = () => {
      addToCart(product, 1);
      toast.success(t("Added to cart", "कार्ट में जोड़ा गया"), {
        description: product.name,
      });
    };
    return (
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="group flex flex-col rounded-3xl border border-[#ece5d8] bg-white overflow-hidden hover:shadow-soft transition-shadow"
      >
        <a
          href={routeHref(`/product/${product.id}`)}
          className="relative aspect-square overflow-hidden bg-[#f4efe6]"
        >
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23f4efe6' width='200' height='200'/%3E%3C/svg%3E";
            }}
          />
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
              toast.success(
                isWishlisted(product.id)
                  ? t("Removed from wishlist", "विशलिस्ट से हटाया")
                  : t("Saved to wishlist", "विशलिस्ट में जोड़ा")
              );
            }}
            className="absolute top-2 right-2 h-8 w-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center shadow-soft"
            aria-label="Wishlist"
          >
            <Heart className="h-4 w-4 text-[#2a2419]" />
          </button>
        </a>
        <div className="p-3 flex flex-col flex-1">
          <div className="flex items-center gap-1 mb-1">
            <Star className="h-3 w-3 fill-[#e49b25] text-[#e49b25]" />
            <span className="text-[11px] font-medium text-[#2a2419]">
              {product.rating}
            </span>
            <span className="text-[10px] text-[#7a6f5c]">
              ({product.reviews.toLocaleString()})
            </span>
          </div>
          <h4 className="font-serif text-sm text-[#2a2419] line-clamp-2 leading-snug">
            {product.name}
          </h4>
          <div className="mt-auto pt-2 flex items-center justify-between">
            <span className="font-serif font-bold text-[#2a2419]">
              ₹{product.price}
            </span>
            <button
              onClick={handleAdd}
              className="h-8 w-8 rounded-full bg-[#4c8c4a] text-white flex items-center justify-center hover:bg-[#3a6b38] transition-colors"
              aria-label="Add to cart"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    );
  }
}
