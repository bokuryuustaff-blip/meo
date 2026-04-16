import { NextRequest, NextResponse } from "next/server";
import { searchPlaces } from "@/lib/google-places";

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get("q");

  if (!q || q.length < 2) {
    return NextResponse.json({ places: [] });
  }

  try {
    const places = await searchPlaces(q);
    return NextResponse.json({ places });
  } catch (error) {
    console.error("Search place error:", error);
    return NextResponse.json(
      { error: "店舗の検索に失敗しました" },
      { status: 500 }
    );
  }
}
