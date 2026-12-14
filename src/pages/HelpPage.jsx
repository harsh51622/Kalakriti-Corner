import { useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Mail, Sparkles } from "lucide-react";
import { HELP_FAQS } from "../data/help";
import { useAssistant } from "../context/AssistantContext";
import { buildGeneralInquiryMailto } from "../utils/mailto";

export default function HelpPage() {
  const [openIdx, setOpenIdx] = useState(0);
  const { openAssistant } = useAssistant();

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pt-32 pb-24 theme-transition">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent-gold)]">
            Studio Guide &amp; Care
          </p>
          <h1 className="mt-3 font-editorial-display text-5xl font-normal text-[var(--text-primary)] sm:text-6xl">
            Help &amp; Support
          </h1>
          <p className="mt-4 text-base text-[var(--text-secondary)]">
            Everything you need to know about handmade inquiries, bespoke timelines,
            and caring for your keepsakes.
          </p>
        </motion.div>

        {/* Interactive Concierge Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 border border-[var(--accent-gold)]/50 bg-[var(--bg-card)] p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <Sparkles className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-gold)]" />
            <div>
              <h2 className="font-serif text-2xl text-[var(--text-primary)]">
                Need quick gift recommendations?
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Launch our Atelier AI Concierge to find creations by occasion or budget.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={openAssistant}
            className="shrink-0 rounded-full bg-[var(--accent-gold)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#171715]"
          >
            Open Concierge
          </button>
        </div>

        {/* FAQ Accordion */}
        <div className="mt-12 divide-y divide-[var(--border-color)] border border-[var(--border-color)] bg-[var(--bg-card)]">
          {HELP_FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={faq.question} className="p-6">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <span className="font-serif text-2xl text-[var(--text-primary)]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[var(--accent-gold)] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-[var(--text-secondary)]">
            Still have a bespoke request?
          </p>
          <a
            href={buildGeneralInquiryMailto("Support & Care Question")}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-7 py-3 text-xs uppercase tracking-[0.16em] text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
          >
            <Mail className="h-4 w-4" />
            <span>Email Studio Support</span>
          </a>
        </div>
      </div>
    </div>
  );
}
