"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personal } from "@/data/resume";
import { useTypewriter } from "@/hooks/useTypewriter";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function Hero() {
  const roleText = useTypewriter(personal.roles, { pauseMs: 1800 });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-20"
    >
      {/* Background */}
      <div className="absolute inset-0 noise-grid opacity-40" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-accent/25 blur-[110px] animate-blob" />
        <div className="absolute top-1/3 -right-20 h-96 w-96 rounded-full bg-accent-violet/20 blur-[110px] animate-blob-delay" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-accent-cyan/20 blur-[110px] animate-blob-slow" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6 w-full">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="font-mono text-sm text-accent-light mb-5 flex items-center gap-2"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          Available for new opportunities
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-foreground"
        >
          Hi, I&apos;m <span className="gradient-text">{personal.name}</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 h-10 sm:h-12"
        >
          <span className="text-xl sm:text-3xl font-semibold text-muted font-mono">
            {roleText}
            <span className="caret text-accent-light">|</span>
          </span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-muted"
        >
          {personal.summary}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-5 flex items-center gap-2 text-sm text-muted"
        >
          <MapPin size={16} className="text-accent-light" />
          {personal.location}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <MagneticButton
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent/30 hover:bg-accent-dark transition-colors"
          >
            Get in touch
          </MagneticButton>
          <MagneticButton
            href={personal.resumeUrl}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground hover:border-accent/40 hover:text-accent-light transition-colors"
          >
            Download Resume
          </MagneticButton>

          <div className="flex items-center gap-3 ml-2">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted hover:text-accent-light hover:border-accent/40 transition-colors"
            >
              <FaGithub size={18} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted hover:text-accent-light hover:border-accent/40 transition-colors"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted hover:text-accent-light hover:border-accent/40 transition-colors"
            >
              <Mail size={18} />
            </a>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted hover:text-accent-light transition-colors"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={22} />
      </motion.a>
    </section>
  );
}
