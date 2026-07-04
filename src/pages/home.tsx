"use client";

import { Hero } from "@/components/site/hero";
import { TrustBadges, Categories } from "@/components/site/categories";
import { MarqueeStrip, FAQ, RecentlyViewed } from "@/components/site/faq";
import { ProductsSection } from "@/components/site/products-section";
import { Benefits, WhyChooseUs } from "@/components/site/benefits";
import { Testimonials } from "@/components/site/testimonials";
import { Ingredients, VideoSection, BlogPreview } from "@/components/site/ingredients";
import { InstagramGallery, Newsletter } from "@/components/site/footer";

/**
 * Home page — the original landing page composed from the existing site
 * sections. Order is preserved exactly as on the marketing page.
 */
export function HomePage() {
  return (
    <>
      <Hero />
      <TrustBadges />
      <Categories />
      <MarqueeStrip />
      <ProductsSection />
      <Benefits />
      <WhyChooseUs />
      <Testimonials />
      <Ingredients />
      <VideoSection />
      <BlogPreview />
      <FAQ />
      <RecentlyViewed />
      <InstagramGallery />
      <Newsletter />
    </>
  );
}
