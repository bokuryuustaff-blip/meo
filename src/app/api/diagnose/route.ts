import { NextRequest, NextResponse } from "next/server";
import { getPlaceDetails } from "@/lib/google-places";
import { diagnose } from "@/lib/scoring";

export async function POST(request: NextRequest) {
  try {
    const { placeId } = await request.json();

    if (!placeId || typeof placeId !== "string") {
      return NextResponse.json(
        { error: "placeId が必要です" },
        { status: 400 }
      );
    }

    const placeDetails = await getPlaceDetails(placeId);
    const result = diagnose(placeDetails);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Diagnose error:", error);
    return NextResponse.json(
      { error: "診断の実行に失敗しました" },
      { status: 500 }
    );
  }
}
