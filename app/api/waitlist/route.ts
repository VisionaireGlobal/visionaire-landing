import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  const { email } = await req.json();

  const lower = email.toLowerCase();

  const role =
    lower.includes("vc") || lower.includes("invest")
      ? "Investor"
      : lower.includes("dev")
      ? "Developer"
      : "User";

  let score = 0;
  if (lower.includes(".ai")) score += 5;
  if (lower.includes("vc")) score += 10;
  if (lower.includes("dev")) score += 7;

  await addDoc(collection(db, "waitlist"), {
    email,
    role,
    score,
    stage: "day0",
    createdAt: new Date(),
    lastEmailSent: new Date(),
  });

  await resend.emails.send({
    from: "Visionaire <hello@visionaireglobal.in>",
    to: email,
    subject: "Welcome to Visionaire Global 🚀",
    html: `<h2>Welcome</h2><p>Role: ${role}</p>`,
  });

  return NextResponse.json({ success: true });
}
