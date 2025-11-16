const footerLinks = [
  {
    title: "Product",
    links: ["Platform", "Flow Studio", "Moments Engine", "Rider Ensemble"]
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Investors"]
  },
  {
    title: "Community",
    links: ["Creators", "Riders", "Partners", "Labs"]
  }
];

export function Footer() {
  return (
    <footer className="section-padding pb-10 pt-14">
      <div className="glass-card gradient-border flex flex-col gap-10 p-8 md:flex-row md:justify-between md:p-10">
        <div className="max-w-sm space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-otlob-ember text-lg font-semibold text-white shadow-brand">
              O
            </span>
            <div>
              <p className="font-display text-xl text-otlob-ink">Otlob 2026</p>
              <p className="text-xs uppercase tracking-[0.3em] text-otlob-ink/50">Rhythm in every bite</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-otlob-ink/70">
            We design food experiences that travel across cultures without losing their soul. Stay close, stay hungry.
          </p>
          <form className="flex flex-col gap-3 text-sm text-otlob-ink/70 md:flex-row">
            <input
              type="email"
              placeholder="Email for flavor dispatches"
              className="w-full rounded-full border border-white/70 bg-white/80 px-4 py-3 outline-none placeholder:text-otlob-ink/40"
            />
            <button className="rounded-full bg-otlob-ink px-4 py-3 font-semibold text-white hover:bg-otlob-ink/90">
              Join
            </button>
          </form>
        </div>
        <div className="grid gap-8 sm:grid-cols-3">
          {footerLinks.map((section) => (
            <div key={section.title} className="space-y-4 text-sm">
              <p className="text-xs uppercase tracking-[0.35em] text-otlob-ink/60">{section.title}</p>
              <ul className="space-y-3 text-otlob-ink/70">
                {section.links.map((item) => (
                  <li key={item}>
                    <a href="#" className="transition hover:text-otlob-ink">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs uppercase tracking-[0.35em] text-otlob-ink/50 sm:flex-row">
        <span>© 2026 Otlob. Designed globally, served locally.</span>
        <div className="flex gap-4">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Support</a>
        </div>
      </div>
    </footer>
  );
}
