"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const heroPhotos = [
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1608038509095-5bf31a889b7c?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1533777168198-88fb58830b63?q=80&w=600&auto=format&fit=crop"
];

export function HeroSection() {
  return (
    <section className="section-padding pb-12 pt-6 md:pt-10 lg:pb-24">
      <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-6"
        >
          <span className="inline-flex items-center rounded-full border border-otlob-ink/10 bg-white/70 px-4 py-2 text-xs font-semibold tracking-[0.25em] uppercase text-otlob-ink/70 shadow-floating">
            Rhythm in every bite
          </span>
          <h1 className="font-display text-4xl leading-tight text-otlob-ink md:text-5xl lg:text-6xl">
            The intelligent food universe for cities that never stop moving.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-otlob-ink/70 md:text-lg">
            Otlob 2026 weaves street food soul with global polish. Discover, craft, and deliver culinary journeys
            engineered for speed, warmth, and human connection — all in one adaptive platform.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg">Design your Flavor Flow</Button>
            <Button variant="secondary" size="lg" className="text-otlob-ink">
              Watch the 90s Preview
            </Button>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-otlob-ink/60">
            <span className="flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 shadow-floating">
              <span className="h-2 w-2 rounded-full bg-otlob-ember" />
              Live menus that update in milliseconds
            </span>
            <span className="flex items-center gap-2 rounded-full bg-white/70 px-4 py-2 shadow-floating">
              <span className="h-2 w-2 rounded-full bg-otlob-olive" />
              Adaptive delivery choreography
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.6, ease: "easeOut" }}
          className="relative"
        >
          <div className="glass-card gradient-border relative overflow-hidden">
            <div className="absolute -left-12 top-20 h-32 w-32 rounded-full bg-otlob-ember/20 blur-3xl" aria-hidden />
            <div className="absolute -right-10 -top-12 h-40 w-40 rounded-full bg-otlob-olive/25 blur-3xl" aria-hidden />
            <div className="relative z-10 grid grid-cols-3 gap-3 p-6">
              {heroPhotos.map((photo, idx) => (
                <motion.div
                  key={photo}
                  className="group relative aspect-[3/4] overflow-hidden rounded-3xl"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 * idx, duration: 0.5 }}
                >
                  <Image
                    src={photo}
                    alt="Street food experience"
                    fill
                    sizes="(max-width: 768px) 33vw, 190px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-otlob-ink/80 via-transparent to-otlob-ink/20" />
                  <div className="absolute bottom-4 left-4 flex flex-col text-white drop-shadow">
                    <span className="text-sm font-semibold">
                      {["Riyadh Night Market", "Seoul Steam Room", "Lagos Heatwave"][idx]}
                    </span>
                    <span className="text-xs text-white/70">Curated in 2.6 seconds</span>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="border-t border-white/60 bg-white/70 px-6 py-5">
              <div className="flex flex-col gap-3 text-sm text-otlob-ink/70 sm:flex-row sm:items-center sm:justify-between">
                <span className="font-semibold text-otlob-ink">Now orchestrating 28,400 menus every hour.</span>
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-otlob-ink text-white">
                    ↻
                  </span>
                  <p className="max-w-[220px]">
                    Feedback loops train flavor intelligence that anticipates appetite, mood, and motion.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
