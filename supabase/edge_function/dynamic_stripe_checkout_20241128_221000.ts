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
    console.log('Checkout function called');
    
    const requestBody = await req.json();
    console.log('Request body:', requestBody);

    const { 
      quantity = 1, 
      selectedColor = 'pink', 
      addOns = {}, 
      customerInfo = {}, 
      orderType = 'main'
    } = requestBody;

    const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY');
    console.log('Stripe key exists:', !!stripeSecretKey);
    
    if (!stripeSecretKey) {
      throw new Error('Stripe secret key not configured');
    }

    // Get the origin from the request to build dynamic URLs
    const origin = req.headers.get('origin') || req.headers.get('referer')?.split('/').slice(0, 3).join('/') || 'https://drnrvb7f57.skywork.website';
    console.log('Using origin for redirects:', origin);

    // Determine product and pricing based on order type
    let productName = 'GirlEngrave Test Kit';
    let productDescription = 'The first engraving pen made for girls';
    let unitAmount = 4900; // $49.00 default
    let successUrl = `${origin}/#/oto1?session_id={CHECKOUT_SESSION_ID}`;

    if (orderType === 'main') {
      // Main product with quantity pricing
      const quantityPricing = {
        1: 4900, // $49
        2: 4500, // $45 each
        3: 4200, // $42 each  
        4: 3900  // $39 each
      };
      unitAmount = quantityPricing[quantity] || 4900;
      productName = `GirlEngrave Complete Kit (${selectedColor})`;
      productDescription = `${quantity} kit(s) - The first engraving pen made for girls`;
      successUrl = `${origin}/#/oto1?session_id={CHECKOUT_SESSION_ID}`;
    } else if (orderType === 'oto1') {
      unitAmount = 3700; // $37
      productName = "Creator's Supply Kit";
      productDescription = 'Everything you need to create 10+ gifts & projects';
      successUrl = `${origin}/#/oto2?session_id={CHECKOUT_SESSION_ID}`;
    } else if (orderType === 'downsell1') {
      unitAmount = 1700; // $17
      productName = 'Mini Starter Pack';
      productDescription = 'Essential supplies to get you started';
      successUrl = `${origin}/#/oto2?session_id={CHECKOUT_SESSION_ID}`;
    } else if (orderType === 'oto2') {
      unitAmount = 1900; // $19
      productName = 'ColorFill Kit';
      productDescription = 'Make your engravings POP with color';
      successUrl = `${origin}/#/confirmation?session_id={CHECKOUT_SESSION_ID}`;
    } else if (orderType === 'downsell2') {
      unitAmount = 1200; // $12
      productName = 'ColorFill Essentials';
      productDescription = '6 most popular metallic colors';
      successUrl = `${origin}/#/confirmation?session_id={CHECKOUT_SESSION_ID}`;
    }

    const cancelUrl = `${origin}/#/order`;

    console.log('Success URL:', successUrl);
    console.log('Cancel URL:', cancelUrl);

    // Create basic checkout session
    const params = new URLSearchParams({
      'payment_method_types[]': 'card',
      'line_items[0][price_data][currency]': 'usd',
      'line_items[0][price_data][product_data][name]': productName,
      'line_items[0][price_data][product_data][description]': productDescription,
      'line_items[0][price_data][unit_amount]': unitAmount.toString(),
      'line_items[0][quantity]': quantity.toString(),
      'mode': 'payment',
      'success_url': successUrl,
      'cancel_url': cancelUrl,
    });

    // Add customer email if provided
    if (customerInfo.email) {
      params.append('customer_email', customerInfo.email);
    }

    // Add metadata
    params.append('metadata[order_type]', orderType);
    params.append('metadata[quantity]', quantity.toString());
    params.append('metadata[selected_color]', selectedColor);
    params.append('metadata[origin]', origin);

    // For main orders, add order bumps as separate line items
    if (orderType === 'main') {
      let lineItemIndex = 1;
      
      if (addOns.premiumStencils) {
        params.append(`line_items[${lineItemIndex}][price_data][currency]`, 'usd');
        params.append(`line_items[${lineItemIndex}][price_data][product_data][name]`, 'Premium Stencil Collection');
        params.append(`line_items[${lineItemIndex}][price_data][unit_amount]`, '1200');
        params.append(`line_items[${lineItemIndex}][quantity]`, '1');
        params.append('metadata[premium_stencils]', 'true');
        lineItemIndex++;
      }

      if (addOns.expressShipping) {
        params.append(`line_items[${lineItemIndex}][price_data][currency]`, 'usd');
        params.append(`line_items[${lineItemIndex}][price_data][product_data][name]`, 'Express Shipping');
        params.append(`line_items[${lineItemIndex}][price_data][unit_amount]`, '995');
        params.append(`line_items[${lineItemIndex}][quantity]`, '1');
        params.append('metadata[express_shipping]', 'true');
        lineItemIndex++;
      }

      if (addOns.shippingProtection) {
        params.append(`line_items[${lineItemIndex}][price_data][currency]`, 'usd');
        params.append(`line_items[${lineItemIndex}][price_data][product_data][name]`, 'Shipping Protection');
        params.append(`line_items[${lineItemIndex}][price_data][unit_amount]`, '500');
        params.append(`line_items[${lineItemIndex}][quantity]`, '1');
        params.append('metadata[shipping_protection]', 'true');
      }
    }

    console.log('Creating Stripe session...');

    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: params,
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
    console.error('Error in checkout:', error);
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