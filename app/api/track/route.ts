import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const data = await req.json();

    console.log("📊 TRACK EVENT:", data);

    // 🔥 Later:
    // Save to DB / Send to Zoho / Analytics pipeline

    return NextResponse.json({ success: true });

  } catch (error) {
    return NextResponse.json({ success: false });
  }
}
