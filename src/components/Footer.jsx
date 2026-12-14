import { Link } from "react-router-dom";
import { Instagram, Mail, Sparkles } from "lucide-react";
import { BRAND_CONFIG } from "../data/brand";
import { COLLECTIONS } from "../data/collections";
import { buildGeneralInquiryMailto } from "../utils/mailto";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)] text-[var(--text-primary)] theme-transition">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-12 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex flex-col leading-none">
              <span className="font-serif text-3xl font-normal tracking-[0.03em]">
                Kalakriti{" "}
                <span className="italic text-[var(--accent-gold)]">Corner</span>
              </span>
              <span className="mt-1.5 text-[10px] uppercase tracking-[0.26em] text-[var(--text-secondary)]">
                {BRAND_CONFIG.tagline}
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[var(--text-secondary)]">
              {BRAND_CONFIG.description}
            </p>

            <div className="mt-7 border border-[var(--border-color)] bg-[var(--bg-card)] p-5">
              <div className="flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>Atelier Lookbook &amp; Commissions</span>
              </div>
              <p className="mt-2 font-serif text-lg italic text-[var(--text-primary)]">
                Inquire directly for wedding card samples, custom love birds, or bespoke
                gifting.
              </p>
              <a
                href={buildGeneralInquiryMailto("Atelier Lookbook & Custom Quote")}
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171715] transition-opacity hover:opacity-90"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Request By Email</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
              {[
                { label: "Home", to: "/" },
                { label: "Collections", to: "/collections" },
                { label: "All Products", to: "/products" },
                { label: "Gift Packages", to: "/packages" },
                { label: "Shopping Cart", to: "/cart" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="transition-colors hover:text-[var(--accent-gold)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Links */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              Atelier &amp; Support
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[var(--text-secondary)]">
              {[
                { label: "About Our Brand", to: "/about" },
                { label: "Our Artisans & Team", to: "/team" },
                { label: "Contact Us", to: "/contact" },
                { label: "Help, Care & FAQ", to: "/help" },
              ].map((l) => (
                <li key={l.to}>
                  <Link
                    to={l.to}
                    className="transition-colors hover:text-[var(--accent-gold)]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collections & Social */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              Collections
            </h3>
            <ul className="mt-5 space-y-2 text-sm text-[var(--text-secondary)]">
              {COLLECTIONS.map((col) => (
                <li key={col.id}>
                  <Link
                    to={`/products?category=${encodeURIComponent(col.name)}`}
                    className="transition-colors hover:text-[var(--accent-gold)]"
                  >
                    {col.name}
                  </Link>
                </li>
              ))}
            </ul>

            <a
              href={BRAND_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[var(--text-primary)] hover:text-[var(--accent-gold)]"
            >
              <Instagram className="h-4 w-4 text-[var(--accent-rose)]" />
              <span>{BRAND_CONFIG.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[var(--border-color)] pt-8 text-xs text-[var(--text-secondary)] sm:flex-row">
          <p>
            © {BRAND_CONFIG.copyrightYear} {BRAND_CONFIG.name}. All rights reserved.
          </p>
          <p className="font-serif text-sm italic text-[var(--accent-gold)]">
            {BRAND_CONFIG.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
