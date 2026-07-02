"use client";

import { useState } from "react";
import {
  Star, Heart, ShoppingBag, Plus, Minus, Check, Truck, RefreshCw,
  ShieldCheck, Minus as MinusIcon,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import type { Product } from "@/lib/data";

function QuickViewInner({ p }: { p: Product }) {
  const { language, addToCart, toggleWishlist, isWishlisted } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);
  const [qty, setQty] = useState(1);
  const [subscribed, setSubscribed] = useState(false);
  const [tab, setTab] = useState<"benefits" | "ingredients" | "usage">("benefits");

  const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  const finalPrice = subscribed ? Math.round(p.price * 0.85) : p.price;

  const handleAdd = () => {
    addToCart(p, qty, subscribed);
    toast.success(t("Added to cart", "कार्ट में जोड़ा गया"), { description: `${qty} × ${p.name}` });
    useStore.getState().setQuickView(null);
  };

  return (
    <div className="grid md:grid-cols-2">
      {/* Image */}
      <div className="relative bg-[#f4efe6] aspect-square md:aspect-auto">
        <img src={p.image} alt={p.name} className="h-full w-full object-cover"
          onError={(e) => { (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23dce8d5' width='400' height='400'/%3E%3C/svg%3E"; }} />
        <div className="absolute top-4 left-4 flex flex-col gap-1.5">
          {p.badge && (
            <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase text-white",
              p.badge === "Bestseller" ? "bg-[#e49b25]" : p.badge === "New" ? "bg-[#4c8c4a]" : "bg-[#c8a44d]")}>
              {p.badge}
            </span>
          )}
          {discount > 0 && (
            <span className="inline-flex items-center rounded-full bg-[#2a3b28] px-2.5 py-1 text-[10px] font-bold text-white">-{discount}%</span>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="p-6 sm:p-8 flex flex-col">
        <p className="text-[11px] font-medium text-[#4c8c4a] uppercase tracking-wide">{t(p.category, p.categoryHi)}</p>
        <h2 className="font-serif text-2xl sm:text-3xl text-[#2a2419] mt-1 leading-tight">{p.name}</h2>
        <p className="font-devanagari text-sm text-[#7a6f5c] mt-0.5">{p.nameHi}</p>

        <div className="flex items-center gap-2 mt-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className={cn("h-4 w-4", i < Math.floor(p.rating) ? "fill-[#e49b25] text-[#e49b25]" : "fill-[#ece5d8] text-[#ece5d8]")} />
            ))}
          </div>
          <span className="text-sm font-medium text-[#2a2419]">{p.rating}</span>
          <span className="text-sm text-[#7a6f5c]">({p.reviews.toLocaleString()} {t("reviews", "समीक्षा")})</span>
        </div>

        <p className="text-sm text-[#5a5142] mt-4 leading-relaxed">{p.shortDesc}</p>

        {/* Price */}
        <div className="flex items-baseline gap-2 mt-4">
          <span className="font-serif text-3xl font-bold text-[#2a2419]">₹{finalPrice}</span>
          {discount > 0 && <span className="text-base text-[#7a6f5c] line-through">₹{p.mrp}</span>}
          {subscribed && <span className="text-sm font-semibold text-[#4c8c4a] bg-[#dce8d5] rounded-full px-2 py-0.5">-15% {t("sub", "सब")}</span>}
        </div>
        <p className="text-xs text-[#7a6f5c] mt-1">{t("Inclusive of all taxes", "सभी करों सहित")}</p>

        {/* Stock */}
        <div className="mt-3">
          {p.stockLevel < 30 ? (
            <p className="text-xs font-semibold text-[#c0392b]">{t("⚠ Low stock — only a few left!", "⚠ स्टॉक कम — कुछ ही बचे!")}</p>
          ) : (
            <p className="text-xs font-semibold text-[#4c8c4a] flex items-center gap-1"><Check className="h-3 w-3" /> {t("In stock", "स्टॉक में")}</p>
          )}
          <div className="h-1.5 rounded-full bg-[#f0e9da] mt-1.5 overflow-hidden max-w-[200px]">
            <div className={cn("h-full rounded-full", p.stockLevel < 30 ? "bg-[#e49b25]" : "bg-[#4c8c4a]")} style={{ width: `${p.stockLevel}%` }} />
          </div>
        </div>

        {/* Subscription toggle */}
        {p.subscription && (
          <div className="mt-4 grid grid-cols-2 gap-2">
            <button
              onClick={() => setSubscribed(false)}
              className={cn("rounded-2xl border-2 p-3 text-left transition-all", !subscribed ? "border-[#4c8c4a] bg-[#dce8d5]/40" : "border-[#ece5d8]")}
            >
              <p className="text-sm font-semibold text-[#2a2419]">{t("One-time", "एक बार")}</p>
              <p className="text-xs text-[#7a6f5c]">₹{p.price}</p>
            </button>
            <button
              onClick={() => setSubscribed(true)}
              className={cn("rounded-2xl border-2 p-3 text-left transition-all relative", subscribed ? "border-[#4c8c4a] bg-[#dce8d5]/40" : "border-[#ece5d8]")}
            >
              <span className="absolute -top-2 right-2 rounded-full bg-[#e49b25] text-white text-[9px] font-bold px-2 py-0.5">SAVE 15%</span>
              <p className="text-sm font-semibold text-[#2a2419] flex items-center gap-1"><RefreshCw className="h-3 w-3" /> {t("Subscribe", "सब्सक्राइब")}</p>
              <p className="text-xs text-[#7a6f5c]">₹{Math.round(p.price * 0.85)} <span className="text-[10px]">/ {t("month", "माह")}</span></p>
            </button>
          </div>
        )}

        {/* Quantity + add */}
        <div className="flex items-center gap-3 mt-5">
          <div className="flex items-center gap-1 rounded-full border border-[#ece5d8] bg-white h-11">
            <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-11 w-11 flex items-center justify-center hover:bg-[#f4efe6] rounded-full" aria-label="Decrease"><MinusIcon className="h-4 w-4" /></button>
            <span className="w-8 text-center font-semibold">{qty}</span>
            <button onClick={() => setQty(qty + 1)} className="h-11 w-11 flex items-center justify-center hover:bg-[#f4efe6] rounded-full" aria-label="Increase"><Plus className="h-4 w-4" /></button>
          </div>
          <button onClick={handleAdd} className="flex-1 h-11 rounded-full bg-[#4c8c4a] text-white font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#3a6b38] transition-colors">
            <ShoppingBag className="h-4 w-4" /> {t("Add to Cart", "कार्ट में जोड़ें")} • ₹{finalPrice * qty}
          </button>
          <button
            onClick={() => toggleWishlist(p.id)}
            className={cn("h-11 w-11 rounded-full border flex items-center justify-center transition-colors", isWishlisted(p.id) ? "bg-[#e49b25] border-[#e49b25] text-white" : "border-[#ece5d8] hover:border-[#4c8c4a]")}
            aria-label="Wishlist"
          >
            <Heart className={cn("h-4 w-4", isWishlisted(p.id) && "fill-current")} />
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-6 border-t border-[#ece5d8] pt-4">
          <div className="flex gap-4 mb-3">
            {(["benefits", "ingredients", "usage"] as const).map((tb) => (
              <button key={tb} onClick={() => setTab(tb)}
                className={cn("text-sm font-semibold pb-1 border-b-2 transition-colors", tab === tb ? "border-[#4c8c4a] text-[#4c8c4a]" : "border-transparent text-[#7a6f5c] hover:text-[#2a2419]")}>
                {t(tb.charAt(0).toUpperCase() + tb.slice(1), { benefits: "लाभ", ingredients: "सामग्री", usage: "उपयोग" }[tb])}
              </button>
            ))}
          </div>
          <div className="text-sm text-[#5a5142] min-h-[80px]">
            {tab === "benefits" && (
              <ul className="space-y-1.5">
                {p.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-[#4c8c4a] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
            {tab === "ingredients" && (
              <div className="space-y-2">
                {p.ingredients.map((ing) => (
                  <div key={ing.name} className="flex items-center justify-between p-2 rounded-lg bg-[#f4efe6]">
                    <div>
                      <p className="font-medium text-[#2a2419]">{ing.name}</p>
                      <p className="font-devanagari text-xs text-[#7a6f5c]">{ing.nameHi}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
            {tab === "usage" && (
              <div>
                <p className="mb-2">{p.usage}</p>
                <p className="text-xs text-[#7a6f5c]">{t("Store in a cool, dry place. Keep away from direct sunlight.", "शीतल, सूखी जगह रखें।")}</p>
              </div>
            )}
          </div>
        </div>

        {/* Trust */}
        <div className="grid grid-cols-3 gap-2 mt-5 pt-4 border-t border-[#ece5d8]">
          {[
            { icon: Truck, label: t("Free Shipping", "मुफ्त डिलीवरी") },
            { icon: ShieldCheck, label: t("Lab Tested", "लैब टेस्टेड") },
            { icon: RefreshCw, label: t("Easy Returns", "आसान रिटर्न") },
          ].map((it) => (
            <div key={it.label} className="flex flex-col items-center text-center gap-1">
              <it.icon className="h-4 w-4 text-[#4c8c4a]" />
              <span className="text-[10px] text-[#5a5142]">{it.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function QuickView() {
  const { quickView, setQuickView } = useStore();

  return (
    <Dialog open={!!quickView} onOpenChange={(o) => !o && setQuickView(null)}>
      <DialogContent aria-describedby={undefined} className="max-w-4xl p-0 overflow-y-auto rounded-3xl bg-[#fffdf8] max-h-[92vh]">
        <DialogTitle className="sr-only">{quickView?.name ?? "Product"}</DialogTitle>
        {quickView && <QuickViewInner key={quickView.id} p={quickView} />}
      </DialogContent>
    </Dialog>
  );
}
