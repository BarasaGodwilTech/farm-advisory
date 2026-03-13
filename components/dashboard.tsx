"use client";

import { useState } from "react";
import { crops } from "@/lib/crop-data";
import {
  BarChart3,
  Droplets,
  Thermometer,
  Leaf,
  TrendingUp,
  Cloud,
  Sun,
  Wind,
  MapPin,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

// Simulated weather data
const weatherData = {
  current: {
    temperature: 28,
    humidity: 72,
    rainfall: 12,
    windSpeed: 15,
    condition: "Partly Cloudy",
  },
  forecast: [
    { day: "Mon", temp: 28, icon: Sun },
    { day: "Tue", temp: 27, icon: Cloud },
    { day: "Wed", temp: 29, icon: Sun },
    { day: "Thu", temp: 26, icon: Cloud },
    { day: "Fri", temp: 25, icon: Cloud },
  ],
};

// Simulated stats
const stats = [
  {
    label: "Crops Analyzed",
    value: "22",
    change: "+3",
    trend: "up",
    icon: Leaf,
  },
  {
    label: "Data Points",
    value: "2,200",
    change: "+150",
    trend: "up",
    icon: BarChart3,
  },
  {
    label: "Accuracy Rate",
    value: "95%",
    change: "+2%",
    trend: "up",
    icon: TrendingUp,
  },
  {
    label: "Active Users",
    value: "1.2K",
    change: "+12%",
    trend: "up",
    icon: MapPin,
  },
];

// Crop distribution by category
const cropDistribution = [
  { category: "Legumes & Pulses", count: 7, percentage: 32, color: "bg-primary" },
  { category: "Fruits", count: 10, percentage: 45, color: "bg-accent-foreground" },
  { category: "Grains & Cereals", count: 2, percentage: 9, color: "bg-muted-foreground" },
  { category: "Fiber & Cash Crops", count: 3, percentage: 14, color: "bg-primary/50" },
];

// Recent recommendations (simulated)
const recentRecommendations = [
  { crop: "Rice", confidence: 92, location: "Eastern Region", time: "2 hours ago" },
  { crop: "Maize", confidence: 88, location: "Central Region", time: "4 hours ago" },
  { crop: "Chickpea", confidence: 85, location: "Northern Region", time: "6 hours ago" },
  { crop: "Banana", confidence: 91, location: "Western Region", time: "8 hours ago" },
  { crop: "Coffee", confidence: 87, location: "Highland Region", time: "12 hours ago" },
];

export function Dashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState<"day" | "week" | "month">("week");

  const cropList = Object.values(crops);
  const waterNeeds = {
    low: cropList.filter((c) => c.waterNeeds === "low").length,
    medium: cropList.filter((c) => c.waterNeeds === "medium").length,
    high: cropList.filter((c) => c.waterNeeds === "high").length,
  };

  return (
    <section className="py-12 lg:py-20 bg-muted/30 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Dashboard
            </h1>
            <p className="text-muted-foreground">
              Agricultural insights and crop analytics at a glance
            </p>
          </div>
          <div className="flex items-center gap-2 bg-card rounded-lg border border-border p-1">
            {(["day", "week", "month"] as const).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={cn(
                  "px-4 py-2 rounded-md text-sm font-medium transition-colors capitalize",
                  selectedPeriod === period
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {period}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-card rounded-xl border border-border p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-sm font-medium",
                  stat.trend === "up" ? "text-green-600" : "text-red-600"
                )}>
                  {stat.trend === "up" ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                  {stat.change}
                </div>
              </div>
              <p className="text-2xl font-bold text-foreground mb-1">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Weather Widget */}
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground">Weather Conditions</h2>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  <span>Kampala, Uganda</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center">
                    <Sun className="w-8 h-8 text-amber-500" />
                  </div>
                  <div>
                    <p className="text-4xl font-bold text-foreground">{weatherData.current.temperature}°C</p>
                    <p className="text-muted-foreground">{weatherData.current.condition}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Droplets className="w-5 h-5 text-blue-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">Humidity</p>
                      <p className="font-semibold text-foreground">{weatherData.current.humidity}%</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Cloud className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">Rainfall</p>
                      <p className="font-semibold text-foreground">{weatherData.current.rainfall}mm</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Wind className="w-5 h-5 text-teal-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">Wind</p>
                      <p className="font-semibold text-foreground">{weatherData.current.windSpeed} km/h</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Thermometer className="w-5 h-5 text-red-500" />
                    <div>
                      <p className="text-sm text-muted-foreground">Feels Like</p>
                      <p className="font-semibold text-foreground">{weatherData.current.temperature + 2}°C</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm font-medium text-muted-foreground mb-4">5-Day Forecast</p>
                <div className="flex justify-between">
                  {weatherData.forecast.map((day) => (
                    <div key={day.day} className="text-center">
                      <p className="text-sm text-muted-foreground mb-2">{day.day}</p>
                      <day.icon className="w-6 h-6 mx-auto mb-2 text-muted-foreground" />
                      <p className="font-semibold text-foreground">{day.temp}°</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Crop Distribution */}
            <div className="bg-card rounded-2xl border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">Crop Distribution by Category</h2>
              <div className="space-y-4">
                {cropDistribution.map((item) => (
                  <div key={item.category}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">{item.category}</span>
                      <span className="text-sm text-muted-foreground">{item.count} crops ({item.percentage}%)</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className={cn("h-full rounded-full transition-all", item.color)}
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Water Requirements */}
            <div className="bg-card rounded-2xl border border-border p-6">
              <h2 className="text-lg font-semibold text-foreground mb-6">Water Requirements</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-amber-50 rounded-xl border border-amber-200">
                  <div className="flex items-center gap-3">
                    <Droplets className="w-5 h-5 text-amber-600" />
                    <span className="font-medium text-amber-800">Low</span>
                  </div>
                  <span className="text-2xl font-bold text-amber-700">{waterNeeds.low}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl border border-blue-200">
                  <div className="flex items-center gap-3">
                    <Droplets className="w-5 h-5 text-blue-600" />
                    <span className="font-medium text-blue-800">Medium</span>
                  </div>
                  <span className="text-2xl font-bold text-blue-700">{waterNeeds.medium}</span>
                </div>
                <div className="flex items-center justify-between p-4 bg-cyan-50 rounded-xl border border-cyan-200">
                  <div className="flex items-center gap-3">
                    <Droplets className="w-5 h-5 text-cyan-600" />
                    <span className="font-medium text-cyan-800">High</span>
                  </div>
                  <span className="text-2xl font-bold text-cyan-700">{waterNeeds.high}</span>
                </div>
              </div>
            </div>

            {/* Recent Recommendations */}
            <div className="bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-foreground">Recent Activity</h2>
                <Calendar className="w-5 h-5 text-muted-foreground" />
              </div>
              <div className="space-y-4">
                {recentRecommendations.map((rec, index) => (
                  <div key={index} className="flex items-start gap-3 pb-4 border-b border-border last:border-0 last:pb-0">
                    <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center flex-shrink-0">
                      <Leaf className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-medium text-foreground">{rec.crop}</p>
                        <span className="text-xs font-medium text-primary">{rec.confidence}%</span>
                      </div>
                      <p className="text-sm text-muted-foreground">{rec.location}</p>
                      <p className="text-xs text-muted-foreground mt-1">{rec.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
