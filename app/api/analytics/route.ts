import fs from "fs";
import path from "path";

export async function GET() {
  try {
    const usersPath = path.join(process.cwd(), "data/users.json");
    const paymentsPath = path.join(process.cwd(), "data/payments.json");

    let users = [];
    let payments = [];

    if (fs.existsSync(usersPath)) {
      users = JSON.parse(fs.readFileSync(usersPath, "utf-8"));
    }

    if (fs.existsSync(paymentsPath)) {
      payments = JSON.parse(fs.readFileSync(paymentsPath, "utf-8"));
    }

    const total = users.length;
    const premium = users.filter((u: any) => u.premium).length;
    const free = total - premium;

    const revenue = payments.reduce((sum: number, p: any) => sum + p.amount, 0);

    return Response.json({
      total,
      premium,
      free,
      revenue,
      users,
      payments
    });

  } catch (error) {
    console.error("ANALYTICS ERROR:", error);
    return Response.json({ error: true });
  }
}
