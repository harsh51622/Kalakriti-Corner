import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Check,
  Mail,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { PRODUCTS } from "../data/products";
import { COLLECTIONS } from "../data/collections";
import Interactive3DStage from "../components/Interactive3DStage";
import Product3DCard from "../components/Product3DCard";
import { useCart } from "../context/CartContext";
import { buildProductInquiryMailto } from "../utils/mailto";

export default function ProductDetailsPage({ onOpenVideo }) {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  const [selectedCustom, setSelectedCustom] = useState(
    product.customizations?.[0] || ""
  );
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setSelectedCustom(product.customizations?.[0] || "");
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [product]);

  const relatedProducts = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).concat(
    PRODUCTS.filter(
      (p) => p.id !== product.id && p.category !== product.category
    )
  ).slice(0, 3);

  const similarCollections = COLLECTIONS.filter(
    (c) => c.name !== product.category
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pt-28 pb-24 theme-transition">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Back Breadcrumb */}
        <Link
          to="/products"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)] hover:text-[var(--accent-gold)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Products</span>
        </Link>

        {/* Main 2-Column Stage */}
        <div className="mt-8 grid gap-12 lg:grid-cols-12">
          {/* Left: 360° Interactive Viewer + Gallery + Video */}
          <div className="lg:col-span-6">
            <Interactive3DStage
              images={product.images}
              alt={product.alt}
              hasVideo={Boolean(product.video)}
              onOpenVideo={() => onOpenVideo(product)}
            />
          </div>

          {/* Right: Title, Price, Specs, Customizations, Quantity, Cart & Mailto */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                {product.category}
              </span>
              <span className="text-[var(--border-color)]">•</span>
              <span className="rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] px-3 py-0.5 text-[10px] uppercase tracking-[0.16em] text-[var(--text-primary)]">
                {product.availability}
              </span>
            </div>

            <h1 className="mt-3 font-editorial-display text-4xl font-normal leading-tight text-[var(--text-primary)] sm:text-5xl">
              {product.name}
            </h1>

            <p className="mt-3 font-serif text-3xl text-[var(--accent-gold)]">
              {product.price}
            </p>

            <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
              {product.detailedDescription}
            </p>

            {/* Specifications */}
            <div className="mt-7 grid grid-cols-2 gap-4 border-y border-[var(--border-color)] py-5">
              {product.specifications?.map((spec) => (
                <div key={spec.label}>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                    {spec.label}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--text-primary)]">
                    {spec.value}
                  </p>
                </div>
              ))}
            </div>

            {/* Customization Options */}
            {product.customizations?.length > 0 && (
              <div className="mt-7">
                <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--text-primary)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
                  <span>Select Customization</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {product.customizations.map((opt) => {
                    const active = selectedCustom === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setSelectedCustom(opt)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs transition-all ${
                          active
                            ? "border-[var(--accent-gold)] bg-[var(--accent-gold)] text-[#171715] font-medium"
                            : "border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {active && <Check className="h-3 w-3" />}
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity + Cart & Inquiry */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center border border-[var(--border-color)] bg-[var(--bg-card)]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="px-3.5 py-3 text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-10 text-center text-sm font-medium">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="px-3.5 py-3 text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => addToCart(product, quantity, selectedCustom)}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#171715] transition-opacity hover:opacity-90"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add To Cart</span>
              </button>

              <a
                href={buildProductInquiryMailto({
                  name: product.name,
                  price: product.price,
                  category: product.category,
                  customizationNote: selectedCustom,
                  quantity,
                })}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[var(--border-color)] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] sm:w-auto"
              >
                <Mail className="h-4 w-4" />
                <span>Send Inquiry</span>
              </a>
            </div>
          </div>
        </div>

        {/* Below: Product Story & Handmade Process */}
        <div className="mt-20 grid gap-8 border-y border-[var(--border-color)] py-14 md:grid-cols-2">
          <div className="border border-[var(--border-color)] bg-[var(--bg-card)] p-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[var(--accent-gold)]">
              Origin &amp; Inspiration
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[var(--text-primary)]">
              The Product Story
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {product.story}
            </p>
          </div>

          <div className="border border-[var(--border-color)] bg-[var(--bg-card)] p-8">
            <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[var(--accent-rose)]">
              In The Studio
            </p>
            <h2 className="mt-2 font-serif text-3xl text-[var(--text-primary)]">
              Handmade Process
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
              {product.craftProcess}
            </p>
          </div>
        </div>

        {/* Related Products */}
        <div className="mt-20">
          <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[var(--accent-gold)]">
            Pair With
          </p>
          <h2 className="mt-2 font-serif text-4xl text-[var(--text-primary)]">
            Related Creations
          </h2>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((rel, i) => (
              <Product3DCard
                key={rel.id}
                product={rel}
                index={i}
                onOpenVideo={onOpenVideo}
              />
            ))}
          </div>
        </div>

        {/* Similar Collections */}
        <div className="mt-20">
          <h2 className="font-serif text-3xl text-[var(--text-primary)]">
            Similar Collections
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {similarCollections.map((col) => (
              <Link
                key={col.id}
                to={`/products?category=${encodeURIComponent(col.name)}`}
                className="group flex items-center gap-4 border border-[var(--border-color)] bg-[var(--bg-card)] p-4 transition-colors hover:border-[var(--accent-gold)]"
              >
                <img
                  src={col.image}
                  alt={col.alt}
                  className="h-20 w-20 shrink-0 object-cover"
                />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                    {col.subtitle}
                  </p>
                  <p className="mt-1 font-serif text-xl text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                    {col.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
