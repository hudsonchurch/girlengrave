import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, X-Client-Info, apikey, Content-Type, X-Application-Name',
};

// Helper function to determine from email
function getFromEmail() {
  const domain = Deno.env.get('RESEND_DOMAIN');
  if (domain) {
    return `orders@${domain}`;
  }
  return 'onboarding@resend.dev'; // Default fallback
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const signature = req.headers.get('stripe-signature');
    const body = await req.text();
    
    console.log('Webhook received');

    // Parse the Stripe event
    let event;
    try {
      event = JSON.parse(body);
    } catch (err) {
      console.error('Invalid JSON:', err);
      return new Response('Invalid JSON', { status: 400, headers: corsHeaders });
    }

    // Handle checkout.session.completed event
    if (event.type === 'checkout.session.completed') {
      const session = event.data.object;
      console.log('Checkout session completed:', session.id);

      // Get order details from session metadata
      const orderType = session.metadata?.order_type || 'main';
      const quantity = session.metadata?.quantity || '1';
      const selectedColor = session.metadata?.selected_color || 'pink';
      const premiumStencils = session.metadata?.premium_stencils === 'true';
      const expressShipping = session.metadata?.express_shipping === 'true';
      const shippingProtection = session.metadata?.shipping_protection === 'true';

      // Get customer details
      const customerEmail = session.customer_details?.email || session.customer_email || 'No email provided';
      const customerName = session.customer_details?.name || 'No name provided';
      const shippingAddress = session.shipping_details?.address || session.customer_details?.address;

      // Format shipping address
      let addressText = 'No shipping address provided';
      if (shippingAddress) {
        addressText = `${shippingAddress.line1 || ''}
${shippingAddress.line2 ? shippingAddress.line2 + '\n' : ''}${shippingAddress.city || ''}, ${shippingAddress.state || ''} ${shippingAddress.postal_code || ''}
${shippingAddress.country || ''}`.trim();
      }

      // Format order items
      let orderItems = '';
      let orderTotal = (session.amount_total / 100).toFixed(2);

      if (orderType === 'main') {
        const quantityPricing = {
          1: '$49.00',
          2: '$45.00 each',
          3: '$42.00 each',
          4: '$39.00 each'
        };
        const priceText = quantityPricing[quantity] || '$49.00';
        
        orderItems = `🎨 GirlEngrave Complete Kit (${selectedColor})
   Quantity: ${quantity} kit(s) at ${priceText}`;

        if (premiumStencils) {
          orderItems += `\n✨ Premium Stencil Collection (+$12.00)`;
        }
        if (expressShipping) {
          orderItems += `\n🚚 Express Shipping (+$9.95)`;
        }
        if (shippingProtection) {
          orderItems += `\n🛡️ Shipping Protection (+$5.00)`;
        }
      } else if (orderType === 'oto1') {
        orderItems = `🎁 Creator's Supply Kit - $37.00`;
      } else if (orderType === 'downsell1') {
        orderItems = `📦 Mini Starter Pack - $17.00`;
      } else if (orderType === 'oto2') {
        orderItems = `🌈 ColorFill Kit - $19.00`;
      } else if (orderType === 'downsell2') {
        orderItems = `🎨 ColorFill Essentials - $12.00`;
      }

      // Create email content
      const emailSubject = `🎉 New GirlEngrave Order #${session.id.slice(-8)} - $${orderTotal}`;
      
      const emailBody = `
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .header { background: linear-gradient(135deg, #E6D5F5, #FFE5EC); padding: 20px; text-align: center; }
        .content { padding: 20px; }
        .order-box { background: #f9f9f9; border-left: 4px solid #E6D5F5; padding: 15px; margin: 15px 0; }
        .customer-box { background: #fff; border: 1px solid #ddd; padding: 15px; margin: 15px 0; }
        .total { font-size: 18px; font-weight: bold; color: #2d5aa0; }
        .urgent { background: #fff3cd; border: 1px solid #ffeaa7; padding: 10px; margin: 10px 0; }
    </style>
</head>
<body>
    <div class="header">
        <h1>🎉 New GirlEngrave Order!</h1>
        <p>Order ID: ${session.id}</p>
    </div>
    
    <div class="content">
        <div class="urgent">
            <strong>⚡ ACTION REQUIRED:</strong> Customer is waiting for their GirlEngrave kit!
        </div>

        <div class="order-box">
            <h2>📦 Order Details</h2>
            <pre>${orderItems}</pre>
            <div class="total">💰 Total Paid: $${orderTotal}</div>
            <p><strong>Payment Status:</strong> ✅ PAID (via Stripe)</p>
            <p><strong>Order Type:</strong> ${orderType.toUpperCase()}</p>
        </div>

        <div class="customer-box">
            <h2>👤 Customer Information</h2>
            <p><strong>Name:</strong> ${customerName}</p>
            <p><strong>Email:</strong> ${customerEmail}</p>
            <p><strong>Stripe Customer ID:</strong> ${session.customer || 'N/A'}</p>
        </div>

        <div class="customer-box">
            <h2>📍 Shipping Address</h2>
            <pre>${addressText}</pre>
        </div>

        <div class="customer-box">
            <h2>💳 Payment Details</h2>
            <p><strong>Payment Intent:</strong> ${session.payment_intent}</p>
            <p><strong>Payment Status:</strong> ${session.payment_status}</p>
            <p><strong>Currency:</strong> ${session.currency?.toUpperCase()}</p>
            <p><strong>Payment Method:</strong> ${session.payment_method_types?.join(', ')}</p>
        </div>

        <div class="urgent">
            <h3>📋 Next Steps:</h3>
            <ol>
                <li>✅ Payment confirmed - money is in your Stripe account</li>
                <li>📦 Prepare the GirlEngrave kit for shipping</li>
                <li>🏷️ Print shipping label to the address above</li>
                <li>📧 Send tracking info to: ${customerEmail}</li>
                <li>⭐ Follow up for reviews after delivery</li>
            </ol>
        </div>

        <p style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; color: #666;">
            <small>This email was automatically generated when the customer completed their Stripe checkout.<br>
            Order received at: ${new Date().toLocaleString()}</small>
        </p>
    </div>
</body>
</html>`;

      // Send email notification
      const resendApiKey = Deno.env.get('RESEND_API_KEY');
      const adminEmail = Deno.env.get('RESEND_ADMIN_EMAIL');

      if (resendApiKey && adminEmail) {
        console.log('Sending order notification email...');
        
        const emailResponse = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${resendApiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: getFromEmail(),
            to: [adminEmail],
            subject: emailSubject,
            html: emailBody,
            text: emailBody.replace(/<[^>]*>/g, '') // Strip HTML for text version
          })
        });

        if (!emailResponse.ok) {
          const errorText = await emailResponse.text();
          console.error('Resend API error:', emailResponse.status, errorText);
        } else {
          const result = await emailResponse.json();
          console.log('Order notification sent successfully:', result.id);
        }
      } else {
        console.log('Resend not configured, skipping email notification');
      }

      // Update order status in database
      const supabaseUrl = Deno.env.get('SUPABASE_URL');
      const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

      if (supabaseUrl && supabaseServiceKey) {
        console.log('Updating order status in database...');
        
        const updateResponse = await fetch(`${supabaseUrl}/rest/v1/orders_20241128_220500?stripe_session_id=eq.${session.id}`, {
          method: 'PATCH',
          headers: {
            'Authorization': `Bearer ${supabaseServiceKey}`,
            'Content-Type': 'application/json',
            'apikey': supabaseServiceKey,
          },
          body: JSON.stringify({
            status: 'paid',
            stripe_payment_intent_id: session.payment_intent,
            updated_at: new Date().toISOString()
          }),
        });

        if (!updateResponse.ok) {
          console.error('Failed to update order status:', await updateResponse.text());
        } else {
          console.log('Order status updated to paid');
        }
      }
    }

    return new Response('OK', { 
      status: 200, 
      headers: corsHeaders 
    });

  } catch (error) {
    console.error('Webhook error:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { 
        status: 500, 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );
  }
});