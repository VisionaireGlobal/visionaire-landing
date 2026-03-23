import { NextResponse } from "next/server";
import { db } from "@/lib/firebase";
import { collection, addDoc } from "firebase/firestore";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return NextResponse.json({ success: false });
    }

    // 💾 SAVE INVESTOR LEAD
    await addDoc(collection(db, "investors"), {
      email,
      interest: "Funding",
      createdAt: new Date(),
    });

    // 📬 EMAIL RESPONSE
    await resend.emails.send({
      from: "Visionaire <hello@visionaireglobal.in>",
      to: email,
      subject: "Visionaire Investor Access ⚡",
      html: `
        <h2>Investor Access Requested</h2>
        <p>We will share the pitch deck shortly.</p>
        <br/>
        <p>You are entering early-stage access.</p>
      `,
    });

    return NextResponse.json({ success: true });

  } catch (error) {
    console.error("INVESTOR ERROR:", error);
    return NextResponse.json({ success: false });
  }
}
