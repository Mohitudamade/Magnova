import { createClient } from "@supabase/supabase-js";

export const handler = async (event: any) => {
  try {

    if (event.httpMethod !== "POST") {
      return {
        statusCode: 405,
        body: JSON.stringify({ error: "Method not allowed" })
      };
    }

    const body = JSON.parse(event.body || "{}");
    const { order_details } = body;

    if (!order_details) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Order details missing" })
      };
    }

    const supabase = createClient(
      process.env.VITE_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!
    );

    const { data, error } = await supabase
      .from("orders")
      .insert({
        ...order_details,
        order_id: `ORD-COD-${Date.now()}`,
        payment_status: "pending",
        payment_method: "COD"
      })
      .select()
      .single();

    if (error) {
      console.error(error);
      return {
        statusCode: 500,
        body: JSON.stringify({ error: error.message })
      };
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        order: data
      })
    };

  } catch (err: any) {
    console.error(err);

    return {
      statusCode: 500,
      body: JSON.stringify({
        error: err.message || "COD order failed"
      })
    };
  }
};