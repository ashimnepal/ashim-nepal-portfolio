"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/resume";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Skills() {
  return (
    <section id="skills" className="relative py-28 bg-background-alt/40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Tools & technologies I rely on"
          description="From enterprise desktop support to modern full-stack web development — a toolkit built across real incidents, tickets, and shipped code."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -6 }}
              className="group rounded-2xl border border-border bg-surface p-6 hover:border-accent/40 hover:shadow-[0_0_30px_-10px_rgba(59,130,246,0.4)] transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-foreground group-hover:text-accent-light transition-colors">
                {category.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted">
                {category.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill, j) => (
                  <motion.span
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: j * 0.04 }}
                    whileHover={{ scale: 1.08 }}
                    className="rounded-full border border-border bg-background-alt px-3 py-1.5 text-xs font-medium text-muted hover:border-accent/40 hover:text-accent-light transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
