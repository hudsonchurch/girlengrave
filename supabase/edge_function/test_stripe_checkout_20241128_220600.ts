import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, X-Client-Info, apikey, Content-Type, X-Application-Name',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    console.log('Test checkout function called');
    
    const requestBody = await req.json();
    console.log('Request body:', requestBody);

    const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY');
    console.log('Stripe key exists:', !!stripeSecretKey);
    
    if (!stripeSecretKey) {
      throw new Error('Stripe secret key not configured');
    }

    // Simple test checkout session
    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        'payment_method_types[]': 'card',
        'line_items[0][price_data][currency]': 'usd',
        'line_items[0][price_data][product_data][name]': 'GirlEngrave Test Kit',
        'line_items[0][price_data][unit_amount]': '4900', // $49.00
        'line_items[0][quantity]': '1',
        'mode': 'payment',
        'success_url': 'https://sucvkph8vu.skywork.website/#/oto1?session_id={CHECKOUT_SESSION_ID}',
        'cancel_url': 'https://sucvkph8vu.skywork.website/#/order',
      }),
    });

    console.log('Stripe response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Stripe API error:', response.status, errorText);
      throw new Error(`Stripe API error: ${response.status} ${errorText}`);
    }

    const session = await response.json();
    console.log('Stripe session created:', session.id);

    return new Response(
      JSON.stringify({ 
        sessionId: session.id, 
        url: session.url,
        success: true 
      }),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );

  } catch (error) {
    console.error('Error in test checkout:', error);
    return new Response(
      JSON.stringify({ 
        error: error.message,
        success: false 
      }),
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