// Crop data derived from the ML training dataset
// Contains optimal growing conditions and crop information

export interface CropInfo {
  name: string;
  displayName: string;
  description: string;
  optimalConditions: {
    nitrogen: { min: number; max: number };
    phosphorus: { min: number; max: number };
    potassium: { min: number; max: number };
    temperature: { min: number; max: number };
    humidity: { min: number; max: number };
    ph: { min: number; max: number };
    rainfall: { min: number; max: number };
  };
  growingSeason: string;
  waterNeeds: "low" | "medium" | "high";
  icon: string;
}

export const crops: Record<string, CropInfo> = {
  rice: {
    name: "rice",
    displayName: "Rice",
    description:
      "A staple grain crop that thrives in warm, humid conditions with standing water. Ideal for lowland areas with good water availability.",
    optimalConditions: {
      nitrogen: { min: 60, max: 99 },
      phosphorus: { min: 35, max: 60 },
      potassium: { min: 35, max: 45 },
      temperature: { min: 20, max: 27 },
      humidity: { min: 80, max: 85 },
      ph: { min: 5, max: 8 },
      rainfall: { min: 180, max: 300 },
    },
    growingSeason: "120-150 days",
    waterNeeds: "high",
    icon: "grain",
  },
  maize: {
    name: "maize",
    displayName: "Maize (Corn)",
    description:
      "A versatile cereal grain used for food, animal feed, and industrial products. Adapts well to various climates.",
    optimalConditions: {
      nitrogen: { min: 60, max: 100 },
      phosphorus: { min: 35, max: 60 },
      potassium: { min: 15, max: 25 },
      temperature: { min: 18, max: 27 },
      humidity: { min: 55, max: 75 },
      ph: { min: 5.5, max: 7 },
      rainfall: { min: 60, max: 110 },
    },
    growingSeason: "90-120 days",
    waterNeeds: "medium",
    icon: "corn",
  },
  chickpea: {
    name: "chickpea",
    displayName: "Chickpea",
    description:
      "A protein-rich legume that fixes nitrogen in the soil. Excellent for crop rotation and sustainable farming.",
    optimalConditions: {
      nitrogen: { min: 20, max: 60 },
      phosphorus: { min: 55, max: 80 },
      potassium: { min: 75, max: 85 },
      temperature: { min: 17, max: 21 },
      humidity: { min: 14, max: 20 },
      ph: { min: 5.5, max: 9 },
      rainfall: { min: 65, max: 95 },
    },
    growingSeason: "90-120 days",
    waterNeeds: "low",
    icon: "bean",
  },
  kidneybeans: {
    name: "kidneybeans",
    displayName: "Kidney Beans",
    description:
      "High-protein legume rich in fiber and minerals. Popular in many cuisines and excellent for soil health.",
    optimalConditions: {
      nitrogen: { min: 0, max: 40 },
      phosphorus: { min: 55, max: 75 },
      potassium: { min: 15, max: 25 },
      temperature: { min: 15, max: 25 },
      humidity: { min: 18, max: 25 },
      ph: { min: 5.5, max: 6 },
      rainfall: { min: 60, max: 150 },
    },
    growingSeason: "90-150 days",
    waterNeeds: "medium",
    icon: "bean",
  },
  pigeonpeas: {
    name: "pigeonpeas",
    displayName: "Pigeon Peas",
    description:
      "Drought-resistant legume with deep roots. Ideal for semi-arid regions and improves soil fertility.",
    optimalConditions: {
      nitrogen: { min: 0, max: 40 },
      phosphorus: { min: 55, max: 70 },
      potassium: { min: 15, max: 25 },
      temperature: { min: 18, max: 36 },
      humidity: { min: 30, max: 65 },
      ph: { min: 4.5, max: 7.5 },
      rainfall: { min: 60, max: 150 },
    },
    growingSeason: "120-180 days",
    waterNeeds: "low",
    icon: "bean",
  },
  mothbeans: {
    name: "mothbeans",
    displayName: "Moth Beans",
    description:
      "Highly drought-tolerant legume perfect for arid regions. Short growing season makes it ideal for quick harvests.",
    optimalConditions: {
      nitrogen: { min: 15, max: 35 },
      phosphorus: { min: 50, max: 70 },
      potassium: { min: 15, max: 25 },
      temperature: { min: 24, max: 32 },
      humidity: { min: 40, max: 65 },
      ph: { min: 3, max: 9 },
      rainfall: { min: 25, max: 75 },
    },
    growingSeason: "60-90 days",
    waterNeeds: "low",
    icon: "bean",
  },
  mungbean: {
    name: "mungbean",
    displayName: "Mung Bean",
    description:
      "Fast-growing legume rich in protein and fiber. Popular in Asian cuisines and excellent for sprouting.",
    optimalConditions: {
      nitrogen: { min: 0, max: 40 },
      phosphorus: { min: 40, max: 70 },
      potassium: { min: 15, max: 25 },
      temperature: { min: 27, max: 30 },
      humidity: { min: 80, max: 90 },
      ph: { min: 6, max: 7 },
      rainfall: { min: 35, max: 100 },
    },
    growingSeason: "60-90 days",
    waterNeeds: "medium",
    icon: "bean",
  },
  blackgram: {
    name: "blackgram",
    displayName: "Black Gram",
    description:
      "Nutritious pulse crop with high protein content. Important in South Asian cuisine and agriculture.",
    optimalConditions: {
      nitrogen: { min: 20, max: 45 },
      phosphorus: { min: 55, max: 70 },
      potassium: { min: 15, max: 25 },
      temperature: { min: 25, max: 35 },
      humidity: { min: 60, max: 75 },
      ph: { min: 6, max: 7.5 },
      rainfall: { min: 60, max: 100 },
    },
    growingSeason: "80-120 days",
    waterNeeds: "medium",
    icon: "bean",
  },
  lentil: {
    name: "lentil",
    displayName: "Lentil",
    description:
      "High-protein pulse that cooks quickly without soaking. Excellent source of iron and folate.",
    optimalConditions: {
      nitrogen: { min: 0, max: 40 },
      phosphorus: { min: 55, max: 80 },
      potassium: { min: 15, max: 25 },
      temperature: { min: 18, max: 30 },
      humidity: { min: 35, max: 65 },
      ph: { min: 5, max: 8 },
      rainfall: { min: 35, max: 80 },
    },
    growingSeason: "80-110 days",
    waterNeeds: "low",
    icon: "bean",
  },
  pomegranate: {
    name: "pomegranate",
    displayName: "Pomegranate",
    description:
      "Drought-tolerant fruit tree that produces antioxidant-rich fruits. Well-suited for semi-arid climates.",
    optimalConditions: {
      nitrogen: { min: 0, max: 25 },
      phosphorus: { min: 5, max: 20 },
      potassium: { min: 35, max: 45 },
      temperature: { min: 18, max: 36 },
      humidity: { min: 85, max: 95 },
      ph: { min: 5.5, max: 8 },
      rainfall: { min: 100, max: 120 },
    },
    growingSeason: "Perennial (5-8 months to fruit)",
    waterNeeds: "low",
    icon: "fruit",
  },
  banana: {
    name: "banana",
    displayName: "Banana",
    description:
      "Tropical fruit crop that grows year-round in warm climates. High yield and nutritional value.",
    optimalConditions: {
      nitrogen: { min: 90, max: 120 },
      phosphorus: { min: 70, max: 85 },
      potassium: { min: 45, max: 55 },
      temperature: { min: 25, max: 35 },
      humidity: { min: 75, max: 85 },
      ph: { min: 5.5, max: 7 },
      rainfall: { min: 90, max: 120 },
    },
    growingSeason: "9-12 months",
    waterNeeds: "high",
    icon: "banana",
  },
  mango: {
    name: "mango",
    displayName: "Mango",
    description:
      "King of tropical fruits with excellent market value. Long-lived trees with annual harvests.",
    optimalConditions: {
      nitrogen: { min: 0, max: 25 },
      phosphorus: { min: 15, max: 30 },
      potassium: { min: 25, max: 35 },
      temperature: { min: 27, max: 35 },
      humidity: { min: 45, max: 65 },
      ph: { min: 4.5, max: 7.5 },
      rainfall: { min: 90, max: 110 },
    },
    growingSeason: "Perennial (3-6 months to fruit)",
    waterNeeds: "medium",
    icon: "fruit",
  },
  grapes: {
    name: "grapes",
    displayName: "Grapes",
    description:
      "Versatile fruit used for eating fresh, drying, and wine making. High-value commercial crop.",
    optimalConditions: {
      nitrogen: { min: 20, max: 40 },
      phosphorus: { min: 120, max: 145 },
      potassium: { min: 195, max: 210 },
      temperature: { min: 8, max: 43 },
      humidity: { min: 80, max: 85 },
      ph: { min: 5.5, max: 7 },
      rainfall: { min: 65, max: 85 },
    },
    growingSeason: "Perennial (150-180 days to harvest)",
    waterNeeds: "medium",
    icon: "grapes",
  },
  watermelon: {
    name: "watermelon",
    displayName: "Watermelon",
    description:
      "Refreshing summer fruit with high water content. Fast-growing vine crop with good market demand.",
    optimalConditions: {
      nitrogen: { min: 80, max: 110 },
      phosphorus: { min: 5, max: 20 },
      potassium: { min: 45, max: 55 },
      temperature: { min: 24, max: 28 },
      humidity: { min: 80, max: 90 },
      ph: { min: 6, max: 7 },
      rainfall: { min: 40, max: 60 },
    },
    growingSeason: "80-90 days",
    waterNeeds: "high",
    icon: "watermelon",
  },
  muskmelon: {
    name: "muskmelon",
    displayName: "Muskmelon",
    description:
      "Sweet aromatic melon popular in summer. Requires warm weather and moderate water.",
    optimalConditions: {
      nitrogen: { min: 90, max: 110 },
      phosphorus: { min: 5, max: 20 },
      potassium: { min: 45, max: 55 },
      temperature: { min: 27, max: 30 },
      humidity: { min: 90, max: 95 },
      ph: { min: 6, max: 7 },
      rainfall: { min: 20, max: 45 },
    },
    growingSeason: "75-100 days",
    waterNeeds: "medium",
    icon: "melon",
  },
  apple: {
    name: "apple",
    displayName: "Apple",
    description:
      "Premium temperate fruit requiring cold winters. High value crop with long storage life.",
    optimalConditions: {
      nitrogen: { min: 0, max: 40 },
      phosphorus: { min: 120, max: 145 },
      potassium: { min: 195, max: 210 },
      temperature: { min: 21, max: 24 },
      humidity: { min: 90, max: 95 },
      ph: { min: 5.5, max: 7 },
      rainfall: { min: 100, max: 130 },
    },
    growingSeason: "Perennial (120-150 days to harvest)",
    waterNeeds: "medium",
    icon: "apple",
  },
  orange: {
    name: "orange",
    displayName: "Orange",
    description:
      "Citrus fruit rich in Vitamin C with steady market demand. Evergreen tree for subtropical regions.",
    optimalConditions: {
      nitrogen: { min: 0, max: 30 },
      phosphorus: { min: 5, max: 15 },
      potassium: { min: 5, max: 15 },
      temperature: { min: 10, max: 35 },
      humidity: { min: 90, max: 95 },
      ph: { min: 6, max: 8 },
      rainfall: { min: 100, max: 120 },
    },
    growingSeason: "Perennial (6-12 months to fruit)",
    waterNeeds: "medium",
    icon: "citrus",
  },
  papaya: {
    name: "papaya",
    displayName: "Papaya",
    description:
      "Fast-growing tropical fruit with year-round production. Rich in enzymes and vitamins.",
    optimalConditions: {
      nitrogen: { min: 40, max: 60 },
      phosphorus: { min: 40, max: 65 },
      potassium: { min: 45, max: 55 },
      temperature: { min: 33, max: 45 },
      humidity: { min: 90, max: 95 },
      ph: { min: 6.5, max: 7 },
      rainfall: { min: 140, max: 175 },
    },
    growingSeason: "9-11 months to first fruit",
    waterNeeds: "high",
    icon: "fruit",
  },
  coconut: {
    name: "coconut",
    displayName: "Coconut",
    description:
      "Versatile palm tree providing food, oil, fiber, and timber. Ideal for coastal tropical regions.",
    optimalConditions: {
      nitrogen: { min: 15, max: 30 },
      phosphorus: { min: 5, max: 15 },
      potassium: { min: 25, max: 35 },
      temperature: { min: 25, max: 30 },
      humidity: { min: 90, max: 95 },
      ph: { min: 5, max: 7 },
      rainfall: { min: 130, max: 160 },
    },
    growingSeason: "Perennial (6-12 years to full production)",
    waterNeeds: "high",
    icon: "palm",
  },
  cotton: {
    name: "cotton",
    displayName: "Cotton",
    description:
      "Major fiber crop for textile industry. Suitable for warm climates with a distinct dry season.",
    optimalConditions: {
      nitrogen: { min: 100, max: 150 },
      phosphorus: { min: 35, max: 50 },
      potassium: { min: 15, max: 25 },
      temperature: { min: 22, max: 27 },
      humidity: { min: 75, max: 85 },
      ph: { min: 5.5, max: 8 },
      rainfall: { min: 60, max: 90 },
    },
    growingSeason: "150-180 days",
    waterNeeds: "medium",
    icon: "cotton",
  },
  jute: {
    name: "jute",
    displayName: "Jute",
    description:
      "Natural fiber crop for eco-friendly packaging and textiles. Requires warm, humid conditions.",
    optimalConditions: {
      nitrogen: { min: 60, max: 100 },
      phosphorus: { min: 35, max: 50 },
      potassium: { min: 35, max: 45 },
      temperature: { min: 24, max: 37 },
      humidity: { min: 70, max: 90 },
      ph: { min: 6, max: 8 },
      rainfall: { min: 150, max: 200 },
    },
    growingSeason: "120-150 days",
    waterNeeds: "high",
    icon: "fiber",
  },
  coffee: {
    name: "coffee",
    displayName: "Coffee",
    description:
      "High-value beverage crop grown in highland tropics. Requires shade and consistent moisture.",
    optimalConditions: {
      nitrogen: { min: 90, max: 110 },
      phosphorus: { min: 15, max: 30 },
      potassium: { min: 25, max: 35 },
      temperature: { min: 23, max: 28 },
      humidity: { min: 55, max: 65 },
      ph: { min: 6, max: 7 },
      rainfall: { min: 120, max: 170 },
    },
    growingSeason: "Perennial (3-4 years to production)",
    waterNeeds: "medium",
    icon: "coffee",
  },
};

