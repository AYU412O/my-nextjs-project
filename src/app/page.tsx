import { Header } from "@/components/site/header";
import { Hero } from "@/components/site/hero";
import { TrustBadges, Categories } from "@/components/site/categories";
import { ProductsSection } from "@/components/site/products-section";
import { Benefits, WhyChooseUs } from "@/components/site/benefits";
import { Testimonials } from "@/components/site/testimonials";
import { Ingredients, VideoSection, BlogPreview } from "@/components/site/ingredients";
import { InstagramGallery, Newsletter, Footer } from "@/components/site/footer";
import { MarqueeStrip, FAQ, RecentlyViewed } from "@/components/site/faq";
import { CartDrawer } from "@/components/site/cart-drawer";
import { QuickView } from "@/components/site/quick-view";
import { SearchOverlay, FloatingButtons } from "@/components/site/search";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[#fffdf8]">
      <Header />
      <main className="flex-1">
        <Hero />
        <TrustBadges />
        <Categories />
        <MarqueeStrip />
        <ProductsSection />
        <Benefits />
        <WhyChooseUs />
        <Ingredients />
        <VideoSection />
        <Testimonials />
        <BlogPreview />
        <FAQ />
        <InstagramGallery />
        <Newsletter />
        <RecentlyViewed />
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
