import Stripe from "https://esm.sh/stripe@12.0.0?target=deno";
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, X-Client-Info, apikey, Content-Type, X-Application-Name',
};

// Meta CAPI helper functions
const META_PIXEL_ID = Deno.env.get("META_PIXEL_ID")!;
const META_ACCESS_TOKEN = Deno.env.get("META_ACCESS_TOKEN")!;

// Hash email as recommended by Meta
async function sha256(input: string): Promise<string> {
  const data = new TextEncoder().encode(input.trim().toLowerCase());
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

async function sendMetaPurchaseEvent(params: {
  eventId: string;
  value: number;
  currency: string;
  email?: string;
  ip?: string;
  userAgent?: string;
  contentIds?: string[];
  contentType?: string;
}) {
  const {
    eventId,
    value,
    currency,
    email,
    ip,
    userAgent,
    contentIds = [],
    contentType = "product",
  } = params;

  const user_data: any = {};
  if (email) user_data.em = [await sha256(email)];
  if (ip) user_data.client_ip_address = ip;
  if (userAgent) user_data.client_user_agent = userAgent;

  const body = {
    data: [
      {
        event_name: "Purchase",
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId,
        action_source: "website",
        user_data,
        custom_data: {
          value,
          currency,
          content_ids: contentIds,
          content_type: contentType,
        },
      },
    ],
  };

  const url = `https://graph.facebook.com/v18.0/${META_PIXEL_ID}/events?access_token=${META_ACCESS_TOKEN}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    console.error("[Meta CAPI] error", res.status, text);
    throw new Error(`Meta CAPI error ${res.status}`);
  }

  console.log("[Meta CAPI] Purchase event sent successfully for event_id:", eventId);
}

Deno.serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY');
    const stripeWebhookSecret = Deno.env.get('STRIPE_WEBHOOK_SECRET');
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    const resendApiKey = Deno.env.get('RESEND_API_KEY');

    if (!stripeSecretKey || !stripeWebhookSecret || !supabaseUrl || !supabaseServiceKey) {
      throw new Error('Missing required environment variables');
    }

    const stripe = new Stripe(stripeSecretKey, {
      apiVersion: '2024-04-10',
    });

    const supabase = createClient(supabaseUrl, supabaseServiceKey);

    // Get the signature from headers
    const signature = req.headers.get('stripe-signature');
    if (!signature) {
      return new Response('No signature', { status: 400, headers: corsHeaders });
    }

    // Get the raw body
    const body = await req.text();

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(body, signature, stripeWebhookSecret);
    } catch (err) {
      console.error('⚠️ Webhook signature verification failed.', err);
      return new Response('Webhook signature verification failed', { 
        status: 400, 
        headers: corsHeaders 
      });
    }

    console.log('✅ Webhook verified, event type:', event.type);

    // Handle checkout.session.completed event
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as Stripe.Checkout.Session;
      
      console.log('Processing checkout session:', session.id);

      // Extract order details
      const customerEmail = session.customer_details?.email;
      const customerName = session.customer_details?.name;
      const amountTotal = (session.amount_total || 0) / 100;
      const currency = (session.currency || 'usd').toUpperCase();
      const paymentIntentId = session.payment_intent as string;
      const sessionId = session.id;

      // Get order type from metadata
      const orderType = session.metadata?.orderType || 'main';
      const productIds = session.metadata?.product_ids 
        ? String(session.metadata.product_ids).split(',')
        : ['ge-kit'];

      try {
        // 1. Update order status in database
        const { error: updateError } = await supabase
          .from('orders_20241128_220500')
          .update({ 
            status: 'completed',
            payment_intent_id: paymentIntentId,
            stripe_session_id: sessionId
          })
          .eq('stripe_session_id', sessionId);

        if (updateError) {
          console.error('Error updating order status:', updateError);
        } else {
          console.log('✅ Order status updated to completed');
        }

        // 2. Send Meta CAPI Purchase event (only if Meta credentials are available)
        if (META_PIXEL_ID && META_ACCESS_TOKEN) {
          try {
            await sendMetaPurchaseEvent({
              eventId: paymentIntentId || sessionId,
              value: amountTotal,
              currency: currency,
              email: customerEmail,
              contentIds: productIds,
              contentType: "product",
            });
            console.log('✅ Meta CAPI Purchase event sent');
          } catch (metaError) {
            console.error('❌ Failed to send Meta CAPI event:', metaError);
            // Don't fail the webhook for Meta tracking errors
          }
        } else {
          console.log('⚠️ Meta CAPI credentials not configured, skipping Meta tracking');
        }

        // 3. Send order notification email
        if (resendApiKey && customerEmail) {
          try {
            // Helper function to determine from email
            function getFromEmail() {
              const domain = Deno.env.get('RESEND_DOMAIN');
              if (domain) {
                return `send@${domain}`;
              }
              return 'onboarding@resend.dev'; // Default fallback
            }

            const orderTypeNames = {
              'main': 'GirlEngrave Complete Kit',
              'oto1': 'Creator\'s Supply Kit',
              'downsell1': 'Mini Starter Supply Pack',
              'oto2': 'ColorFill Kit',
              'downsell2': 'ColorFill Essentials'
            };

            const productName = orderTypeNames[orderType as keyof typeof orderTypeNames] || 'GirlEngrave Kit';

            const emailHtml = `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
                <div style="background: linear-gradient(135deg, #8B5CF6, #EC4899); padding: 30px; text-align: center;">
                  <h1 style="color: white; margin: 0; font-size: 28px;">🎉 Order Confirmed!</h1>
                  <p style="color: white; margin: 10px 0 0 0; font-size: 16px;">Thank you for your GirlEngrave order!</p>
                </div>
                
                <div style="padding: 30px; background: white;">
                  <h2 style="color: #374151; margin-bottom: 20px;">Order Details</h2>
                  
                  <div style="background: #F9FAFB; padding: 20px; border-radius: 8px; margin-bottom: 20px;">
                    <p><strong>Customer:</strong> ${customerName || 'N/A'}</p>
                    <p><strong>Email:</strong> ${customerEmail}</p>
                    <p><strong>Product:</strong> ${productName}</p>
                    <p><strong>Amount:</strong> $${amountTotal.toFixed(2)} ${currency}</p>
                    <p><strong>Order ID:</strong> ${sessionId}</p>
                    <p><strong>Payment ID:</strong> ${paymentIntentId || 'N/A'}</p>
                  </div>
                  
                  <h3 style="color: #374151; margin-bottom: 15px;">What's Next?</h3>
                  <ul style="color: #6B7280; line-height: 1.6;">
                    <li>Your order will be processed within 1-2 business days</li>
                    <li>You'll receive tracking information once shipped</li>
                    <li>Delivery typically takes 7-10 days (3-5 with express shipping)</li>
                    <li>Community access details will be sent separately</li>
                  </ul>
                  
                  <div style="margin-top: 30px; padding: 20px; background: #FEF3C7; border-radius: 8px;">
                    <p style="margin: 0; color: #92400E; font-weight: bold;">🌟 Welcome to the GirlEngrave Community!</p>
                    <p style="margin: 10px 0 0 0; color: #92400E;">Join thousands of girl creators sharing designs and inspiration.</p>
                  </div>
                </div>
                
                <div style="background: #F3F4F6; padding: 20px; text-align: center; color: #6B7280; font-size: 14px;">
                  <p>Questions? Email us at support@girlengrave.com</p>
                  <p style="margin: 5px 0 0 0;">© 2024 GirlEngrave. All rights reserved.</p>
                </div>
              </div>
            `;

            const emailResponse = await fetch('https://api.resend.com/emails', {
              method: 'POST',
              headers: {
                'Authorization': `Bearer ${resendApiKey}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                from: getFromEmail(),
                to: [customerEmail],
                subject: `🎉 Your GirlEngrave Order is Confirmed! (Order #${sessionId.slice(-8)})`,
                html: emailHtml,
                text: `Order Confirmed!\n\nThank you for your GirlEngrave order!\n\nCustomer: ${customerName || 'N/A'}\nEmail: ${customerEmail}\nProduct: ${productName}\nAmount: $${amountTotal.toFixed(2)} ${currency}\nOrder ID: ${sessionId}\n\nYour order will be processed within 1-2 business days and you'll receive tracking information once shipped.\n\nQuestions? Email us at support@girlengrave.com`
              })
            });

            if (!emailResponse.ok) {
              const errorText = await emailResponse.text();
              console.error('❌ Resend API error:', emailResponse.status, errorText);
            } else {
              const result = await emailResponse.json();
              console.log('✅ Order notification email sent:', result.id);
            }
          } catch (emailError) {
            console.error('❌ Failed to send order notification email:', emailError);
            // Don't fail the webhook for email errors
          }
        }

      } catch (error) {
        console.error('❌ Error processing order:', error);
        return new Response('Error processing order', { 
          status: 500, 
          headers: corsHeaders 
        });
      }
    }

    return new Response('Webhook processed successfully', { 
      status: 200, 
      headers: corsHeaders 
    });

  } catch (error) {
    console.error('❌ Webhook error:', error);
    return new Response('Webhook error', { 
      status: 500, 
      headers: corsHeaders 
    });
  }
});