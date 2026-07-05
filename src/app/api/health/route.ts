import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    service: "NexoraAI API",
    version: "0.1.0",
    timestamp: new Date().toISOString(),
    integrations: {
      vertexAI: process.env.GOOGLE_CLOUD_PROJECT ? "configured" : "pending",
      firestore: process.env.GOOGLE_CLOUD_PROJECT ? "configured" : "pending",
      cloudRun: process.env.CLOUD_RUN_API_URL ? "configured" : "local",
    },
  });
}
