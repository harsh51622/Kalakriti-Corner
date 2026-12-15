import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Eye, Mail, Play, RotateCw, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import { buildProductInquiryMailto } from "../utils/mailto";

export default function Product3DCard({
  product,
  index = 0,
  onOpenVideo,
  tall = false,
}) {
  const { addToCart } = useCart();
  const [angleIndex, setAngleIndex] = useState(0);
  const [hovered, setHovered] = useState(false);

  const images = product.images?.length ? product.images : [product.image];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 180, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 180, damping: 20 });

  const rotateY = useTransform(springX, [-0.5, 0.5], [-8, 8]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [8, -8]);

  const handleMouseMove = (e) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia &&
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(px);
    mouseY.set(py);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    mouseX.set(0);
    mouseY.set(0);
    setAngleIndex(0);
  };

  const handleMouseEnter = () => {
    setHovered(true);
    if (images.length > 1) {
      setAngleIndex(1);
    }
  };

  const cycleAngle = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setAngleIndex((prev) => (prev + 1) % images.length);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay: (index % 3) * 0.08 }}
      className="perspective-1200 group"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="preserve-3d relative flex h-full flex-col border border-[var(--border-color)] bg-[var(--bg-card)] theme-transition hover:border-[var(--accent-gold)]/70 hover:shadow-[0_24px_60px_rgba(198,164,106,0.12)]"
      >
        {/* Visual Media Stage */}
        <div
          className={`relative overflow-hidden bg-[var(--bg-secondary)] ${
            tall
              ? "aspect-[4/3] sm:aspect-[3/4]"
              : "aspect-[4/3] sm:aspect-[4/5]"
          }`}
        >
          <Link to={`/product/${product.id}`} className="block h-full w-full">
            {images.map((src, idx) => (
              <img
                key={idx}
                src={src}
                alt={`${product.alt} — Angle ${idx + 1}`}
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-700 ease-out ${
                  angleIndex === idx
                    ? "scale-100 opacity-100 group-hover:scale-106"
                    : "scale-105 opacity-0"
                }`}
              />
            ))}
          </Link>

          {/* Top Badges */}
          <div className="pointer-events-none absolute top-3.5 left-3.5 flex flex-wrap gap-1.5">
            <span className="rounded-full bg-black/65 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#F5F0E8] backdrop-blur-md">
              {product.availability}
            </span>
            {product.isNewArrival && (
              <span className="rounded-full bg-[var(--accent-gold)] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171715]">
                New
              </span>
            )}
          </div>

          {/* 360 / Angle Cycle Button */}
          {images.length > 1 && (
            <button
              type="button"
              onClick={cycleAngle}
              title="Rotate product angle"
              aria-label="Rotate product angle"
              className="absolute top-3.5 right-3.5 flex items-center gap-1 rounded-full border border-white/25 bg-black/60 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#F5F0E8] backdrop-blur-md transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <RotateCw className="h-3 w-3" />
              <span>360°</span>
            </button>
          )}

          {/* Floating Quick Actions */}
          <div
            className={`absolute inset-x-3.5 bottom-3.5 flex items-center justify-between gap-2 transition-all duration-300 ${
              hovered
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-95 lg:translate-y-4 lg:opacity-0"
            }`}
          >
            {product.video && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenVideo?.(product);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-black/75 px-3.5 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F5F0E8] backdrop-blur-md transition-colors hover:bg-[var(--accent-gold)] hover:text-[#171715]"
              >
                <Play className="h-3 w-3 fill-current" />
                <span>Film</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => addToCart(product, 1)}
              className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-gold)] px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#171715] shadow-md transition-transform hover:scale-105"
            >
              <ShoppingBag className="h-3 w-3" />
              <span>Add To Cart</span>
            </button>
          </div>

          {/* Angle Dots */}
          {images.length > 1 && (
            <div className="pointer-events-none absolute inset-x-0 bottom-14 flex justify-center gap-1.5">
              {images.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    angleIndex === idx
                      ? "w-5 bg-[var(--accent-gold)]"
                      : "w-1.5 bg-white/45"
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Copy & Actions */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                {product.category}
              </span>
              <span className="font-serif text-lg font-medium text-[var(--text-primary)] sm:text-xl">
                {product.price}
              </span>
            </div>

            <Link to={`/product/${product.id}`}>
              <h3 className="mt-1.5 font-serif text-xl font-normal leading-snug text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-gold)] sm:mt-2 sm:text-2xl">
                {product.name}
              </h3>
            </Link>

            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:mt-2 sm:line-clamp-none sm:text-sm">
              {product.shortDescription}
            </p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[var(--border-color)] pt-3.5 sm:mt-5 sm:gap-2.5 sm:pt-4">
            <Link
              to={`/product/${product.id}`}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-color)] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>View Details</span>
            </Link>

            <a
              href={buildProductInquiryMailto({
                name: product.name,
                price: product.price,
                category: product.category,
              })}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--bg-secondary)] px-3 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-primary)] transition-colors hover:bg-[var(--accent-rose)] hover:text-[#171715]"
            >
              <Mail className="h-3.5 w-3.5" />
              <span>Inquire</span>
            </a>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
