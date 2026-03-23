import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  const body = await req.json();

  const { email, razorpay_payment_id, razorpay_order_id } = body;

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

  // ✅ Save user as premium
  const existing = users.find((u: any) => u.email === email);

  if (!existing) {
    users.push({
      email,
      premium: true,
      createdAt: new Date().toISOString(),
    });
  }

  fs.writeFileSync(usersPath, JSON.stringify(users, null, 2));

  // 💰 Save payment log
  payments.push({
    email,
    paymentId: razorpay_payment_id,
    orderId: razorpay_order_id,
    amount: 499,
    createdAt: new Date().toISOString(),
  });

  fs.writeFileSync(paymentsPath, JSON.stringify(payments, null, 2));

  return Response.json({ success: true });
}
