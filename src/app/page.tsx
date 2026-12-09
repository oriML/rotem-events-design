import { ContactFooterSection } from "@/components/ContactFooterSection";
import { FloatingScrollBalloons } from "@/components/FloatingScrollBalloons";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { PersonalTouchSection } from "@/components/PersonalTouchSection";
import { PortfolioSection } from "@/components/PortfolioSection";
import { ServicesSection } from "@/components/ServicesSection";

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-charcoal overflow-x-clip">
      <Navbar />
      <FloatingScrollBalloons />
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <PortfolioSection />
        <PersonalTouchSection />
        <ContactFooterSection />
      </main>
    </div>
  );
}
