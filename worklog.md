---
Task ID: 1
Agent: Z.ai Code (main)
Task: Build a premium, world-class e-commerce website theme for Amrutang Ayurved (अमृतांग आयुर्वेद) — Ayurvedic nutraceutical brand. Bright, calming, organic design with bilingual (Hindi+English) typography, full e-commerce features, and premium UX.

Work Log:
- Set up design system: Playfair Display (serif headings) + Inter (body) + Tiro Devanagari Hindi (Hindi) fonts in layout.tsx; Ayurvedic color palette (herbal green #4c8c4a, saffron #e49b25, gold #c8a44d, cream #fff8f0, sage #dce8d5) in globals.css with custom utilities (glass, blobs, sacred geometry, marquee, float animations, gradient text).
- Generated 17 premium brand images via z-ai image CLI: hero, 8 products, 4 ingredients (ashwagandha/turmeric/tulsi/brahmi), 3 blog, 1 lifestyle.
- Built product data (8 products with bilingual names, benefits, ingredients, pricing, stock) + Zustand store with persist (cart, wishlist, recently viewed, language).
- Built premium sticky Header: rotating announcement bar, mega menu (Shop All), nav links, language (EN/Hindi) + currency switchers, search/wishlist/cart with live badges, mobile sheet menu.
- Built Hero: bilingual headline, floating product/rating cards, stats, organic blob imagery, wave divider.
- Built TrustBadges strip + Categories (6 wellness goals with imagery).
- Built MarqueeStrip + ProductsSection (tabs: All/BestSellers/New/Trending, category filters, sort select, 4-col grid with ProductCard).
- Built ProductCard: badges, discount %, wishlist heart, hover Add+QuickView, low-stock alerts, ratings, subscribe tag.
- Built Benefits (6 Ayurvedic benefits) + WhyChooseUs (animated counters via framer-motion, dark herbal section, 4 feature cards).
- Built Testimonials slider (doctor + customer, verified badges, rating summary).
- Built Ingredients grid + VideoSection (play button) + BlogPreview (3 articles).
- Built FAQ accordion + RecentlyViewed strip.
- Built InstagramGallery + Newsletter (10% off, email capture with toast) + comprehensive Footer (trust row, 4 link columns, contact, payment methods, sticky-bottom via flex).
- Built CartDrawer: free-shipping progress, gift wrap, coupon (AMRUT10 = 10% off), GST 5%, shipping logic, secure checkout.
- Built QuickView modal: gallery, ratings, subscription toggle (save 15%), qty, tabs (benefits/ingredients/usage), trust badges.
- Built SearchOverlay: predictive search, trending searches, voice search, popular products.
- Built FloatingButtons: WhatsApp (pulse animation), floating search, scroll-to-top.
- Fixed ESLint errors (setState-in-effect via keyed inner component pattern), removed unused eslint-disable directives, added aria-describedby for dialog accessibility.

Stage Summary:
- Lint: clean (0 errors, 0 warnings). Dev server compiles without errors.
- Agent Browser verification (desktop 1440px + mobile 390px): all sections render with images; cart add→drawer→coupon→totals verified (₹699 -₹70 discount +₹79 ship +₹31 GST = ₹739); quick view tabs + subscription pricing verified; predictive search verified; EN↔Hindi language switch verified across site; Best Sellers filter verified; mobile hamburger menu verified; cart persistence across reload verified; no console errors / no hydration warnings.
- Deliverables: complete premium single-page e-commerce experience at `/` route with all requested sections, bilingual content, Ayurvedic design language (no dark theme, no lotus), interactive commerce features, and responsive layout with sticky footer.
