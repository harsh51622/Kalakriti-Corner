import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  Play,
  Sparkles,
} from "lucide-react";
import heroVideo from "../assets/videos/hero-atelier.webm";
import heroFallbackImg from "../assets/images/wax-seal-story.jpg";
import { BRAND_CONFIG } from "../data/brand";
import { COLLECTIONS } from "../data/collections";
import { PRODUCTS } from "../data/products";
import { GIFT_PACKAGES } from "../data/packages";
import Product3DCard from "../components/Product3DCard";
import Interactive3DStage from "../components/Interactive3DStage";
import MobileAutoSlider from "../components/MobileAutoSlider";
import { useCart } from "../context/CartContext";
import { buildProductInquiryMailto } from "../utils/mailto";

export default function HomePage({ onOpenVideo }) {
  const heroRef = useRef(null);
  const [videoError, setVideoError] = useState(false);
  const { addToCart } = useCart();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroTextY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  const spotlightProduct = PRODUCTS[1]; // Signature Sculpted Love Birds
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);

  const renderCollectionCard = (col, idx) => (
    <Link
      key={col.id}
      to={`/products?category=${encodeURIComponent(col.name)}`}
      data-cursor="product"
      data-cursor-label="View"
      className="group relative flex h-full flex-col overflow-hidden border border-[var(--border-color)] bg-[var(--bg-card)]"
    >
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={col.image}
          alt={col.alt}
          loading="lazy"
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
          0{idx + 1} • {col.subtitle}
        </p>
        <h3 className="mt-2 font-serif text-2xl text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
          {col.name}
        </h3>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          {col.description}
        </p>
      </div>
    </Link>
  );

  const renderPackageCard = (pkg) => (
    <div
      key={pkg.id}
      className={`relative flex h-full flex-col justify-between border p-6 transition-all sm:p-7 ${pkg.isPopular
          ? "border-[var(--accent-gold)] bg-[var(--bg-card)] shadow-[0_24px_60px_rgba(198,164,106,0.12)]"
          : "border-[var(--border-color)] bg-[var(--bg-card)]"
        }`}
    >
      {pkg.isPopular && (
        <span className="absolute -top-3 left-6 rounded-full bg-[var(--accent-gold)] px-3.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#171715] sm:left-7">
          {pkg.popularLabel}
        </span>
      )}
      <div>
        <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
          {pkg.tier}
        </span>
        <h3 className="mt-2 font-serif text-3xl text-[var(--text-primary)]">
          {pkg.name}
        </h3>
        <p className="mt-2 font-serif text-3xl text-[var(--accent-gold)]">
          {pkg.price}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
          {pkg.tagline}
        </p>
        <ul className="mt-5 space-y-2.5 border-t border-[var(--border-color)] pt-5 text-sm">
          {pkg.includes.map((inc) => (
            <li key={inc} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
              <span className="text-[var(--text-primary)]/90">{inc}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() =>
            addToCart(
              {
                ...pkg,
                category: "Special Gift Collections",
              },
              1,
              pkg.customization
            )
          }
          className="rounded-full bg-[var(--accent-gold)] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171715]"
        >
          Add To Cart
        </button>
        <a
          href={buildProductInquiryMailto({
            name: `${pkg.name} Package`,
            price: pkg.price,
            category: "Special Gift Packages",
          })}
          className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-color)] px-4 py-2.5 text-[11px] uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent-gold)]"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>Inquire</span>
        </a>
      </div>
    </div>
  );

  return (
    <div>
      {/* 1. FULL-SCREEN CINEMATIC HERO WITH VIDEO + STATIC FALLBACK */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#171715] pt-24 pb-16 text-[#F5F0E8]"
      >
        {/* Background Video or Static Fallback */}
        <div className="absolute inset-0">
          {!videoError ? (
            <video
              src={heroVideo}
              poster={heroFallbackImg}
              autoPlay
              muted
              loop
              playsInline
              onError={() => setVideoError(true)}
              className="h-full w-full object-cover opacity-55"
            />
          ) : (
            <img
              src={heroFallbackImg}
              alt="Kalakriti Corner artisan sealing a handmade cotton paper envelope"
              className="h-full w-full object-cover opacity-55"
            />
          )}

          {/* Luxury Dark Vignette & Radial Glow */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#171715]/80 via-[#171715]/45 to-[#171715]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(198,164,106,0.12)_0%,transparent_65%)]" />
        </div>

        {/* Subtle Floating Decorative Frames */}
        <motion.div
          aria-hidden="true"
          animate={{ y: [-8, 8, -8] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute top-32 left-8 hidden h-32 w-24 border border-[#C6A46A]/25 lg:block"
        />
        <motion.div
          aria-hidden="true"
          animate={{ y: [10, -10, 10] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-10 bottom-28 hidden h-36 w-28 border border-[#B77E85]/25 lg:block"
        />

        {/* Hero Typography Content */}
        <motion.div
          style={{ y: heroTextY, opacity: heroOpacity }}
          className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#C6A46A]/40 bg-black/40 px-4 py-1.5 backdrop-blur-md"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#C6A46A]" />
            <span className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#F5F0E8]/90">
              {BRAND_CONFIG.tagline}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif text-4xl leading-[1.05] font-normal tracking-tight text-[#F5F0E8] sm:text-6xl lg:text-[4.6rem]"
          >
            Artistry In Every <span className="italic text-[#C6A46A]">Detail</span>.
            <br />
            Love In Every Creation.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.22 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#F5F0E8]/80 sm:text-lg"
          >
            {BRAND_CONFIG.heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.34 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/collections"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#C6A46A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171715] transition-all hover:bg-[#D5B67E] hover:shadow-[0_14px_34px_rgba(198,164,106,0.3)]"
            >
              <span>Explore Our Collection</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-full border border-[#F5F0E8]/35 bg-black/30 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F5F0E8] backdrop-blur-md transition-colors hover:border-[#C6A46A] hover:text-[#C6A46A]"
            >
              <span>Discover Our Story</span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <a
          href="#interactive-showcase"
          aria-label="Scroll to interactive product showcase"
          className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-[#F5F0E8]/65 transition-colors hover:text-[#C6A46A]"
        >
          <span className="text-[10px] uppercase tracking-[0.26em]">Scroll</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </a>
      </section>

      {/* 2. INTERACTIVE 3D SPOTLIGHT & CINEMATIC PRODUCT SHOWCASE */}
      <section
        id="interactive-showcase"
        className="atelier-grain border-b border-[var(--border-color)] bg-[var(--bg-primary)] py-24 sm:py-28 theme-transition"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          {/* 3D Spotlight Feature */}
          <div className="grid items-center gap-12 border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="lg:col-span-6">
              <Interactive3DStage
                images={spotlightProduct.images}
                alt={spotlightProduct.alt}
                hasVideo={Boolean(spotlightProduct.video)}
                onOpenVideo={() => onOpenVideo(spotlightProduct)}
              />
            </div>

            <div className="lg:col-span-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent-gold)]">
                360° Atelier Spotlight
              </p>
              <h2 className="mt-3 font-editorial-display text-4xl font-normal leading-tight text-[var(--text-primary)] sm:text-5xl">
                {spotlightProduct.name}
              </h2>
              <p className="mt-3 font-serif text-2xl text-[var(--accent-gold)]">
                {spotlightProduct.price}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {spotlightProduct.detailedDescription}
              </p>

              <div className="mt-7 grid grid-cols-2 gap-4 border-y border-[var(--border-color)] py-5">
                {spotlightProduct.specifications.slice(0, 2).map((spec) => (
                  <div key={spec.label}>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                      {spec.label}
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-primary)]">{spec.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3.5">
                <Link
                  to={`/product/${spotlightProduct.id}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#171715]"
                >
                  <span>Inspect In Full Detail</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => onOpenVideo(spotlightProduct)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Watch Studio Film</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3D Product Gallery Grid */}
          <div className="mt-20 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent-gold)]">
                Interactive Gallery
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal text-[var(--text-primary)] sm:text-5xl">
                Signature Creations
              </h2>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-gold)] hover:underline"
            >
              <span>View All Products</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {featuredProducts.map((product, index) => (
              <Product3DCard
                key={product.id}
                product={product}
                index={index}
                tall={index % 3 === 1}
                onOpenVideo={onOpenVideo}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 3. COLLECTIONS PREVIEW */}
      <section className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] py-24 theme-transition">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent-gold)]">
                Six Distinct Worlds
              </p>
              <h2 className="mt-2 font-serif text-4xl font-normal text-[var(--text-primary)] sm:text-5xl">
                Curated Collections
              </h2>
            </div>
            <Link
              to="/collections"
              className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[var(--accent-gold)] hover:underline"
            >
              <span>Explore All 6 Collections</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Horizontal Auto Slider */}
          <div className="mt-9 sm:hidden">
            <MobileAutoSlider
              items={COLLECTIONS}
              getKey={(col) => col.id}
              renderItem={renderCollectionCard}
              intervalMs={3000}
              label="Curated Collections Mobile Carousel"
            />
          </div>

          {/* Tablet & Desktop 2-col / 3-col Grid (Unchanged) */}
          <div className="mt-12 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {COLLECTIONS.map((col, idx) => renderCollectionCard(col, idx))}
          </div>
        </div>
      </section>

      {/* 4. GIFT PACKAGES PREVIEW */}
      <section className="bg-[var(--bg-primary)] py-24 theme-transition">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent-gold)]">
              Curated Boxes
            </p>
            <h2 className="mt-3 font-serif text-4xl font-normal text-[var(--text-primary)] sm:text-5xl">
              Special Gift Packages
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
              Choose a ready-to-gift tier or customize every detail with our studio.
            </p>
          </div>

          {/* Mobile & Small Tablet Horizontal Auto Slider */}
          <div className="mt-10 lg:hidden">
            <MobileAutoSlider
              items={GIFT_PACKAGES}
              getKey={(pkg) => pkg.id}
              renderItem={renderPackageCard}
              intervalMs={3000}
              label="Special Gift Packages Mobile Carousel"
              topPadding
            />
          </div>

          {/* Desktop 3-Column Layout (Unchanged) */}
          <div className="mt-12 hidden gap-7 lg:grid lg:grid-cols-3">
            {GIFT_PACKAGES.map((pkg) => renderPackageCard(pkg))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-7 py-3 text-xs uppercase tracking-[0.18em] text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <span>Compare Packages &amp; Interactive Preview</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
