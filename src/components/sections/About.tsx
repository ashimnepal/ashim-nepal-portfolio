"use client";

import { ShieldCheck, Zap } from "lucide-react";
import { personal, stats } from "@/data/resume";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";

export function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="About Me"
          title="Keeping people productive, one ticket at a time"
          description="I bridge hands-on IT support with full-stack development, so I understand both the systems that keep a business running and the software that powers it."
        />

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <Reveal className="lg:col-span-3">
            <p className="text-muted leading-relaxed text-base sm:text-lg">
              {personal.summary}
            </p>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-accent/30 bg-accent/5 p-5">
              <Zap className="mt-0.5 shrink-0 text-accent-light" size={22} />
              <p className="text-sm sm:text-base text-foreground">
                <span className="font-semibold text-accent-light">
                  Crisis-tested:{" "}
                </span>
                {personal.highlight}
              </p>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border bg-surface p-5">
              <ShieldCheck className="mt-0.5 shrink-0 text-accent-light" size={22} />
              <p className="text-sm sm:text-base text-muted">
                Valid Ontario driver&apos;s licence with reliable vehicle access
                and experience supporting business operations in fast-paced,
                on-call environments across the GTA.
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <Reveal
                key={stat.label}
                delay={i * 0.08}
                className="rounded-2xl border border-border bg-surface p-6 hover:border-accent/40 hover:bg-surface-hover transition-colors"
              >
                <p className="text-3xl sm:text-4xl font-bold gradient-text">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs sm:text-sm text-muted leading-snug">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
