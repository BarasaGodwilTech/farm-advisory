import {
  Microscope,
  CloudRain,
  TrendingUp,
  Shield,
  Zap,
  Users,
} from "lucide-react";

const features = [
  {
    icon: Microscope,
    title: "Soil Composition Analysis",
    description:
      "Analyze nitrogen, phosphorus, and potassium levels to understand your soil's nutrient profile and fertility potential.",
  },
  {
    icon: CloudRain,
    title: "Climate Integration",
    description:
      "Factor in temperature, humidity, pH levels, and rainfall patterns for location-specific crop recommendations.",
  },
  {
    icon: TrendingUp,
    title: "Data-Driven Insights",
    description:
      "Our recommendation engine is trained on over 2,200 agricultural data points for reliable, accurate predictions.",
  },
  {
    icon: Shield,
    title: "Risk Assessment",
    description:
      "Understand confidence levels and explore alternative crop options to minimize farming risks.",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description:
      "Get immediate crop recommendations without waiting. Enter your parameters and receive insights in seconds.",
  },
  {
    icon: Users,
    title: "For All Farmers",
    description:
      "Whether you're a smallholder or commercial farmer, our system scales to meet your agricultural planning needs.",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 lg:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Intelligent Farming Decisions
          </h2>
          <p className="text-lg text-muted-foreground">
            Leverage advanced analytics and agricultural science to optimize
            your crop selection and maximize yield potential.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
