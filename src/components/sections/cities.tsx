"use client";

import { motion } from "framer-motion";

const cityMoments = [
  {
    city: "Dubai",
    headline: "Desert Dinners in 17 Minutes",
    description: "Adaptive rider pods dance between towers to deliver sunset mezze right as the call to maghrib starts.",
    metric: "17m avg arrival"
  },
  {
    city: "Mexico City",
    headline: "Midnight Pozole Parades",
    description: "Pop-up kitchens sync with mariachi micro-events, broadcasting limited drops that sell out in 90 seconds.",
    metric: "4.8⭐ warmth score"
  },
  {
    city: "Jakarta",
    headline: "Rainproof Street Flames",
    description: "Tactical reroutes and nano shelters keep satay grills blazing even in monsoon rush hour.",
    metric: "99.3% seamless"
  },
  {
    city: "Berlin",
    headline: "Club-to-Couch Rituals",
    description:
      "Techno-fueled comfort stacks arrive with restorative teas, signed by the chef that curated your last night.",
    metric: "52k night owls"
  }
];

export function CitiesGrid() {
  return (
    <section id="cities" className="section-padding py-16 md:py-24">
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl space-y-4">
          <p className="inline-flex items-center rounded-full border border-otlob-ink/10 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-otlob-ink/60 shadow-floating">
            Global city rhythms
          </p>
          <h2 className="font-display text-3xl text-otlob-ink md:text-4xl">
            Built for every skyline — tuned to every neighborhood ritual.
          </h2>
          <p className="text-base text-otlob-ink/70 md:text-lg">
            Otlob 2026 orchestrates hyperlocal flavor with planetary scale. Each city runs a custom palette that adapts to
            cultural tempo, weather, and community vibes.
          </p>
        </div>
        <div className="glass-card gradient-border max-w-xs self-start bg-white/80 p-5 text-sm text-otlob-ink/70">
          <span className="text-xs font-semibold uppercase tracking-[0.35em] text-otlob-ink/40">Live snapshot</span>
          <p className="mt-2 text-otlob-ink font-semibold">44 countries, 118 active hubs, 2.3M daily rituals.</p>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {cityMoments.map((moment, idx) => (
          <motion.article
            key={moment.city}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.09 * idx, duration: 0.5 }}
            className="glass-card gradient-border relative overflow-hidden p-6"
          >
            <div className="absolute right-6 top-6 rounded-full bg-otlob-ink/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.32em] text-white/60">
              {moment.metric}
            </div>
            <h3 className="font-display text-2xl text-otlob-ink">{moment.city}</h3>
            <p className="mt-3 text-lg font-semibold text-otlob-ink/80">{moment.headline}</p>
            <p className="mt-3 text-sm leading-relaxed text-otlob-ink/70 md:text-base">{moment.description}</p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-otlob-ember/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-otlob-ember">
              Story drop soon
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
