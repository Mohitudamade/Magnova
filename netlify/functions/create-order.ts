import Razorpay from "razorpay";
import { createClient } from "@supabase/supabase-js";

export const handler = async (event: any) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  try {
    const body = JSON.parse(event.body || "{}");

    // FIX: Read amount directly from body (was overwriting with sub_amount || 99)
    const amount = Number(body.amount);
    const order_details = body.order_details || null;

    if (!amount || amount <= 0) {
      return { statusCode: 400, body: JSON.stringify({ error: "Invalid order amount" }) };
    }

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID!,
      key_secret: process.env.RAZORPAY_KEY_SECRET!,
    });

    // Create Razorpay order (amount in paise)
    const razorpayOrder = await razorpay.orders.create({
      amount: Math.round(amount * 100),
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
    });

    // Save order to Supabase if customer details provided
    if (order_details) {
      const supabase = createClient(
        process.env.VITE_SUPABASE_URL!,
        process.env.SUPABASE_SERVICE_ROLE_KEY!
      );

      const { error } = await supabase.from("orders").insert({
        ...order_details,
        order_id: razorpayOrder.id,
        payment_status: "pending",
        payment_method: "ONLINE", // FIX: was hardcoded "COD"
      });

      if (error) console.error("Supabase insert error:", error);
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        order_id: razorpayOrder.id,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
      }),
    };
  } catch (err: any) {
    console.error("create-order error:", err);
    return { statusCode: 500, body: JSON.stringify({ error: err.message || "Order creation failed" }) };
  }
};
