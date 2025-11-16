"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const stories = [
  {
    name: "Chef Ayumi Takada",
    role: "Founder, Neon Izakaya Collective • Tokyo",
    quote:
      "Otlob lets us choreograph heat, timing, and narrative. Guests feel the rhythm of the kitchen even before the rider knocks.",
    avatar: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Luis Campos",
    role: "Lead Rider, Lagos Flamewave",
    quote:
      "Routes snap into place like music bars. Weather shifts, night markets swell, and the app already has our next step ready.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop"
  },
  {
    name: "Imani Brooks",
    role: "Experience Curator, Atlanta Supper Club",
    quote:
      "We launch new rituals weekly with Moments Engine. It’s theater, tech, and hospitality woven tight.",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=200&auto=format&fit=crop"
  }
];

export function Testimonials() {
  return (
    <section id="stories" className="section-padding py-16 md:py-24">
      <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl space-y-4">
          <p className="inline-flex items-center rounded-full border border-otlob-ink/10 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.32em] text-otlob-ink/60 shadow-floating">
            Human stories
          </p>
          <h2 className="font-display text-3xl text-otlob-ink md:text-4xl">
            Built with the creators, riders, and diners who light up nights worldwide.
          </h2>
        </div>
        <div className="rounded-full bg-white/70 px-4 py-2 text-sm uppercase tracking-[0.32em] text-otlob-ink/60 shadow-floating">
          94% emotion-led satisfaction
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {stories.map((story, idx) => (
          <motion.article
            key={story.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ delay: 0.1 * idx, duration: 0.5 }}
            className="glass-card gradient-border flex flex-col gap-5 p-6"
          >
            <div className="flex items-center gap-4">
              <div className="relative h-12 w-12 overflow-hidden rounded-full">
                <Image src={story.avatar} alt={story.name} fill className="object-cover" sizes="48px" />
              </div>
              <div>
                <p className="font-semibold text-otlob-ink">{story.name}</p>
                <p className="text-xs uppercase tracking-[0.25em] text-otlob-ink/60">{story.role}</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-otlob-ink/80 md:text-base">{story.quote}</p>
            <div className="mt-auto text-xs font-semibold uppercase tracking-[0.35em] text-otlob-ember">Listen</div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
