import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, Mail, MapPin, MessageCircle } from "lucide-react";
import { BRAND_CONFIG } from "../data/brand";
import { buildGeneralInquiryMailto, buildWhatsAppLink } from "../utils/mailto";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pt-32 pb-24 theme-transition">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent-gold)]">
            Direct Studio Correspondence
          </p>
          <h1 className="mt-3 font-editorial-display text-5xl font-normal text-[var(--text-primary)] sm:text-6xl">
            Contact Us
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            Whether commissioning handmade wedding cards, personalized keepsakes, or a
            curated gift package, connect directly with our atelier.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <a
            href={buildGeneralInquiryMailto("Direct Studio Inquiry")}
            className="group flex flex-col justify-between border border-[var(--border-color)] bg-[var(--bg-card)] p-7 transition-colors hover:border-[var(--accent-gold)]"
          >
            <div className="flex items-center justify-between">
              <Mail className="h-5 w-5 text-[var(--accent-gold)]" />
              <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-gold)]" />
            </div>
            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                Business Email
              </p>
              <p className="mt-1.5 font-serif text-2xl text-[var(--text-primary)]">
                {BRAND_CONFIG.displayDomain}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {BRAND_CONFIG.email}
              </p>
            </div>
          </a>

          <a
            href={BRAND_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between border border-[var(--border-color)] bg-[var(--bg-card)] p-7 transition-colors hover:border-[var(--accent-gold)]"
          >
            <div className="flex items-center justify-between">
              <Instagram className="h-5 w-5 text-[var(--accent-rose)]" />
              <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-gold)]" />
            </div>
            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                Instagram
              </p>
              <p className="mt-1.5 font-serif text-2xl text-[var(--text-primary)]">
                {BRAND_CONFIG.instagramHandle}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Behind-the-scenes craft journal
              </p>
            </div>
          </a>

          <a
            href={buildWhatsAppLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between border border-[var(--border-color)] bg-[var(--bg-card)] p-7 transition-colors hover:border-[var(--accent-gold)]"
          >
            <div className="flex items-center justify-between">
              <MessageCircle className="h-5 w-5 text-[var(--accent-gold)]" />
              <ArrowUpRight className="h-4 w-4 text-[var(--text-secondary)] group-hover:text-[var(--accent-gold)]" />
            </div>
            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                WhatsApp Studio
              </p>
              <p className="mt-1.5 font-serif text-xl text-[var(--text-primary)]">
                {BRAND_CONFIG.whatsappDisplay}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                Quick gifting consultation
              </p>
            </div>
          </a>

          <div className="flex flex-col justify-between border border-[var(--border-color)] bg-[var(--bg-card)] p-7">
            <MapPin className="h-5 w-5 text-[var(--accent-rose)]" />
            <div className="mt-8">
              <p className="text-[10px] uppercase tracking-[0.22em] text-[var(--text-secondary)]">
                Studio Location
              </p>
              <p className="mt-1.5 font-serif text-xl leading-snug text-[var(--text-primary)]">
                {BRAND_CONFIG.location}
              </p>
              <p className="mt-1 text-xs text-[var(--text-secondary)]">
                {BRAND_CONFIG.studioHours}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-6 border border-[var(--border-color)] bg-[var(--bg-secondary)] p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-serif text-3xl text-[var(--text-primary)]">
              Ready to share your vision?
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Open a prefilled email inquiry or explore our Help &amp; Care Guide for
              custom wedding timelines.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildGeneralInquiryMailto("General Craft & Gifting Inquiry")}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#171715]"
            >
              <Mail className="h-4 w-4" />
              <span>Send General Inquiry</span>
            </a>
            <Link
              to="/help"
              className="inline-flex items-center rounded-full border border-[var(--border-color)] px-6 py-3 text-xs uppercase tracking-[0.16em] text-[var(--text-primary)]"
            >
              Help &amp; FAQ
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
