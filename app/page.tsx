import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { FeaturesSection } from "@/components/features-section";
import { CropAdvisorForm } from "@/components/crop-advisor-form";
import { CropGuideSection } from "@/components/crop-guide-section";
import { TrustSection } from "@/components/trust-section";
import { CTASection } from "@/components/cta-section";
import { ContactSection } from "@/components/contact-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <FeaturesSection />
      <CropAdvisorForm />
      <CropGuideSection />
      <TrustSection />
      <CTASection />
      <ContactSection />
      <Footer />
    </main>
  );
}
