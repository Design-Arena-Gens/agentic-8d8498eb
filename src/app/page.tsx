import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/sections/hero";
import { PartnerStrip } from "@/components/sections/partner-strip";
import { FlavorGrid } from "@/components/sections/flavor-grid";
import { ExperienceFlow } from "@/components/sections/experience-flow";
import { CitiesGrid } from "@/components/sections/cities";
import { Testimonials } from "@/components/sections/testimonials";
import { JoinSection } from "@/components/sections/join";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col gap-4">
      <Navigation />
      <HeroSection />
      <PartnerStrip />
      <FlavorGrid />
      <ExperienceFlow />
      <CitiesGrid />
      <Testimonials />
      <JoinSection />
      <Footer />
    </main>
  );
}
