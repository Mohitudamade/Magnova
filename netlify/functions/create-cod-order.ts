import { createClient } from "@supabase/supabase-js";

export const handler = async (event: any) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const { order_details } = JSON.parse(event.body || "{}");

    if (!order_details) {
      return { statusCode: 400, body: JSON.stringify({ success: false, error: "Order details are required" }) };
    }

    const supabase = createClient(
      process.env.VITE_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data, error } = await supabase
      .from("orders")
      .insert([{
        ...order_details,
        order_id: `ORD-COD-${Date.now()}`,
        payment_status: "pending",
        payment_method: "COD",
      }])
      .select()
      .single();

    if (error) throw error;

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true, status: "success", order: data }),
    };
  } catch (error: any) {
    console.error("create-cod-order error:", error);
    return { statusCode: 500, body: JSON.stringify({ success: false, error: error.message }) };
  }
};
