"use client";

import { lazy, Suspense, useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Star, Heart, ShoppingBag, Plus, Minus, Check, Truck, RefreshCw, ShieldCheck,
  Box, ImageIcon, Share2, Zap, ChevronRight, Leaf,
} from "lucide-react";
import { useStore } from "@/lib/store";
import { useMounted } from "@/lib/use-mounted";
import { routeHref } from "@/lib/router";
import { products } from "@/lib/data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

const ProductViewer = lazy(() =>
  import("@/components/three/product-viewer").then((m) => ({ default: m.ProductViewer }))
);

export function ProductDetailPage({ id }: { id: string }) {
  const { language, addToCart, toggleWishlist, isWishlisted, addRecentlyViewed } = useStore();
  const mounted = useMounted();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const product = products.find((p) => p.id === id);
  const [qty, setQty] = useState(1);
  const [subscribed, setSubscribed] = useState(false);
  const [tab, setTab] = useState<"benefits" | "ingredients" | "usage" | "reviews">("benefits");
  const [view, setView] = useState<"3d" | "photo">("3d");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (product) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- reset per-product state
      setQty(1);
      setSubscribed(false);
      setTab("benefits");
      addRecentlyViewed(product.id);
    }
  }, [product, addRecentlyViewed]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-[#fffdf8]">
        <p className="font-serif text-3xl text-[#2a2419]">{t("Product not found", "उत्पाद नहीं मिला")}</p>
        <a href={routeHref("/shop")} className="mt-4 text-[#4c8c4a] font-semibold underline">{t("Back to Shop", "शॉप पर वापस")}</a>
      </div>
    );
  }

  const p = product;
  const discount = Math.round(((p.mrp - p.price) / p.mrp) * 100);
  const finalPrice = subscribed ? Math.round(p.price * 0.85) : p.price;
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4);
  const wished = mounted ? isWishlisted(p.id) : false;

  const handleAdd = () => {
    addToCart(p, qty, subscribed);
    toast.success(t("Added to cart", "कार्ट में जोड़ा गया"), { description: `${qty} × ${p.name}` });
  };
  const handleBuyNow = () => {
    addToCart(p, qty, subscribed);
    window.location.hash = "#/checkout";
  };
  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    try {
      if (navigator.share) await navigator.share({ title: p.name, url });
      else { await navigator.clipboard.writeText(url); setCopied(true); toast.success(t("Link copied!", "लिंक कॉपी हुआ!")); setTimeout(() => setCopied(false), 2000); }
    } catch { /* cancelled */ }
  };

  return (
    <div className="bg-[#fffdf8]">
      {/* Breadcrumb */}
      <div className="mx-auto max-w-7xl px-4 pt-6">
        <nav className="flex items-center gap-1.5 text-sm text-[#7a6f5c]">
          <a href={routeHref("/")} className="hover:text-[#4c8c4a]">{t("Home", "होम")}</a>
          <ChevronRight className="h-3.5 w-3.5" />
          <a href={routeHref("/shop")} className="hover:text-[#4c8c4a]">{t("Shop", "शॉप")}</a>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-[#2a2419] font-medium truncate">{p.name}</span>
        </nav>
      </div>

      {/* Main */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-10">
          {/* Visual */}
          <div className="lg:sticky lg:top-28 self-start">
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-b from-[#fff8f0] to-[#f4efe6] border border-[#ece5d8]">
              <div className="absolute inset-0 bg-sacred opacity-30" />
              {view === "3d" ? (
                <Suspense fallback={
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="h-10 w-10 rounded-full border-2 border-[#dce8d5] border-t-[#4c8c4a] animate-spin" />
                  </div>
                }>
                  <ProductViewer product={p} className="absolute inset-0" enableFullscreen={false} enableAR />
                </Suspense>
              ) : (
                <img src={p.image} alt={p.name} className="absolute inset-0 h-full w-full object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23dce8d5' width='400' height='400'/%3E%3C/svg%3E"; }} />
              )}
              {/* View toggle */}
              <div className="absolute top-4 right-4 z-10 flex rounded-full bg-white/90 backdrop-blur p-1 shadow-soft border border-[#ece5d8]">
                <button onClick={() => setView("3d")} className={cn("h-8 px-3 rounded-full flex items-center gap-1.5 text-xs font-semibold transition-all", view === "3d" ? "bg-[#4c8c4a] text-white" : "text-[#2a2419] hover:bg-[#f4efe6]")}>
                  <Box className="h-3.5 w-3.5" /> 3D
                </button>
                <button onClick={() => setView("photo")} className={cn("h-8 px-3 rounded-full flex items-center gap-1.5 text-xs font-semibold transition-all", view === "photo" ? "bg-[#4c8c4a] text-white" : "text-[#2a2419] hover:bg-[#f4efe6]")}>
                  <ImageIcon className="h-3.5 w-3.5" /> {t("Photo", "फोटो")}
                </button>
              </div>
              {/* Badges */}
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
                {p.badge && (
                  <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase text-white",
                    p.badge === "Bestseller" ? "bg-[#e49b25]" : p.badge === "New" ? "bg-[#4c8c4a]" : "bg-[#c8a44d]")}>{p.badge}</span>
                )}
                {discount > 0 && <span className="inline-flex items-center rounded-full bg-[#2a3b28] px-2.5 py-1 text-[10px] font-bold text-white">-{discount}%</span>}
              </div>
            </div>
          </div>

          {/* Details */}
          <div>
            <p className="text-xs font-medium text-[#4c8c4a] uppercase tracking-wide">{t(p.category, p.categoryHi)}</p>
            <h1 className="font-serif text-3xl sm:text-4xl text-[#2a2419] mt-2 leading-tight">{p.name}</h1>
            <p className="font-devanagari text-base text-[#7a6f5c] mt-1">{p.nameHi}</p>

            <div className="flex items-center gap-2 mt-3">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => <Star key={i} className={cn("h-4 w-4", i < Math.floor(p.rating) ? "fill-[#e49b25] text-[#e49b25]" : "fill-[#ece5d8] text-[#ece5d8]")} />)}
              </div>
              <span className="text-sm font-medium text-[#2a2419]">{p.rating}</span>
              <span className="text-sm text-[#7a6f5c]">({p.reviews.toLocaleString()} {t("reviews", "समीक्षा")})</span>
            </div>

            <p className="text-[#5a5142] mt-4 leading-relaxed">{p.shortDesc}</p>

            {/* Price */}
            <div className="flex items-baseline gap-2 mt-5">
              <span className="font-serif text-4xl font-bold text-[#2a2419]">₹{finalPrice}</span>
              {discount > 0 && <span className="text-lg text-[#7a6f5c] line-through">₹{p.mrp}</span>}
              {subscribed && <span className="text-sm font-semibold text-[#4c8c4a] bg-[#dce8d5] rounded-full px-2 py-0.5">-15%</span>}
            </div>
            <p className="text-xs text-[#7a6f5c] mt-1">{t("Inclusive of all taxes", "सभी करों सहित")}</p>

            {/* Stock */}
            <div className="mt-3">
              {p.stockLevel < 30 ? (
                <p className="text-sm font-semibold text-[#c0392b]">{t("⚠ Low stock — only a few left!", "⚠ स्टॉक कम")}</p>
              ) : (
                <p className="text-sm font-semibold text-[#4c8c4a] flex items-center gap-1"><Check className="h-4 w-4" /> {t("In stock", "स्टॉक में")}</p>
              )}
              <div className="h-1.5 rounded-full bg-[#f0e9da] mt-1.5 overflow-hidden max-w-xs">
                <div className={cn("h-full rounded-full", p.stockLevel < 30 ? "bg-[#e49b25]" : "bg-[#4c8c4a]")} style={{ width: `${p.stockLevel}%` }} />
              </div>
            </div>

            {/* Subscription */}
            {p.subscription && (
              <div className="mt-5 grid grid-cols-2 gap-2">
                <button onClick={() => setSubscribed(false)} className={cn("rounded-2xl border-2 p-3 text-left transition-all", !subscribed ? "border-[#4c8c4a] bg-[#dce8d5]/40" : "border-[#ece5d8]")}>
                  <p className="text-sm font-semibold text-[#2a2419]">{t("One-time", "एक बार")}</p>
                  <p className="text-xs text-[#7a6f5c]">₹{p.price}</p>
                </button>
                <button onClick={() => setSubscribed(true)} className={cn("rounded-2xl border-2 p-3 text-left transition-all relative", subscribed ? "border-[#4c8c4a] bg-[#dce8d5]/40" : "border-[#ece5d8]")}>
                  <span className="absolute -top-2 right-2 rounded-full bg-[#e49b25] text-white text-[9px] font-bold px-2 py-0.5">SAVE 15%</span>
                  <p className="text-sm font-semibold text-[#2a2419] flex items-center gap-1"><RefreshCw className="h-3 w-3" /> {t("Subscribe", "सब्सक्राइब")}</p>
                  <p className="text-xs text-[#7a6f5c]">₹{Math.round(p.price * 0.85)} / {t("month", "माह")}</p>
                </button>
              </div>
            )}

            {/* Qty + actions */}
            <div className="flex items-center gap-3 mt-6">
              <div className="flex items-center gap-1 rounded-full border border-[#ece5d8] bg-white h-12">
                <button onClick={() => setQty(Math.max(1, qty - 1))} className="h-12 w-12 flex items-center justify-center hover:bg-[#f4efe6] rounded-full active:scale-90" aria-label="Decrease"><Minus className="h-4 w-4" /></button>
                <span className="w-8 text-center font-semibold tabular-nums">{qty}</span>
                <button onClick={() => setQty(qty + 1)} className="h-12 w-12 flex items-center justify-center hover:bg-[#f4efe6] rounded-full active:scale-90" aria-label="Increase"><Plus className="h-4 w-4" /></button>
              </div>
              <button onClick={handleAdd} className="flex-1 h-12 rounded-full bg-[#4c8c4a] text-white font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#3a6b38] transition-all hover:shadow-premium active:scale-95">
                <ShoppingBag className="h-4 w-4" /> {t("Add to Cart", "कार्ट में जोड़ें")} • ₹{finalPrice * qty}
              </button>
              <button onClick={() => toggleWishlist(p.id)} className={cn("h-12 w-12 rounded-full border flex items-center justify-center transition-all active:scale-90", wished ? "bg-[#e49b25] border-[#e49b25] text-white" : "border-[#ece5d8] hover:border-[#4c8c4a]")} aria-label="Wishlist">
                <Heart className={cn("h-4 w-4", wished && "fill-current")} />
              </button>
              <button onClick={handleShare} className="h-12 w-12 rounded-full border border-[#ece5d8] flex items-center justify-center hover:border-[#4c8c4a] hover:text-[#4c8c4a] transition-all active:scale-90" aria-label="Share">
                {copied ? <Check className="h-4 w-4 text-[#4c8c4a]" /> : <Share2 className="h-4 w-4" />}
              </button>
            </div>
            <button onClick={handleBuyNow} className="w-full mt-3 h-12 rounded-full bg-[#2a2419] text-white font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#3a3528] transition-all active:scale-95">
              <Zap className="h-4 w-4 text-[#c8a44d]" /> {t("Buy Now", "अभी खरीदें")}
            </button>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-2 mt-6 pt-5 border-t border-[#ece5d8]">
              {[
                { icon: Truck, label: t("Free Shipping", "मुफ्त डिलीवरी") },
                { icon: ShieldCheck, label: t("Lab Tested", "लैब टेस्टेड") },
                { icon: RefreshCw, label: t("Easy Returns", "आसान रिटर्न") },
              ].map((it) => (
                <div key={it.label} className="flex flex-col items-center text-center gap-1">
                  <it.icon className="h-5 w-5 text-[#4c8c4a]" />
                  <span className="text-[11px] text-[#5a5142]">{it.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="mx-auto max-w-5xl px-4 py-12">
        <div className="flex flex-wrap gap-4 border-b border-[#ece5d8] mb-6">
          {(["benefits", "ingredients", "usage", "reviews"] as const).map((tb) => (
            <button key={tb} onClick={() => setTab(tb)}
              className={cn("text-sm sm:text-base font-semibold pb-3 border-b-2 transition-colors -mb-px", tab === tb ? "border-[#4c8c4a] text-[#4c8c4a]" : "border-transparent text-[#7a6f5c] hover:text-[#2a2419]")}>
              {t(tb === "benefits" ? "Benefits" : tb === "ingredients" ? "Ingredients" : tb === "usage" ? "Usage & Directions" : "Reviews",
                tb === "benefits" ? "लाभ" : tb === "ingredients" ? "सामग्री" : tb === "usage" ? "उपयोग" : "समीक्षा")}
            </button>
          ))}
        </div>
        <div className="min-h-[200px]">
          {tab === "benefits" && (
            <div className="grid sm:grid-cols-2 gap-3">
              {p.benefits.map((b) => (
                <div key={b} className="flex items-start gap-3 p-4 rounded-2xl bg-white border border-[#ece5d8]">
                  <div className="h-8 w-8 rounded-full bg-[#dce8d5] flex items-center justify-center shrink-0"><Check className="h-4 w-4 text-[#4c8c4a]" /></div>
                  <p className="text-[#2a2419]">{b}</p>
                </div>
              ))}
            </div>
          )}
          {tab === "ingredients" && (
            <div className="space-y-3">
              {p.ingredients.map((ing) => (
                <div key={ing.name} className="flex items-center justify-between p-4 rounded-2xl bg-white border border-[#ece5d8]">
                  <div>
                    <p className="font-serif text-lg text-[#2a2419]">{ing.name}</p>
                    <p className="font-devanagari text-sm text-[#7a6f5c]">{ing.nameHi}</p>
                  </div>
                  <Leaf className="h-5 w-5 text-[#4c8c4a]" />
                </div>
              ))}
              <p className="text-sm text-[#7a6f5c] p-4">{t("No artificial colors, flavors, preservatives, or fillers. 100% vegetarian capsules.", "कोई कृत्रिम रंग, स्वाद, प्रिज़र्वेटिव नहीं। 100% शाकाहारी कैप्सूल।")}</p>
            </div>
          )}
          {tab === "usage" && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-white border border-[#ece5d8]">
                <h4 className="font-serif text-lg text-[#2a2419] mb-2">{t("How to Use", "कैसे उपयोग करें")}</h4>
                <p className="text-[#5a5142]">{p.usage}</p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-[#ece5d8]">
                <h4 className="font-serif text-lg text-[#2a2419] mb-2">{t("Storage", "भंडारण")}</h4>
                <p className="text-[#5a5142]">{t("Store in a cool, dry place below 25°C. Keep away from direct sunlight.", "25°C से नीचे शीतल, सूखी जगह रखें।")}</p>
              </div>
              <div className="p-5 rounded-2xl bg-[#fff8f0] border border-[#e49b25]/30">
                <h4 className="font-serif text-lg text-[#8c6b45] mb-2">{t("Warnings", "चेतावनी")}</h4>
                <p className="text-sm text-[#5a5142]">{t("Consult your physician if pregnant, nursing, or on medication.", "गर्भवती, स्तनपान कराने वाली, या दवा लेने वाले पहले चिकित्सक से परामर्श करें।")}</p>
              </div>
            </div>
          )}
          {tab === "reviews" && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-6 p-5 rounded-2xl bg-white border border-[#ece5d8]">
                <div className="text-center sm:border-r sm:border-[#ece5d8] sm:pr-6">
                  <p className="font-serif text-5xl font-bold text-[#2a2419]">{p.rating}</p>
                  <div className="flex items-center gap-0.5 justify-center mt-1">
                    {[...Array(5)].map((_, i) => <Star key={i} className={cn("h-4 w-4", i < Math.floor(p.rating) ? "fill-[#e49b25] text-[#e49b25]" : "fill-[#ece5d8] text-[#ece5d8]")} />)}
                  </div>
                  <p className="text-xs text-[#7a6f5c] mt-1">{p.reviews.toLocaleString()} {t("reviews", "समीक्षा")}</p>
                </div>
                <div className="flex-1 space-y-1.5">
                  {[5, 4, 3, 2, 1].map((s) => {
                    const pct = s === 5 ? 78 : s === 4 ? 15 : s === 3 ? 5 : s === 2 ? 1 : 1;
                    return (
                      <div key={s} className="flex items-center gap-2">
                        <span className="text-xs text-[#7a6f5c] w-3">{s}</span>
                        <Star className="h-3 w-3 fill-[#e49b25] text-[#e49b25]" />
                        <div className="flex-1 h-2 rounded-full bg-[#f0e9da] overflow-hidden"><div className="h-full bg-[#4c8c4a]" style={{ width: `${pct}%` }} /></div>
                        <span className="text-xs text-[#7a6f5c] w-8 text-right">{pct}%</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              {[
                { name: "Rajesh M.", rating: 5, text: t("After 3 months, my stress levels dropped and sleep is finally restful. Premium quality.", "3 महीने में तनाव कम हुआ और नींद अच्छी आती है।"), date: "2 weeks ago" },
                { name: "Priya I.", rating: 5, text: t("Transformed my digestion. Beautiful packaging, fast delivery.", "पाचन सुधरा। शानदार पैकेजिंग।"), date: "1 month ago" },
                { name: "Arjun K.", rating: 4, text: t("Great product, noticeable energy boost.", "बढ़िया उत्पाद, ऊर्जा बढ़ी।"), date: "1 month ago" },
              ].map((r, i) => (
                <div key={i} className="p-5 rounded-2xl bg-white border border-[#ece5d8]">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-[#c8a44d] to-[#e49b25] flex items-center justify-center font-bold text-white text-sm">{r.name[0]}</div>
                      <div>
                        <p className="font-semibold text-[#2a2419] text-sm">{r.name}</p>
                        <p className="text-xs text-[#7a6f5c]">{t("Verified Buyer", "सत्यापित खरीदार")} • {r.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, j) => <Star key={j} className={cn("h-3.5 w-3.5", j < r.rating ? "fill-[#e49b25] text-[#e49b25]" : "fill-[#ece5d8] text-[#ece5d8]")} />)}
                    </div>
                  </div>
                  <p className="text-sm text-[#5a5142]">{r.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12 border-t border-[#ece5d8]">
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#2a2419]">{t("You May Also Like", "आपको यह भी पसंद आएगा")}</h2>
            <a href={routeHref("/shop")} className="text-sm font-semibold text-[#4c8c4a] hover:underline">{t("View all", "सभी देखें")} →</a>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {related.map((rp, i) => (
              <motion.a
                key={rp.id} href={routeHref(`/product/${rp.id}`)}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group bg-white rounded-3xl border border-[#ece5d8] overflow-hidden hover:shadow-premium transition-shadow"
              >
                <div className="aspect-square overflow-hidden bg-[#f4efe6] zoom-img">
                  <img src={rp.image} alt={rp.name} className="h-full w-full object-cover"
                    onError={(e) => { (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23dce8d5' width='400' height='400'/%3E%3C/svg%3E"; }} />
                </div>
                <div className="p-4">
                  <h3 className="font-serif text-base text-[#2a2419] group-hover:text-[#4c8c4a] transition-colors line-clamp-1">{rp.name}</h3>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="h-3 w-3 fill-[#e49b25] text-[#e49b25]" />
                    <span className="text-xs text-[#7a6f5c]">{rp.rating}</span>
                  </div>
                  <p className="font-serif text-lg font-bold text-[#2a2419] mt-1">₹{rp.price}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
