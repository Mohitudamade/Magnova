import crypto from 'crypto';
import { createClient } from '@supabase/supabase-js';

export const handler = async (event: any, context: any) => {
  console.log('Verify Payment Function Invoked');

  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: 'Method Not Allowed',
    };
  }

  try {
    const { 
      razorpay_order_id, 
      razorpay_payment_id, 
      razorpay_signature,
      order_details
    } = JSON.parse(event.body || '{}');
    
    console.log('Request Body:', event.body);

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      console.error('Missing required parameters');
      return {
        statusCode: 400,
        body: JSON.stringify({ success: false, error: 'Missing required parameters' }),
      };
    }

    const secret = process.env.RAZORPAY_KEY_SECRET;
    if (!secret) {
      console.error('RAZORPAY_KEY_SECRET is not defined');
      return {
        statusCode: 500,
        body: JSON.stringify({ success: false, error: 'Server configuration error' }),
      };
    }

    const generated_signature = crypto
      .createHmac('sha256', secret)
      .update(razorpay_order_id + '|' + razorpay_payment_id)
      .digest('hex');

    if (generated_signature === razorpay_signature) {
      console.log('Signature Verification Successful');

      // Initialize Supabase
      const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
      const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
      const supabase = createClient(supabaseUrl, supabaseKey);

      let savedOrder = null;
      if (order_details) {
        const { data, error } = await supabase
          .from('orders')
          .insert([{
            ...order_details,
            order_id: razorpay_order_id,
            razorpay_payment_id,
            payment_status: 'paid',
            payment_method: 'ONLINE'
          }])
          .select()
          .single();
        
        if (error) {
          console.error('Error storing order in Supabase:', error);
          throw error;
        }
        savedOrder = data;
      }

      return {
        statusCode: 200,
        body: JSON.stringify({ 
          success: true, 
          status: 'success',
          order: savedOrder
        }),
      };
    } else {
      console.error('Signature Verification Failed');
      return {
        statusCode: 400,
        body: JSON.stringify({ success: false, error: 'Invalid signature' }),
      };
    }
  } catch (error: any) {
    console.error('Error verifying payment:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ success: false, error: error.message }),
    };
  }
};
