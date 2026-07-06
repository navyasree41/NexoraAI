import { NextResponse } from "next/server";
import { getCommunity } from "@/services/firestore";

export async function GET() {
  try {
    const community = await getCommunity("community-1");

    return NextResponse.json({
      success: true,
      data: community,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch community.",
      },
      { status: 500 }
    );
  }
}