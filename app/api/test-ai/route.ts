export async function GET() {
  await fetch("http://localhost:3000/api/ai-email", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: "your@email.com",
      emailContent: "I want to invest in Visionaire",
    }),
  });

  return Response.json({ success: true });
}
