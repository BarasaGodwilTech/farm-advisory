import { ArrowRight, BarChart3, Leaf, Droplets, Sparkles, CheckCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-farm.jpg"
          alt="Agricultural landscape"
          fill
          className="object-cover opacity-10"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      </div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium border border-primary/10">
              <Sparkles className="w-4 h-4 text-primary" />
              <span>AI-Powered Agricultural Intelligence</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Grow Smarter with
              <span className="text-primary"> Data-Driven</span> Crop
              Recommendations
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Transform your farming decisions with our intelligent crop
              advisory system. Analyze soil composition and climate conditions
              to discover the optimal crops for your land.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/recommend"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30"
              >
                Start Analysis
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/crops"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-border rounded-xl font-medium hover:bg-muted transition-colors"
              >
                Explore Crops
              </Link>
            </div>

            <div className="space-y-3 pt-4">
              {[
                "22+ crops with detailed growing guides",
                "95% recommendation accuracy",
                "Based on 2,200+ agricultural data points",
              ].map((item) => (
                <div key={item} className="flex items-center gap-2 text-muted-foreground">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative lg:pl-8">
            <div className="relative bg-card rounded-2xl border border-border shadow-2xl p-6 sm:p-8">
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-accent rounded-full blur-3xl opacity-60" />
              <div className="absolute -bottom-6 -left-6 w-40 h-40 bg-primary/20 rounded-full blur-3xl opacity-60" />

              <div className="relative space-y-5">
                <div className="flex items-center gap-4 p-4 bg-muted rounded-xl">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <BarChart3 className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Soil Analysis</p>
                    <p className="text-sm text-muted-foreground">
                      NPK levels optimized
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-muted rounded-xl">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Droplets className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">
                      Climate Factors
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Temperature, humidity, rainfall
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-accent rounded-xl border-2 border-primary/20">
                  <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                    <Leaf className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-foreground">
                        Recommendation: Rice
                      </p>
                      <span className="text-sm font-bold text-primary">92%</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Best match for your conditions
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 pt-2">
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-primary">22+</p>
                    <p className="text-xs text-muted-foreground">Crops</p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-primary">95%</p>
                    <p className="text-xs text-muted-foreground">Accuracy</p>
                  </div>
                  <div className="text-center p-3 bg-muted rounded-lg">
                    <p className="text-2xl font-bold text-primary">2.2K</p>
                    <p className="text-xs text-muted-foreground">Data</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
