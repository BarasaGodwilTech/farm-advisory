import { Quote, Star } from "lucide-react";

const testimonials = [
  {
    quote: "AgriAdvisor helped me choose the right crops for my farm. The recommendations were spot-on and my yields increased significantly.",
    author: "John Mukasa",
    role: "Smallholder Farmer, Eastern Uganda",
    rating: 5,
  },
  {
    quote: "The system is easy to use and the crop library provides valuable information that I couldn't find elsewhere.",
    author: "Sarah Namugwanya",
    role: "Agricultural Extension Officer",
    rating: 5,
  },
  {
    quote: "Finally, a tool that combines scientific analysis with practical farming advice. Highly recommended for all farmers.",
    author: "Peter Okello",
    role: "Commercial Farmer, Northern Region",
    rating: 5,
  },
];

const stats = [
  { value: "2,200+", label: "Data Points Analyzed" },
  { value: "22+", label: "Crop Varieties" },
  { value: "95%", label: "Accuracy Rate" },
  { value: "7", label: "Input Parameters" },
];

export function TrustSection() {
  return (
    <section className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-8 bg-card rounded-2xl border border-border"
            >
              <p className="text-4xl lg:text-5xl font-bold text-primary mb-2">
                {stat.value}
              </p>
              <p className="text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Trusted by Farmers
          </h2>
          <p className="text-lg text-muted-foreground">
            See what agricultural professionals and farmers are saying about AgriAdvisor.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="bg-card rounded-2xl border border-border p-6 sm:p-8 relative"
            >
              <Quote className="w-10 h-10 text-primary/20 absolute top-6 right-6" />
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-foreground mb-6 leading-relaxed">
                {'"'}{testimonial.quote}{'"'}
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-foreground">{testimonial.author}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
