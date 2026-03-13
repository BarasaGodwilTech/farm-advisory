"use client";

import { useState } from "react";
import { crops } from "@/lib/crop-data";
import {
  Droplets,
  Calendar,
  Thermometer,
  CloudRain,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { cn } from "@/lib/utils";

const cropCategories = {
  grains: ["rice", "maize"],
  legumes: [
    "chickpea",
    "kidneybeans",
    "pigeonpeas",
    "mothbeans",
    "mungbean",
    "blackgram",
    "lentil",
  ],
  fruits: [
    "pomegranate",
    "banana",
    "mango",
    "grapes",
    "watermelon",
    "muskmelon",
    "apple",
    "orange",
    "papaya",
    "coconut",
  ],
  fiber: ["cotton", "jute", "coffee"],
};

const categoryLabels: Record<string, string> = {
  grains: "Grains & Cereals",
  legumes: "Legumes & Pulses",
  fruits: "Fruits",
  fiber: "Fiber & Cash Crops",
};

export function CropGuideSection() {
  const [expandedCrop, setExpandedCrop] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>("grains");

  const toggleCrop = (cropName: string) => {
    setExpandedCrop(expandedCrop === cropName ? null : cropName);
  };

  const waterNeedsColor = {
    low: "text-yellow-600 bg-yellow-50",
    medium: "text-blue-600 bg-blue-50",
    high: "text-cyan-600 bg-cyan-50",
  };

  return (
    <section id="crops" className="py-20 lg:py-28 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 text-balance">
            Crop Growing Guide
          </h2>
          <p className="text-lg text-muted-foreground">
            Explore detailed information about each crop including optimal
            growing conditions, water requirements, and seasonal timing.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {Object.entries(categoryLabels).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={cn(
                "px-4 py-2 rounded-full font-medium text-sm transition-colors",
                activeCategory === key
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cropCategories[activeCategory as keyof typeof cropCategories].map(
            (cropName) => {
              const crop = crops[cropName];
              if (!crop) return null;

              const isExpanded = expandedCrop === cropName;

              return (
                <div
                  key={cropName}
                  className="bg-card rounded-xl border border-border overflow-hidden"
                >
                  <button
                    onClick={() => toggleCrop(cropName)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-muted/50 transition-colors"
                  >
                    <div>
                      <h3 className="font-semibold text-foreground">
                        {crop.displayName}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-1">
                        {crop.description}
                      </p>
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    )}
                  </button>

                  {isExpanded && (
                    <div className="px-6 pb-6 border-t border-border pt-4 space-y-4">
                      <p className="text-muted-foreground text-sm">
                        {crop.description}
                      </p>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                          <Calendar className="w-4 h-4 text-primary" />
                          <div>
                            <p className="text-xs text-muted-foreground">
                              Season
                            </p>
                            <p className="text-sm font-medium text-foreground">
                              {crop.growingSeason}
                            </p>
                          </div>
                        </div>
                        <div
                          className={cn(
                            "flex items-center gap-2 p-3 rounded-lg",
                            waterNeedsColor[crop.waterNeeds]
                          )}
                        >
                          <Droplets className="w-4 h-4" />
                          <div>
                            <p className="text-xs opacity-70">Water</p>
                            <p className="text-sm font-medium capitalize">
                              {crop.waterNeeds}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-medium text-foreground">
                          Optimal Conditions
                        </p>
                        <div className="grid grid-cols-2 gap-2 text-sm">
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Thermometer className="w-4 h-4" />
                            <span>
                              {crop.optimalConditions.temperature.min}-
                              {crop.optimalConditions.temperature.max}°C
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <CloudRain className="w-4 h-4" />
                            <span>
                              {crop.optimalConditions.rainfall.min}-
                              {crop.optimalConditions.rainfall.max}mm
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <span className="text-xs font-medium">pH</span>
                            <span>
                              {crop.optimalConditions.ph.min}-
                              {crop.optimalConditions.ph.max}
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-muted-foreground">
                            <Droplets className="w-4 h-4" />
                            <span>
                              {crop.optimalConditions.humidity.min}-
                              {crop.optimalConditions.humidity.max}%
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-sm font-medium text-foreground">
                          NPK Requirements (kg/ha)
                        </p>
                        <div className="flex gap-3">
                          <div className="flex-1 bg-primary/10 rounded-lg p-2 text-center">
                            <p className="text-xs text-muted-foreground">N</p>
                            <p className="text-sm font-medium text-primary">
                              {crop.optimalConditions.nitrogen.min}-
                              {crop.optimalConditions.nitrogen.max}
                            </p>
                          </div>
                          <div className="flex-1 bg-primary/10 rounded-lg p-2 text-center">
                            <p className="text-xs text-muted-foreground">P</p>
                            <p className="text-sm font-medium text-primary">
                              {crop.optimalConditions.phosphorus.min}-
                              {crop.optimalConditions.phosphorus.max}
                            </p>
                          </div>
                          <div className="flex-1 bg-primary/10 rounded-lg p-2 text-center">
                            <p className="text-xs text-muted-foreground">K</p>
                            <p className="text-sm font-medium text-primary">
                              {crop.optimalConditions.potassium.min}-
                              {crop.optimalConditions.potassium.max}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}
