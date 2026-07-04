// Data for the expanded multi-page website.

export type CategoryPage = {
  slug: string;
  name: string;
  nameHi: string;
  desc: string;
  descHi: string;
  icon: string;
  image: string;
  longDesc: string;
};

export const categoryPages: CategoryPage[] = [
  { slug: "ayurvedic-juices", name: "Ayurvedic Juices", nameHi: "आयुर्वेदिक जूस", desc: "Pure herbal juices for daily wellness", descHi: "दैनिक स्वास्थ्य के लिए शुद्ध जूस", icon: "🥤", image: "/images/blog-2.png", longDesc: "Cold-pressed Ayurvedic juices from fresh herbs — wheatgrass, amla, aloe vera, giloy. Concentrated nutrition in every sip, traditionally processed to retain potency." },
  { slug: "immunity", name: "Immunity", nameHi: "रोग प्रतिरोधक क्षमता", desc: "Strengthen your natural defenses", descHi: "प्राकृतिक रक्षा मजबूत करें", icon: "🛡️", image: "/images/products/p7.png", longDesc: "Build resilient immunity with time-tested Ayurvedic formulations — Chyawanprash, Giloy, Tulsi, Amla. Protect your family through every season." },
  { slug: "hair-care", name: "Hair Care", nameHi: "बाल देखभाल", desc: "Healthy, strong, lustrous hair", descHi: "मजबूत और चमकदार बाल", icon: "💇", image: "/images/products/p8.png", longDesc: "Nourish your roots with Bhringraj, Amla, Brahmi. Ayurvedic hair care that strengthens follicles, reduces fall, and restores natural shine." },
  { slug: "skin-care", name: "Skin Care", nameHi: "त्वचा देखभाल", desc: "Radiance from within", descHi: "भीतर से चमक", icon: "✨", image: "/images/products/p6.png", longDesc: "Glow naturally with Neem, Turmeric, Amla, Manjistha. Purify blood, fight blemishes, and reveal clear, radiant skin the Ayurvedic way." },
  { slug: "womens-wellness", name: "Women's Wellness", nameHi: "महिला स्वास्थ्य", desc: "Hormonal balance & vitality", descHi: "हार्मोनल संतुलन", icon: "🦋", image: "/images/blog-3.png", longDesc: "Shatavari, Ashoka, Lodhra — Ayurvedic support for menstruation, fertility, menopause, and overall feminine vitality at every life stage." },
  { slug: "mens-wellness", name: "Men's Wellness", nameHi: "पुरुष स्वास्थ्य", desc: "Strength, stamina & vigor", descHi: "ताकत और स्फूर्ति", icon: "💪", image: "/images/products/p1.png", longDesc: "Ashwagandha, Shilajit, Safed Musli, Gokshura — boost energy, build muscle, enhance performance, and support prostate health naturally." },
  { slug: "digestive-health", name: "Digestive Health", nameHi: "पाचन स्वास्थ्य", desc: "Balance your gut naturally", descHi: "पाचन संतुलित करें", icon: "🌿", image: "/images/products/p5.png", longDesc: "Triphala, Jeeraka, Pudina, Hing — restore digestive fire (agni), relieve bloating, support regularity, and nourish your gut microbiome." },
  { slug: "heart-care", name: "Heart Care", nameHi: "हृदय देखभाल", desc: "Cardiovascular support", descHi: "हृदय सहायता", icon: "❤️", image: "/images/blog-1.png", longDesc: "Arjuna, Garlic, Guggul, Ashwagandha — Ayurvedic cardio care to maintain healthy cholesterol, blood pressure, and optimal heart function." },
  { slug: "diabetes-support", name: "Diabetes Support", nameHi: "मधुमेह सहायता", desc: "Blood sugar balance", descHi: "रक्त शर्करा संतुलन", icon: "🩸", image: "/images/ingredients/turmeric.png", longDesc: "Gudmar, Karela, Jamun, Vijaysar — herbs that support healthy blood sugar levels, improve insulin sensitivity, and reduce sugar cravings." },
  { slug: "weight-management", name: "Weight Management", nameHi: "वजन प्रबंधन", desc: "Healthy metabolism", descHi: "स्वस्थ चयापचय", icon: "⚖️", image: "/images/blog-2.png", longDesc: "Guggul, Triphala, Garcinia, Methi — support fat metabolism, reduce water retention, and achieve sustainable weight goals the natural way." },
  { slug: "daily-nutrition", name: "Daily Nutrition", nameHi: "दैनिक पोषण", desc: "Essential daily wellness", descHi: "आवश्यक दैनिक पोषण", icon: "🌱", image: "/images/products/p3.png", longDesc: "Multivitamins, mineral blends, and superfood combos — your daily foundation of complete nutrition for energy, immunity, and longevity." },
  { slug: "herbal-powders", name: "Herbal Powders", nameHi: "हर्बल पाउडर", desc: "Pure classical churnas", descHi: "शुद्ध क्लासिकल चूर्ण", icon: "🍃", image: "/images/products/p5.png", longDesc: "Authentic Ayurvedic churnas — Triphala, Ashwagandha, Shatavari, Brahmi. Pure powdered herbs, traditionally sun-dried and stone-ground." },
  { slug: "supplements", name: "Supplements", nameHi: "सप्लीमेंट्स", desc: "Capsules & tablets", descHi: "कैप्सूल और टैबलेट", icon: "💊", image: "/images/products/p4.png", longDesc: "Concentrated herbal extracts in easy-to-take capsules — standardized potency, lab-tested purity, vegetarian capsules, clinically meaningful dosages." },
  { slug: "best-sellers", name: "Best Sellers", nameHi: "बेस्टसेलर", desc: "Our most-loved products", descHi: "सबसे पसंदीदा", icon: "🔥", image: "/images/products/p2.png", longDesc: "Customer favorites that have earned their place — thousands of 5-star reviews and counting. Discover why these are our top-rated formulations." },
  { slug: "new-arrivals", name: "New Arrivals", nameHi: "नई आवक", desc: "Latest launches", descHi: "नवीनतम लॉन्च", icon: "🆕", image: "/images/products/p8.png", longDesc: "Fresh additions to the Amrutang family — innovative new formulations, modern formats, and exciting new wellness solutions." },
  { slug: "offers", name: "Offers", nameHi: "ऑफर", desc: "Save on your favorites", descHi: "बचत करें", icon: "🏷️", image: "/images/blog-3.png", longDesc: "Limited-time deals, combo packs, and subscriber-exclusive savings. Stock up on your wellness essentials while these prices last." },
];

