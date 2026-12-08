"use client";

import { useHashRoute } from "@/lib/router";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { CartDrawer } from "@/components/site/cart-drawer";
import { QuickView } from "@/components/site/quick-view";
import { SearchOverlay, FloatingButtons } from "@/components/site/search";
import { HomePage } from "@/components/pages/home";
import { AboutPage } from "@/components/pages/about";
import { ShopPage } from "@/components/pages/shop";
import { CategoryPage } from "@/components/pages/category";
import { ProductDetailPage } from "@/components/pages/product-detail";
import { IngredientsHubPage } from "@/components/pages/ingredients-hub";
import { IngredientDetailPage } from "@/components/pages/ingredient-detail";
import { BlogPage } from "@/components/pages/blog";
import { ContactPage } from "@/components/pages/contact";
import { TestimonialsPage } from "@/components/pages/testimonials";
import { FAQPage } from "@/components/pages/faq-page";
import { CartPage } from "@/components/pages/cart";
import { CheckoutPage } from "@/components/pages/checkout";
import { WishlistPage } from "@/components/pages/wishlist";
import { TrackOrderPage } from "@/components/pages/track-order";
import { AccountPage } from "@/components/pages/account";
import { PolicyPage } from "@/components/pages/policy";

export default function Home() {
  const [route] = useHashRoute();

  const renderPage = () => {
    switch (route.name) {
      case "home": return <HomePage />;
      case "about": return <AboutPage />;
      case "shop": return <ShopPage />;
      case "category": return <CategoryPage slug={route.slug} />;
      case "product": return <ProductDetailPage id={route.id} />;
      case "ingredients": return <IngredientsHubPage />;
      case "ingredient": return <IngredientDetailPage slug={route.slug} />;
      case "blog": return <BlogPage />;
      case "testimonials": return <TestimonialsPage />;
      case "faq": return <FAQPage />;
      case "contact": return <ContactPage />;
      case "cart": return <CartPage />;
      case "checkout": return <CheckoutPage />;
      case "wishlist": return <WishlistPage />;
      case "track-order": return <TrackOrderPage />;
      case "account": return <AccountPage />;
      case "policy": return <PolicyPage slug={route.slug} />;
      default: return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#fffdf8]">
      <Header />
      <main className="flex-1 relative z-[2]">
        {renderPage()}
      </main>
      <Footer />
      {/* Overlays */}
      <CartDrawer />
      <QuickView />
      <SearchOverlay />
      <FloatingButtons />
    </div>
  );
}


