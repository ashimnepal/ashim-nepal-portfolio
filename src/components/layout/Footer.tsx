"use client";

import { motion } from "framer-motion";
import { Mail, ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personal } from "@/data/resume";

export function Footer() {
  return (
    <footer className="relative border-t border-border bg-background-alt/50">
      <div className="mx-auto max-w-6xl px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-mono text-sm text-foreground">
            {personal.name}
          </p>
          <p className="text-xs text-muted mt-1">
            © {new Date().getFullYear()} · Built with Next.js, Tailwind CSS &
            Framer Motion
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-muted hover:text-accent-light transition-colors"
          >
            <FaGithub size={20} />
          </a>
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-muted hover:text-accent-light transition-colors"
          >
            <FaLinkedin size={20} />
          </a>
          <a
            href={`mailto:${personal.email}`}
            aria-label="Email"
            className="text-muted hover:text-accent-light transition-colors"
          >
            <Mail size={20} />
          </a>

          <motion.a
            href="#home"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.92 }}
            aria-label="Back to top"
            className="ml-2 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-muted hover:text-accent-light hover:border-accent/40 transition-colors"
          >
            <ArrowUp size={16} />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
