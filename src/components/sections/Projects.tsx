"use client";

import { motion } from "framer-motion";
import { ExternalLink, FolderGit2 } from "lucide-react";
import { projects } from "@/data/resume";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Projects() {
  return (
    <section id="projects" className="relative py-28 bg-background-alt/40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've built"
          description="A mix of academic, personal, and real-world incident work. Swap these placeholders out with your own repos any time in src/data/resume.ts."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="relative flex flex-col rounded-2xl border border-border bg-surface p-6 overflow-hidden hover:border-accent/40 transition-colors"
            >
              <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-accent/10 blur-2xl" />

              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/10 text-accent-light">
                  <FolderGit2 size={20} />
                </span>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title}`}
                    className="text-muted hover:text-accent-light transition-colors"
                  >
                    <ExternalLink size={18} />
                  </a>
                )}
              </div>

              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted flex-1">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border bg-background-alt px-2.5 py-1 text-[11px] font-mono text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {project.placeholder && (
                <span className="mt-4 inline-block w-fit rounded-full bg-accent/10 px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-accent-light">
                  Editable placeholder
                </span>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
