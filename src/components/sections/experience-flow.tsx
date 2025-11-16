"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const flowSteps = [
  {
    phase: "Sensing",
    title: "City pulse scans",
    detail:
      "Environmental inputs, transit heatmaps, and social signals fuse into a live synesthetic canvas refreshed every 18 seconds."
  },
  {
    phase: "Crafting",
    title: "Chef & creator studio",
    detail: "Drag tactile modules, tune flavor intensity, and release signature drops guided by AI rhythm co-pilots."
  },
  {
    phase: "Orchestrating",
    title: "Rider choreography",
    detail:
      "Dynamic batching and route phasing keep deliveries human and precise — riders feel like stagehands, not couriers."
  },
  {
    phase: "Celebrating",
    title: "Moments that linger",
    detail:
      "Tap-to-taste rituals, AR plating cues, and community shoutouts turn every delivery into a story worth recording."
  }
];

export function ExperienceFlow() {
  return (
    <section id="creators" className="section-padding py-16 md:py-24">
      <div className="glass-card gradient-border overflow-hidden">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-8 p-8 md:p-12">
            <h2 className="font-display text-3xl md:text-4xl text-otlob-ink">
              From spark to savor in one fluid motion suite.
            </h2>
            <p className="text-base text-otlob-ink/70 md:text-lg">
              We engineered the Otlob Flow to keep humans at the center. Each phase reveals what matters most now —
              warming up kitchens, maximizing rider joy, and celebrating every bite.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button className="bg-otlob-ink text-white hover:bg-otlob-ink/90">Launch Creator Flow</Button>
              <Button variant="secondary">Meet the Operators</Button>
            </div>
            <div className="rounded-3xl border border-white/70 bg-white/50 p-4 text-sm text-otlob-ink/60 shadow-floating">
              “Otlob feels like playing an instrument — every tap has rhythm, every release feeds a craving.”
              <span className="mt-3 block font-semibold text-otlob-ink">— Noura El Hadi, Night Market Architect</span>
            </div>
          </div>
          <div className="relative border-t border-white/70 bg-otlob-ink/90 p-8 md:p-12">
            <div className="absolute left-12 top-10 h-24 w-24 rounded-full bg-otlob-sun/30 blur-3xl" aria-hidden />
            <div className="absolute right-16 bottom-8 h-28 w-28 rounded-full bg-otlob-ember/40 blur-3xl" aria-hidden />
            <div className="relative z-10 flex flex-col gap-6">
              {flowSteps.map((step, idx) => (
                <motion.div
                  key={step.phase}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: 0.1 * idx, duration: 0.45 }}
                  className="rounded-3xl bg-white/12 p-5 backdrop-blur"
                >
                  <div className="flex items-baseline justify-between text-xs uppercase tracking-[0.35em] text-otlob-ash/70">
                    <span>{step.phase}</span>
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-4 font-display text-2xl text-white">{step.title}</h3>
                  <p className="mt-3 text-sm text-white/80 md:text-base">{step.detail}</p>
                  <div className="mt-4 h-1 w-full rounded-full bg-gradient-to-r from-otlob-ember via-otlob-sun to-otlob-olive" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
