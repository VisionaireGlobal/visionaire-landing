import { NextResponse } from "next/server";

let lastCall = 0;

export async function GET() {
  const now = Date.now();

  // 🔒 simple rate limit (1 request per 5 sec)
  if (now - lastCall < 5000) {
    return NextResponse.json({ youtube: 0, twitter: 0 });
  }

  lastCall = now;

  try {
    return NextResponse.json({
      youtube: 1200,
      twitter: 800,
    });
  } catch {
    return NextResponse.json({
      youtube: 0,
      twitter: 0,
    });
  }
}