// Simple rule-based recommendation system
// This mimics the behavior of the trained KNN model
export function recommendCrop(params: {
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  temperature: number;
  humidity: number;
  ph: number;
  rainfall: number;
}): { crop: string; confidence: number; alternatives: string[] } {
  const { nitrogen, phosphorus, potassium, temperature, humidity, ph, rainfall } = params;

  // Calculate match scores for each crop
  const scores: { crop: string; score: number }[] = [];

  for (const [cropName, cropInfo] of Object.entries(crops)) {
    const opt = cropInfo.optimalConditions;
    let score = 0;
    let factors = 0;

    // Check each condition
    if (nitrogen >= opt.nitrogen.min && nitrogen <= opt.nitrogen.max) {
      score += 1;
    } else {
      const mid = (opt.nitrogen.min + opt.nitrogen.max) / 2;
      const range = opt.nitrogen.max - opt.nitrogen.min;
      score += Math.max(0, 1 - Math.abs(nitrogen - mid) / (range * 2));
    }
    factors++;

    if (phosphorus >= opt.phosphorus.min && phosphorus <= opt.phosphorus.max) {
      score += 1;
    } else {
      const mid = (opt.phosphorus.min + opt.phosphorus.max) / 2;
      const range = opt.phosphorus.max - opt.phosphorus.min;
      score += Math.max(0, 1 - Math.abs(phosphorus - mid) / (range * 2));
    }
    factors++;

    if (potassium >= opt.potassium.min && potassium <= opt.potassium.max) {
      score += 1;
    } else {
      const mid = (opt.potassium.min + opt.potassium.max) / 2;
      const range = opt.potassium.max - opt.potassium.min;
      score += Math.max(0, 1 - Math.abs(potassium - mid) / (range * 2));
    }
    factors++;

    if (temperature >= opt.temperature.min && temperature <= opt.temperature.max) {
      score += 1;
    } else {
      const mid = (opt.temperature.min + opt.temperature.max) / 2;
      const range = opt.temperature.max - opt.temperature.min;
      score += Math.max(0, 1 - Math.abs(temperature - mid) / (range * 2));
    }
    factors++;

    if (humidity >= opt.humidity.min && humidity <= opt.humidity.max) {
      score += 1;
    } else {
      const mid = (opt.humidity.min + opt.humidity.max) / 2;
      const range = opt.humidity.max - opt.humidity.min;
      score += Math.max(0, 1 - Math.abs(humidity - mid) / (range * 2));
    }
    factors++;

    if (ph >= opt.ph.min && ph <= opt.ph.max) {
      score += 1;
    } else {
      const mid = (opt.ph.min + opt.ph.max) / 2;
      const range = opt.ph.max - opt.ph.min;
      score += Math.max(0, 1 - Math.abs(ph - mid) / (range * 2));
    }
    factors++;

    if (rainfall >= opt.rainfall.min && rainfall <= opt.rainfall.max) {
      score += 1;
    } else {
      const mid = (opt.rainfall.min + opt.rainfall.max) / 2;
      const range = opt.rainfall.max - opt.rainfall.min;
      score += Math.max(0, 1 - Math.abs(rainfall - mid) / (range * 2));
    }
    factors++;

    scores.push({ crop: cropName, score: score / factors });
  }

  // Sort by score descending
  scores.sort((a, b) => b.score - a.score);

  const topCrop = scores[0];
  const alternatives = scores.slice(1, 4).map((s) => s.crop);

  return {
    crop: topCrop.crop,
    confidence: Math.round(topCrop.score * 100),
    alternatives,
  };
}
