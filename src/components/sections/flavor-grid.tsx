"use client";

import { motion } from "framer-motion";
import { FlameKindling, Globe2, Sparkles, Waves } from "lucide-react";

const featureCards = [
  {
    icon: FlameKindling,
    title: "Realtime Flavor DNA",
    description:
      "Menus morph live with seasonality, rider heatmaps, and cultural pulse — no refresh required.",
    stat: "2.4B taste signals / day",
    accent: "bg-otlob-ember/20 text-otlob-ember"
  },
  {
    icon: Waves,
    title: "Flow Studio",
    description:
      "Design kitchen-to-rider choreography with tactile modules, AI guardrails, and live stress testing.",
    stat: "47% faster prep to door",
    accent: "bg-otlob-olive/20 text-otlob-olive"
  },
  {
    icon: Sparkles,
    title: "Moments Engine",
    description:
      "Trigger cinematic drops, tasting rituals, and micro-communities that make every order unforgettable.",
    stat: "91 cities tuned",
    accent: "bg-otlob-sun/20 text-otlob-sun"
  },
  {
    icon: Globe2,
    title: "Global Palette Mesh",
    description:
      "Bridge chefs, makers, and riders across borders with transparent sourcing and fluid currency.",
    stat: "14k creators synced",
    accent: "bg-otlob-ink/10 text-otlob-ink"
  }
];

export function FlavorGrid() {
  return (
    <section id="platform" className="section-padding py-16 md:py-24">
      <div className="mb-10 max-w-3xl">
        <p className="mb-5 inline-flex items-center rounded-full border border-otlob-ink/10 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-otlob-ink/60 shadow-floating">
          Platform pulses
        </p>
        <h2 className="font-display text-3xl text-otlob-ink md:text-4xl">
          Modular intelligence engineered for creators, kitchens, riders, and hungry humans.
        </h2>
        <p className="mt-4 text-base text-otlob-ink/70 md:text-lg">
          Every module was shaped with global operators and chefs — designed to feel fluid on mobile, precise on desktop,
          and warm everywhere you land.
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {featureCards.map((card, idx) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.08 * idx, duration: 0.5, ease: "easeOut" }}
            className="glass-card gradient-border flex flex-col justify-between p-6"
          >
            <div className="flex items-center justify-between">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${card.accent}`}>
                <card.icon className="h-6 w-6" />
              </div>
              <span className="rounded-full bg-white/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-otlob-ink/60">
                {card.stat}
              </span>
            </div>
            <div className="mt-6 space-y-3">
              <h3 className="font-display text-2xl text-otlob-ink">{card.title}</h3>
              <p className="text-sm leading-relaxed text-otlob-ink/70 md:text-base">{card.description}</p>
            </div>
            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-otlob-ember">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-otlob-ember/10">
                →
              </span>
              Explore live demo
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
