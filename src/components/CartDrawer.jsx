import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { buildCartInquiryMailto } from "../utils/mailto";

export default function CartDrawer() {
  const {
    items,
    totalCount,
    subtotal,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
  } = useCart();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeDrawer}
          className="fixed inset-0 z-[70] flex justify-end bg-black/60 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping Cart Drawer"
            className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-color)] px-6 py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-5 w-5 text-[var(--accent-gold)]" />
                <div>
                  <h2 className="font-serif text-2xl font-normal">Your Bag</h2>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                    {totalCount} {totalCount === 1 ? "Creation" : "Creations"} Selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label="Close cart drawer"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--accent-gold)]">
                    <ShoppingBag className="h-6 w-6 stroke-[1.4]" />
                  </div>
                  <p className="mt-5 font-serif text-2xl">Your curated bag is empty</p>
                  <p className="mt-2 max-w-xs text-sm text-[var(--text-secondary)]">
                    Explore our handmade love birds, craft papers, or curated gift
                    packages to begin building your inquiry.
                  </p>
                  <Link
                    to="/products"
                    onClick={closeDrawer}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#171715]"
                  >
                    <span>Browse Creations</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.cartKey}
                      className="flex gap-4 border border-[var(--border-color)] bg-[var(--bg-card)] p-3.5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-24 w-20 shrink-0 object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] uppercase tracking-[0.18em] text-[var(--accent-gold)]">
                              {item.category}
                            </p>
                            <h3 className="font-serif text-lg leading-snug">
                              {item.name}
                            </h3>
                            {item.customization && (
                              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                                {item.customization}
                              </p>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={() => removeItem(item.cartKey)}
                            aria-label={`Remove ${item.name}`}
                            className="text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-rose)]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[var(--border-color)]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.cartKey, -1)}
                              aria-label="Decrease quantity"
                              className="px-2.5 py-1 text-xs hover:bg-[var(--bg-secondary)]"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 text-xs font-medium">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.cartKey, 1)}
                              aria-label="Increase quantity"
                              className="px-2.5 py-1 text-xs hover:bg-[var(--bg-secondary)]"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="font-serif text-lg text-[var(--accent-gold)]">
                            ₹{(item.priceNumeric * item.quantity).toLocaleString("en-IN")}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)] px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                    Estimated Subtotal
                  </span>
                  <span className="font-serif text-2xl text-[var(--accent-gold)]">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>
                <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
                  No online payment is charged. Clicking below opens an email inquiry
                  prefilled with your selected items.
                </p>

                <div className="mt-4 grid gap-2.5">
                  <a
                    href={buildCartInquiryMailto(items, subtotal)}
                    className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-gold)] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#171715] transition-opacity hover:opacity-90"
                  >
                    <Mail className="h-4 w-4" />
                    <span>Send Cart Inquiry via Email</span>
                  </a>
                  <Link
                    to="/cart"
                    onClick={closeDrawer}
                    className="flex w-full items-center justify-center rounded-full border border-[var(--border-color)] px-5 py-2.5 text-xs uppercase tracking-[0.16em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)]"
                  >
                    View Full Cart Page
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
