const partners = ["Neon Kitchens", "Flowbite Logistics", "Culinaria Lab", "TasteOS", "RiderPulse", "Mesa Cloud"];

export function PartnerStrip() {
  return (
    <section className="section-padding py-10">
      <div className="glass-card gradient-border flex flex-wrap items-center justify-center gap-x-10 gap-y-4 px-6 py-4 text-xs uppercase tracking-[0.45em] text-otlob-ink/50 md:text-sm">
        {partners.map((partner) => (
          <span key={partner} className="whitespace-nowrap">
            {partner}
          </span>
        ))}
      </div>
    </section>
  );
}
