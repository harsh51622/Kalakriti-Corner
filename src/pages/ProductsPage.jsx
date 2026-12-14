import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PRODUCTS } from "../data/products";
import { COLLECTIONS } from "../data/collections";
import Product3DCard from "../components/Product3DCard";

export default function ProductsPage({ onOpenVideo }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [spotlightFilter, setSpotlightFilter] = useState("all");

  const categories = useMemo(
    () => ["All", ...COLLECTIONS.map((c) => c.name)],
    []
  );

  const handleCategoryChange = (cat) => {
    setCategory(cat);
    if (cat === "All") {
      searchParams.delete("category");
    } else {
      searchParams.set("category", cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = PRODUCTS.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (spotlightFilter === "new" && !item.isNewArrival) return false;
      if (spotlightFilter === "featured" && !item.isFeatured) return false;
      if (spotlightFilter === "bestsellers" && !item.isBestSeller) return false;
      if (spotlightFilter === "instock" && item.availability !== "In Stock")
        return false;

      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q)
      );
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceNumeric - b.priceNumeric);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceNumeric - a.priceNumeric);
    }
    return list;
  }, [category, search, sortBy, spotlightFilter]);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pt-32 pb-24 theme-transition">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent-gold)]">
              Atelier Catalog
            </p>
            <h1 className="mt-3 font-editorial-display text-5xl font-normal text-[var(--text-primary)] sm:text-6xl">
              All Creations
            </h1>
            <p className="mt-3 max-w-xl text-sm text-[var(--text-secondary)] sm:text-base">
              Hover over any piece for interactive 3D tilt, 360° angle rotation, studio
              video previews, or instant cart addition.
            </p>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative w-full sm:w-72">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--text-secondary)]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search creations..."
                aria-label="Search products"
                className="w-full rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] py-2.5 pr-9 pl-10 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-3 -translate-y-1/2 text-[var(--text-secondary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="relative flex items-center">
              <SlidersHorizontal className="pointer-events-none absolute left-3.5 h-3.5 w-3.5 text-[var(--accent-gold)]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] py-2.5 pr-6 pl-9 text-xs uppercase tracking-[0.12em] text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
              >
                <option value="featured">Sort: Curated Order</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Category Tabs */}
        <div className="mt-10 flex flex-wrap gap-2 border-t border-[var(--border-color)] pt-5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all ${
                category === cat
                  ? "bg-[var(--accent-gold)] text-[#171715]"
                  : "border border-[var(--border-color)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--text-primary)]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Highlight & Availability Filters */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-color)] pb-5">
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: "All Status" },
              { id: "new", label: "New Arrivals" },
              { id: "featured", label: "Featured" },
              { id: "bestsellers", label: "Best Sellers" },
              { id: "instock", label: "In Stock Only" },
            ].map((pill) => (
              <button
                key={pill.id}
                type="button"
                onClick={() => setSpotlightFilter(pill.id)}
                className={`rounded-full px-3.5 py-1 text-[11px] uppercase tracking-[0.12em] transition-colors ${
                  spotlightFilter === pill.id
                    ? "bg-[var(--accent-rose)] text-[#171715] font-medium"
                    : "bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {pill.label}
              </button>
            ))}
          </div>

          <span className="text-xs text-[var(--text-secondary)]">
            {filtered.length} {filtered.length === 1 ? "creation" : "creations"} shown
          </span>
        </div>

        {/* Editorial Staggered Grid */}
        {filtered.length > 0 ? (
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product, index) => (
              <Product3DCard
                key={product.id}
                product={product}
                index={index}
                tall={index % 2 === 1}
                onOpenVideo={onOpenVideo}
              />
            ))}
          </div>
        ) : (
          <div className="mt-14 border border-[var(--border-color)] bg-[var(--bg-card)] px-6 py-16 text-center">
            <p className="font-serif text-3xl text-[var(--text-primary)]">
              No matching handmade pieces
            </p>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Reset your search or category filter to view the full collection.
            </p>
            <button
              type="button"
              onClick={() => {
                handleCategoryChange("All");
                setSpotlightFilter("all");
                setSearch("");
              }}
              className="mt-6 rounded-full bg-[var(--accent-gold)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171715]"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
