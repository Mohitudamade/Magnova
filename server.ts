import express from 'express';
import { createServer as createViteServer } from 'vite';
import Razorpay from 'razorpay';
import crypto from 'crypto';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // Initialize Supabase
  const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
  const supabase = createClient(supabaseUrl, supabaseKey);

  // Initialize Razorpay
  const key_id = process.env.RAZORPAY_KEY_ID;
  const key_secret = process.env.RAZORPAY_KEY_SECRET;

  if (!key_id || !key_secret) {
    console.warn('RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET is missing. Razorpay will not work correctly.');
  }

  const razorpay = new Razorpay({
    key_id: key_id || '',
    key_secret: key_secret || '',
  });

  // Helper function to store order in Supabase
  const storeOrder = async (orderData: any) => {
    console.log('Storing order in Supabase:', orderData);
    const { data, error } = await supabase
      .from('orders')
      .insert([orderData])
      .select()
      .single();
    
    if (error) {
      console.error('Error storing order in Supabase:', error);
      throw error;
    }
    return data;
  };

  // API Routes
  app.post('/api/create-order', async (req, res) => {
    console.log('POST /api/create-order received:', req.body);
    try {
      const { amount, currency = 'INR' } = req.body;

      if (!amount) {
        console.error('Amount missing in request body');
        return res.status(400).json({ error: 'Amount is required' });
      }

      if (!key_id || !key_secret) {
        console.error('Razorpay credentials missing on server');
        return res.status(500).json({ error: 'Razorpay configuration error: Missing API keys' });
      }

      // Amount should be in INR from client, convert to paise here
      const amountInPaise = Math.round(Number(amount) * 100);

      const options = {
        amount: amountInPaise,
        currency,
        receipt: `receipt_${Date.now()}`,
      };

      console.log('Creating Razorpay order with options:', options);
      const order = await razorpay.orders.create(options);
      console.log('Razorpay order created successfully:', order.id);

      res.json({
        id: order.id,
        currency: order.currency,
        amount: order.amount,
      });
    } catch (error: any) {
      console.error('Error creating Razorpay order:', error);
      res.status(500).json({ error: error.message || 'Failed to create order' });
    }
  });

  app.post('/api/verify-payment', async (req, res) => {
    console.log('POST /api/verify-payment received:', req.body);
    try {
      const { 
        razorpay_order_id, 
        razorpay_payment_id, 
        razorpay_signature,
        order_details
      } = req.body;

      if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
        console.error('Missing required payment details');
        return res.status(400).json({ error: 'Missing required payment details' });
      }

      const body = razorpay_order_id + '|' + razorpay_payment_id;
      const expectedSignature = crypto
        .createHmac('sha256', key_secret || '')
        .update(body.toString())
        .digest('hex');

      if (expectedSignature === razorpay_signature) {
        console.log('Payment verified successfully for order:', razorpay_order_id);
        
        // Store order in Supabase if details are provided
        let savedOrder = null;
        if (order_details) {
          savedOrder = await storeOrder({
            ...order_details,
            order_id: razorpay_order_id,
            razorpay_payment_id,
            payment_status: 'paid',
            payment_method: 'ONLINE'
          });
        }

        res.json({ 
          status: 'success', 
          message: 'Payment verified successfully',
          order: savedOrder
        });
      } else {
        console.error('Invalid signature for order:', razorpay_order_id);
        res.status(400).json({ status: 'failure', message: 'Invalid signature' });
      }
    } catch (error: any) {
      console.error('Error verifying payment:', error);
      res.status(500).json({ error: error.message || 'Failed to verify payment' });
    }
  });

  app.post('/api/create-cod-order', async (req, res) => {
    console.log('POST /api/create-cod-order received:', req.body);
    try {
      const { order_details } = req.body;

      if (!order_details) {
        return res.status(400).json({ error: 'Order details are required' });
      }

      const savedOrder = await storeOrder({
        ...order_details,
        order_id: `ORD-COD-${Date.now()}`,
        payment_status: 'pending',
        payment_method: 'COD'
      });

      res.json({ 
        status: 'success', 
        message: 'COD order created successfully',
        order: savedOrder
      });
    } catch (error: any) {
      console.error('Error creating COD order:', error);
      res.status(500).json({ error: error.message || 'Failed to create COD order' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
