import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    await resend.emails.send({
      from: "Visionaire <hello@visionaireglobal.in>",
      to: email,
      subject: "🚀 You made it inside Visionaire",
      html: `
        <h2>You’re officially in 🚀</h2>
        <p>You're now part of the Visionaire early access list.</p>
        <p>We’re preparing something powerful in AI, Biotech, and Space.</p>
        <br/>
        <b>Stay ready. Big things are coming.</b>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("FOLLOWUP ERROR:", error);
    return Response.json({ success: false, error });
  }
}
