import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 lg:py-28 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-foreground/10 rounded-2xl mb-6">
            <Leaf className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-primary-foreground mb-6 text-balance">
            Ready to Optimize Your Farm?
          </h2>
          <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Start using AgriAdvisor today and make data-driven decisions for better yields, 
            reduced costs, and sustainable farming practices.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/recommend"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-foreground text-primary rounded-xl font-semibold hover:bg-primary-foreground/90 transition-colors shadow-lg"
            >
              Get Crop Recommendations
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/crops"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-primary-foreground/30 text-primary-foreground rounded-xl font-semibold hover:bg-primary-foreground/10 transition-colors"
            >
              Explore Crop Library
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
