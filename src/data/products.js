import craftPaperImg from "../assets/images/craft-paper.jpg";
import loveBirdsImg from "../assets/images/love-birds.jpg";
import floralArtImg from "../assets/images/floral-paper-art.jpg";
import weddingSuiteImg from "../assets/images/wedding-stationery.jpg";
import giftKeepsakeImg from "../assets/images/gift-keepsake-set.jpg";
import waxSealStoryImg from "../assets/images/wax-seal-story.jpg";

import loveBirdsVideo from "../assets/videos/love-birds-preview.webm";
import craftPaperVideo from "../assets/videos/craft-paper-preview.webm";
import floralArtVideo from "../assets/videos/floral-art-preview.webm";
import heroAtelierVideo from "../assets/videos/hero-atelier.webm";

export const PRODUCTS = [
  {
    id: "prod-craft-paper",
    name: "Deckle-Edge Botanical Craft Paper",
    price: "₹199",
    priceNumeric: 199,
    category: "Handmade Craft Papers",
    availability: "In Stock",
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: true,
    has360: true,
    video: craftPaperVideo,
    videoTitle: "Tactile Cotton Paper & Wax Seal Reel",
    images: [craftPaperImg, weddingSuiteImg, waxSealStoryImg],
    image: craftPaperImg,
    alt: "Handmade deckle-edge cotton craft papers tied with jute twine",
    shortDescription:
      "Set of 10 archival 280 GSM cotton rag sheets infused with sage & rose petals.",
    detailedDescription:
      "Pulled individually on wooden deckle moulds and sun-dried over raw linen, each sheet reveals soft feathered borders and gentle botanical inclusions. Crafted for handwritten vows, luxury gift wrapping, and framed calligraphy.",
    story:
      "Inspired by 18th-century correspondence archives, our craft papers turn everyday ink and watercolor into heirloom keepsakes.",
    craftProcess:
      "Recycled cotton pulp is soaked for 48 hours, blended with dried rose petals, lifted by hand screen, and air-cured flat.",
    specifications: [
      { label: "Dimensions", value: "A5 (15 × 21 cm)" },
      { label: "Paper Weight", value: "280 GSM Cotton Rag" },
      { label: "Pack Size", value: "10 Hand-Deckled Sheets" },
      { label: "Finish", value: "Pressed Botanicals & Raw Twine" },
    ],
    customizations: [
      "Warm Cream Plain",
      "Rose Petal Infusion",
      "Sage Eucalyptus Specks",
      "Assorted Trio Bundle",
    ],
  },
  {
    id: "prod-love-birds",
    name: "Signature Sculpted Love Birds",
    price: "₹799",
    priceNumeric: 799,
    category: "Love Birds",
    availability: "Made To Order",
    isNewArrival: false,
    isFeatured: true,
    isBestSeller: true,
    has360: true,
    video: loveBirdsVideo,
    videoTitle: "360° Studio Tour — Sculpted Love Birds",
    images: [loveBirdsImg, giftKeepsakeImg, waxSealStoryImg],
    image: loveBirdsImg,
    alt: "Pair of handcrafted matte clay and linen love bird figurines on pale oak",
    shortDescription:
      "Hand-formed mineral clay and woven linen love birds perched on sanded natural oak.",
    detailedDescription:
      "Our most iconic sculptural keepsake. Each bird is formed slowly from air-cured mineral clay and dressed in soft woven linen tones, resting together upon a hand-sanded oak branch as a lasting emblem of devotion.",
    story:
      "Created originally for an intimate winter wedding table, these quiet silhouettes now anchor anniversaries and bedside sanctuaries.",
    craftProcess:
      "Sculpted over 3 days, sanded gently by hand, layered with linen textures, and mounted on sustainably sourced oak.",
    specifications: [
      { label: "Dimensions", value: "18 × 11 × 14 cm" },
      { label: "Materials", value: "Mineral Clay, Linen & Oak" },
      { label: "Weight", value: "Approx. 420 g" },
      { label: "Packaging", value: "Cushioned Linen Keepsake Box" },
    ],
    customizations: [
      "Warm Cream & Muted Rose",
      "Ivory & Sage Linen",
      "Engraved Brass Name Tag",
    ],
  },
  {
    id: "prod-wedding-suite",
    name: "Heirloom Handmade Wedding Cards",
    price: "₹299",
    priceNumeric: 299,
    category: "Wedding Cards",
    availability: "Made To Order",
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: true,
    has360: true,
    video: craftPaperVideo,
    videoTitle: "Wedding Suite Paper & Wax Seal Process",
    images: [weddingSuiteImg, waxSealStoryImg, craftPaperImg],
    image: weddingSuiteImg,
    alt: "Bespoke handmade wedding invitation suite with dusty rose envelope and brass seal",
    shortDescription:
      "Deckle-edge cotton invitation suite with dusty rose envelope and botanical wax seal.",
    detailedDescription:
      "Designed for timeless ceremonies, each invitation pairs thick cotton rag cards with a hand-lined dusty rose envelope, silk sage ribbon, and an antique brass botanical wax seal.",
    story:
      "Your wedding invitation is the very first heirloom guests hold—ours are built to feel calm, poetic, and unforgettable.",
    craftProcess:
      "Blind-debossed manually on an antique tabletop press, paired with hand-torn envelopes and poured botanical wax seals.",
    specifications: [
      { label: "Card Size", value: "13 × 18 cm (320 GSM)" },
      { label: "Envelope", value: "Handmade Dusty Rose Cotton" },
      { label: "Embellishment", value: "Antique Gold Botanical Seal" },
      { label: "Minimum Note", value: "Singles or Bulk Suites" },
    ],
    customizations: [
      "Custom Couple Monogram Seal",
      "Sage Silk Ribbon Belly Band",
      "Hand-Calligraphed Guest Names",
    ],
  },
  {
    id: "prod-floral-paper-art",
    name: "Framed 3D Botanical Paper Art",
    price: "₹899",
    priceNumeric: 899,
    category: "Handmade Decorations",
    availability: "Limited Batch",
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: false,
    has360: true,
    video: floralArtVideo,
    videoTitle: "Layered Paper Petals Studio Preview",
    images: [floralArtImg, craftPaperImg, giftKeepsakeImg],
    image: floralArtImg,
    alt: "Framed handmade 3D botanical floral paper art in slim natural oak shadowbox",
    shortDescription:
      "Hand-curled layered paper blossoms composed inside a solid pale oak shadowbox.",
    detailedDescription:
      "Every petal and sage leaf is individually snipped, shaped with bone folders, and composed in serene three-dimensional relief inside a gallery-grade natural oak frame.",
    story:
      "Everlasting blooms sculpted purely from archival paper, bringing calm organic warmth to minimalist bedrooms and living spaces.",
    craftProcess:
      "Over 60 individually shaped paper petals assembled over archival cotton matboard and sealed under clear glass.",
    specifications: [
      { label: "Frame Size", value: "25 × 32 × 4 cm" },
      { label: "Frame Wood", value: "Natural Unfinished Oak" },
      { label: "Front", value: "Clear Museum Glass" },
      { label: "Display", value: "Wall Hook & Tabletop Ready" },
    ],
    customizations: [
      "Blush Rose & Sage Palette",
      "Monochrome Warm Ivory",
      "Dedication Plaque on Reverse",
    ],
  },
  {
    id: "prod-couple-birds-decor",
    name: "Couple Love Bird Keepsake Tray",
    price: "₹499",
    priceNumeric: 499,
    category: "Handmade Decorations",
    availability: "In Stock",
    isNewArrival: false,
    isFeatured: true,
    isBestSeller: true,
    has360: true,
    video: loveBirdsVideo,
    videoTitle: "Couple Keepsake Unboxing Film",
    images: [giftKeepsakeImg, loveBirdsImg, floralArtImg],
    image: giftKeepsakeImg,
    alt: "Couple love bird keepsake ornament inside a linen tray with dried botanicals",
    shortDescription:
      "Miniature ivory love bird keepsake nestled in a linen presentation tray with sage.",
    detailedDescription:
      "Thoughtfully composed for console tables, vanity shelves, and wedding gift hampers—combining a sculpted cream love bird with preserved baby's breath and rolled botanical scrolls.",
    story:
      "Designed as an effortless vignette ready to display the moment the lid is lifted.",
    craftProcess:
      "Hand-wrapped rigid linen tray filled with dried florals, ribbon-tied cotton papers, and our studio charm.",
    specifications: [
      { label: "Tray Size", value: "16 × 16 × 9 cm" },
      { label: "Contents", value: "Bird Charm, Scrolls & Florals" },
      { label: "Ribbon", value: "Muted Rose / Sage Satin" },
      { label: "Care", value: "Dry Dust Only" },
    ],
    customizations: [
      "Muted Rose Ribbon Wrap",
      "Sage Green Silk Ribbon",
      "Custom Couple Initials Card",
    ],
  },
  {
    id: "prod-wax-seal-letter-set",
    name: "Personalized Wax-Sealed Letter Kit",
    price: "₹399",
    priceNumeric: 399,
    category: "Personalized Gifts",
    availability: "In Stock",
    isNewArrival: true,
    isFeatured: false,
    isBestSeller: false,
    has360: true,
    video: craftPaperVideo,
    videoTitle: "Hand Sealing With Antique Brass",
    images: [waxSealStoryImg, weddingSuiteImg, craftPaperImg],
    image: waxSealStoryImg,
    alt: "Artisan hands pressing a brass wax seal onto a muted rose envelope",
    shortDescription:
      "Custom monogrammed cotton stationery set with antique rose wax seals.",
    detailedDescription:
      "For words too meaningful for screens—includes six deckled cotton sheets, dusty rose handmade envelopes, pressed eucalyptus sprigs, and pre-poured self-adhesive botanical wax seals.",
    story:
      "Built for vow mornings, milestone birthdays, and quiet letters preserved in memory boxes.",
    craftProcess:
      "Each wax medallion is poured onto marble in small studio runs and stamped with engraved brass.",
    specifications: [
      { label: "Set Size", value: "6 Cards + 6 Envelopes" },
      { label: "Seals", value: "6 Botanical Wax Seals" },
      { label: "Paper", value: "260 GSM Deckle Cotton" },
      { label: "Box", value: "Cream Studio Sleeve" },
    ],
    customizations: [
      "Monogram Initial Stamp",
      "Botanical Olive Motif",
      "Handwritten Enclosure Included",
    ],
  },
  {
    id: "prod-signature-gift-box",
    name: "Artisan Heritage Keepsake Box",
    price: "₹1,199",
    priceNumeric: 1199,
    category: "Special Gift Collections",
    availability: "In Stock",
    isNewArrival: true,
    isFeatured: true,
    isBestSeller: true,
    has360: true,
    video: heroAtelierVideo,
    videoTitle: "Inside The Heritage Keepsake Box",
    images: [giftKeepsakeImg, loveBirdsImg, weddingSuiteImg],
    image: giftKeepsakeImg,
    alt: "Open luxury linen keepsake box with rolled craft papers and miniature love bird",
    shortDescription:
      "Collector linen chest pairing sculpted love birds, cotton scrolls, and wax-sealed notes.",
    detailedDescription:
      "Our flagship gifting experience presented inside a bespoke beige linen box. Uncovers rolled botanical craft sheets, a sculpted cream love bird keepsake, dried sage sprigs, and a custom letter sealed in wax.",
    story:
      "Curated for weddings, housewarmings, and celebratory milestones where presentation is half the poetry.",
    craftProcess:
      "Hand-assembled per order in our atelier and wrapped in silk ribbon prior to cushioned dispatch.",
    specifications: [
      { label: "Box Dimensions", value: "24 × 19 × 7 cm" },
      { label: "Includes", value: "Scrolls, Bird Keepsake & Note" },
      { label: "Wrap", value: "Silk Ribbon & Dried Sage" },
      { label: "Turnaround", value: "3–5 Studio Days" },
    ],
    customizations: [
      "Custom Name Calligraphy Tag",
      "Rose or Sage Ribbon",
      "Personalized Wax Monogram",
    ],
  },
  {
    id: "prod-vow-book-pair",
    name: "Hand-Stitched Linen Vow Books",
    price: "₹599",
    priceNumeric: 599,
    category: "Wedding Cards",
    availability: "Made To Order",
    isNewArrival: false,
    isFeatured: false,
    isBestSeller: true,
    has360: true,
    video: floralArtVideo,
    videoTitle: "Hand-Stitched Linen Binding Detail",
    images: [weddingSuiteImg, craftPaperImg, waxSealStoryImg],
    image: weddingSuiteImg,
    alt: "Hand-stitched cotton and linen wedding stationery keepsake pair",
    shortDescription:
      "Pair of hand-sewn cotton rag vow booklets bound with waxed linen thread.",
    detailedDescription:
      "Crafted to be held during ceremonies and kept for decades after. Each pair features soft deckled pages stitched cleanly into textured cotton covers with delicate gold-foil or blind-debossed monograms.",
    story:
      "Because handwritten promises deserve cotton pages rather than folded printer paper.",
    craftProcess:
      "Pamphlet-stitched by hand with waxed linen cord and pressed overnight under wooden bookbinders.",
    specifications: [
      { label: "Size", value: "10 × 14 cm (Set of 2)" },
      { label: "Pages", value: "16 Deckled Cotton Pages Each" },
      { label: "Binding", value: "Hand-Sewn Linen Thread" },
      { label: "Covers", value: "Warm Ivory & Dusty Rose" },
    ],
    customizations: [
      "Couple Initials + Wedding Date",
      "Sage & Cream Cover Pair",
      "Matching Silk Bookmark",
    ],
  },
];
