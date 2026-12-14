import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronDown,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { useTheme } from "../context/ThemeContext";
import { useCart } from "../context/CartContext";
import { useAssistant } from "../context/AssistantContext";
import { COLLECTIONS } from "../data/collections";

const PRIMARY_LINKS = [
  { label: "Home", to: "/" },
  { label: "Collections", to: "/collections", hasDropdown: "collections" },
  { label: "Products", to: "/products" },
  { label: "Gift Packages", to: "/packages" },
  { label: "About Us", to: "/about", hasDropdown: "about" },
  { label: "Contact", to: "/contact" },
];

export default function Navbar({ onOpenSearch }) {
  const { isDark, toggleTheme } = useTheme();
  const { totalCount, openDrawer } = useCart();
  const { openAssistant } = useAssistant();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 theme-transition ${
          scrolled
            ? "border-b border-[var(--border-color)] bg-[var(--bg-glass-strong)] py-3 shadow-[0_10px_35px_rgba(0,0,0,0.16)] backdrop-blur-xl"
            : "border-b border-white/5 bg-[var(--bg-glass)] py-4 backdrop-blur-md"
        }`}
      >
        <nav
          aria-label="Main Navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 lg:px-10"
        >
          {/* Left: Custom Typographic Logo */}
          <Link to="/" className="group flex flex-col leading-none">
            <span className="font-serif text-xl font-medium tracking-[0.04em] text-[var(--text-primary)] sm:text-2xl">
              Kalakriti{" "}
              <span className="italic font-normal text-[var(--accent-gold)]">
                Corner
              </span>
            </span>
            <span className="mt-0.5 text-[9px] font-medium uppercase tracking-[0.28em] text-[var(--text-secondary)] transition-colors group-hover:text-[var(--accent-rose)]">
              Crafted With Hands
            </span>
          </Link>

          {/* Center: Navigation Links + Animated Indicators + Dropdowns */}
          <ul className="hidden items-center gap-6 lg:flex xl:gap-8">
            {PRIMARY_LINKS.map((item) => {
              const isAboutActive =
                item.to === "/about" &&
                (location.pathname === "/about" ||
                  location.pathname === "/team" ||
                  location.pathname === "/help");

              return (
                <li
                  key={item.to}
                  className="relative"
                  onMouseEnter={() =>
                    item.hasDropdown && setOpenDropdown(item.hasDropdown)
                  }
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    className={({ isActive }) => {
                      const active = isActive || isAboutActive;
                      return `nav-underline inline-flex items-center gap-1 py-1 text-[12px] font-medium uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? "text-[var(--accent-gold)]"
                          : "text-[var(--text-primary)]/85 hover:text-[var(--accent-gold)]"
                      }`;
                    }}
                  >
                    {({ isActive }) => {
                      const active = isActive || isAboutActive;
                      return (
                        <>
                          <span>{item.label}</span>
                          {item.hasDropdown && (
                            <ChevronDown className="h-3 w-3 opacity-60" />
                          )}
                          {active && (
                            <motion.span
                              layoutId="navbar-active-indicator"
                              className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-gradient-to-r from-[var(--accent-gold)] to-[var(--accent-rose)]"
                              transition={{
                                type: "spring",
                                stiffness: 360,
                                damping: 30,
                              }}
                            />
                          )}
                        </>
                      );
                    }}
                  </NavLink>

                  {/* Collections Dropdown */}
                  <AnimatePresence>
                    {item.hasDropdown === "collections" &&
                      openDropdown === "collections" && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-1/2 mt-3 w-[440px] -translate-x-1/2 border border-[var(--border-color)] bg-[var(--bg-card)] p-5 shadow-[var(--shadow-luxury)] backdrop-blur-xl"
                        >
                          <div className="mb-3 flex items-center justify-between border-b border-[var(--border-color)] pb-2.5">
                            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                              Atelier Collections
                            </span>
                            <Link
                              to="/collections"
                              className="text-[10px] uppercase tracking-[0.18em] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                            >
                              View All →
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-2.5">
                            {COLLECTIONS.map((col) => (
                              <Link
                                key={col.id}
                                to={`/products?category=${encodeURIComponent(col.name)}`}
                                className="group flex items-center gap-3 rounded-sm p-2 transition-colors hover:bg-[var(--bg-secondary)]"
                              >
                                <img
                                  src={col.image}
                                  alt={col.alt}
                                  className="h-11 w-11 shrink-0 object-cover"
                                />
                                <div className="min-w-0">
                                  <p className="truncate font-serif text-base text-[var(--text-primary)] group-hover:text-[var(--accent-gold)]">
                                    {col.name}
                                  </p>
                                  <p className="truncate text-[11px] text-[var(--text-secondary)]">
                                    {col.subtitle}
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}

                    {/* About Dropdown */}
                    {item.hasDropdown === "about" && openDropdown === "about" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-full left-0 mt-3 w-56 border border-[var(--border-color)] bg-[var(--bg-card)] p-2.5 shadow-[var(--shadow-luxury)]"
                      >
                        <Link
                          to="/about"
                          className="block px-3.5 py-2.5 text-xs uppercase tracking-[0.15em] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-gold)]"
                        >
                          Our Brand Story
                        </Link>
                        <Link
                          to="/team"
                          className="block px-3.5 py-2.5 text-xs uppercase tracking-[0.15em] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-gold)]"
                        >
                          Our Artisans &amp; Team
                        </Link>
                        <Link
                          to="/help"
                          className="block px-3.5 py-2.5 text-xs uppercase tracking-[0.15em] text-[var(--text-primary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-gold)]"
                        >
                          Help &amp; Care Guide
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            })}
          </ul>

          {/* Right: Search, Cart Count, Theme Switcher, AI Assistant */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search creations"
              title="Search creations"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)]/60 text-[var(--text-primary)] transition-all hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <Search className="h-4 w-4 stroke-[1.6]" />
            </button>

            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Open shopping cart with ${totalCount} items`}
              title="Shopping Cart"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)]/60 text-[var(--text-primary)] transition-all hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
            >
              <ShoppingBag className="h-4 w-4 stroke-[1.6]" />
              <AnimatePresence>
                {totalCount > 0 && (
                  <motion.span
                    key={totalCount}
                    initial={{ scale: 0.6, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.6, opacity: 0 }}
                    className="absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent-gold)] px-1 text-[10px] font-semibold text-[#171715]"
                  >
                    {totalCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
              title={`Switch to ${isDark ? "Light" : "Dark"} Theme`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)]/60 text-[var(--accent-gold)] transition-all hover:border-[var(--accent-gold)]"
            >
              {isDark ? (
                <Sun className="h-4 w-4 stroke-[1.7]" />
              ) : (
                <Moon className="h-4 w-4 stroke-[1.7]" />
              )}
            </button>

            <button
              type="button"
              onClick={openAssistant}
              aria-label="Open Studio AI Gift Concierge"
              title="Atelier AI Concierge"
              className="hidden items-center gap-1.5 rounded-full border border-[var(--accent-gold)]/55 bg-[var(--accent-gold)]/12 px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--accent-gold)] transition-all hover:bg-[var(--accent-gold)] hover:text-[#171715] sm:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Atelier AI</span>
            </button>

            <button
              type="button"
              onClick={openAssistant}
              aria-label="Open Studio AI Concierge"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--accent-gold)]/50 bg-[var(--accent-gold)]/15 text-[var(--accent-gold)] sm:hidden"
            >
              <Sparkles className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open mobile menu"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[var(--bg-primary)] px-6 py-6 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[var(--border-color)] pb-4">
              <span className="font-serif text-2xl text-[var(--text-primary)]">
                Kalakriti{" "}
                <span className="italic text-[var(--accent-gold)]">Corner</span>
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close mobile menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-color)] text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="my-auto flex flex-col gap-4 overflow-y-auto py-6">
              {[
                { label: "Home", to: "/" },
                { label: "Collections", to: "/collections" },
                { label: "All Products", to: "/products" },
                { label: "Gift Packages", to: "/packages" },
                { label: "About Our Brand", to: "/about" },
                { label: "Our Team", to: "/team" },
                { label: "Shopping Cart", to: "/cart" },
                { label: "Contact Us", to: "/contact" },
                { label: "Help & Support", to: "/help" },
              ].map((link, idx) => (
                <motion.div
                  key={link.to}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.03 }}
                >
                  <Link
                    to={link.to}
                    className="block font-serif text-3xl text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold)]"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="flex items-center justify-between border-t border-[var(--border-color)] pt-4">
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-4 py-2 text-xs uppercase tracking-[0.15em] text-[var(--text-primary)]"
              >
                {isDark ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                <span>{isDark ? "Light Theme" : "Dark Theme"}</span>
              </button>

              <Link
                to="/cart"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-5 py-2 text-xs font-medium uppercase tracking-[0.15em] text-[#171715]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>Cart ({totalCount})</span>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
