import giftKeepsakeImg from "../assets/images/gift-keepsake-set.jpg";
import loveBirdsImg from "../assets/images/love-birds.jpg";
import weddingSuiteImg from "../assets/images/wedding-stationery.jpg";

export const GIFT_PACKAGES = [
  {
    id: "pkg-little-love",
    name: "Little Love",
    tier: "Tier 01",
    price: "₹499",
    priceNumeric: 499,
    image: weddingSuiteImg,
    tagline: "An intimate handmade gesture for quiet milestones & thoughtful thank-yous.",
    isPopular: false,
    includes: [
      "Handmade craft paper collection (6 sheets)",
      "Decorative handmade mini botanical accent",
      "Ribbon-wrapped linen gift packaging",
    ],
    customization: "Choice of muted rose or sage silk ribbon + short handwritten note.",
    deliveryNote: "Ready in 3–4 studio days",
  },
  {
    id: "pkg-special-moments",
    name: "Special Moments",
    tier: "Tier 02",
    price: "₹999",
    priceNumeric: 999,
    image: loveBirdsImg,
    tagline: "Our signature romantic pairing for anniversaries, proposals & warm celebrations.",
    isPopular: true,
    popularLabel: "Most Popular",
    includes: [
      "Handcrafted pair of matte clay Love Birds",
      "Botanical deckle-edge decorative craft papers",
      "Personalized wax-sealed message card",
      "Luxury archival keepsake box packaging",
    ],
    customization: "Custom couple initials on wax seal + choice of bird linen palette.",
    deliveryNote: "Includes custom calligraphy",
  },
  {
    id: "pkg-signature-collection",
    name: "The Signature Collection",
    tier: "Tier 03",
    price: "₹1,499",
    priceNumeric: 1499,
    image: giftKeepsakeImg,
    tagline: "The complete Kalakriti Corner heirloom unboxing with full bespoke personalization.",
    isPopular: false,
    includes: [
      "Premium handmade craft & stationery collection",
      "Customized decorative keepsake & floral relief",
      "Hand-calligraphed personalized letter",
      "Collector linen box with brass wax seal",
    ],
    customization: "Full color palette curation, bespoke monogram seal & dedicated studio review.",
    deliveryNote: "Priority studio curation",
  },
];
