import Razorpay from "razorpay";

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    const order = await razorpay.orders.create({
      amount: 49900,
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    });

    return Response.json({
      id: order.id,
      amount: order.amount,
      key: process.env.RAZORPAY_KEY_ID, // ✅ IMPORTANT
    });

  } catch (err) {
    console.error(err);
    return Response.json({ error: "Order failed" }, { status: 500 });
  }
}
