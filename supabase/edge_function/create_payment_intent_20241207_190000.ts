import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, X-Client-Info, apikey, Content-Type, X-Application-Name',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { 
      amount, 
      quantity, 
      selectedColor, 
      addOns, 
      customerInfo 
    } = await req.json();

    // Get Stripe secret key
    const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY');
    if (!stripeSecretKey) {
      throw new Error('Stripe secret key not configured');
    }

    // Calculate total amount in cents
    const totalAmount = Math.round(amount);

    // Create payment intent with Stripe
    const response = await fetch('https://api.stripe.com/v1/payment_intents', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        amount: totalAmount.toString(),
        currency: 'usd',
        'automatic_payment_methods[enabled]': 'true',
        'metadata[quantity]': quantity.toString(),
        'metadata[color]': selectedColor,
        'metadata[premium_stencils]': addOns.premiumStencils ? 'true' : 'false',
        'metadata[express_shipping]': addOns.expressShipping ? 'true' : 'false',
        'metadata[shipping_protection]': addOns.shippingProtection ? 'true' : 'false',
        'metadata[customer_email]': customerInfo.email,
        'metadata[customer_name]': `${customerInfo.firstName} ${customerInfo.lastName}`,
        'metadata[shipping_address]': JSON.stringify(customerInfo.shippingAddress),
        description: `GirlEngrave Kit - ${quantity} kit${quantity > 1 ? 's' : ''} - ${selectedColor}`,
        'receipt_email': customerInfo.email,
        'shipping[name]': `${customerInfo.firstName} ${customerInfo.lastName}`,
        'shipping[phone]': customerInfo.phone || '',
        'shipping[address][line1]': customerInfo.shippingAddress.address,
        'shipping[address][line2]': customerInfo.shippingAddress.apt || '',
        'shipping[address][city]': customerInfo.shippingAddress.city,
        'shipping[address][state]': customerInfo.shippingAddress.state,
        'shipping[address][postal_code]': customerInfo.shippingAddress.zip,
        'shipping[address][country]': customerInfo.shippingAddress.country || 'US',
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Stripe API error:', response.status, errorText);
      throw new Error(`Stripe API error: ${response.status} ${response.statusText}`);
    }

    const paymentIntent = await response.json();

    return new Response(
      JSON.stringify({
        client_secret: paymentIntent.client_secret,
        payment_intent_id: paymentIntent.id,
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      }
    );

  } catch (error) {
    console.error('Error creating payment intent:', error);
    return new Response(
      JSON.stringify({
        error: error.message || 'Failed to create payment intent',
      }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 500,
      }
    );
  }
});