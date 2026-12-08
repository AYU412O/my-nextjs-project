"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  Heart,
  MapPin,
  RefreshCw,
  Gift,
  Download,
  Settings,
  LogOut,
  Star,
  ShoppingBag,
  TrendingUp,
  Wallet,
  Award,
  Truck,
  Check,
  ChevronRight,
  Plus,
  Edit,
  Calendar,
  Sparkles,
  ShieldCheck,
  Clock,
  Phone,
} from "lucide-react";
import { PageHero } from "@/components/site/page-hero";
import { useStore } from "@/lib/store";
import { useMounted } from "@/lib/use-mounted";
import { routeHref } from "@/lib/router";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

type Tab =
  | "dashboard"
  | "orders"
  | "wishlist"
  | "addresses"
  | "subscriptions"
  | "rewards"
  | "downloads"
  | "settings";

const NAV: { id: Tab; label: string; labelHi: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "dashboard", label: "Dashboard", labelHi: "डैशबोर्ड", icon: LayoutDashboard },
  { id: "orders", label: "Orders", labelHi: "ऑर्डर", icon: Package },
  { id: "wishlist", label: "Wishlist", labelHi: "इच्छा सूची", icon: Heart },
  { id: "addresses", label: "Addresses", labelHi: "पते", icon: MapPin },
  { id: "subscriptions", label: "Subscriptions", labelHi: "सब्सक्रिप्शन", icon: RefreshCw },
  { id: "rewards", label: "Rewards", labelHi: "रिवॉर्ड्स", icon: Gift },
  { id: "downloads", label: "Downloads", labelHi: "डाउनलोड", icon: Download },
  { id: "settings", label: "Settings", labelHi: "सेटिंग्स", icon: Settings },
];

const STATS = [
  { label: "Orders", labelHi: "ऑर्डर", value: 12, icon: Package, color: "bg-[#4c8c4a]" },
  { label: "Subscriptions", labelHi: "सब्सक्रिप्शन", value: 2, icon: RefreshCw, color: "bg-[#e49b25]" },
  { label: "Wishlist", labelHi: "इच्छा सूची", value: 5, icon: Heart, color: "bg-[#c8a44d]" },
  { label: "Reward Points", labelHi: "रिवॉर्ड पॉइंट्स", value: 1240, icon: Award, color: "bg-[#2a3b28]" },
];

const RECENT_ORDERS = [
  { id: "AMR-2025-3421", date: "12 Aug 2025", items: 3, total: 1847, status: "Out for Delivery", statusHi: "डिलीवरी के लिए रवाना", tone: "amber" },
  { id: "AMR-2025-3198", date: "28 Jul 2025", items: 2, total: 1248, status: "Delivered", statusHi: "डिलीवर हुआ", tone: "green" },
  { id: "AMR-2025-2876", date: "15 Jul 2025", items: 1, total: 699, status: "Delivered", statusHi: "डिलीवर हुआ", tone: "green" },
  { id: "AMR-2025-2541", date: "02 Jul 2025", items: 4, total: 2396, status: "Delivered", statusHi: "डिलीवर हुआ", tone: "green" },
];

const ADDRESSES = [
  {
    id: 1,
    label: "Home",
    labelHi: "घर",
    name: "Anjali Sharma",
    line: "Flat 12B, Green Residency, MG Road",
    city: "Mumbai, Maharashtra 400001",
    phone: "+91 98765 43210",
    isDefault: true,
  },
  {
    id: 2,
    label: "Office",
    labelHi: "ऑफ़िस",
    name: "Anjali Sharma",
    line: "WeWork, 5th Floor, BKC Tower B",
    city: "Mumbai, Maharashtra 400051",
    phone: "+91 98765 43210",
    isDefault: false,
  },
];

