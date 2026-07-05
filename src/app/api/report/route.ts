import { NextResponse } from "next/server";
import { generateReport } from "@/services/vertex-ai";

export async function POST(request: Request) {
  try {
    const { communityId } = await request.json();

    if (!communityId) {
      return NextResponse.json({ error: "communityId is required" }, { status: 400 });
    }

    const report = await generateReport(communityId);

    // TODO: Save report to Firestore reports collection
    // await saveReport({ ...report, communityId, createdAt: new Date().toISOString() });

    return NextResponse.json(report);
  } catch (error) {
    console.error("Report API error:", error);
    return NextResponse.json({ error: "Failed to generate report" }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({
    endpoint: "/api/report",
    method: "POST",
    description: "Generate AI decision intelligence report",
    // TODO: Add GET handler to fetch reports from Firestore
    // TODO: Add /api/report/export for PDF generation via Cloud Run
  });
}
