import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { TEAM_MEMBERS } from "../data/team";
import { buildGeneralInquiryMailto } from "../utils/mailto";

export default function TeamPage() {
  return (
    <div className="min-h-screen bg-[var(--bg-primary)] pt-32 pb-24 theme-transition">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[var(--accent-gold)]">
            The Hands Behind The Atelier
          </p>
          <h1 className="mt-3 font-editorial-display text-5xl font-normal text-[var(--text-primary)] sm:text-6xl">
            Our Team
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)]">
            A dedicated circle of paper makers, sculptors, and calligraphers bringing
            quiet artistry to every commission.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="border border-[var(--border-color)] bg-[var(--bg-card)]"
            >
              <div className="aspect-[4/5] overflow-hidden bg-[var(--bg-secondary)]">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-7">
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[var(--accent-gold)]">
                  {member.role}
                </p>
                <h2 className="mt-2 font-serif text-3xl text-[var(--text-primary)]">
                  {member.name}
                </h2>
                <p className="mt-1 text-xs italic text-[var(--accent-rose)]">
                  {member.specialty}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {member.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-[var(--border-color)] bg-[var(--bg-secondary)] p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-serif text-3xl text-[var(--text-primary)]">
              Collaborate With Our Studio
            </h2>
            <p className="mt-2 text-sm text-[var(--text-secondary)]">
              Planning bespoke wedding suites or corporate artisan gifting? Write to our
              creative team directly.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={buildGeneralInquiryMailto("Studio Collaboration Inquiry")}
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent-gold)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#171715]"
            >
              <Mail className="h-4 w-4" />
              <span>Email Our Studio</span>
            </a>
            <Link
              to="/about"
              className="inline-flex items-center rounded-full border border-[var(--border-color)] px-6 py-3 text-xs uppercase tracking-[0.16em] text-[var(--text-primary)]"
            >
              Read Our Story
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
