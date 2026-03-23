import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    const data = await resend.emails.send({
      from: "Visionaire <hello@visionaireglobal.in>",
      to: email,
      subject: "Welcome to Visionaire Global 🚀",
      html: `
        <h2>Welcome to Visionaire Global</h2>
        <p>You are now part of the future.</p>
        <p>We’re building AI, Biotech, and Space systems.</p>
        <br/>
        <b>Stay tuned. Big things coming.</b>
      `,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("EMAIL ERROR:", error);
    return Response.json({ success: false, error });
  }
}
