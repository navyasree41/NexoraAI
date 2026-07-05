import { NextResponse } from "next/server";
import { analyzeCommunity } from "@/services/vertex-ai";

export async function POST(request: Request) {
  try {
    const { communityId } = await request.json();

    if (!communityId) {
      return NextResponse.json({ error: "communityId is required" }, { status: 400 });
    }

    const analysis = await analyzeCommunity(communityId);
    return NextResponse.json(analysis);
  } catch (error) {
    console.error("Analyze API error:", error);
    return NextResponse.json({ error: "Failed to analyze community" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: "/api/analyze",
    method: "POST",
    description: "Analyze community data and return AI insights",
    // TODO: Proxy to Cloud Run when deployed
  });
}
