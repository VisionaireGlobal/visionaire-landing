import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email || !email.includes("@")) {
      return NextResponse.json({ error: "Invalid email" }, { status: 400 });
    }

    const lower = email.toLowerCase();

    // 🧠 ROLE
    const role =
      lower.includes("invest") || lower.includes("vc")
        ? "Investor"
        : lower.includes("dev")
        ? "Developer"
        : "User";

    // 🔥 SCORING ENGINE
    let score = 0;
    if (lower.includes(".ai")) score += 5;
    if (lower.includes("vc")) score += 10;
    if (lower.includes("dev")) score += 7;
    if (lower.includes("fund")) score += 8;

    // 💾 SAVE
    await addDoc(collection(db, "waitlist"), {
      email,
      role,
      score,
      stage: "day0",
      createdAt: new Date(),
      lastEmailSent: new Date(),
    });

    // 📬 EMAIL
    await resend.emails.send({
      from: "Visionaire <hello@visionaireglobal.in>",
      to: email,
      subject: "Welcome to Visionaire Global 🚀",
      html: `
        <h2>Welcome to Visionaire Global</h2>
        <p><b>Role:</b> ${role}</p>
        <p><b>Priority Score:</b> ${score}</p>
        <br/>
        <p>You are now inside the system.</p>
      `,
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("WAITLIST ERROR:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}
