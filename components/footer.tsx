import { Leaf, Mail, Phone, MapPin } from "lucide-react";
import Link from "next/link";

const quickLinks = [
  { name: "Crop Advisor", href: "/recommend" },
  { name: "Crop Library", href: "/crops" },
  { name: "Dashboard", href: "/dashboard" },
  { name: "About Us", href: "/about" },
];

const resourceLinks = [
  { name: "Contact Support", href: "/contact" },
  { name: "About AgriAdvisor", href: "/about" },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-foreground text-background py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-primary rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold text-background">
                AgriAdvisor
              </span>
            </Link>
            <p className="text-background/70 text-sm mb-6">
              Empowering farmers with AI-driven crop recommendations for sustainable agriculture and better yields.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Quick Links</h4>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block text-background/70 hover:text-background transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Resources</h4>
            <nav className="space-y-3">
              {resourceLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="block text-background/70 hover:text-background transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-semibold text-background mb-4">Contact</h4>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2 text-background/70">
                <Mail className="w-4 h-4" />
                <span>info@agriadvisor.com</span>
              </div>
              <div className="flex items-center gap-2 text-background/70">
                <Phone className="w-4 h-4" />
                <span>+256 772 000 000</span>
              </div>
              <div className="flex items-start gap-2 text-background/70">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>Livingstone International University<br />Kampala, Uganda</span>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-background/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-background/70">
            {currentYear} AgriAdvisor. Developed by Livingstone International University. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm">
            <Link
              href="/about"
              className="text-background/70 hover:text-background transition-colors"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-background/70 hover:text-background transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
