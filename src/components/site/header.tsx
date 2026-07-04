"use client";

import { useState, useEffect } from "react";
import {
  Search, Heart, ShoppingBag, User, Menu, ChevronDown,
  Globe, Phone, ChevronRight, Sparkles, Truck,
} from "lucide-react";
import { BrandLogo } from "./brand-logo";
import { useStore } from "@/lib/store";
import { useMounted } from "@/lib/use-mounted";
import { routeHref } from "@/lib/router";
import { categoryPages } from "@/lib/expanded-data";
import { cn } from "@/lib/utils";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger,
} from "@/components/ui/sheet";
import {
  NavigationMenu, NavigationMenuContent, NavigationMenuItem,
  NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const announcements = [
  { en: "Free shipping on orders above ₹2,000 across India", hi: "₹2,000 से अधिक के ऑर्डर पर मुफ्त डिलीवरी" },
  { en: "Use code AMRUT10 for 10% off your first order", hi: "पहले ऑर्डर पर 10% छूट के लिए AMRUT10 का उपयोग करें" },
  { en: "Subscribe & Save 15% on auto-replenishment", hi: "सब्सक्राइब करें और 15% बचाएं" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [annIdx, setAnnIdx] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { setCartOpen, setSearchOpen, cartCount, wishlist, language, setLanguage } = useStore();
  const mounted = useMounted();
  // Stable counts during SSR + first render to avoid hydration mismatches.
  const cartN = mounted ? cartCount() : 0;
  const wishN = mounted ? wishlist.length : 0;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    const t = setInterval(() => setAnnIdx((i) => (i + 1) % announcements.length), 4500);
    return () => { window.removeEventListener("scroll", onScroll); clearInterval(t); };
  }, []);

  const t = (en: string, hi: string) => (language === "hi" ? hi : en);
  const go = (path: string) => { window.location.hash = path.startsWith("#") ? path : `#${path}`; setMobileOpen(false); };

  return (
    <div className="sticky top-0 z-50">
      {/* Announcement bar */}
      <div className="bg-[#2a3b28] text-[#f4efe6] text-xs sm:text-[13px]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 gap-3">
          <div className="flex items-center gap-4 min-w-0">
            <a href="tel:+918000000000" className="hidden sm:flex items-center gap-1.5 hover:text-[#c8a44d] transition-colors">
              <Phone className="h-3 w-3" /> +91 80000 00000
            </a>
            <div className="flex-1 overflow-hidden h-4 relative">
              {announcements.map((a, i) => (
                <p key={i} className={cn("absolute inset-0 flex items-center gap-2 transition-all duration-500", i === annIdx ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none")}>
                  <Sparkles className="h-3 w-3 text-[#c8a44d] shrink-0" />
                  <span className="truncate">{t(a.en, a.hi)}</span>
                </p>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 hover:text-[#c8a44d] transition-colors outline-none">
                <Globe className="h-3.5 w-3.5" /><span>{language === "en" ? "EN" : "हिं"}</span><ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-32">
                <DropdownMenuItem onClick={() => setLanguage("en")}>English</DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("hi")}>हिन्दी</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <span className="hidden sm:inline text-[#c8a44d]/70">|</span>
            <DropdownMenu>
              <DropdownMenuTrigger className="hidden sm:flex items-center gap-1 hover:text-[#c8a44d] transition-colors outline-none">
                <span>INR ₹</span><ChevronDown className="h-3 w-3" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-32">
                <DropdownMenuItem>INR ₹</DropdownMenuItem><DropdownMenuItem>USD $</DropdownMenuItem>
                <DropdownMenuItem>EUR €</DropdownMenuItem><DropdownMenuItem>GBP £</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className={cn("transition-all duration-300 border-b", scrolled ? "bg-white/85 backdrop-blur-xl shadow-soft border-[#ece5d8]" : "bg-white border-transparent")}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-16 lg:h-20 items-center justify-between gap-4">
            {/* Mobile menu */}
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild>
                <button className="lg:hidden p-2 -ml-2 text-[#2a2419]" aria-label="Open menu"><Menu className="h-5 w-5" /></button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px] sm:w-[340px] bg-[#fffdf8] p-0">
                <SheetHeader className="px-5 pt-5 pb-3 border-b border-[#ece5d8]">
                  <SheetTitle asChild><div><BrandLogo /></div></SheetTitle>
                </SheetHeader>
                <div className="px-3 py-4 overflow-y-auto">
                  <p className="px-2 text-[11px] font-semibold tracking-widest text-[#7a6f5c] uppercase mb-2">Pages</p>
                  {[
                    { label: "Home", hi: "होम", href: "/" },
                    { label: "Shop", hi: "खरीदें", href: "/shop" },
                    { label: "Ingredients", hi: "सामग्री", href: "/ingredients" },
                    { label: "About", hi: "हमारी कहानी", href: "/about" },
                    { label: "Blog", hi: "जर्नल", href: "/blog" },
                    { label: "Reviews", hi: "समीक्षाएँ", href: "/testimonials" },
                    { label: "FAQ", hi: "प्रश्न", href: "/faq" },
                    { label: "Contact", hi: "संपर्क", href: "/contact" },
                  ].map((l) => (
                    <a key={l.label} href={routeHref(l.href)} onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-2 py-2.5 rounded-lg hover:bg-[#f4efe6] text-[#2a2419] font-medium">
                      <span>{t(l.label, l.hi)}</span><ChevronRight className="h-4 w-4 text-[#7a6f5c]" />
                    </a>
                  ))}
                  <p className="px-2 mt-5 text-[11px] font-semibold tracking-widest text-[#7a6f5c] uppercase mb-2">Categories</p>
                  {categoryPages.slice(0, 8).map((c) => (
                    <a key={c.slug} href={routeHref(`/categories/${c.slug}`)} onClick={() => setMobileOpen(false)}
                      className="flex items-center gap-3 px-2 py-2.5 rounded-lg hover:bg-[#f4efe6]">
                      <span className="h-8 w-8 rounded-full bg-[#dce8d5] flex items-center justify-center text-base">{c.icon}</span>
                      <span className="text-sm text-[#2a2419]">{t(c.name, c.nameHi)}</span>
                    </a>
                  ))}
                  <p className="px-2 mt-5 text-[11px] font-semibold tracking-widest text-[#7a6f5c] uppercase mb-2">Account</p>
                  <button onClick={() => go("/account")} className="w-full flex items-center gap-2 px-2 py-2.5 rounded-lg hover:bg-[#f4efe6] text-[#2a2419]"><User className="h-4 w-4" /> {t("My Account", "मेरा खाता")}</button>
                  <button onClick={() => go("/track-order")} className="w-full flex items-center gap-2 px-2 py-2.5 rounded-lg hover:bg-[#f4efe6] text-[#2a2419]"><Truck className="h-4 w-4" /> {t("Track Order", "ऑर्डर ट्रैक")}</button>
                  <button onClick={() => go("/wishlist")} className="w-full flex items-center gap-2 px-2 py-2.5 rounded-lg hover:bg-[#f4efe6] text-[#2a2419]"><Heart className="h-4 w-4" /> {t("Wishlist", "इच्छा सूची")}</button>
                </div>
              </SheetContent>
            </Sheet>

            {/* Logo */}
            <a href={routeHref("/")} className="shrink-0"><BrandLogo /></a>

            {/* Desktop nav */}
            <NavigationMenu className="hidden lg:flex mx-2">
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle() + " bg-transparent hover:bg-transparent text-[#2a2419] font-medium text-[15px] h-auto py-2"}>
                    <a href={routeHref("/")}>{t("Home", "होम")}</a>
                  </NavigationMenuLink>
                </NavigationMenuItem>

                {/* Shop mega menu */}
                <NavigationMenuItem>
                  <NavigationMenuLink asChild className={navigationMenuTriggerStyle() + " bg-transparent hover:bg-transparent text-[#2a2419] font-medium text-[15px] h-auto py-2"}>
                    <a href={routeHref("/shop")}>{t("Shop", "खरीदें")}</a>
                  </NavigationMenuLink>
                  <NavigationMenuContent>
                    <div className="grid w-[760px] grid-cols-[1.4fr_1fr] gap-0 p-0 overflow-hidden rounded-2xl">
                      <div className="p-6">
                        <p className="text-[11px] font-semibold tracking-widest text-[#4c8c4a] uppercase mb-4">{t("Quick Links", "त्वरित लिंक")}</p>
                        <div className="grid grid-cols-2 gap-x-6 gap-y-1">
                          {[
                            { label: "All Products", hi: "सभी उत्पाद", href: "/shop" },
                            { label: "Best Sellers", hi: "बेस्टसेलर", href: "/categories/best-sellers" },
                            { label: "New Arrivals", hi: "नई आवक", href: "/categories/new-arrivals" },
                            { label: "Offers & Deals", hi: "ऑफर", href: "/categories/offers" },
                            { label: "Immunity", hi: "रोग प्रतिरोधक", href: "/categories/immunity" },
                            { label: "Daily Nutrition", hi: "दैनिक पोषण", href: "/categories/daily-nutrition" },
                          ].map((q) => (
                            <a key={q.label} href={routeHref(q.href)} className="group flex items-start gap-3 p-2 rounded-xl hover:bg-[#f4efe6] transition-colors">
                              <div className="h-10 w-10 rounded-xl bg-[#dce8d5] flex items-center justify-center shrink-0 group-hover:bg-[#4c8c4a] group-hover:text-white transition-colors">
                                <Sparkles className="h-5 w-5 text-[#4c8c4a] group-hover:text-white" />
                              </div>
                              <div><p className="font-semibold text-[#2a2419] text-sm">{t(q.label, q.hi)}</p></div>
                            </a>
                          ))}
                        </div>
                        <a href={routeHref("/shop")} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#4c8c4a] hover:gap-2 transition-all">
                          {t("View all products", "सभी उत्पाद देखें")} <ChevronRight className="h-4 w-4" />
                        </a>
                      </div>
                      <div className="bg-[#f4efe6] p-6 relative overflow-hidden">
                        <p className="text-[11px] font-semibold tracking-widest text-[#c8a44d] uppercase mb-2">{t("Featured", "विशेष")}</p>
                        <h4 className="font-serif text-xl text-[#2a2419] mb-2">Chyawanprash Immunity Gold</h4>
                        <p className="text-sm text-[#5a5142] mb-4">40+ herbs for all-round immunity & vitality.</p>
                        <div className="h-32 w-full rounded-2xl bg-[#dce8d5] overflow-hidden mb-4">
                          <img src="/images/products/p7.png" alt="Featured" className="h-full w-full object-cover" />
                        </div>
                        <a href={routeHref("/product/p7")} className="inline-flex items-center gap-1 text-sm font-semibold text-[#4c8c4a]">
                          {t("Shop now", "अभी खरीदें")} <ChevronRight className="h-4 w-4" />
                        </a>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {/* Categories mega menu */}
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent text-[#2a2419] hover:bg-transparent data-[state=open]:bg-transparent font-medium text-[15px] h-auto py-2">
                    {t("Categories", "श्रेणियाँ")}
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="w-[640px] p-6 rounded-2xl">
                      <p className="text-[11px] font-semibold tracking-widest text-[#4c8c4a] uppercase mb-4">{t("Shop by Category", "श्रेणी अनुसार खरीदें")}</p>
                      <div className="grid grid-cols-3 gap-x-4 gap-y-1">
                        {categoryPages.slice(0, 12).map((c) => (
                          <a key={c.slug} href={routeHref(`/categories/${c.slug}`)} className="group flex items-center gap-2.5 p-2 rounded-xl hover:bg-[#f4efe6] transition-colors">
                            <span className="text-lg">{c.icon}</span>
                            <div className="min-w-0">
                              <p className="font-semibold text-[#2a2419] text-sm truncate">{t(c.name, c.nameHi)}</p>
                              <p className="text-[11px] text-[#7a6f5c] truncate">{t(c.desc, c.descHi)}</p>
                            </div>
                          </a>
                        ))}
                      </div>
                      <a href={routeHref("/shop")} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#4c8c4a] hover:gap-2 transition-all">
                        {t("Browse all", "सभी देखें")} <ChevronRight className="h-4 w-4" />
                      </a>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                {[
                  { label: "Ingredients", hi: "सामग्री", href: "/ingredients" },
                  { label: "About", hi: "हमारी कहानी", href: "/about" },
                  { label: "Blog", hi: "जर्नल", href: "/blog" },
                  { label: "Reviews", hi: "समीक्षाएँ", href: "/testimonials" },
                  { label: "Contact", hi: "संपर्क", href: "/contact" },
                ].map((l) => (
                  <NavigationMenuItem key={l.label}>
                    <NavigationMenuLink asChild className={navigationMenuTriggerStyle() + " bg-transparent hover:bg-transparent text-[#2a2419] font-medium text-[15px] h-auto py-2"}>
                      <a href={routeHref(l.href)}>{t(l.label, l.hi)}</a>
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            {/* Right actions */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button onClick={() => setSearchOpen(true)} className="p-2.5 rounded-full hover:bg-[#f4efe6] text-[#2a2419] transition-colors" aria-label="Search">
                <Search className="h-[18px] w-[18px]" />
              </button>
              <a href={routeHref("/account")} className="hidden sm:flex p-2.5 rounded-full hover:bg-[#f4efe6] text-[#2a2419] transition-colors" aria-label="Account">
                <User className="h-[18px] w-[18px]" />
              </a>
              <a href={routeHref("/wishlist")} className="p-2.5 rounded-full hover:bg-[#f4efe6] text-[#2a2419] transition-colors relative" aria-label="Wishlist">
                <Heart className="h-[18px] w-[18px]" />
                <span className={cn("absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-[#e49b25] text-white text-[10px] font-bold flex items-center justify-center transition-opacity", wishN > 0 ? "opacity-100" : "opacity-0")}>{wishN}</span>
              </a>
              <a href={routeHref("/cart")} className="p-2.5 rounded-full hover:bg-[#f4efe6] text-[#2a2419] transition-colors relative" aria-label="Cart">
                <ShoppingBag className="h-[18px] w-[18px]" />
                <span className={cn("absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-[#4c8c4a] text-white text-[10px] font-bold flex items-center justify-center transition-opacity", cartN > 0 ? "opacity-100" : "opacity-0")}>{cartN}</span>
              </a>
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}
