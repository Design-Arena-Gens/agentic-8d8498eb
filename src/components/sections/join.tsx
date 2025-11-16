"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function JoinSection() {
  return (
    <section className="section-padding pb-20 pt-16 md:pb-28">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true, amount: 0.3 }}
        className="glass-card gradient-border overflow-hidden"
      >
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="relative overflow-hidden p-10 md:p-14">
            <div className="absolute inset-0 bg-gradient-to-br from-otlob-ember/20 via-transparent to-otlob-olive/15" />
            <div className="relative z-10 flex h-full flex-col justify-between gap-10">
              <div className="space-y-6">
                <span className="inline-flex items-center rounded-full bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-otlob-ink/60 shadow-floating">
                  Join the movement
                </span>
                <h2 className="font-display text-3xl text-otlob-ink md:text-4xl">
                  Ready your kitchens, warm your riders, delight your people.
                </h2>
                <p className="text-base text-otlob-ink/70 md:text-lg">
                  Access the invite queue for Otlob 2026. Priority given to creators blending tradition with tomorrow.
                  We’ll guide you into the rhythm.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button size="lg" className="bg-otlob-ink text-white hover:bg-otlob-ink/90">
                  Request early access
                </Button>
                <Button size="lg" variant="secondary">
                  View partnership deck
                </Button>
              </div>
            </div>
          </div>
          <div className="border-t border-white/60 bg-white/80 p-10 md:p-14">
            <div className="space-y-6">
              <h3 className="font-display text-2xl text-otlob-ink">Drop Zones</h3>
              <ul className="space-y-4 text-sm leading-relaxed text-otlob-ink/70 md:text-base">
                <li>
                  <span className="font-semibold text-otlob-ink">Flavor Residency:</span> 12-week immersion pairing your
                  chefs with Otlob experience architects in your city.
                </li>
                <li>
                  <span className="font-semibold text-otlob-ink">Rider Ensemble Program:</span> Equip riders with modular
                  gear, adaptive navigation, and live mood support.
                </li>
                <li>
                  <span className="font-semibold text-otlob-ink">Cultural Labs:</span> Co-create rituals with local
                  designers, musicians, and storytellers primed for global drops.
                </li>
              </ul>
              <div className="rounded-3xl border border-white/80 bg-white/70 p-4 text-xs uppercase tracking-[0.35em] text-otlob-ink/60 shadow-floating">
                Next global sync • May 26, 2026 • Lagos ↔ Copenhagen ↔ Singapore
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
