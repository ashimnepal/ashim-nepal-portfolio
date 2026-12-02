"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Briefcase, ChevronDown, MapPin } from "lucide-react";
import { experience } from "@/data/resume";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-5xl px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've made an impact"
          description="Two years of hands-on enterprise IT support — from first-line ticket triage to L2 infrastructure administration."
        />

        <div className="relative">
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border sm:left-[23px]" />

          <div className="space-y-6">
            {experience.map((job, i) => {
              const isOpen = openIndex === i;
              return (
                <Reveal key={job.company} delay={i * 0.1} className="relative pl-12 sm:pl-16">
                  <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-surface text-accent-light sm:h-12 sm:w-12">
                    <Briefcase size={18} />
                  </span>

                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : i)}
                    className="w-full text-left rounded-2xl border border-border bg-surface p-6 hover:border-accent/40 transition-colors"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">
                          {job.role}
                        </h3>
                        <p className="mt-1 text-accent-light font-medium">
                          {job.company}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted">
                          <span className="font-mono">{job.period}</span>
                          <span className="flex items-center gap-1">
                            <MapPin size={12} /> {job.location}
                          </span>
                        </div>
                      </div>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="shrink-0 text-muted"
                      >
                        <ChevronDown size={20} />
                      </motion.span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
                            {job.bullets.map((bullet, k) => (
                              <li
                                key={k}
                                className="flex gap-2.5 text-sm leading-relaxed text-muted"
                              >
                                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-light" />
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
