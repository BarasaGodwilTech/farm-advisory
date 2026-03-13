import { NextRequest, NextResponse } from "next/server";
import { recommendCrop, crops } from "@/lib/crop-data";
import { z } from "zod";

const RecommendationSchema = z.object({
  nitrogen: z.number().min(0).max(200),
  phosphorus: z.number().min(0).max(200),
  potassium: z.number().min(0).max(250),
  temperature: z.number().min(-10).max(60),
  humidity: z.number().min(0).max(100),
  ph: z.number().min(0).max(14),
  rainfall: z.number().min(0).max(500),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const params = RecommendationSchema.parse(body);

    const result = recommendCrop(params);
    const cropInfo = crops[result.crop];

    return NextResponse.json({
      success: true,
      recommendation: {
        crop: result.crop,
        displayName: cropInfo?.displayName || result.crop,
        description: cropInfo?.description || "",
        confidence: result.confidence,
        growingSeason: cropInfo?.growingSeason || "",
        waterNeeds: cropInfo?.waterNeeds || "medium",
        optimalConditions: cropInfo?.optimalConditions,
      },
      alternatives: result.alternatives.map((alt) => ({
        crop: alt,
        displayName: crops[alt]?.displayName || alt,
        description: crops[alt]?.description || "",
      })),
      inputParameters: params,
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: "Invalid input parameters",
          details: error.errors,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "Failed to process recommendation",
      },
      { status: 500 }
    );
  }
}
