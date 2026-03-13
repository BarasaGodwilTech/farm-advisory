import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AboutContent } from "@/components/about-content";

export const metadata = {
  title: "About Us | AgriAdvisor",
  description: "Learn about AgriAdvisor's mission to empower farmers with AI-driven crop recommendations.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <AboutContent />
      <Footer />
    </main>
  );
}
