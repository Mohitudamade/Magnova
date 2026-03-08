import { createClient } from '@supabase/supabase-js';

export const handler = async (event: any, context: any) => {
  console.log('Create COD Order Function Invoked');

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: 'Method Not Allowed',
    };
  }

  try {
    const { order_details } = JSON.parse(event.body || '{}');
    console.log('Request Body:', event.body);

    if (!order_details) {
      console.error('Order details are missing');
      return {
        statusCode: 400,
        body: JSON.stringify({ success: false, error: 'Order details are required' }),
      };
    }

    // Initialize Supabase
    const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
    const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
    const supabase = createClient(supabaseUrl, supabaseKey);

    const { data, error } = await supabase
      .from('orders')
      .insert([{
        ...order_details,
        order_id: `ORD-COD-${Date.now()}`,
        payment_status: 'pending',
        payment_method: 'COD'
      }])
      .select()
      .single();
    
    if (error) {
      console.error('Error storing order in Supabase:', error);
      throw error;
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ 
        success: true, 
        status: 'success',
        order: data
      }),
    };
  } catch (error: any) {
    console.error('Error creating COD order:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, error: error.message }),
    };
  }
};
