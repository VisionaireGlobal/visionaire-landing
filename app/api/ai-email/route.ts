import { NextResponse } from "next/server";
import OpenAI from "openai";
import { Resend } from "resend";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { email, emailContent } = await req.json();

    if (!email || !emailContent) {
      return NextResponse.json(
        { error: "Missing data" },
        { status: 400 }
      );
    }

    // 🧠 GENERATE AI REPLY
    const completion = await openai.chat.completions.create({
      model: "gpt-5.3",
      messages: [
        {
          role: "system",
          content: `
You are Visionaire Global CEO assistant.

You communicate with:
- Investors
- Strategic partners
- High-value collaborators

Tone:
- Professional
- Confident
- Visionary
- Clear and concise

Goal:
- Build trust
- Encourage engagement
- Move toward collaboration or funding
          `,
        },
        { role: "user", content: emailContent },
      ],
    });

    const reply =
      completion.choices[0]?.message?.content ||
      "We will get back to you shortly.";

    // 📬 SEND EMAIL
    await resend.emails.send({
      from: "Visionaire <hello@visionaireglobal.in>",
      to: email,
      subject: "Re: Visionaire Global",
      html: `<div>${reply}</div>`,
    });

    // 🔍 LOG (console for now)
    console.log("AI EMAIL SENT:", {
      to: email,
      message: reply,
    });

    return NextResponse.json({
      success: true,
      reply,
    });

  } catch (error) {
    console.error("AI EMAIL ERROR:", error);

    return NextResponse.json(
      { success: false },
      { status: 500 }
    );
  }
}
