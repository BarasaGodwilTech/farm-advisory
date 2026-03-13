"use client";

import { useState } from "react";
import { crops } from "@/lib/crop-data";
import {
  Droplets,
  Calendar,
  Thermometer,
  CloudRain,
  Search,
  Filter,
  Leaf,
  Apple,
  Wheat,
  Flower2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const cropCategories = {
  all: Object.keys(crops),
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

const categoryLabels: Record<string, { label: string; icon: typeof Leaf }> = {
  all: { label: "All Crops", icon: Leaf },
  grains: { label: "Grains & Cereals", icon: Wheat },
  legumes: { label: "Legumes & Pulses", icon: Flower2 },
  fruits: { label: "Fruits", icon: Apple },
  fiber: { label: "Fiber & Cash Crops", icon: Leaf },
};

const waterNeedsConfig = {
  low: { label: "Low", color: "bg-amber-100 text-amber-700 border-amber-200" },
  medium: { label: "Medium", color: "bg-blue-100 text-blue-700 border-blue-200" },
  high: { label: "High", color: "bg-cyan-100 text-cyan-700 border-cyan-200" },
};

export function CropsLibrary() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedCrop, setSelectedCrop] = useState<string | null>(null);

  const filteredCrops = cropCategories[activeCategory as keyof typeof cropCategories]
    .filter((cropName) => {
      const crop = crops[cropName];
      if (!crop) return false;
      return crop.displayName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        crop.description.toLowerCase().includes(searchQuery.toLowerCase());
    });

  const selectedCropData = selectedCrop ? crops[selectedCrop] : null;

  return (
    <section className="py-12 lg:py-20 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Crop Library
          </h1>
          <p className="text-lg text-muted-foreground">
            Explore detailed information about 22+ crops including optimal growing conditions, water requirements, and farming best practices.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search crops..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors"
            />
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Filter className="w-5 h-5" />
            <span className="text-sm font-medium">Filter:</span>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {Object.entries(categoryLabels).map(([key, { label, icon: Icon }]) => (
            <button
              key={key}
              onClick={() => setActiveCategory(key)}
              className={cn(
                "inline-flex items-center gap-2 px-4 py-2 rounded-full font-medium text-sm transition-all",
                activeCategory === key
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/30"
              )}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Crop List */}
          <div className="lg:col-span-1 space-y-3">
            <p className="text-sm text-muted-foreground mb-4">
              {filteredCrops.length} crops found
            </p>
            <div className="space-y-2 max-h-[600px] overflow-y-auto pr-2">
              {filteredCrops.map((cropName) => {
                const crop = crops[cropName];
                if (!crop) return null;
                
                return (
                  <button
                    key={cropName}
                    onClick={() => setSelectedCrop(cropName)}
                    className={cn(
                      "w-full text-left p-4 rounded-xl border transition-all",
                      selectedCrop === cropName
                        ? "bg-accent border-primary/30 shadow-sm"
                        : "bg-card border-border hover:border-primary/20"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">{crop.displayName}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {crop.growingSeason}
                        </p>
                      </div>
                      <span className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium border",
                        waterNeedsConfig[crop.waterNeeds].color
                      )}>
                        {waterNeedsConfig[crop.waterNeeds].label}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crop Details */}
          <div className="lg:col-span-2">
            {selectedCropData ? (
              <div className="bg-card rounded-2xl border border-border p-6 sm:p-8 sticky top-24">
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
                      {selectedCropData.displayName}
                    </h2>
                    <span className={cn(
                      "inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border",
                      waterNeedsConfig[selectedCropData.waterNeeds].color
                    )}>
                      <Droplets className="w-4 h-4" />
                      {selectedCropData.waterNeeds} water needs
                    </span>
                  </div>
                </div>

                <p className="text-muted-foreground mb-8 leading-relaxed">
                  {selectedCropData.description}
                </p>

                {/* Quick Stats */}
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-3 p-4 bg-muted rounded-xl">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Calendar className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Growing Season</p>
                      <p className="font-semibold text-foreground">{selectedCropData.growingSeason}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-4 bg-muted rounded-xl">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Droplets className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Water Requirement</p>
                      <p className="font-semibold text-foreground capitalize">{selectedCropData.waterNeeds}</p>
                    </div>
                  </div>
                </div>

                {/* Optimal Conditions */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-foreground mb-4">Optimal Growing Conditions</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="p-4 bg-muted rounded-xl text-center">
                      <Thermometer className="w-5 h-5 text-primary mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground mb-1">Temperature</p>
                      <p className="font-semibold text-foreground">
                        {selectedCropData.optimalConditions.temperature.min}-{selectedCropData.optimalConditions.temperature.max}°C
                      </p>
                    </div>
                    <div className="p-4 bg-muted rounded-xl text-center">
                      <Droplets className="w-5 h-5 text-primary mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground mb-1">Humidity</p>
                      <p className="font-semibold text-foreground">
                        {selectedCropData.optimalConditions.humidity.min}-{selectedCropData.optimalConditions.humidity.max}%
                      </p>
                    </div>
                    <div className="p-4 bg-muted rounded-xl text-center">
                      <CloudRain className="w-5 h-5 text-primary mx-auto mb-2" />
                      <p className="text-xs text-muted-foreground mb-1">Rainfall</p>
                      <p className="font-semibold text-foreground">
                        {selectedCropData.optimalConditions.rainfall.min}-{selectedCropData.optimalConditions.rainfall.max}mm
                      </p>
                    </div>
                    <div className="p-4 bg-muted rounded-xl text-center">
                      <span className="inline-block text-primary font-bold mb-2">pH</span>
                      <p className="text-xs text-muted-foreground mb-1">Soil pH</p>
                      <p className="font-semibold text-foreground">
                        {selectedCropData.optimalConditions.ph.min}-{selectedCropData.optimalConditions.ph.max}
                      </p>
                    </div>
                  </div>
                </div>

                {/* NPK Requirements */}
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-4">NPK Requirements (kg/ha)</h3>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-accent rounded-xl text-center border border-primary/10">
                      <p className="text-sm text-muted-foreground mb-1">Nitrogen (N)</p>
                      <p className="text-2xl font-bold text-primary">
                        {selectedCropData.optimalConditions.nitrogen.min}-{selectedCropData.optimalConditions.nitrogen.max}
                      </p>
                    </div>
                    <div className="p-4 bg-accent rounded-xl text-center border border-primary/10">
                      <p className="text-sm text-muted-foreground mb-1">Phosphorus (P)</p>
                      <p className="text-2xl font-bold text-primary">
                        {selectedCropData.optimalConditions.phosphorus.min}-{selectedCropData.optimalConditions.phosphorus.max}
                      </p>
                    </div>
                    <div className="p-4 bg-accent rounded-xl text-center border border-primary/10">
                      <p className="text-sm text-muted-foreground mb-1">Potassium (K)</p>
                      <p className="text-2xl font-bold text-primary">
                        {selectedCropData.optimalConditions.potassium.min}-{selectedCropData.optimalConditions.potassium.max}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-muted rounded-2xl border border-border p-12 text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Select a Crop</h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Choose a crop from the list to view detailed growing conditions, water requirements, and nutrient needs.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
