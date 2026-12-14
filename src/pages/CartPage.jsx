import { Link } from "react-router-dom";
import { ArrowRight, Mail, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { buildCartInquiryMailto } from "../utils/mailto";

export default function CartPage() {
  const { items, subtotal, totalCount, updateQuantity, removeItem, clearCart } =
    useCart();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pt-32 pb-24 theme-transition">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-color)] pb-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent-gold)]">
              Curated Selection
            </p>
            <h1 className="mt-2 font-editorial-display text-5xl font-normal text-[var(--text-primary)]">
              Shopping Cart
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={clearCart}
              className="text-xs uppercase tracking-[0.16em] text-[var(--text-secondary)] hover:text-[var(--accent-rose)]"
            >
              Clear Bag
            </button>
          )}
        </div>

        {items.length === 0 ? (
          <div className="mt-14 border border-[var(--border-color)] bg-[var(--bg-card)] px-6 py-20 text-center">
            <ShoppingBag className="mx-auto h-10 w-10 text-[var(--accent-gold)] stroke-[1.3]" />
            <h2 className="mt-5 font-serif text-3xl text-[var(--text-primary)]">
              Your cart is currently empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">
              Add handmade craft papers, sculpted love birds, or curated gift packages to
              prepare an email inquiry with estimated pricing.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#171715]"
              >
                <span>Browse Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/packages"
                className="inline-flex items-center rounded-full border border-[var(--border-color)] px-7 py-3 text-xs uppercase tracking-[0.16em] text-[var(--text-primary)]"
              >
                Explore Gift Packages
              </Link>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            {/* Cart Items List */}
            <div className="space-y-4 lg:col-span-8">
              {items.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex flex-col gap-5 border border-[var(--border-color)] bg-[var(--bg-card)] p-5 sm:flex-row sm:items-center"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-28 w-24 shrink-0 object-cover"
                  />
                  <div className="flex-1">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--accent-gold)]">
                      {item.category}
                    </p>
                    <h2 className="mt-1 font-serif text-2xl text-[var(--text-primary)]">
                      {item.name}
                    </h2>
                    {item.customization && (
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">
                        Customization: {item.customization}
                      </p>
                    )}
                    <p className="mt-2 text-sm text-[var(--text-secondary)]">
                      Unit Price: {item.price}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-6 sm:flex-col sm:items-end">
                    <div className="inline-flex items-center border border-[var(--border-color)]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartKey, -1)}
                        aria-label="Decrease quantity"
                        className="px-3 py-1.5 hover:bg-[var(--bg-secondary)]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-8 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.cartKey, 1)}
                        aria-label="Increase quantity"
                        className="px-3 py-1.5 hover:bg-[var(--bg-secondary)]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-serif text-2xl text-[var(--accent-gold)]">
                        ₹{(item.priceNumeric * item.quantity).toLocaleString("en-IN")}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.cartKey)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[var(--text-secondary)] hover:text-[var(--accent-rose)]"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Panel */}
            <aside className="lg:col-span-4">
              <div className="border border-[var(--border-color)] bg-[var(--bg-card)] p-7">
                <h2 className="font-serif text-3xl text-[var(--text-primary)]">
                  Inquiry Summary
                </h2>
                <div className="mt-6 space-y-3 border-b border-[var(--border-color)] pb-5 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">Selected Items</span>
                    <span>{totalCount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[var(--text-secondary)]">Packaging</span>
                    <span className="text-[var(--accent-gold)]">Studio Gift Wrap</span>
                  </div>
                </div>

                <div className="mt-5 flex items-baseline justify-between">
                  <span className="text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                    Estimated Total
                  </span>
                  <span className="font-serif text-3xl text-[var(--accent-gold)]">
                    ₹{subtotal.toLocaleString("en-IN")}
                  </span>
                </div>

                <p className="mt-4 border-l-2 border-[var(--accent-rose)] pl-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                  Frontend inquiry only — no online payment or automatic order is placed.
                  Sending opens your email client prefilled with this summary so our
                  studio can confirm availability and personalization.
                </p>

                <a
                  href={buildCartInquiryMailto(items, subtotal)}
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171715] transition-opacity hover:opacity-90"
                >
                  <Mail className="h-4 w-4" />
                  <span>Send Inquiry via Email</span>
                </a>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
