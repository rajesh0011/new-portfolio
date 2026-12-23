"use client";

import { motion } from "framer-motion";
import {
  Briefcase,
  CheckCircle2,
  Download,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  TrendingUp,
  Timer,
} from "lucide-react";
import {
  profile,
  recruiterQuickFacts,
  recruiterCoreStack,
  recruiterHighlights,
  recruiterDomains,
} from "@/lib/data";

const reveal = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

/**
 * "Recruiter in 30 seconds" — a CV-style, highly scannable summary placed right
 * under the hero: who, how senior, what stack, proven impact, how to reach.
 */
export default function RecruiterSnapshot() {
  return (
    <section id="snapshot" className="scroll-mt-20 py-14 sm:py-16">
      <div className="container-page">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-3 flex items-center gap-2">
              <Timer className="h-3.5 w-3.5" /> Recruiter Snapshot · 30-second read
            </p>
            <h2 className="font-display text-3xl font-semibold leading-tight text-balance md:text-4xl">
              Why hire Rajesh — at a glance.
            </h2>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-teal/40 bg-teal/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-teal-dark dark:text-teal-light">
            <span className="h-2 w-2 animate-pulse rounded-full bg-teal" />
            {profile.availability}
          </span>
        </div>

        <div className="grid gap-5 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left: quick facts + core stack + contact */}
          <motion.div
            {...reveal}
            transition={{ duration: 0.5 }}
            className="flex flex-col rounded-3xl border border-ink-line/10 bg-white/60 p-6 shadow-sm backdrop-blur dark:border-paper/10 dark:bg-ink-soft/60 sm:p-7"
          >
            <div className="mb-4 flex items-center gap-2 text-gold-dark dark:text-gold">
              <Briefcase className="h-4 w-4" />
              <span className="eyebrow">Candidate Profile</span>
            </div>

            <dl className="divide-y divide-ink-line/10 dark:divide-paper/10">
              {recruiterQuickFacts.map((f) => (
                <div key={f.label} className="grid grid-cols-[7.5rem_1fr] gap-3 py-2.5 text-sm">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-ink/50 dark:text-paper/50">
                    {f.label}
                  </dt>
                  <dd className="font-medium text-ink dark:text-paper">{f.value}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-ink/50 dark:text-paper/50">
              Core Stack
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {recruiterCoreStack.map((s) => (
                <span
                  key={s}
                  className="rounded-md border border-gold/30 bg-gold/10 px-2.5 py-1 text-xs font-medium text-gold-dark dark:text-gold"
                >
                  {s}
                </span>
              ))}
            </div>

            <p className="mt-5 font-mono text-[11px] uppercase tracking-wider text-ink/50 dark:text-paper/50">
              Domain Experience
            </p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-ink/75 dark:text-paper/75">
              {recruiterDomains.map((d) => (
                <span key={d} className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-teal" /> {d}
                </span>
              ))}
            </div>

            {/* Contact actions */}
            <div className="mt-auto grid grid-cols-2 gap-2 pt-6 sm:grid-cols-4">
              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-paper transition-all hover:-translate-y-0.5 hover:shadow-lg dark:bg-gold dark:text-ink sm:col-span-1"
              >
                <Download className="h-3.5 w-3.5" /> CV
              </a>
              <a
                href={`mailto:${profile.email}?subject=Opportunity%20for%20Senior%20Front-End%20Developer`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-line/20 px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-gold dark:border-paper/20 dark:text-paper"
              >
                <Mail className="h-3.5 w-3.5" /> Email
              </a>
              <a
                href={`tel:${profile.phone.replace(/[^+\d]/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-ink-line/20 px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-gold dark:border-paper/20 dark:text-paper"
              >
                <Phone className="h-3.5 w-3.5" /> Call
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-full border border-ink-line/20 px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-gold dark:border-paper/20 dark:text-paper sm:col-span-1"
              >
                <Linkedin className="h-3.5 w-3.5" /> LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right: measurable impact */}
          <div className="flex flex-col gap-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {recruiterHighlights.map((h, i) => (
                <motion.div
                  key={h.title}
                  {...reveal}
                  transition={{ duration: 0.5, delay: 0.08 * i }}
                  className="group relative overflow-hidden rounded-2xl border border-ink-line/10 bg-white/60 p-5 backdrop-blur transition-colors hover:border-gold/50 dark:border-paper/10 dark:bg-ink-soft/60"
                >
                  <span className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-gold to-teal opacity-60 transition-opacity group-hover:opacity-100" />
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-4xl font-semibold text-gradient-gold">{h.value}</span>
                    <TrendingUp className="h-4 w-4 text-teal" />
                  </div>
                  <p className="mt-1 text-sm font-semibold text-ink dark:text-paper">{h.title}</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink/65 dark:text-paper/65">{h.detail}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              {...reveal}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="rounded-2xl border border-gold/30 bg-gold/[0.07] p-5"
            >
              <p className="text-sm leading-relaxed text-ink/80 dark:text-paper/80">
                <strong className="text-ink dark:text-paper">In short:</strong> a senior React / Next.js engineer who
                ships fast, measurable results — production booking engines, loyalty dashboards and design systems
                for brands like <strong className="text-ink dark:text-paper">Lemon Tree, Pride, Clarks, Ramee</strong>{" "}
                and <strong className="text-ink dark:text-paper">WelcomHeritage</strong>.
              </p>
              <a
                href={profile.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dark hover:underline dark:text-gold"
              >
                <MessageCircle className="h-3.5 w-3.5" /> Quick chat on WhatsApp → {profile.phone}
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
