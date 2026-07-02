"use client";

import { X, Plus, Minus, Trash2, ShoppingBag, Tag, Gift, ArrowRight, ShieldCheck, Truck } from "lucide-react";
import { useStore } from "@/lib/store";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useState } from "react";
import { toast } from "sonner";

export function CartDrawer() {
  const {
    cart, cartOpen, setCartOpen, updateQuantity, removeFromCart,
    cartTotal, cartCount, language,
  } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);
  const [coupon, setCoupon] = useState("");
  const [applied, setApplied] = useState(false);
  const [giftWrap, setGiftWrap] = useState(false);

  const subtotal = cartTotal();
  const discount = applied ? Math.round(subtotal * 0.1) : 0;
  const giftFee = giftWrap ? 49 : 0;
  const shipping = subtotal > 2000 || subtotal === 0 ? 0 : 79;
  const tax = Math.round((subtotal - discount) * 0.05);
  const total = subtotal - discount + giftFee + shipping + tax;

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "AMRUT10") {
      setApplied(true);
      toast.success(t("Coupon applied!", "कूपन लागू हुआ!"), { description: "10% off your order" });
    } else {
      toast.error(t("Invalid coupon", "अमान्य कूपन"));
    }
  };

  return (
    <Sheet open={cartOpen} onOpenChange={setCartOpen}>
      <SheetContent aria-describedby={undefined} side="right" className="w-full sm:max-w-md p-0 bg-[#fffdf8] flex flex-col">
        <SheetHeader className="px-5 py-4 border-b border-[#ece5d8] flex-row items-center justify-between space-y-0">
          <SheetTitle className="flex items-center gap-2 font-serif text-xl">
            <ShoppingBag className="h-5 w-5 text-[#4c8c4a]" />
            {t("Your Cart", "आपका कार्ट")}
            <span className="text-sm font-sans text-[#7a6f5c]">({cartCount()})</span>
          </SheetTitle>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
            <div className="h-24 w-24 rounded-full bg-[#f4efe6] flex items-center justify-center mb-5">
              <ShoppingBag className="h-10 w-10 text-[#c9bfa8]" />
            </div>
            <h3 className="font-serif text-2xl text-[#2a2419] mb-2">{t("Your cart is empty", "आपका कार्ट खाली है")}</h3>
            <p className="text-sm text-[#7a6f5c] mb-6">{t("Discover our premium Ayurvedic collection", "हमारा प्रीमियम संग्रह खोजें")}</p>
            <button onClick={() => setCartOpen(false)} className="rounded-full bg-[#4c8c4a] text-white px-6 py-3 font-semibold hover:bg-[#3a6b38] transition-colors">
              {t("Start Shopping", "खरीदारी शुरू करें")}
            </button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
              {/* Free shipping progress */}
              {shipping > 0 && (
                <div className="rounded-xl bg-[#dce8d5]/60 p-3 mb-1">
                  <p className="text-xs text-[#3a5a36] flex items-center gap-1.5 mb-2">
                    <Truck className="h-3.5 w-3.5" />
                    {t("Add ₹" + (2000 - subtotal) + " more for free shipping", "मुफ्त डिलीवरी के लिए ₹" + (2000 - subtotal) + " और")}
                  </p>
                  <div className="h-1.5 rounded-full bg-white overflow-hidden">
                    <div className="h-full bg-[#4c8c4a] rounded-full transition-all" style={{ width: `${Math.min(100, (subtotal / 2000) * 100)}%` }} />
                  </div>
                </div>
              )}
              {shipping === 0 && subtotal > 0 && (
                <div className="rounded-xl bg-[#4c8c4a]/10 p-2.5 mb-1 text-center">
                  <p className="text-xs text-[#3a5a36] font-semibold flex items-center justify-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5" /> {t("You've unlocked free shipping!", "मुफ्त डिलीवरी अनलॉक हुई!")}
                  </p>
                </div>
              )}

              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-3 p-3 rounded-2xl bg-white border border-[#ece5d8]">
                  <div className="h-20 w-20 rounded-xl bg-[#f4efe6] overflow-hidden shrink-0">
                    <img src={item.product.image} alt={item.product.name} className="h-full w-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect fill='%23dce8d5' width='80' height='80'/%3E%3C/svg%3E"; }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[10px] text-[#4c8c4a] font-medium uppercase">{item.product.category}</p>
                        <h4 className="font-medium text-sm text-[#2a2419] line-clamp-1">{item.product.name}</h4>
                        {item.subscription && (
                          <span className="inline-block mt-0.5 text-[10px] font-semibold text-[#e49b25]">↻ {t("Subscription", "सब्सक्रिप्शन")}</span>
                        )}
                      </div>
                      <button onClick={() => removeFromCart(item.product.id)} className="text-[#7a6f5c] hover:text-[#c0392b] p-1" aria-label="Remove">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1 rounded-full border border-[#ece5d8] bg-white">
                        <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="h-7 w-7 flex items-center justify-center hover:bg-[#f4efe6] rounded-full" aria-label="Decrease">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="h-7 w-7 flex items-center justify-center hover:bg-[#f4efe6] rounded-full" aria-label="Increase">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <p className="font-serif font-bold text-[#2a2419]">₹{item.product.price * item.quantity}</p>
                    </div>
                  </div>
                </div>
              ))}

              {/* Gift wrap */}
              <button
                onClick={() => setGiftWrap(!giftWrap)}
                className={`w-full flex items-center gap-3 p-3 rounded-2xl border transition-colors ${giftWrap ? "border-[#4c8c4a] bg-[#dce8d5]/40" : "border-[#ece5d8] bg-white"}`}
              >
                <Gift className={`h-5 w-5 ${giftWrap ? "text-[#4c8c4a]" : "text-[#7a6f5c]"}`} />
                <div className="flex-1 text-left">
                  <p className="text-sm font-medium text-[#2a2419]">{t("Gift Wrapping", "गिफ्ट रैपिंग")}</p>
                  <p className="text-xs text-[#7a6f5c]">{t("Premium eco-friendly wrap", "प्रीमियम पैकेजिंग")}</p>
                </div>
                <span className="text-sm font-semibold text-[#4c8c4a]">+₹49</span>
                <div className={`h-5 w-5 rounded-full border-2 ${giftWrap ? "bg-[#4c8c4a] border-[#4c8c4a]" : "border-[#c9bfa8]"}`}>
                  {giftWrap && <div className="h-full w-full rounded-full bg-[#4c8c4a]" />}
                </div>
              </button>

              {/* Coupon */}
              <div className="flex gap-2 p-3 rounded-2xl bg-white border border-[#ece5d8]">
                <div className="flex-1 flex items-center gap-2">
                  <Tag className="h-4 w-4 text-[#7a6f5c]" />
                  <input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder={t("Coupon code", "कूपन कोड")}
                    className="flex-1 bg-transparent text-sm outline-none placeholder:text-[#7a6f5c]"
                  />
                </div>
                <button onClick={applyCoupon} className="rounded-full bg-[#2a2419] text-white px-4 py-1.5 text-xs font-semibold hover:bg-[#4c8c4a] transition-colors">
                  {t("Apply", "लागू करें")}
                </button>
              </div>
              {applied && <p className="text-xs text-[#4c8c4a] -mt-1 px-1">✓ {t("AMRUT10 applied — 10% off", "AMRUT10 लागू — 10% छूट")}</p>}
            </div>

            {/* Summary */}
            <div className="border-t border-[#ece5d8] px-5 py-4 bg-white space-y-2">
              <div className="flex justify-between text-sm text-[#5a5142]">
                <span>{t("Subtotal", "उप-योग")}</span>
                <span>₹{subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-[#4c8c4a]">
                  <span>{t("Discount", "छूट")}</span>
                  <span>-₹{discount}</span>
                </div>
              )}
              {giftFee > 0 && (
                <div className="flex justify-between text-sm text-[#5a5142]">
                  <span>{t("Gift Wrap", "गिफ्ट रैप")}</span>
                  <span>₹{giftFee}</span>
                </div>
              )}
              <div className="flex justify-between text-sm text-[#5a5142]">
                <span>{t("Shipping", "डिलीवरी")}</span>
                <span>{shipping === 0 ? t("FREE", "मुफ्त") : `₹${shipping}`}</span>
              </div>
              <div className="flex justify-between text-sm text-[#5a5142]">
                <span>{t("Tax (GST 5%)", "कर (GST 5%)")}</span>
                <span>₹{tax}</span>
              </div>
              <div className="flex justify-between font-serif text-lg font-bold text-[#2a2419] pt-2 border-t border-[#ece5d8]">
                <span>{t("Total", "कुल")}</span>
                <span>₹{total}</span>
              </div>
              <button
                onClick={() => { toast.success(t("Redirecting to secure checkout...", "सुरक्षित चेकआउट पर...")); setCartOpen(false); }}
                className="w-full mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#4c8c4a] text-white py-3.5 font-semibold hover:bg-[#3a6b38] transition-colors shadow-soft"
              >
                <ShieldCheck className="h-4 w-4" />
                {t("Secure Checkout", "सुरक्षित चेकआउट")}
                <ArrowRight className="h-4 w-4" />
              </button>
              <p className="text-center text-[11px] text-[#7a6f5c] pt-1">
                {t("🔒 256-bit SSL encrypted • UPI, Cards, Wallets", "🔒 256-bit SSL एन्क्रिप्टेड")}
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
