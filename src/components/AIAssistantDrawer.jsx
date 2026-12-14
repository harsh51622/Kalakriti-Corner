import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Send, Sparkles, X } from "lucide-react";
import { useAssistant } from "../context/AssistantContext";
import { AI_CONCIERGE_SUGGESTIONS } from "../data/help";
import { PRODUCTS } from "../data/products";
import { GIFT_PACKAGES } from "../data/packages";

export default function AIAssistantDrawer() {
  const { isOpen, closeAssistant } = useAssistant();
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Welcome to Kalakriti Corner Atelier. Ask me about handmade love birds, wedding invitation timelines, gifts by budget, or how to send an inquiry.",
    },
  ]);

  const replyForPrompt = (promptText) => {
    const q = promptText.toLowerCase();

    // Check matching products
    const matchedProducts = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    );

    if (q.includes("500") || q.includes("budget") || q.includes("cheap") || q.includes("under")) {
      return {
        role: "assistant",
        text: "Under ₹500, we suggest Deckle-Edge Botanical Craft Paper (₹199), Heirloom Handmade Wedding Cards (₹299), Personalized Wax-Sealed Letter Kit (₹399), Couple Love Bird Keepsake Tray (₹499), or our Little Love Gift Package (₹499).",
        route: "/products",
        cta: "Explore All Under ₹500",
      };
    }

    if (q.includes("package") || q.includes("gift") || q.includes("anniversary") || q.includes("hamper")) {
      return {
        role: "assistant",
        text: `We curate three signature packages: ${GIFT_PACKAGES.map(
          (p) => `${p.name} (${p.price})`
        ).join(", ")}. Special Moments (₹999) is our most loved romantic pairing.`,
        route: "/packages",
        cta: "Compare Gift Packages",
      };
    }

    if (q.includes("wedding") || q.includes("card") || q.includes("invite")) {
      return {
        role: "assistant",
        text: "Our Heirloom Handmade Wedding Cards (₹299) and Hand-Stitched Linen Vow Books (₹599) are pulled on 280–320 GSM cotton rag paper. We recommend inquiring 4–6 weeks ahead for custom wax seals.",
        route: "/product/prod-wedding-suite",
        cta: "View Wedding Cards",
      };
    }

    if (matchedProducts.length > 0) {
      const top = matchedProducts[0];
      return {
        role: "assistant",
        text: `You may love ${top.name} (${top.price}) from ${top.category}. ${top.shortDescription}`,
        route: `/product/${top.id}`,
        cta: `Inspect ${top.name}`,
      };
    }

    return {
      role: "assistant",
      text: "I can help you match handmade creations to an occasion, check lead times, or guide you to our Care & Help page. Try tapping one of the curated prompts below.",
      route: "/help",
      cta: "Open Help & FAQ",
    };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    const response = replyForPrompt(trimmed);
    setMessages((prev) => [...prev, { role: "user", text: trimmed }, response]);
    setInput("");
  };

  const handleSuggestion = (s) => {
    setMessages((prev) => [
      ...prev,
      { role: "user", text: s.label },
      {
        role: "assistant",
        text: s.reply,
        route: s.recommendedRoute,
        cta: s.ctaLabel,
      },
    ]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeAssistant}
          className="fixed inset-0 z-[75] flex justify-end bg-black/60 backdrop-blur-sm"
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Atelier AI Gift Concierge"
            className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-color)] bg-[var(--bg-primary)] text-[var(--text-primary)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-color)] px-6 py-5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent-gold)]/15 text-[var(--accent-gold)]">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h2 className="font-serif text-2xl font-normal">Atelier Concierge</h2>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                    Interactive Gift &amp; Craft Guide
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeAssistant}
                aria-label="Close concierge"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] hover:border-[var(--accent-gold)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 space-y-4 overflow-y-auto px-6 py-5">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-[var(--accent-gold)] text-[#171715]"
                        : "border border-[var(--border-color)] bg-[var(--bg-card)] text-[var(--text-primary)]"
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.route && (
                      <Link
                        to={msg.route}
                        onClick={closeAssistant}
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-gold)] hover:underline"
                      >
                        <span>{msg.cta}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Prompt Chips + Input */}
            <div className="border-t border-[var(--border-color)] bg-[var(--bg-secondary)] p-5">
              <p className="mb-2.5 text-[10px] uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                Quick Studio Prompts
              </p>
              <div className="mb-4 flex flex-wrap gap-2">
                {AI_CONCIERGE_SUGGESTIONS.map((s) => (
                  <button
                    key={s.label}
                    type="button"
                    onClick={() => handleSuggestion(s)}
                    className="rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-3 py-1.5 text-xs text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about love birds, wedding cards..."
                  className="flex-1 rounded-full border border-[var(--border-color)] bg-[var(--bg-card)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Ask concierge"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--accent-gold)] text-[#171715] transition-opacity hover:opacity-90"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
