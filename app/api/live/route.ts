import { NextResponse } from "next/server";

export async function GET() {
  try {
    // 🔥 TEMP MOCK DATA (replace later with real APIs)
    const data = {
      youtube: 1240,   // replace with YouTube API later
      twitter: 860,    // replace with X API later
    };

    return NextResponse.json(data);

  } catch (error) {
    console.error("LIVE SIGNAL ERROR:", error);

    return NextResponse.json(
      { youtube: 0, twitter: 0 },
      { status: 500 }
    );
  }
}
