import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { COLLECTIONS } from "../data/collections";

export default function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;
    setTimeout(() => inputRef.current?.focus(), 80);
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/70 px-4 pt-20 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl border border-[var(--border-color)] bg-[var(--bg-card)] p-6 shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-[var(--border-color)] pb-4">
              <Search className="h-5 w-5 text-[var(--accent-gold)]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search handmade love birds, wedding cards, craft papers..."
                className="flex-1 bg-transparent text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                {query ? "Matching Creations" : "Featured Highlights"}
              </p>

              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {results.map((item) => (
                  <Link
                    key={item.id}
                    to={`/product/${item.id}`}
                    onClick={onClose}
                    className="group flex items-center gap-3.5 border border-[var(--border-color)] bg-[var(--bg-primary)]/50 p-3 transition-colors hover:border-[var(--accent-gold)]"
                  >
                    <img
                      src={item.image}
                      alt={item.alt}
                      className="h-16 w-14 shrink-0 object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-serif text-lg text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                        {item.name}
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {item.category} • {item.price}
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--text-secondary)] group-hover:text-[var(--accent-gold)]" />
                  </Link>
                ))}
              </div>

              {results.length === 0 && (
                <p className="py-8 text-center text-sm text-[var(--text-secondary)]">
                  No creations matched “{query}”. Try browsing a collection below.
                </p>
              )}

              <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--border-color)] pt-4">
                {COLLECTIONS.map((col) => (
                  <Link
                    key={col.id}
                    to={`/products?category=${encodeURIComponent(col.name)}`}
                    onClick={onClose}
                    className="rounded-full border border-[var(--border-color)] px-3 py-1 text-[11px] text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                  >
                    {col.name}
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
