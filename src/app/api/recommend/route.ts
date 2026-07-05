import { NextResponse } from "next/server";
import { generateDecisionRecommendation } from "@/services/vertex-ai";

export async function POST(request: Request) {
  try {
    const { optionAId, optionBId } = await request.json();

    if (!optionAId || !optionBId) {
      return NextResponse.json(
        { error: "optionAId and optionBId are required" },
        { status: 400 }
      );
    }

    const recommendation = await generateDecisionRecommendation(optionAId, optionBId);
    return NextResponse.json(recommendation);
  } catch (error) {
    console.error("Recommend API error:", error);
    return NextResponse.json({ error: "Failed to generate recommendation" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: "/api/recommend",
    method: "POST",
    description: "Compare two policy options and return AI recommendation with explainability",
    // TODO: Proxy to Cloud Run when deployed
  });
}
