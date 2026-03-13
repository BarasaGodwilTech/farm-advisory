"use client";

import { useState } from "react";
import {
  Beaker,
  Thermometer,
  Droplets,
  CloudRain,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface FormData {
  nitrogen: string;
  phosphorus: string;
  potassium: string;
  temperature: string;
  humidity: string;
  ph: string;
  rainfall: string;
}

interface Recommendation {
  crop: string;
  displayName: string;
  description: string;
  confidence: number;
  growingSeason: string;
  waterNeeds: string;
}

interface Alternative {
  crop: string;
  displayName: string;
  description: string;
}

interface RecommendationResult {
  recommendation: Recommendation;
  alternatives: Alternative[];
}

const initialFormData: FormData = {
  nitrogen: "",
  phosphorus: "",
  potassium: "",
  temperature: "",
  humidity: "",
  ph: "",
  rainfall: "",
};

const inputFields = [
  {
    name: "nitrogen" as const,
    label: "Nitrogen (N)",
    unit: "kg/ha",
    icon: Beaker,
    placeholder: "e.g., 80",
    min: 0,
    max: 200,
    description: "Soil nitrogen content",
  },
  {
    name: "phosphorus" as const,
    label: "Phosphorus (P)",
    unit: "kg/ha",
    icon: Beaker,
    placeholder: "e.g., 45",
    min: 0,
    max: 200,
    description: "Soil phosphorus content",
  },
  {
    name: "potassium" as const,
    label: "Potassium (K)",
    unit: "kg/ha",
    icon: Beaker,
    placeholder: "e.g., 40",
    min: 0,
    max: 250,
    description: "Soil potassium content",
  },
  {
    name: "temperature" as const,
    label: "Temperature",
    unit: "°C",
    icon: Thermometer,
    placeholder: "e.g., 25",
    min: -10,
    max: 60,
    description: "Average temperature",
  },
  {
    name: "humidity" as const,
    label: "Humidity",
    unit: "%",
    icon: Droplets,
    placeholder: "e.g., 70",
    min: 0,
    max: 100,
    description: "Relative humidity",
  },
  {
    name: "ph" as const,
    label: "Soil pH",
    unit: "",
    icon: Beaker,
    placeholder: "e.g., 6.5",
    min: 0,
    max: 14,
    description: "Acidity/alkalinity level",
  },
  {
    name: "rainfall" as const,
    label: "Rainfall",
    unit: "mm",
    icon: CloudRain,
    placeholder: "e.g., 200",
    min: 0,
    max: 500,
    description: "Annual rainfall",
  },
];

export function CropAdvisorForm() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<RecommendationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (name: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nitrogen: parseFloat(formData.nitrogen),
          phosphorus: parseFloat(formData.phosphorus),
          potassium: parseFloat(formData.potassium),
          temperature: parseFloat(formData.temperature),
          humidity: parseFloat(formData.humidity),
          ph: parseFloat(formData.ph),
          rainfall: parseFloat(formData.rainfall),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Failed to get recommendation");
      }

      setResult(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "An unexpected error occurred"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setResult(null);
    setError(null);
  };

  const isFormValid = Object.values(formData).every(
    (value) => value !== "" && !isNaN(parseFloat(value))
  );

  return (
    <section id="advisor" className="py-20 lg:py-28 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Crop Recommendation Advisor
          </h2>
          <p className="text-lg text-muted-foreground">
            Enter your soil and climate parameters to receive personalized crop
            recommendations based on scientific analysis.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="bg-card rounded-2xl border border-border p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-foreground mb-6">
              Input Parameters
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                {inputFields.map((field) => (
                  <div key={field.name} className="space-y-2">
                    <label
                      htmlFor={field.name}
                      className="flex items-center gap-2 text-sm font-medium text-foreground"
                    >
                      <field.icon className="w-4 h-4 text-primary" />
                      {field.label}
                      {field.unit && (
                        <span className="text-muted-foreground font-normal">
                          ({field.unit})
                        </span>
                      )}
                    </label>
                    <input
                      type="number"
                      id={field.name}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={(e) => handleChange(field.name, e.target.value)}
                      placeholder={field.placeholder}
                      min={field.min}
                      max={field.max}
                      step={field.name === "ph" ? "0.1" : "1"}
                      className="w-full px-4 py-2.5 bg-muted border border-input rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors"
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      {field.description}
                    </p>
                  </div>
                ))}
              </div>

              {error && (
                <div className="flex items-center gap-2 p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive">
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="text-sm">{error}</p>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={!isFormValid || isLoading}
                  className={cn(
                    "flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors",
                    isFormValid && !isLoading
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-muted text-muted-foreground cursor-not-allowed"
                  )}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <CheckCircle className="w-5 h-5" />
                      Get Recommendation
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3 border border-border rounded-lg font-medium hover:bg-muted transition-colors"
                >
                  Reset
                </button>
              </div>
            </form>
          </div>

          <div className="space-y-6">
            {result ? (
              <>
                <div className="bg-accent rounded-2xl border-2 border-primary/20 p-6 sm:p-8">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium text-primary mb-1">
                        Recommended Crop
                      </p>
                      <h3 className="text-2xl sm:text-3xl font-bold text-foreground">
                        {result.recommendation.displayName}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">
                        Confidence
                      </p>
                      <p className="text-2xl font-bold text-primary">
                        {result.recommendation.confidence}%
                      </p>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-6">
                    {result.recommendation.description}
                  </p>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-background rounded-lg p-4">
                      <p className="text-sm text-muted-foreground">
                        Growing Season
                      </p>
                      <p className="font-medium text-foreground">
                        {result.recommendation.growingSeason}
                      </p>
                    </div>
                    <div className="bg-background rounded-lg p-4">
                      <p className="text-sm text-muted-foreground">
                        Water Needs
                      </p>
                      <p className="font-medium text-foreground capitalize">
                        {result.recommendation.waterNeeds}
                      </p>
                    </div>
                  </div>
                </div>

                {result.alternatives.length > 0 && (
                  <div className="bg-card rounded-2xl border border-border p-6 sm:p-8">
                    <h4 className="text-lg font-semibold text-foreground mb-4">
                      Alternative Options
                    </h4>
                    <div className="space-y-4">
                      {result.alternatives.map((alt, index) => (
                        <div
                          key={alt.crop}
                          className="flex items-start gap-4 p-4 bg-muted rounded-lg"
                        >
                          <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-sm font-medium text-primary">
                              {index + 1}
                            </span>
                          </div>
                          <div>
                            <p className="font-medium text-foreground">
                              {alt.displayName}
                            </p>
                            <p className="text-sm text-muted-foreground line-clamp-2">
                              {alt.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="bg-muted rounded-2xl border border-border p-8 sm:p-12 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Beaker className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Enter Your Parameters
                </h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Fill in the soil composition and climate data on the left to
                  receive personalized crop recommendations for your land.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
