import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COLLECTIONS } from "../data/collections";
import { PRODUCTS } from "../data/products";

export default function CollectionsPage() {
  const getCount = (colName) =>
    PRODUCTS.filter((p) => p.category === colName).length;

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pt-32 pb-24 theme-transition">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent-gold)]">
            Atelier Archive
          </p>
          <h1 className="mt-3 font-editorial-display text-5xl font-normal text-[var(--text-primary)] sm:text-6xl">
            Our Collections
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Six handmade worlds spanning archival cotton craft papers, sculpted love
            birds, wedding invitation suites, botanical reliefs, and keepsake gifting.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {COLLECTIONS.map((col, idx) => {
            const count = getCount(col.name);
            return (
              <motion.article
                key={col.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: idx * 0.08 }}
                className="group flex flex-col overflow-hidden border border-[var(--border-color)] bg-[var(--bg-card)] transition-all hover:border-[var(--accent-gold)]/70 hover:shadow-[var(--shadow-luxury)]"
              >
                <Link
                  to={`/products?category=${encodeURIComponent(col.name)}`}
                  data-cursor="product"
                  data-cursor-label="Explore"
                  className="relative aspect-[4/5] overflow-hidden bg-[var(--bg-secondary)]"
                >
                  <img
                    src={col.image}
                    alt={col.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute top-4 left-4 rounded-full bg-black/65 px-3.5 py-1 text-[10px] uppercase tracking-[0.2em] text-[#F5F0E8] backdrop-blur-md">
                    {col.accentNote}
                  </div>
                  <div className="absolute bottom-4 left-4 rounded-full bg-[var(--accent-gold)] px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#171715]">
                    {count} {count === 1 ? "Creation" : "Creations"}
                  </div>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                      0{idx + 1} — {col.subtitle}
                    </p>
                    <h2 className="mt-2 font-serif text-3xl font-normal text-[var(--text-primary)]">
                      {col.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {col.description}
                    </p>
                  </div>

                  <Link
                    to={`/products?category=${encodeURIComponent(col.name)}`}
                    className="mt-6 inline-flex items-center justify-between border-t border-[var(--border-color)] pt-4 text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-gold)]"
                  >
                    <span>Explore Collection</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
