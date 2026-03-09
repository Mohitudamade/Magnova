import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";

export const handler = async (event: any) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: JSON.stringify({ error: "Method not allowed" }) };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return { statusCode: 400, body: JSON.stringify({ error: "Missing payment details" }) };
    }

    // Verify signature
    const generated_signature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET as string)
      .update(razorpay_order_id + "|" + razorpay_payment_id)
      .digest("hex");

    if (generated_signature !== razorpay_signature) {
      return { statusCode: 400, body: JSON.stringify({ success: false, message: "Invalid signature" }) };
    }

    // Signature valid — update order in Supabase
    const supabase = createClient(
      process.env.VITE_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const updatePayload: any = {
      payment_status: "paid",
      razorpay_payment_id,
      payment_method: "ONLINE",
    };

    const { error } = await supabase
      .from("orders")
      .update(updatePayload)
      .eq("order_id", razorpay_order_id);

    if (error) console.error("Supabase update error:", error);

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, status: "success" }),
    };
  } catch (err: any) {
    console.error("verify-payment error:", err);
    return { statusCode: 500, body: JSON.stringify({ error: err.message }) };
  }
};
