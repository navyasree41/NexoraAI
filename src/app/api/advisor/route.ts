import { NextResponse } from "next/server";
import { generateAdvisorResponse } from "@/services/vertex-ai";
import type { ChatMessage } from "@/types";

export async function POST(request: Request) {
  try {
    const { message, history } = await request.json();

    if (!message) {
      return NextResponse.json({ error: "message is required" }, { status: 400 });
    }

    const response = await generateAdvisorResponse(message, history as ChatMessage[]);
    return NextResponse.json(response);
  } catch (error) {
    console.error("Advisor API error:", error);
    return NextResponse.json({ error: "Failed to generate advisor response" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: "/api/advisor",
    method: "POST",
    description: "AI Decision Advisor chat endpoint",
    // TODO: Implement streaming responses via Vertex AI
    // TODO: Proxy to Cloud Run when deployed
  });
}