export type IngredientDetail = {
  slug: string;
  name: string;
  nameHi: string;
  latin: string;
  family: string;
  image: string;
  shortDesc: string;
  history: string;
  benefits: string[];
  usage: string;
  research: string;
  ayurveda: string;
};

export const ingredientDetails: IngredientDetail[] = [
  {
    slug: "ashwagandha", name: "Ashwagandha", nameHi: "अश्वगंधा", latin: "Withania somnifera", family: "Solanaceae",
    image: "/images/ingredients/ashwagandha.png",
    shortDesc: "The king of Ayurvedic herbs — adaptogenic power for stress, stamina & restful sleep.",
    history: "Used for over 3,000 years, Ashwagandha's name translates to 'smell of horse' — referring to its distinct odor and the belief that it imparts the strength of a stallion. A cornerstone of Rasayana (rejuvenation) therapy.",
    benefits: ["Reduces stress & cortisol", "Boosts energy & stamina", "Improves sleep quality", "Enhances muscle strength", "Supports thyroid function", "Improves focus & memory"],
    usage: "Take 1 capsule (500mg) daily after breakfast with warm water or milk. For sleep support, take 1 hour before bed. Cycles of 8-12 weeks work best.",
    research: "Over 50 clinical trials confirm Ashwagandha's efficacy. A 2019 meta-analysis showed a 12-22% reduction in serum cortisol. KSM-66 (root-only extract) demonstrated 28% improvement in stress scores in 8 weeks.",
    ayurveda: "Ashwagandha is a premier Rasayana — rejuvenating tonic. It balances Vata (calms nerves, aids sleep) and Kapha (builds strength). Its warming, grounding nature makes it ideal for depleted, anxious constitutions.",
  },
  {
    slug: "turmeric", name: "Turmeric", nameHi: "हल्दी", latin: "Curcuma longa", family: "Zingiberaceae",
    image: "/images/ingredients/turmeric.png",
    shortDesc: "The golden healer — nature's most powerful anti-inflammatory.",
    history: "Sacred to Indian culture for 4,000+ years, turmeric is used in cooking, ritual, and medicine. A symbol of purity and prosperity, central to Ayurvedic and Siddha traditions.",
    benefits: ["Powerful anti-inflammatory", "Strong antioxidant", "Supports joint health", "Boosts immunity", "Promotes glowing skin", "Supports liver detox"],
    usage: "Take 1 capsule (500mg curcuminoids) twice daily after meals with a pinch of black pepper for absorption. Or add 1 tsp powder to warm milk (golden milk) daily.",
    research: "Curcumin has 13,000+ published studies. Anti-inflammatory action comparable to ibuprofen in trials. Combining with piperine increases bioavailability by 2,000%. Standardized to 95% curcuminoids.",
    ayurveda: "Turmeric is Tikta (bitter), Katu (pungent), Ushna (warming). Balances all three doshas, especially Kapha and Pitta. A blood purifier (Rakta Shodhaka) and wound healer.",
  },
  {
    slug: "tulsi", name: "Tulsi", nameHi: "तुलसी", latin: "Ocimum sanctum", family: "Lamiaceae",
    image: "/images/ingredients/tulsi.png",
    shortDesc: "Sacred basil — the queen of herbs for immunity & respiratory wellness.",
    history: "Revered as an incarnation of Goddess Lakshmi, Tulsi has been grown in Indian courtyards for millennia. The 'Elixir of Life' in Ayurveda, worshipped and consumed daily in millions of homes.",
    benefits: ["Supports respiratory health", "Boosts immunity", "Reduces stress", "Anti-microbial", "Promotes clear skin", "Aids digestion"],
    usage: "Drink 2-3 cups of Tulsi tea daily. Or 5-10 drops of Tulsi extract in warm water, twice daily. Chew 5-7 fresh leaves each morning on empty stomach.",
    research: "Documented adaptogenic, immunomodulatory, and anti-inflammatory effects. Studies show Tulsi increases natural killer cell activity and demonstrates broad-spectrum antimicrobial action.",
    ayurveda: "Tulsi is a premier Rasayana. Kapha-Vata hara, Ushna (warming), and Dipana (digestive-kindling). Daily consumption is believed to balance chakras and purify aura.",
  },
  {
    slug: "brahmi", name: "Brahmi", nameHi: "ब्राह्मी", latin: "Bacopa monnieri", family: "Plantaginaceae",
    image: "/images/ingredients/brahmi.png",
    shortDesc: "Brain tonic — for memory, focus & calm mental clarity.",
    history: "Named after Brahma, the creator god, Brahmi has been used for 3,000+ years to enhance meditation, memory, and learning. Ancient scholars consumed it to memorize vast scriptures.",
    benefits: ["Enhances memory & recall", "Improves concentration", "Reduces anxiety", "Supports cognitive function", "Calms the mind", "Promotes restful sleep"],
    usage: "Take 1 capsule (300mg standardized) daily in the morning with warm water. Brahmi oil can be massaged into scalp for mental calm.",
    research: "Bacosides A & B shown to enhance nerve impulse transmission. 12-week clinical trial demonstrated 50% improvement in memory retention. Standardized to 55% bacosides.",
    ayurveda: "Brahmi is the foremost Medhya Rasayana (nervine tonic). Pacifies all three doshas — especially Vata (calms) and Pitta (cools). Ideal for students, the elderly, and those with mental burnout.",
  },
  {
    slug: "amla", name: "Amla", nameHi: "आंवला", latin: "Phyllanthus emblica", family: "Phyllanthaceae",
    image: "/images/blog-2.png",
    shortDesc: "Indian gooseberry — the richest natural source of Vitamin C.",
    history: "Amla is one of the three fruits in Triphala and a key ingredient in Chyawanprash. Legend says sage Chyawan formulated Chyawanprash with Amla to restore his youth.",
    benefits: ["Natural Vitamin C boost", "Powerful antioxidant", "Promotes glowing skin", "Strengthens hair", "Supports immunity", "Aids digestion"],
    usage: "Eat 1-2 fresh Amla daily, or take 500mg powder with honey. Drink Amla juice (30ml in water) each morning. In Chyawanprash form, 1-2 tsp daily with warm milk.",
    research: "Contains 20x more Vitamin C than oranges — uniquely heat-stable due to tannin binding. Studies show immunomodulatory, anti-aging, and hepatoprotective effects.",
    ayurveda: "Amla is the best Vata-Pitta pacifier and a supreme Rasayana. Its five tastes (all except salty) make it deeply balancing. Considered a 'Sattvic' fruit promoting clarity and longevity.",
  },
  {
    slug: "giloy", name: "Giloy", nameHi: "गिलोय", latin: "Tinospora cordifolia", family: "Menispermaceae",
    image: "/images/ingredients/tulsi.png",
    shortDesc: "Amrita (the root of immortality) — immunity & detox.",
    history: "Known as 'Amrita' (nectar of immortality) in Ayurveda, Giloy features in the legend of Samudra Manthan. For centuries, the go-to herb for chronic fevers, immunity, and rejuvenation.",
    benefits: ["Boosts immunity", "Reduces chronic fever", "Detoxifies blood", "Improves digestion", "Anti-inflammatory", "Supports liver"],
    usage: "Take 1-2 capsules (500mg) daily after meals. Or drink 15-30ml Giloy juice mixed with water each morning on empty stomach.",
    research: "Berberine, palmatine, and tinocordifolioside are key alkaloids. Clinical studies show immunomodulatory action, reduction in recurrent fever episodes, and improved platelet counts.",
    ayurveda: "Giloy is a Tridoshic Rasayana — balances all three doshas. A supreme Jvaraghna (anti-pyretic) and Dipana (digestive). Often called the 'root of immortality'.",
  },
  {
    slug: "neem", name: "Neem", nameHi: "नीम", latin: "Azadirachta indica", family: "Meliaceae",
    image: "/images/blog-1.png",
    shortDesc: "The village pharmacy — purification for skin & blood.",
    history: "Neem has been called the 'village pharmacy' for 5,000 years. Every part is used — leaves, bark, seeds, flowers. A symbol of health in Indian culture.",
    benefits: ["Purifies blood & skin", "Fights acne & blemishes", "Anti-bacterial & anti-fungal", "Supports liver detox", "Promotes wound healing", "Natural pesticide"],
    usage: "Take 1 capsule (500mg) twice daily after meals. Apply neem paste topically on acne. Boil neem leaves in water for skin rinse.",
    research: "Nimbin and azadirachtin are key active compounds. Documented anti-bacterial, anti-fungal, anti-viral, and anti-malarial properties. Efficacy against acne, eczema, and dandruff confirmed.",
    ayurveda: "Neem is intensely Tikta (bitter) and Kashaya (astringent), Sheeta (cooling). Powerfully pacifies Pitta and Kapha — ideal for skin, blood, and heat-related conditions.",
  },
  {
    slug: "shatavari", name: "Shatavari", nameHi: "शतावरी", latin: "Asparagus racemosus", family: "Asparagaceae",
    image: "/images/blog-3.png",
    shortDesc: "Queen of herbs — women's wellness & hormonal balance.",
    history: "Shatavari translates to 'she who possesses a hundred husbands' — symbolizing its tonifying effect on the female reproductive system. The premier women's herb in Ayurveda.",
    benefits: ["Balances hormones", "Supports menstruation", "Aids fertility", "Eases menopause", "Boosts lactation", "Enhances vitality"],
    usage: "Take 1 capsule (500mg) twice daily with warm milk. For fertility, continue for 3-6 months. Shatavari powder can be mixed with ghee and honey.",
    research: "Shatavarins (steroidal saponins) show phytoestrogenic activity. Clinical studies demonstrate improved fertility markers, reduced PMS symptoms, and enhanced lactation.",
    ayurveda: "Shatavari is the foremost female Rasayana — sweet, cooling, nourishing. Pacifies Vata and Pitta, builds Ojas (vitality). Ideal for women at every life stage.",
  },
  {
    slug: "moringa", name: "Moringa", nameHi: "मोरिंगा", latin: "Moringa oleifera", family: "Moringaceae",
    image: "/images/blog-1.png",
    shortDesc: "The miracle tree — nutrient-dense superfood.",
    history: "Native to the Himalayan foothills, Moringa has been used for 5,000 years across India, Africa, and Asia. Called the 'miracle tree' for its exceptional nutrient profile.",
    benefits: ["Rich in vitamins & minerals", "Boosts energy", "Anti-inflammatory", "Supports immunity", "Balances blood sugar", "Promotes healthy skin"],
    usage: "Take 1 tsp Moringa leaf powder with water or smoothie daily. Or 500mg capsule twice daily. Add fresh leaves to salads, soups, and curries.",
    research: "Leaves contain 25x more iron than spinach, 17x more calcium than milk, 7x more Vitamin C than oranges. Over 90 nutrients and 46 antioxidants identified.",
    ayurveda: "Moringa (Shigru) is Katu (pungent), Tikta (bitter), Ushna (warming). Pacifies Kapha and Vata. Used for fat metabolism and as a general Rasayana.",
  },
];