const SUBSCRIPTIONS = [
  {
    id: 1,
    name: "Ashwagandha Root Extract",
    nameHi: "अश्वगंधा रूट एक्सट्रैक्ट",
    freq: "Monthly",
    freqHi: "मासिक",
    nextDate: "15 Sep 2025",
    price: 699,
    image: "/images/products/p1.png",
    active: true,
  },
  {
    id: 2,
    name: "Turmeric Curcumin Gold",
    nameHi: "हल्दी करक्यूमिन गोल्ड",
    freq: "Bi-monthly",
    freqHi: "द्वि-मासिक",
    nextDate: "22 Sep 2025",
    price: 549,
    image: "/images/products/p2.png",
    active: true,
  },
];

const REWARD_WAYS = [
  { label: "Place an order", labelHi: "ऑर्डर दें", points: "10 pts per ₹100", icon: ShoppingBag },
  { label: "Write a review", labelHi: "समीक्षा लिखें", points: "50 pts each", icon: Star },
  { label: "Refer a friend", labelHi: "दोस्त को रेफर करें", points: "500 pts each", icon: Gift },
  { label: "Complete profile", labelHi: "प्रोफ़ाइल पूरी करें", points: "100 pts", icon: ShieldCheck },
];

export function AccountPage() {
  const mounted = useMounted();
  const { language, wishlist } = useStore();
  const t = (en: string, hi: string) => (language === "hi" ? hi : en);

  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [profile, setProfile] = useState({
    name: "Anjali Sharma",
    email: "anjali.sharma@example.com",
    phone: "+91 98765 43210",
    dob: "1992-06-15",
    gender: "Female",
  });

  const handleLogout = () => {
    toast.success(t("Logged out successfully", "सफलतापूर्वक लॉग आउट हुआ"));
    setTimeout(() => {
      window.location.hash = "#/";
    }, 800);
  };

  return (
    <>
      <PageHero
        hindi="मेरा खाता"
        title="My Account"
        subtitle={t(
          "Manage your orders, subscriptions, addresses and rewards.",
          "अपने ऑर्डर, सब्सक्रिप्शन, पते और रिवॉर्ड्स प्रबंधित करें।"
        )}
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="lg:sticky lg:top-6 space-y-4">
              {/* Profile card */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="rounded-3xl border border-[#ece5d8] bg-white p-5"
              >
                <div className="flex items-center gap-3">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#4c8c4a] to-[#6faf52] text-white flex items-center justify-center font-serif text-xl font-bold shadow-soft">
                    AS
                  </div>
                  <div className="min-w-0">
                    <p className="font-serif text-lg text-[#2a2419] truncate">
                      {t("Anjali Sharma", "अंजली शर्मा")}
                    </p>
                    <p className="text-xs text-[#7a6f5c] flex items-center gap-1">
                      <Award className="h-3 w-3 text-[#c8a44d]" />
                      {t("Gold Member", "गोल्ड सदस्य")}
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-[#ece5d8] flex items-center justify-between text-xs">
                  <span className="text-[#7a6f5c]">{t("Member since", "सदस्यता से")}</span>
                  <span className="font-semibold text-[#2a2419]">2024</span>
                </div>
              </motion.div>

              {/* Nav */}
              <nav className="rounded-3xl border border-[#ece5d8] bg-white p-2 overflow-hidden">
                {NAV.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id)}
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-colors text-left",
                        active
                          ? "bg-[#dce8d5] text-[#2a3b28] font-semibold"
                          : "text-[#5a5142] hover:bg-[#f4efe6]"
                      )}
                    >
                      <Icon className={cn("h-4 w-4", active ? "text-[#4c8c4a]" : "text-[#7a6f5c]")} />
                      <span className="flex-1 text-sm">{t(item.label, item.labelHi)}</span>
                      {item.id === "wishlist" && mounted && wishlist.length > 0 && (
                        <span className="text-[10px] font-bold bg-[#e49b25] text-white rounded-full px-1.5 py-0.5">
                          {wishlist.length}
                        </span>
                      )}
                      {active && <ChevronRight className="h-3.5 w-3.5" />}
                    </button>
                  );
                })}
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-[#c0392b] hover:bg-[#c0392b]/8 transition-colors text-left mt-1 border-t border-[#ece5d8] pt-3"
                >
                  <LogOut className="h-4 w-4" />
                  <span className="flex-1 text-sm font-semibold">{t("Logout", "लॉगआउट")}</span>
                </button>
              </nav>
            </div>
          </aside>

          {/* Content */}
          <div className="lg:col-span-3">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              {activeTab === "dashboard" && (
                <DashboardTab t={t} language={language} setTab={setActiveTab} mounted={mounted} />
              )}
              {activeTab === "orders" && <OrdersTab t={t} />}
              {activeTab === "wishlist" && (
                <div className="rounded-3xl border border-[#ece5d8] bg-white p-8 text-center">
                  <Heart className="h-10 w-10 text-[#c9bfa8] mx-auto mb-3" />
                  <h3 className="font-serif text-xl text-[#2a2419] mb-1">
                    {t("View Your Wishlist", "अपनी इच्छा सूची देखें")}
                  </h3>
                  <p className="text-sm text-[#7a6f5c] mb-5">
                    {t(
                      "Manage all your saved products in one place.",
                      "अपने सभी सहेजे उत्पाद एक जगह प्रबंधित करें।"
                    )}
                  </p>
                  <a
                    href={routeHref("/wishlist")}
                    className="inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] text-white px-6 py-3 font-semibold hover:bg-[#3a6b38] transition-colors shadow-soft"
                  >
                    <Heart className="h-4 w-4" />
                    {t("Go to Wishlist", "इच्छा सूची पर जाएँ")}
                  </a>
                </div>
              )}
              {activeTab === "addresses" && <AddressesTab t={t} />}
              {activeTab === "subscriptions" && <SubscriptionsTab t={t} />}
              {activeTab === "rewards" && <RewardsTab t={t} />}
              {activeTab === "downloads" && (
                <div className="rounded-3xl border border-[#ece5d8] bg-white p-10 text-center">
                  <Download className="h-10 w-10 text-[#c9bfa8] mx-auto mb-3" />
                  <h3 className="font-serif text-xl text-[#2a2419] mb-1">
                    {t("No Downloads Yet", "अभी तक कोई डाउनलोड नहीं")}
                  </h3>
                  <p className="text-sm text-[#7a6f5c] max-w-md mx-auto">
                    {t(
                      "Your purchased digital guides and e-books will appear here for download.",
                      "आपके खरीदे गए डिजिटल गाइड और ई-बुक डाउनलोड के लिए यहाँ दिखाई देंगे।"
                    )}
                  </p>
                </div>
              )}
              {activeTab === "settings" && (
                <SettingsTab t={t} profile={profile} setProfile={setProfile} />
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ---------- Dashboard ---------- */
function DashboardTab({
  t,
  language,
  setTab,
  mounted,
}: {
  t: (en: string, hi: string) => string;
  language: "en" | "hi";
  setTab: (t: Tab) => void;
  mounted: boolean;
}) {
  const hi = language === "hi";
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-[#ece5d8] bg-gradient-to-br from-[#4c8c4a] to-[#2a3b28] text-white p-6 sm:p-8 relative overflow-hidden"
      >
        <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <p className="text-sm text-white/80">
            {hi ? "वापसी पर स्वागत है," : "Welcome back,"}
          </p>
          <h2 className="font-serif text-3xl mt-1">
            {hi ? "अंजलि शर्मा 👋" : "Anjali Sharma 👋"}
          </h2>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1.5">
              <Award className="h-4 w-4 text-[#e49b25]" />
              <span className="text-xs font-semibold">
                {hi ? "1,240 अंक • गोल्ड सदस्य" : "1,240 points • Gold member"}
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1.5">
              <Calendar className="h-4 w-4" />
              <span className="text-xs font-semibold">
                {hi ? "2024 से सदस्य" : "Member since 2024"}
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {STATS.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.button
              key={s.label}
              onClick={() => {
                if (s.label === "Orders") setTab("orders");
                if (s.label === "Subscriptions") setTab("subscriptions");
                if (s.label === "Wishlist") setTab("wishlist");
                if (s.label === "Reward Points") setTab("rewards");
              }}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="rounded-3xl border border-[#ece5d8] bg-white p-4 sm:p-5 text-left hover:shadow-soft transition-shadow group"
            >
              <div className={cn("h-10 w-10 rounded-2xl flex items-center justify-center mb-3", s.color)}>
                <Icon className="h-5 w-5 text-white" />
              </div>
              <p className="font-serif text-2xl sm:text-3xl font-bold text-[#2a2419]">
                {mounted ? s.value.toLocaleString() : 0}
              </p>
              <p className="text-xs text-[#7a6f5c] mt-0.5">{t(s.label, s.labelHi)}</p>
            </motion.button>
          );
        })}
      </div>

      {/* Recent orders */}
      <div className="rounded-3xl border border-[#ece5d8] bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-serif text-xl text-[#2a2419]">
            {t("Recent Orders", "हाल के ऑर्डर")}
          </h3>
          <button
            onClick={() => setTab("orders")}
            className="text-sm font-semibold text-[#4c8c4a] hover:underline"
          >
            {t("View all", "सभी देखें")}
          </button>
        </div>
        {/* Desktop table */}
        <div className="hidden sm:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs text-[#7a6f5c] uppercase tracking-wide border-b border-[#ece5d8]">
                <th className="pb-2 font-medium">{t("Order ID", "ऑर्डर आईडी")}</th>
                <th className="pb-2 font-medium">{t("Date", "तारीख")}</th>
                <th className="pb-2 font-medium">{t("Items", "वस्तुएँ")}</th>
                <th className="pb-2 font-medium">{t("Total", "कुल")}</th>
                <th className="pb-2 font-medium">{t("Status", "स्थिति")}</th>
              </tr>
            </thead>
            <tbody>
              {RECENT_ORDERS.map((o) => (
                <tr key={o.id} className="border-b border-[#f4efe6] last:border-0">
                  <td className="py-3 font-semibold text-[#2a2419]">#{o.id}</td>
                  <td className="py-3 text-[#5a5142]">{o.date}</td>
                  <td className="py-3 text-[#5a5142]">{o.items}</td>
                  <td className="py-3 font-semibold text-[#2a2419]">₹{o.total.toLocaleString()}</td>
                  <td className="py-3">
                    <StatusBadge tone={o.tone as "amber" | "green"}>{t(o.status, o.statusHi)}</StatusBadge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Mobile cards */}
        <div className="sm:hidden space-y-3">
          {RECENT_ORDERS.map((o) => (
            <div key={o.id} className="rounded-2xl border border-[#f4efe6] p-3">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-[#2a2419] text-sm">#{o.id}</p>
                <StatusBadge tone={o.tone as "amber" | "green"}>{t(o.status, o.statusHi)}</StatusBadge>
              </div>
              <div className="mt-1.5 flex justify-between text-xs text-[#7a6f5c]">
                <span>{o.date}</span>
                <span>
                  {o.items} {t("items", "वस्तुएँ")} • ₹{o.total.toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {[
          { label: t("Track Order", "ऑर्डर ट्रैक करें"), href: routeHref("/track-order"), icon: Truck },
          { label: t("Shop Now", "अभी खरीदें"), href: routeHref("/shop"), icon: ShoppingBag },
          { label: t("My Wishlist", "मेरी इच्छा सूची"), href: routeHref("/wishlist"), icon: Heart },
          { label: t("Contact Us", "संपर्क करें"), href: routeHref("/contact"), icon: Sparkles },
        ].map((a, i) => {
          const Icon = a.icon;
          return (
            <motion.a
              key={i}
              href={a.href}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group flex flex-col items-start gap-2 rounded-3xl border border-[#ece5d8] bg-white p-4 hover:shadow-soft transition-shadow"
            >
              <div className="h-10 w-10 rounded-2xl bg-[#dce8d5] flex items-center justify-center group-hover:bg-[#4c8c4a] transition-colors">
                <Icon className="h-5 w-5 text-[#4c8c4a] group-hover:text-white transition-colors" />
              </div>
              <p className="text-sm font-semibold text-[#2a2419]">{a.label}</p>
              <ChevronRight className="h-3.5 w-3.5 text-[#7a6f5c] group-hover:translate-x-1 transition-transform" />
            </motion.a>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Orders ---------- */
function OrdersTab({ t }: { t: (en: string, hi: string) => string }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl text-[#2a2419]">{t("Order History", "ऑर्डर इतिहास")}</h2>
        <p className="text-sm text-[#7a6f5c] mt-1">
          {t(
            "View and track all your past orders.",
            "अपने सभी पिछले ऑर्डर देखें और ट्रैक करें।"
          )}
        </p>
      </div>
      <div className="space-y-3">
        {RECENT_ORDERS.map((o, i) => (
          <motion.div
            key={o.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="rounded-3xl border border-[#ece5d8] bg-white p-5 hover:shadow-soft transition-shadow"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-serif text-lg font-bold text-[#2a2419]">#{o.id}</p>
                <p className="text-xs text-[#7a6f5c] flex items-center gap-1.5 mt-1">
                  <Calendar className="h-3 w-3" />
                  {o.date}
                </p>
              </div>
              <StatusBadge tone={o.tone as "amber" | "green"}>{t(o.status, o.statusHi)}</StatusBadge>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#f4efe6]">
              <div className="flex items-center gap-2 text-sm text-[#5a5142]">
                <Package className="h-4 w-4 text-[#4c8c4a]" />
                <span>
                  {o.items} {t("items", "वस्तुएँ")}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-serif text-lg font-bold text-[#2a2419]">
                  ₹{o.total.toLocaleString()}
                </span>
                <a
                  href={routeHref("/track-order")}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4c8c4a] hover:underline"
                >
                  <Truck className="h-3.5 w-3.5" />
                  {t("Track", "ट्रैक करें")}
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Addresses ---------- */
function AddressesTab({ t }: { t: (en: string, hi: string) => string }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl text-[#2a2419]">{t("Saved Addresses", "सहेजे गए पते")}</h2>
          <p className="text-sm text-[#7a6f5c] mt-1">
            {t("Manage your delivery addresses.", "अपने डिलीवरी पते प्रबंधित करें।")}
          </p>
        </div>
        <button
          onClick={() => toast(t("Add address form coming soon", "पता जोड़ने का फ़ॉर्म जल्द आ रहा है"))}
          className="inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] text-white px-5 py-2.5 text-sm font-semibold hover:bg-[#3a6b38] transition-colors shadow-soft"
        >
          <Plus className="h-4 w-4" />
          {t("Add New", "नया जोड़ें")}
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {ADDRESSES.map((a, i) => (
          <motion.div
            key={a.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="rounded-3xl border border-[#ece5d8] bg-white p-5 relative"
          >
            {a.isDefault && (
              <span className="absolute top-3 right-3 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide text-[#4c8c4a] bg-[#dce8d5] rounded-full px-2 py-0.5">
                <Check className="h-2.5 w-2.5" />
                {t("Default", "डिफ़ॉल्ट")}
              </span>
            )}
            <div className="flex items-center gap-2 mb-3">
              <div className="h-9 w-9 rounded-2xl bg-[#dce8d5] flex items-center justify-center">
                <MapPin className="h-4 w-4 text-[#4c8c4a]" />
              </div>
              <p className="font-semibold text-[#2a2419]">{t(a.label, a.labelHi)}</p>
            </div>
            <p className="font-medium text-[#2a2419] text-sm">{a.name}</p>
            <p className="text-sm text-[#5a5142] mt-1 leading-relaxed">
              {a.line}
              <br />
              {a.city}
            </p>
            <p className="text-xs text-[#7a6f5c] mt-2 flex items-center gap-1">
              <Phone className="h-3 w-3" />
              {a.phone}
            </p>
            <div className="mt-4 pt-4 border-t border-[#f4efe6] flex gap-3">
              <button
                onClick={() => toast(t("Edit address", "पता संपादित करें"))}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4c8c4a] hover:underline"
              >
                <Edit className="h-3.5 w-3.5" />
                {t("Edit", "संपादित करें")}
              </button>
              {!a.isDefault && (
                <button
                  onClick={() => toast.success(t("Set as default", "डिफ़ॉल्ट सेट किया गया"))}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7a6f5c] hover:text-[#4c8c4a]"
                >
                  <Check className="h-3.5 w-3.5" />
                  {t("Set Default", "डिफ़ॉल्ट बनाएँ")}
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Subscriptions ---------- */
function SubscriptionsTab({ t }: { t: (en: string, hi: string) => string }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl text-[#2a2419]">{t("Active Subscriptions", "सक्रिय सब्सक्रिप्शन")}</h2>
        <p className="text-sm text-[#7a6f5c] mt-1">
          {t(
            "Never run out of your daily essentials.",
            "अपनी दैनिक ज़रूरी वस्तुओं की कमी कभी न हो।"
          )}
        </p>
      </div>
      <div className="space-y-3">
        {SUBSCRIPTIONS.map((s, i) => (
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="rounded-3xl border border-[#ece5d8] bg-white p-5 flex flex-col sm:flex-row gap-4 items-start sm:items-center"
          >
            <div className="h-20 w-20 rounded-2xl bg-[#f4efe6] overflow-hidden shrink-0">
              <img
                src={s.image}
                alt={s.name}
                className="h-full w-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src =
                    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'%3E%3Crect fill='%23f4efe6' width='80' height='80'/%3E%3C/svg%3E";
                }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-serif text-lg text-[#2a2419] line-clamp-1">
                    {t(s.name, s.nameHi)}
                  </h3>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#e49b25] bg-[#e49b25]/10 rounded-full px-2 py-0.5">
                      <RefreshCw className="h-3 w-3" />
                      {t(s.freq, s.freqHi)}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#4c8c4a] bg-[#dce8d5] rounded-full px-2 py-0.5">
                      <Check className="h-3 w-3" />
                      {t("Active", "सक्रिय")}
                    </span>
                  </div>
                </div>
                <p className="font-serif font-bold text-[#2a2419]">₹{s.price}</p>
              </div>
              <div className="mt-3 flex items-center justify-between flex-wrap gap-2">
                <p className="text-xs text-[#7a6f5c] flex items-center gap-1.5">
                  <Calendar className="h-3 w-3" />
                  {t("Next delivery:", "अगली डिलीवरी:")}{" "}
                  <span className="font-semibold text-[#2a2419]">{s.nextDate}</span>
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => toast(t("Subscription paused", "सब्सक्रिप्शन रोकी गई"))}
                    className="text-xs font-semibold text-[#7a6f5c] hover:text-[#2a2419] px-3 py-1.5 rounded-full hover:bg-[#f4efe6]"
                  >
                    {t("Pause", "रोकें")}
                  </button>
                  <button
                    onClick={() => toast.success(t("Subscription cancelled", "सब्सक्रिप्शन रद्द की गई"))}
                    className="text-xs font-semibold text-[#c0392b] px-3 py-1.5 rounded-full hover:bg-[#c0392b]/8"
                  >
                    {t("Cancel", "रद्द करें")}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Rewards ---------- */
function RewardsTab({ t }: { t: (en: string, hi: string) => string }) {
  return (
    <div className="space-y-6">
      {/* Points banner */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="rounded-3xl border border-[#ece5d8] bg-gradient-to-br from-[#fff8f0] to-[#fffdf8] p-6 sm:p-8 relative overflow-hidden"
      >
        <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-[#e49b25]/20 blur-3xl" />
        <div className="relative flex items-center gap-5">
          <div className="h-16 w-16 rounded-3xl bg-gradient-to-br from-[#e49b25] to-[#c8a44d] flex items-center justify-center shadow-soft">
            <Award className="h-8 w-8 text-white" />
          </div>
          <div>
            <p className="text-sm text-[#7a6f5c]">{t("Your reward points", "आपके रिवॉर्ड पॉइंट्स")}</p>
            <p className="font-serif text-4xl font-bold text-[#2a2419]">1,240</p>
            <p className="text-xs text-[#4c8c4a] mt-1 font-semibold">
              {t("= ₹124 redeemable", "= ₹124 रिडीम करने योग्य")}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Tier */}
      <div className="rounded-3xl border border-[#ece5d8] bg-white p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-[#4c8c4a]" />
            <span className="font-semibold text-[#2a2419] text-sm">
              {t("Gold Tier", "गोल्ड टियर")}
            </span>
          </div>
          <span className="text-xs text-[#7a6f5c]">
            {t("760 pts to Platinum", "प्लैटिनम तक 760 अंक")}
          </span>
        </div>
        <div className="h-2.5 rounded-full bg-[#f4efe6] overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#c8a44d] to-[#e49b25] rounded-full"
            style={{ width: "62%" }}
          />
        </div>
        <div className="mt-2 flex justify-between text-[10px] font-semibold uppercase tracking-wide text-[#7a6f5c]">
          <span>{t("Silver", "सिल्वर")}</span>
          <span className="text-[#c8a44d]">{t("Gold", "गोल्ड")}</span>
          <span>{t("Platinum", "प्लैटिनम")}</span>
        </div>
      </div>

      {/* Earn ways */}
      <div>
        <h3 className="font-serif text-xl text-[#2a2419] mb-4">
          {t("Ways to Earn", "कमाने के तरीके")}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {REWARD_WAYS.map((w, i) => {
            const Icon = w.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="flex items-center gap-3 rounded-3xl border border-[#ece5d8] bg-white p-4"
              >
                <div className="h-10 w-10 rounded-2xl bg-[#dce8d5] flex items-center justify-center shrink-0">
                  <Icon className="h-5 w-5 text-[#4c8c4a]" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[#2a2419] text-sm">{t(w.label, w.labelHi)}</p>
                  <p className="text-xs text-[#7a6f5c]">{w.points}</p>
                </div>
                <Wallet className="h-4 w-4 text-[#c8a44d]" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------- Settings ---------- */
function SettingsTab({
  t,
  profile,
  setProfile,
}: {
  t: (en: string, hi: string) => string;
  profile: { name: string; email: string; phone: string; dob: string; gender: string };
  setProfile: React.Dispatch<React.SetStateAction<{ name: string; email: string; phone: string; dob: string; gender: string }>>;
}) {
  const handleSave = () => {
    toast.success(t("Profile updated successfully", "प्रोफ़ाइल सफलतापूर्वक अपडेट हुई"));
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-serif text-2xl text-[#2a2419]">{t("Account Settings", "खाता सेटिंग्स")}</h2>
        <p className="text-sm text-[#7a6f5c] mt-1">
          {t("Update your personal information.", "अपनी व्यक्तिगत जानकारी अपडेट करें।")}
        </p>
      </div>
      <div className="rounded-3xl border border-[#ece5d8] bg-white p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-4 pb-5 border-b border-[#ece5d8]">
          <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-[#4c8c4a] to-[#6faf52] text-white flex items-center justify-center font-serif text-xl font-bold shadow-soft">
            AS
          </div>
          <div>
            <p className="font-serif text-lg text-[#2a2419]">{profile.name}</p>
            <p className="text-xs text-[#7a6f5c]">{profile.email}</p>
            <button
              onClick={() => toast(t("Photo upload coming soon", "फ़ोटो अपलोड जल्द आ रहा है"))}
              className="mt-1 text-xs font-semibold text-[#4c8c4a] hover:underline"
            >
              {t("Change photo", "फ़ोटो बदलें")}
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <SettingField
            label={t("Full Name", "पूरा नाम")}
            value={profile.name}
            onChange={(v) => setProfile({ ...profile, name: v })}
          />
          <SettingField
            label={t("Email Address", "ईमेल पता")}
            value={profile.email}
            onChange={(v) => setProfile({ ...profile, email: v })}
            type="email"
          />
          <SettingField
            label={t("Phone Number", "फ़ोन नंबर")}
            value={profile.phone}
            onChange={(v) => setProfile({ ...profile, phone: v })}
            type="tel"
          />
          <SettingField
            label={t("Date of Birth", "जन्म तिथि")}
            value={profile.dob}
            onChange={(v) => setProfile({ ...profile, dob: v })}
            type="date"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#2a2419] mb-1.5">
            {t("Gender", "लिंग")}
          </label>
          <div className="flex gap-2">
            {["Female", "Male", "Other"].map((g) => (
              <button
                key={g}
                onClick={() => setProfile({ ...profile, gender: g })}
                className={cn(
                  "px-4 py-2 rounded-full text-sm font-semibold transition-colors",
                  profile.gender === g
                    ? "bg-[#4c8c4a] text-white"
                    : "bg-[#f4efe6] text-[#5a5142] hover:bg-[#ece5d8]"
                )}
              >
                {t(g, g === "Female" ? "महिला" : g === "Male" ? "पुरुष" : "अन्य")}
              </button>
            ))}
          </div>
        </div>

        {/* Notifications */}
        <div className="pt-5 border-t border-[#ece5d8] space-y-3">
          <h4 className="font-serif text-base text-[#2a2419]">
            {t("Notifications", "सूचनाएँ")}
          </h4>
          {[
            { label: t("Order updates", "ऑर्डर अपडेट"), on: true },
            { label: t("Promotions & offers", "प्रोमो और ऑफ़र"), on: true },
            { label: t("Subscription reminders", "सब्सक्रिप्शन रिमाइंडर"), on: false },
          ].map((n, i) => (
            <ToggleRow key={i} label={n.label} defaultOn={n.on} />
          ))}
        </div>

        <div className="pt-5 border-t border-[#ece5d8] flex justify-end gap-3">
          <button
            onClick={() => toast(t("Changes discarded", "बदलाव छोड़ दिए गए"))}
            className="rounded-full bg-white border border-[#ece5d8] text-[#2a2419] px-6 py-2.5 text-sm font-semibold hover:border-[#4c8c4a] transition-colors"
          >
            {t("Cancel", "रद्द करें")}
          </button>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-full bg-[#4c8c4a] text-white px-6 py-2.5 text-sm font-semibold hover:bg-[#3a6b38] transition-colors shadow-soft"
          >
            <Check className="h-4 w-4" />
            {t("Save Changes", "बदलाव सहेजें")}
          </button>
        </div>
      </div>
    </div>
  );
}

function SettingField({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-[#2a2419] mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-2xl border border-[#ece5d8] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#4c8c4a] focus:ring-2 focus:ring-[#4c8c4a]/10 transition-all"
      />
    </div>
  );
}

function ToggleRow({ label, defaultOn }: { label: string; defaultOn: boolean }) {
  const [on, setOn] = useState(defaultOn);
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-sm text-[#5a5142]">{label}</span>
      <button
        onClick={() => setOn(!on)}
        className={cn(
          "h-6 w-11 rounded-full p-0.5 transition-colors",
          on ? "bg-[#4c8c4a]" : "bg-[#ece5d8]"
        )}
        aria-label="Toggle"
      >
        <div
          className={cn(
            "h-5 w-5 rounded-full bg-white shadow transition-transform",
            on ? "translate-x-5" : "translate-x-0"
          )}
        />
      </button>
    </div>
  );
}

function StatusBadge({
  tone,
  children,
}: {
  tone: "amber" | "green";
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide",
        tone === "amber"
          ? "bg-[#e49b25]/12 text-[#e49b25]"
          : "bg-[#4c8c4a]/12 text-[#4c8c4a]"
      )}
    >
      {tone === "amber" ? (
        <Clock className="h-2.5 w-2.5" />
      ) : (
        <Check className="h-2.5 w-2.5" />
      )}
      {children}
    </span>
  );
}
