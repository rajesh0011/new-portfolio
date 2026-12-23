"use client";

import { motion } from "framer-motion";
import { skillGroups, skillName, isCoreSkill } from "@/lib/data";
import { Code2, Layers, Database, Palette, Gauge, Plug, FlaskConical, Wrench, Globe, Star } from "lucide-react";
import Card3D from "./Card3D";

const icons = [Code2, Layers, Database, Palette, Gauge, Plug, FlaskConical, Wrench, Globe];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 py-20 sm:py-18">
      <div className="container-page">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow mb-4">Technical Expertise</p>
            <h2 className="section-heading max-w-2xl text-3xl md:text-4xl leading-relaxed">
              The stack I use to ship fast, accessible, high-performance products.
            </h2>
          </div>
          <p className="flex max-w-xs items-start gap-2 text-sm text-ink/60 dark:text-paper/60">
            <Star className="mt-0.5 h-4 w-4 flex-shrink-0 fill-gold text-gold" />
            <span>Highlighted skills are my strongest, used daily in production.</span>
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, i) => {
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
                className="h-full"
              >
                <Card3D className="flex h-full flex-col p-6 sm:p-7">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-medium text-ink dark:text-paper">{group.title}</h3>
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-gold/10 text-gold-dark dark:text-gold">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => {
                      const core = isCoreSkill(item);
                      const name = skillName(item);
                      return (
                        <span
                          key={name}
                          className={
                            core
                              ? "inline-flex items-center gap-1 rounded-full border border-gold/50 bg-gold/15 px-3 py-1 font-mono text-xs font-semibold text-gold-dark dark:text-gold"
                              : "rounded-full border border-ink-line/15 bg-white/40 px-3 py-1 font-mono text-xs text-ink/75 transition-all hover:border-gold hover:text-gold-dark dark:border-paper/15 dark:bg-ink-soft/40 dark:text-paper/75 dark:hover:text-gold"
                          }
                        >
                          {core && <Star className="h-3 w-3 fill-current" />}
                          {name}
                        </span>
                      );
                    })}
                  </div>
                </Card3D>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