export type PolicyPage = {
  slug: string;
  title: string;
  titleHi: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export const policyPages: PolicyPage[] = [
  {
    slug: "privacy-policy", title: "Privacy Policy", titleHi: "गोपनीयता नीति", updated: "January 2025",
    intro: "At Amrutang Ayurved, your privacy is sacred. This policy explains what we collect, why, and how we protect your personal information.",
    sections: [
      { heading: "Information We Collect", body: "We collect information you provide directly — name, email, phone, shipping address, and payment details when you place an order. We also collect browsing data via cookies to improve your experience." },
      { heading: "How We Use Your Information", body: "Your data is used to process orders, ship products, send order updates, provide customer support, personalize recommendations, and (with consent) send marketing communications. We never sell your data to third parties." },
      { heading: "Data Security", body: "All payment information is encrypted with 256-bit SSL and processed through PCI-DSS compliant gateways. We never store full card numbers. Personal data is stored on secure servers with restricted access." },
      { heading: "Cookies", body: "We use essential cookies (cart, login) and analytics cookies. You can control cookies via your browser settings. See our Cookie Policy for details." },
      { heading: "Your Rights", body: "You have the right to access, correct, or delete your personal data. To exercise these rights, email care@amrutang.com. We respond within 30 days." },
      { heading: "Contact", body: "For privacy questions, write to: Data Protection Officer, Amrutang Ayurved Pvt. Ltd., care@amrutang.com, +91 80000 00000." },
    ],
  },
  {
    slug: "terms-conditions", title: "Terms & Conditions", titleHi: "नियम और शर्तें", updated: "January 2025",
    intro: "These terms govern your use of the Amrutang Ayurved website and products. By using our services, you agree to these terms.",
    sections: [
      { heading: "Acceptance of Terms", body: "By accessing or purchasing from amrutang.com, you agree to be bound by these Terms & Conditions and all applicable laws." },
      { heading: "Account Registration", body: "You must provide accurate, complete information when creating an account. You're responsible for safeguarding your password and for all activity under your account." },
      { heading: "Product Information", body: "We strive for accuracy in product descriptions, ingredients, and pricing. Ayurvedic products are not intended to diagnose, treat, cure, or prevent any disease." },
      { heading: "Pricing & Payment", body: "All prices are in Indian Rupees (INR) and inclusive of GST where applicable. We reserve the right to change prices without notice. Payment must be received before order dispatch." },
      { heading: "Returns & Refunds", body: "Returns are accepted within 7 days of delivery for unopened products. See our Refund Policy for the complete process." },
      { heading: "Governing Law", body: "These terms are governed by Indian law. Disputes will be resolved in courts at Indore, Madhya Pradesh, India." },
    ],
  },
  {
    slug: "refund-policy", title: "Refund Policy", titleHi: "रिफंड नीति", updated: "January 2025",
    intro: "Your satisfaction matters. This policy explains when and how refunds are processed.",
    sections: [
      { heading: "Eligibility", body: "Refunds are available for: products damaged in transit, wrong items shipped, or unopened products returned within 7 days. Opened consumables are non-refundable due to hygiene." },
      { heading: "How to Request", body: "Email care@amrutang.com within 7 days of delivery with your order ID, photos (if damaged), and reason. We respond within 48 hours." },
      { heading: "Refund Process", body: "Approved refunds are processed to the original payment method within 7-10 business days. For COD orders, refunds are issued to your bank account via UPI." },
      { heading: "Non-Refundable Items", body: "Gift cards, downloadable content, personalized products, and items returned without original packaging are not eligible for refunds." },
      { heading: "Cancellation", body: "Orders can be cancelled before dispatch for a full refund. Once shipped, cancellation isn't possible — but you can return after delivery per this policy." },
    ],
  },
  {
    slug: "shipping-policy", title: "Shipping Policy", titleHi: "शिपिंग नीति", updated: "January 2025",
    intro: "Fast, reliable delivery across India and worldwide.",
    sections: [
      { heading: "Domestic Shipping (India)", body: "Orders are processed within 24-48 hours. Standard delivery: 3-7 business days. Express: 1-3 business days. Free shipping on orders above ₹2,000; otherwise ₹79 flat." },
      { heading: "International Shipping", body: "We ship worldwide via DHL and India Post. Delivery: 7-21 business days depending on destination. Shipping cost calculated at checkout. Customs duties are the recipient's responsibility." },
      { heading: "Order Tracking", body: "Once dispatched, you'll receive a tracking number via email and SMS. Track your order in real-time on our Track Order page." },
      { heading: "Delivery Attempts", body: "Couriers make 3 delivery attempts. After 3 failed attempts, the order is returned to us. Re-dispatch incurs a ₹150 fee." },
    ],
  },
  {
    slug: "return-policy", title: "Return Policy", titleHi: "रिटर्न नीति", updated: "January 2025",
    intro: "Easy returns within 7 days. Here's how it works.",
    sections: [
      { heading: "Return Window", body: "Returns are accepted within 7 days from the delivery date. Products must be unopened, unused, and in original packaging with seals intact." },
      { heading: "Initiating a Return", body: "Email care@amrutang.com with order ID and reason. We'll send a return authorization and either a prepaid label or pickup instructions." },
      { heading: "Return Shipping", body: "Free return shipping for damaged or wrong items. For change-of-mind returns, customer bears return shipping (₹100-150 depending on weight)." },
      { heading: "Non-Returnable Items", body: "Opened consumables, personalized products, gift cards, clearance items, and products missing original packaging/seals cannot be returned." },
    ],
  },
  {
    slug: "cookie-policy", title: "Cookie Policy", titleHi: "कुकी नीति", updated: "January 2025",
    intro: "How and why we use cookies on amrutang.com.",
    sections: [
      { heading: "What Are Cookies", body: "Cookies are small text files stored on your device when you visit a website. They help remember your preferences, keep items in your cart, and analyze traffic." },
      { heading: "Essential Cookies", body: "These are necessary for the website to function — maintaining your cart, login session, and language preference. They cannot be disabled." },
      { heading: "Analytics Cookies", body: "We use Google Analytics to understand how visitors use our site (anonymized). This helps us improve product discovery, performance, and UX." },
      { heading: "Managing Cookies", body: "You can control cookies via your browser settings. Disabling all cookies may affect cart and login functionality." },
    ],
  },
  {
    slug: "disclaimer", title: "Disclaimer", titleHi: "अस्वीकरण", updated: "January 2025",
    intro: "Important information about the use of our products and content.",
    sections: [
      { heading: "Not Medical Advice", body: "Information on this site is for educational purposes only and not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified physician before starting any supplement." },
      { heading: "Ayurvedic Products", body: "Our products are Ayurvedic supplements intended to support wellness, not to diagnose, treat, cure, or prevent any disease. Individual results may vary." },
      { heading: "Pregnancy & Nursing", body: "Pregnant and nursing women must consult their physician before using any Ayurvedic product. Some herbs are contraindicated during pregnancy." },
      { heading: "Regulatory Compliance", body: "Our products are manufactured in GMP-certified facilities and approved by the Ministry of AYUSH, Government of India. Claims are made in compliance with AYUSH guidelines." },
    ],
  },
];
