"use client";

import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { personal } from "@/data/resume";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

const contactCards = [
  { icon: Mail, label: "Email", value: personal.email, href: `mailto:${personal.email}` },
  { icon: Phone, label: "Phone", value: personal.phone, href: `tel:+1${personal.phone.replace(/\D/g, "")}` },
  { icon: MapPin, label: "Location", value: personal.location, href: undefined },
  { icon: FaLinkedin, label: "LinkedIn", value: "View Profile", href: personal.linkedin },
  { icon: FaGithub, label: "GitHub", value: "View Profile", href: personal.github },
];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — ignore silently.
    }
  };

  return (
    <section id="contact" className="relative py-28 bg-background-alt/40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's work together"
          description="Open to IT support, help desk, systems administration, and full-stack development opportunities across the GTA and remote."
          align="center"
        />

        <div className="grid lg:grid-cols-5 gap-10">
          <Reveal className="lg:col-span-2 space-y-4">
            {contactCards.map((card) => {
              const Icon = card.icon;
              const content = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent-light">
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-xs text-muted">{card.label}</p>
                    <p className="text-sm font-medium text-foreground">
                      {card.value}
                    </p>
                  </div>
                </>
              );

              return card.href ? (
                <a
                  key={card.label}
                  href={card.href}
                  target={card.href.startsWith("http") ? "_blank" : undefined}
                  rel={card.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4 hover:border-accent/40 hover:bg-surface-hover transition-colors"
                >
                  {content}
                </a>
              ) : (
                <div
                  key={card.label}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-4"
                >
                  {content}
                </div>
              );
            })}

            <button
              onClick={handleCopyEmail}
              className="flex w-full items-center justify-center gap-2 rounded-2xl border border-dashed border-accent/40 p-4 text-sm font-medium text-accent-light hover:bg-accent/5 transition-colors"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Email copied!" : "Copy email address"}
            </button>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-5"
            >
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-medium text-muted mb-2">
                    Your Name
                  </label>
                  <input
                    required
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full rounded-xl border border-border bg-background-alt px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-2">
                    Your Email
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="jane@company.com"
                    className="w-full rounded-xl border border-border bg-background-alt px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted mb-2">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about the role or project..."
                  className="w-full resize-none rounded-xl border border-border bg-background-alt px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20 transition-all"
                />
              </div>

              <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-accent/30 hover:bg-accent-dark transition-colors sm:w-auto"
              >
                <Send size={16} />
                Send Message
              </motion.button>

              {sent && (
                <motion.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-sm text-emerald-400"
                >
                  Opening your email client — thanks for reaching out!
                </motion.p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
