"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import { Search, X, TrendingUp, Mic, ArrowRight, Star } from "lucide-react";
import { useStore } from "@/lib/store";
import { products } from "@/lib/data";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

const trendingSearches = ["Ashwagandha", "Immunity", "Turmeric", "Digestion", "Chyawanprash", "Sleep"];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, setQuickView, addRecentlyViewed, language } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);
  const [query, setQuery] = useState("");
  const [listening, setListening] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      const id = setTimeout(() => inputRef.current?.focus(), 100);
      return () => clearTimeout(id);
    }
  }, [searchOpen]);

  const handleOpenChange = (o: boolean) => {
    setSearchOpen(o);
    if (!o) setQuery("");
  };

  const results = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase();
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.nameHi.includes(query) ||
          p.category.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query]);

  const startVoice = () => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) {
      setQuery("ashwagandha");
      return;
    }
    const rec = new SR();
    rec.lang = language === "hi" ? "hi-IN" : "en-IN";
    rec.onstart = () => setListening(true);
    rec.onend = () => setListening(false);
    rec.onresult = (e: any) => setQuery(e.results[0][0].transcript);
    rec.start();
  };

  return (
    <Dialog open={searchOpen} onOpenChange={handleOpenChange}>
      <DialogContent aria-describedby={undefined} className="max-w-2xl p-0 overflow-hidden rounded-3xl bg-[#fffdf8] top-[15%] translate-y-0">
        <DialogTitle className="sr-only">Search</DialogTitle>
        {/* Search bar */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#ece5d8]">
          <Search className="h-5 w-5 text-[#7a6f5c]" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("Search for herbs, products, wellness goals...", "जड़ी-बूटी, उत्पाद खोजें...")}
            className="flex-1 bg-transparent text-[#2a2419] outline-none placeholder:text-[#7a6f5c] text-base"
          />
          <button
            onClick={startVoice}
            className={cn("h-9 w-9 rounded-full flex items-center justify-center transition-colors", listening ? "bg-[#e49b25] text-white animate-pulse" : "hover:bg-[#f4efe6] text-[#4c8c4a]")}
            aria-label="Voice search"
          >
            <Mic className="h-4 w-4" />
          </button>
          <button onClick={() => setSearchOpen(false)} className="h-9 w-9 rounded-full flex items-center justify-center hover:bg-[#f4efe6] text-[#7a6f5c]" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto">
          {query.trim() === "" ? (
            <div className="p-5">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#7a6f5c] mb-3 flex items-center gap-1.5">
                <TrendingUp className="h-3.5 w-3.5" /> {t("Trending Searches", "ट्रेंडिंग सर्च")}
              </p>
              <div className="flex flex-wrap gap-2">
                {trendingSearches.map((s) => (
                  <button
                    key={s}
                    onClick={() => setQuery(s)}
                    className="rounded-full bg-[#f4efe6] hover:bg-[#dce8d5] px-3.5 py-1.5 text-sm font-medium text-[#2a2419] transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
              <p className="text-xs font-semibold uppercase tracking-wide text-[#7a6f5c] mt-6 mb-3">{t("Popular Products", "लोकप्रिय उत्पाद")}</p>
              <div className="grid sm:grid-cols-2 gap-2">
                {products.slice(0, 4).map((p) => (
                  <button
                    key={p.id}
                    onClick={() => { setQuickView(p); addRecentlyViewed(p.id); handleOpenChange(false); }}
                    className="flex items-center gap-3 p-2 rounded-xl hover:bg-[#f4efe6] text-left transition-colors"
                  >
                    <div className="h-12 w-12 rounded-lg bg-[#f4efe6] overflow-hidden shrink-0">
                      <img src={p.image} alt={p.name} className="h-full w-full object-cover"
                        onError={(e) => { (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 48 48%22%3E%3Crect fill=%22%23dce8d5%22 width=%2248%22 height=%2248%22/%3E%3C/svg%3E"; }} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-[#2a2419] line-clamp-1">{p.name}</p>
                      <p className="text-xs text-[#7a6f5c]">₹{p.price}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : results.length > 0 ? (
            <div className="p-3">
              {results.map((p) => (
                <button
                  key={p.id}
                  onClick={() => { setQuickView(p); setSearchOpen(false); }}
                  className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-[#f4efe6] text-left transition-colors group"
                >
                  <div className="h-14 w-14 rounded-lg bg-[#f4efe6] overflow-hidden shrink-0">
                    <img src={p.image} alt={p.name} className="h-full w-full object-cover"
                      onError={(e) => { (e.target as HTMLImageElement).src = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 56 56%22%3E%3Crect fill=%22%23dce8d5%22 width=%2256%22 height=%2256%22/%3E%3C/svg%3E"; }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-[#2a2419] line-clamp-1">{p.name}</p>
                    <p className="font-devanagari text-xs text-[#7a6f5c]">{p.nameHi}</p>
                    <div className="flex items-center gap-1 mt-0.5">
                      <Star className="h-3 w-3 fill-[#e49b25] text-[#e49b25]" />
                      <span className="text-xs text-[#7a6f5c]">{p.rating} • ₹{p.price}</span>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#7a6f5c] group-hover:text-[#4c8c4a] group-hover:translate-x-0.5 transition-all" />
                </button>
              ))}
            </div>
          ) : (
            <div className="p-10 text-center">
              <div className="h-16 w-16 rounded-full bg-[#f4efe6] mx-auto flex items-center justify-center mb-3">
                <Search className="h-7 w-7 text-[#c9bfa8]" />
              </div>
              <p className="font-serif text-lg text-[#2a2419]">{t("No results found", "कोई परिणाम नहीं")}</p>
              <p className="text-sm text-[#7a6f5c] mt-1">{t("Try a different keyword", "भिन्न कीवर्ड आज़माएं")}</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function FloatingButtons() {
  const { setSearchOpen } = useStore();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3 items-end">
      {/* Scroll to top */}
      {showTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="h-11 w-11 rounded-full bg-white shadow-premium border border-[#ece5d8] flex items-center justify-center hover:bg-[#f4efe6] transition-colors"
          aria-label="Scroll to top"
        >
          <ArrowRight className="h-4 w-4 -rotate-90 text-[#4c8c4a]" />
        </button>
      )}
      {/* Search */}
      <button
        onClick={() => setSearchOpen(true)}
        className="h-12 w-12 rounded-full bg-[#2a2419] shadow-premium flex items-center justify-center hover:bg-[#4c8c4a] transition-colors"
        aria-label="Search"
      >
        <Search className="h-5 w-5 text-white" />
      </button>
      {/* WhatsApp */}
      <a
        href="https://wa.me/918000000000"
        target="_blank"
        rel="noopener noreferrer"
        className="relative h-14 w-14 rounded-full bg-[#25d366] shadow-premium flex items-center justify-center pulse-ring hover:scale-105 transition-transform"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
