import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Eye, Feather, Gift, Heart, PenTool, Sparkles } from "lucide-react";
import waxSealImg from "../assets/images/wax-seal-story.jpg";
import floralArtImg from "../assets/images/floral-paper-art.jpg";
import craftPaperImg from "../assets/images/craft-paper.jpg";
import { BRAND_CONFIG } from "../data/brand";

const VALUES = [
  {
    icon: Sparkles,
    title: "100% Handmade",
    desc: "Crafted slowly in small studio batches without industrial shortcuts.",
  },
  {
    icon: Heart,
    title: "Made With Love",
    desc: "Every stitch, fold, and wax seal carries genuine care and emotion.",
  },
  {
    icon: Feather,
    title: "Unique Designs",
    desc: "Natural cotton deckle edges mean no two sheets or birds are identical.",
  },
  {
    icon: PenTool,
    title: "Bespoke Personalization",
    desc: "Custom colors, monograms, wedding dates, and heartfelt notes.",
  },
  {
    icon: Gift,
    title: "Collector Packaging",
    desc: "Presented in warm linen keepsake boxes with silk ribbons and sage.",
  },
  {
    icon: Eye,
    title: "Quiet Attention",
    desc: "Every millimeter is inspected under natural studio light before dispatch.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pt-32 pb-24 theme-transition">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Story Hero */}
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent-gold)]">
              Our Brand Story
            </p>
            <h1 className="mt-3 font-editorial-display text-5xl font-normal leading-[1.08] text-[var(--text-primary)] sm:text-6xl">
              Every Creation Has A <span className="italic text-[var(--accent-gold)]">Story</span>.
            </h1>
            <p className="mt-6 font-serif text-2xl italic leading-relaxed text-[var(--text-primary)]/90">
              “{BRAND_CONFIG.tagline}”
            </p>
            <p className="mt-5 text-base leading-relaxed text-[var(--text-secondary)]">
              Kalakriti Corner began as a quiet atelier dedicated to slow, tactile craft—
              pulling cotton rag paper over wooden deckles, sculpting gentle clay love
              birds, and composing handmade wedding stationery that feels timeless in an
              increasingly fleeting digital world.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
              We believe meaningful gifts are not simply bought off a shelf—they are
              thoughtfully crafted with emotion, texture, and intention.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/team"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-7 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#171715]"
              >
                <span>Meet Our Artisans</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] px-7 py-3 text-xs uppercase tracking-[0.18em] text-[var(--text-primary)] hover:border-[var(--accent-gold)]"
              >
                <span>Browse Creations</span>
              </Link>
            </div>
          </motion.div>

          <div className="grid grid-cols-12 items-end gap-4 lg:col-span-6">
            <div className="col-span-7 overflow-hidden border border-[var(--border-color)]">
              <img
                src={waxSealImg}
                alt="Artisan hands pressing wax seal on handmade paper"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
            <div className="col-span-5 space-y-4">
              <div className="overflow-hidden border border-[var(--border-color)]">
                <img
                  src={floralArtImg}
                  alt="Framed 3D floral paper art"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div className="overflow-hidden border border-[var(--border-color)]">
                <img
                  src={craftPaperImg}
                  alt="Deckle-edge cotton craft papers"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 3-Step Craft Process */}
        <div className="mt-24 border-y border-[var(--border-color)] py-16">
          <div className="text-center">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[var(--accent-gold)]">
              Studio Ritual
            </p>
            <h2 className="mt-2 font-serif text-4xl text-[var(--text-primary)]">
              From Idea To Heirloom
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                num: "01",
                title: "Imagine",
                desc: "Sketching romantic silhouettes, testing natural dried botanicals, and pairing quiet neutral palettes.",
              },
              {
                num: "02",
                title: "Create",
                desc: "Pulling cotton sheets by hand, curing mineral clay love birds slowly, and curling paper petals.",
              },
              {
                num: "03",
                title: "Deliver Love",
                desc: "Wrapping each piece in linen boxes with silk ribbons and wax-sealed notes ready for gifting.",
              },
            ].map((step) => (
              <div
                key={step.num}
                className="border border-[var(--border-color)] bg-[var(--bg-card)] p-8"
              >
                <span className="font-serif text-3xl text-[var(--accent-gold)]">
                  {step.num}
                </span>
                <h3 className="mt-3 font-serif text-3xl text-[var(--text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Six Brand Pillars */}
        <div className="mt-20">
          <h2 className="font-serif text-4xl text-[var(--text-primary)]">
            Why Kalakriti Corner
          </h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="border border-[var(--border-color)] bg-[var(--bg-card)] p-7"
                >
                  <Icon className="h-5 w-5 text-[var(--accent-gold)]" />
                  <h3 className="mt-4 font-serif text-2xl text-[var(--text-primary)]">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
