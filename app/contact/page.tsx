import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ContactSection } from "@/components/contact-section";

export const metadata = {
  title: "Contact Us | AgriAdvisor",
  description: "Get in touch with the AgriAdvisor team for support and inquiries.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-8">
        <ContactSection />
      </div>
      <Footer />
    </main>
  );
}
