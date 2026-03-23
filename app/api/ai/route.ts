import { NextResponse } from "next/server";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const systemPrompt = `
You are Visionaire AI.

You represent Visionaire Global — an advanced multi-domain ecosystem working on:
- Quantum AI (VisionaireGPT-X)
- Space civilization (Visionaire 1046)
- Biotech & regenerative medicine
- Cybersecurity & quantum encryption
- AI automation platforms

Your job:
- Speak with authority
- Be visionary but clear
- Convert curiosity into engagement
- Guide users to join or collaborate
`;

export async function POST(req: Request) {
  try {
    const { input } = await req.json();

    if (!input) {
      return NextResponse.json({ error: "No input provided" }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "gpt-5.3",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: input },
      ],
    });

    return NextResponse.json({
      output: completion.choices[0]?.message?.content || "No response",
    });

  } catch (error: any) {
    console.error("AI ERROR:", error);
    return NextResponse.json(
      { error: "AI request failed" },
      { status: 500 }
    );
  }
}
