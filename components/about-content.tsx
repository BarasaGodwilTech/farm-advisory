import {
  Leaf,
  Target,
  Users,
  Award,
  BookOpen,
  Globe,
  CheckCircle,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const values = [
  {
    icon: Target,
    title: "Precision Agriculture",
    description: "We leverage data science and machine learning to provide accurate, location-specific crop recommendations.",
  },
  {
    icon: Users,
    title: "Farmer-Centric",
    description: "Every feature is designed with farmers in mind, ensuring accessibility for both smallholders and commercial operations.",
  },
  {
    icon: Globe,
    title: "Sustainability",
    description: "Our recommendations consider environmental impact, promoting sustainable farming practices for future generations.",
  },
  {
    icon: BookOpen,
    title: "Knowledge Sharing",
    description: "We believe in democratizing agricultural knowledge to empower farming communities worldwide.",
  },
];

const team = [
  {
    name: "Research Team",
    role: "Agricultural Data Scientists",
    description: "Experts in machine learning and agricultural science who develop and refine our recommendation algorithms.",
  },
  {
    name: "Development Team",
    role: "Software Engineers",
    description: "Building robust, scalable systems that deliver recommendations to farmers across different platforms.",
  },
  {
    name: "Advisory Board",
    role: "Agricultural Experts",
    description: "Seasoned agronomists and farming consultants who validate our models and provide domain expertise.",
  },
];

const milestones = [
  { year: "2024", event: "Project inception and initial research phase" },
  { year: "2025", event: "Machine learning model development with 2,200+ data points" },
  { year: "2026", event: "Platform launch with 22+ crop recommendations" },
];

export function AboutContent() {
  return (
    <section className="py-12 lg:py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-16 lg:mb-24">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-accent-foreground rounded-full text-sm font-medium mb-6">
            <Leaf className="w-4 h-4" />
            <span>About AgriAdvisor</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground mb-6 text-balance">
            Transforming Agriculture Through
            <span className="text-primary"> Intelligent Technology</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed">
            AgriAdvisor is an AI-powered agricultural advisory system developed to help farmers make data-driven decisions about crop selection. Our platform analyzes soil composition and climate conditions to recommend optimal crops for any given land.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16 lg:mb-24">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-6">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              We are committed to empowering farmers with accessible, accurate agricultural intelligence. By combining machine learning with agronomic expertise, we bridge the gap between traditional farming knowledge and modern data science.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our goal is to increase agricultural productivity while promoting sustainable practices that protect the environment and ensure food security for future generations.
            </p>
            <div className="space-y-4">
              {[
                "Increase crop yields through optimized selection",
                "Reduce resource waste with precision recommendations",
                "Support sustainable farming practices",
                "Democratize access to agricultural expertise",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-card rounded-2xl border border-border p-8 lg:p-12">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-accent rounded-xl">
                <p className="text-4xl font-bold text-primary mb-2">22+</p>
                <p className="text-sm text-muted-foreground">Crop Types</p>
              </div>
              <div className="text-center p-6 bg-accent rounded-xl">
                <p className="text-4xl font-bold text-primary mb-2">2.2K+</p>
                <p className="text-sm text-muted-foreground">Data Points</p>
              </div>
              <div className="text-center p-6 bg-accent rounded-xl">
                <p className="text-4xl font-bold text-primary mb-2">95%</p>
                <p className="text-sm text-muted-foreground">Accuracy</p>
              </div>
              <div className="text-center p-6 bg-accent rounded-xl">
                <p className="text-4xl font-bold text-primary mb-2">7</p>
                <p className="text-sm text-muted-foreground">Input Parameters</p>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16 lg:mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-muted-foreground">
              The principles that guide our work and drive innovation in agricultural technology.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div key={value.title} className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-accent rounded-lg flex items-center justify-center mb-4">
                  <value.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{value.title}</h3>
                <p className="text-muted-foreground text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16 lg:mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Team
            </h2>
            <p className="text-lg text-muted-foreground">
              A multidisciplinary team of experts dedicated to agricultural innovation.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {team.map((member) => (
              <div key={member.name} className="bg-muted rounded-xl p-6 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-1">{member.name}</h3>
                <p className="text-sm text-primary font-medium mb-3">{member.role}</p>
                <p className="text-muted-foreground text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Section */}
        <div className="mb-16 lg:mb-24">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              Our Journey
            </h2>
            <p className="text-lg text-muted-foreground">
              Key milestones in developing AgriAdvisor.
            </p>
          </div>
          <div className="max-w-2xl mx-auto">
            {milestones.map((milestone, index) => (
              <div key={milestone.year} className="flex gap-6 pb-8 last:pb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold">
                    {milestone.year.slice(-2)}
                  </div>
                  {index < milestones.length - 1 && (
                    <div className="w-0.5 flex-1 bg-border mt-2" />
                  )}
                </div>
                <div className="pb-8">
                  <p className="text-sm font-medium text-primary mb-1">{milestone.year}</p>
                  <p className="text-foreground font-medium">{milestone.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Institution Section */}
        <div className="bg-card rounded-2xl border border-border p-8 lg:p-12 mb-16 lg:mb-24">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center flex-shrink-0">
              <Award className="w-10 h-10 text-primary-foreground" />
            </div>
            <div className="text-center lg:text-left">
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Developed at Livingstone International University
              </h3>
              <p className="text-muted-foreground max-w-2xl">
                AgriAdvisor is a research project developed by students and faculty at Livingstone International University, combining academic rigor with practical agricultural applications to serve farming communities.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-accent rounded-2xl border border-primary/10 p-8 lg:p-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Ready to Optimize Your Farming?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Start using AgriAdvisor today to get personalized crop recommendations based on your unique soil and climate conditions.
          </p>
          <Link
            href="/recommend"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
          >
            Try Crop Advisor
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
