import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Mail, ShoppingBag, Sparkles } from "lucide-react";
import { GIFT_PACKAGES } from "../data/packages";
import { useCart } from "../context/CartContext";
import { buildProductInquiryMailto } from "../utils/mailto";

export default function GiftPackagesPage() {
  const { addToCart } = useCart();
  const [previewId, setPreviewId] = useState(GIFT_PACKAGES[1].id);
  const activePreview =
    GIFT_PACKAGES.find((p) => p.id === previewId) || GIFT_PACKAGES[0];

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pt-32 pb-24 theme-transition">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent-gold)]">
            Curated Experiences
          </p>
          <h1 className="mt-3 font-editorial-display text-5xl font-normal text-[var(--text-primary)] sm:text-6xl">
            Gift Packages
          </h1>
          <p className="mt-4 text-base text-[var(--text-secondary)]">
            Three signature tiers thoughtfully wrapped in linen boxes, silk ribbons, and
            wax-sealed notes.
          </p>
        </motion.div>

        {/* Three Package Cards */}
        <div className="mt-14 grid items-stretch gap-8 lg:grid-cols-3">
          {GIFT_PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className={`relative flex flex-col justify-between border bg-[var(--bg-card)] transition-all ${
                pkg.isPopular
                  ? "border-[var(--accent-gold)] shadow-[0_26px_65px_rgba(198,164,106,0.16)] lg:-translate-y-2"
                  : "border-[var(--border-color)]"
              }`}
            >
              {pkg.isPopular && (
                <div className="absolute -top-3.5 left-6 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-gold)] px-4 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#171715]">
                  <Sparkles className="h-3 w-3" />
                  <span>{pkg.popularLabel}</span>
                </div>
              )}

              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[var(--bg-secondary)]">
                  <img
                    src={pkg.image}
                    alt={`${pkg.name} handmade gift package`}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="p-7">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                      {pkg.tier}
                    </span>
                    <span className="text-[11px] text-[var(--text-secondary)]">
                      {pkg.deliveryNote}
                    </span>
                  </div>

                  <h2 className="mt-2 font-serif text-3xl text-[var(--text-primary)]">
                    {pkg.name}
                  </h2>
                  <p className="mt-2 font-serif text-3xl text-[var(--accent-gold)]">
                    {pkg.price}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {pkg.tagline}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[var(--border-color)] pt-5 text-sm">
                    {pkg.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-2.5">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-5 border-l-2 border-[var(--accent-rose)] pl-3 text-xs text-[var(--text-secondary)]">
                    <strong className="text-[var(--text-primary)]">Customization:</strong>{" "}
                    {pkg.customization}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 px-7 pb-7">
                <button
                  type="button"
                  onClick={() =>
                    addToCart(
                      { ...pkg, category: "Special Gift Collections" },
                      1,
                      pkg.customization
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent-gold)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#171715]"
                >
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>Add To Cart</span>
                </button>
                <a
                  href={buildProductInquiryMailto({
                    name: `${pkg.name} Gift Package`,
                    price: pkg.price,
                    category: "Special Gift Packages",
                    customizationNote: pkg.customization,
                  })}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[var(--border-color)] px-4 py-3 text-[11px] uppercase tracking-[0.14em] text-[var(--text-primary)] hover:border-[var(--accent-gold)]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Send Inquiry</span>
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Animated Interactive Package Preview */}
        <div className="mt-24 border border-[var(--border-color)] bg-[var(--bg-secondary)] p-6 sm:p-10 lg:p-14">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-color)] pb-6">
            <div>
              <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[var(--accent-gold)]">
                Interactive Unboxing Preview
              </p>
              <h2 className="mt-1 font-serif text-3xl text-[var(--text-primary)]">
                Inspect Inside Each Box
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {GIFT_PACKAGES.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setPreviewId(pkg.id)}
                  className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] transition-all ${
                    previewId === pkg.id
                      ? "bg-[var(--accent-gold)] text-[#171715] font-semibold"
                      : "border border-[var(--border-color)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {pkg.name} ({pkg.price})
                </button>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePreview.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mt-8 grid items-center gap-10 lg:grid-cols-12"
            >
              <div className="overflow-hidden border border-[var(--border-color)] lg:col-span-5">
                <img
                  src={activePreview.image}
                  alt={activePreview.name}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              <div className="lg:col-span-7">
                <span className="text-xs uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                  {activePreview.tier} • {activePreview.price}
                </span>
                <h3 className="mt-2 font-serif text-4xl text-[var(--text-primary)]">
                  {activePreview.name}
                </h3>
                <p className="mt-3 text-base text-[var(--text-secondary)]">
                  {activePreview.tagline}
                </p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {activePreview.includes.map((inc, idx) => (
                    <div
                      key={inc}
                      className="flex items-start gap-3 border border-[var(--border-color)] bg-[var(--bg-card)] p-4"
                    >
                      <span className="font-serif text-lg text-[var(--accent-gold)]">
                        0{idx + 1}
                      </span>
                      <span className="text-sm text-[var(--text-primary)]">{inc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Comparison Table */}
        <div className="mt-20 overflow-x-auto border border-[var(--border-color)] bg-[var(--bg-card)]">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-[var(--border-color)] bg-[var(--bg-secondary)] text-xs uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              <tr>
                <th className="p-5 font-medium">Feature</th>
                {GIFT_PACKAGES.map((p) => (
                  <th key={p.id} className="p-5 font-medium">
                    {p.name} ({p.price})
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-color)]">
              {[
                {
                  feature: "Handmade Craft Papers",
                  vals: ["6 Sheets", "Botanical Set", "Full Archival Suite"],
                },
                {
                  feature: "Sculpted Love Birds",
                  vals: ["Mini Accent", "Full Pair Included", "Custom Pair + Tag"],
                },
                {
                  feature: "Wax-Sealed Personal Note",
                  vals: ["Optional", "Included", "Hand Calligraphed"],
                },
                {
                  feature: "Linen Collector Box",
                  vals: ["Ribbon Sleeve", "Keepsake Box", "Collector Chest"],
                },
              ].map((row) => (
                <tr key={row.feature}>
                  <td className="p-5 font-medium text-[var(--text-primary)]">
                    {row.feature}
                  </td>
                  {row.vals.map((val, i) => (
                    <td key={i} className="p-5 text-[var(--text-secondary)]">
                      {val}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
