"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "@/data/resume";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Education() {
  return (
    <section id="education" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Education & Certifications"
          title="Continuous learning, on and off the job"
        />

        <div className="grid lg:grid-cols-5 gap-10">
          <div className="lg:col-span-3 space-y-6">
            <h3 className="flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-muted mb-2">
              <GraduationCap size={16} className="text-accent-light" /> Education
            </h3>
            {education.map((edu, i) => (
              <Reveal
                key={edu.degree}
                delay={i * 0.1}
                className="rounded-2xl border border-border bg-surface p-6 hover:border-accent/40 transition-colors"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <h4 className="text-base sm:text-lg font-semibold text-foreground">
                    {edu.degree}
                  </h4>
                  <span className="font-mono text-xs text-muted shrink-0">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 text-accent-light text-sm font-medium">
                  {edu.school}
                </p>
                <p className="text-xs text-muted">{edu.location}</p>
                <ul className="mt-4 space-y-2">
                  {edu.details.map((detail, k) => (
                    <li
                      key={k}
                      className="flex gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-light" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>

          <div className="lg:col-span-2">
            <h3 className="flex items-center gap-2 text-sm font-mono uppercase tracking-wider text-muted mb-2">
              <Award size={16} className="text-accent-light" /> Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, i) => (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  whileHover={{ x: 4 }}
                  className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 hover:border-accent/40 transition-colors"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent-light">
                    <Award size={16} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {cert.title}
                    </p>
                    <p className="text-xs text-muted mt-0.5">{cert.issuer}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
