import { NextResponse } from "next/server";
import { runImpactSimulation } from "@/services/vertex-ai";
import type { SimulationInput } from "@/types";

export async function POST(request: Request) {
  try {
    const input: SimulationInput = await request.json();

    if (!input.policy || !input.budget || !input.area || !input.timePeriod) {
      return NextResponse.json(
        { error: "policy, budget, area, and timePeriod are required" },
        { status: 400 }
      );
    }

    const result = await runImpactSimulation(input);
    return NextResponse.json(result);
  } catch (error) {
    console.error("Simulate API error:", error);
    return NextResponse.json({ error: "Failed to run simulation" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: "/api/simulate",
    method: "POST",
    description: "Run community impact simulation for a given policy",
    // TODO: Proxy to Cloud Run when deployed
  });
}
