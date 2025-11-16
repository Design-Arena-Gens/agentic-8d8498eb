"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { MenuIcon } from "lucide-react";
import { Dialog, Transition } from "@headlessui/react";
import { Fragment, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const navLinks = [
  { label: "Platform", href: "#platform" },
  { label: "Creators", href: "#creators" },
  { label: "Cities", href: "#cities" },
  { label: "Stories", href: "#stories" }
] as const;

export function Navigation() {
  const [open, setOpen] = useState(false);

  return (
    <header className="section-padding pt-6 pb-4 md:pb-2">
      <div className="glass-card gradient-border relative flex items-center justify-between px-5 py-3">
        <Link href="/" className="flex items-center gap-3">
          <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-otlob-ember text-white font-semibold shadow-brand">
            O
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-xl">Otlob</span>
            <span className="text-xs uppercase tracking-[0.3em] text-otlob-ink/60">Twenty Twenty Six</span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-semibold text-otlob-ink/80 md:flex lg:text-base">
          {navLinks.map((link) => (
            <a key={link.href} className="transition hover:text-otlob-ink" href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" size="sm" className="text-sm text-otlob-ink/70">
            Sign in
          </Button>
          <Button size="md" className="bg-otlob-ink text-white hover:bg-otlob-ink/90">
            Launch Studio
          </Button>
        </div>

        <button
          aria-label="Toggle menu"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-white/70 shadow-floating transition-all hover:bg-white active:scale-95 md:hidden"
          onClick={() => setOpen(true)}
        >
          <MenuIcon className="h-5 w-5 text-otlob-ink" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <Transition show={open} as={Fragment}>
            <Dialog as="div" className="relative z-50 md:hidden" onClose={setOpen}>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-otlob-ink/60 backdrop-blur-sm"
              />

              <div className="fixed inset-0 flex items-end justify-center p-6">
                <Dialog.Panel className="glass-card gradient-border w-full max-w-md p-6">
                  <div className="mb-6 flex items-center justify-between">
                    <Dialog.Title className="text-xl font-semibold text-otlob-ink">Navigate</Dialog.Title>
                    <button
                      onClick={() => setOpen(false)}
                      className="rounded-full bg-white/80 px-3 py-1 text-sm font-medium text-otlob-ink/70 hover:bg-white"
                    >
                      Close
                    </button>
                  </div>
                  <div className="flex flex-col gap-4 text-lg font-semibold text-otlob-ink">
                    {navLinks.map((link) => (
                      <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
                        {link.label}
                      </a>
                    ))}
                    <hr className="border-white/60" />
                    <button className="flex w-full items-center justify-between rounded-2xl bg-otlob-ink px-5 py-3 text-white">
                      Launch Studio
                      <span aria-hidden className="text-otlob-sun">
                        →
                      </span>
                    </button>
                  </div>
                </Dialog.Panel>
              </div>
            </Dialog>
          </Transition>
        )}
      </AnimatePresence>
    </header>
  );
}
