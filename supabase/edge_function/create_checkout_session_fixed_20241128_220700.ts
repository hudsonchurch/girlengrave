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
    const { 
      quantity, 
      selectedColor, 
      addOns, 
      customerInfo, 
      orderType = 'main' // 'main', 'oto1', 'oto2', 'downsell1', 'downsell2'
    } = await req.json();

    const stripeSecretKey = Deno.env.get('STRIPE_SECRET_KEY');
    if (!stripeSecretKey) {
      throw new Error('Stripe secret key not configured');
    }

    // Calculate pricing based on order type
    let lineItems = [];
    let totalAmount = 0;

    if (orderType === 'main') {
      // Main product pricing with quantity breaks
      const quantityPricing = {
        1: { price: 49, total: 49 },
        2: { price: 45, total: 90 },
        3: { price: 42, total: 126 },
        4: { price: 39, total: 156 }
      };

      const pricing = quantityPricing[quantity] || quantityPricing[1];
      totalAmount = pricing.total;

      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: {
            name: `GirlEngrave Complete Kit (${selectedColor})`,
            description: `${quantity} kit(s) - The first engraving pen made for girls`,
            images: ['https://sucvkph8vu.skywork.website/images/engraving_kit_3.jpeg'],
          },
          unit_amount: Math.round(pricing.price * 100), // Convert to cents
        },
        quantity: quantity,
      });

      // Add order bumps
      if (addOns?.premiumStencils) {
        totalAmount += 12;
        lineItems.push({
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Premium Stencil Collection',
              description: '50+ additional girl-themed stencils',
            },
            unit_amount: 1200, // $12.00
          },
          quantity: 1,
        });
      }

      if (addOns?.expressShipping) {
        totalAmount += 9.95;
        lineItems.push({
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Express Shipping',
              description: 'Get your kit in 3-5 days instead of 7-10 days',
            },
            unit_amount: 995, // $9.95
          },
          quantity: 1,
        });
      }

      if (addOns?.shippingProtection) {
        totalAmount += 5;
        lineItems.push({
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Shipping Protection',
              description: 'Protect your order from loss, theft, or damage',
            },
            unit_amount: 500, // $5.00
          },
          quantity: 1,
        });
      }
    } else if (orderType === 'oto1') {
      // Creator's Supply Kit
      totalAmount = 37;
      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: {
            name: "Creator's Supply Kit",
            description: 'Everything you need to create 10+ gifts & projects',
          },
          unit_amount: 3700, // $37.00
        },
        quantity: 1,
      });
    } else if (orderType === 'downsell1') {
      // Mini Starter Pack
      totalAmount = 17;
      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'Mini Starter Pack',
            description: 'Essential supplies to get you started',
          },
          unit_amount: 1700, // $17.00
        },
        quantity: 1,
      });
    } else if (orderType === 'oto2') {
      // ColorFill Kit
      totalAmount = 19;
      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'ColorFill Kit',
            description: 'Make your engravings POP with color',
          },
          unit_amount: 1900, // $19.00
        },
        quantity: 1,
      });
    } else if (orderType === 'downsell2') {
      // ColorFill Essentials
      totalAmount = 12;
      lineItems.push({
        price_data: {
          currency: 'usd',
          product_data: {
            name: 'ColorFill Essentials',
            description: '6 most popular metallic colors',
          },
          unit_amount: 1200, // $12.00
        },
        quantity: 1,
      });
    }

    // Create Stripe checkout session
    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${stripeSecretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        'payment_method_types[]': 'card',
        'line_items': JSON.stringify(lineItems),
        'mode': 'payment',
        'success_url': orderType === 'main' 
          ? 'https://sucvkph8vu.skywork.website/#/oto1?session_id={CHECKOUT_SESSION_ID}'
          : orderType === 'oto1' 
          ? 'https://sucvkph8vu.skywork.website/#/oto2?session_id={CHECKOUT_SESSION_ID}'
          : orderType === 'downsell1'
          ? 'https://sucvkph8vu.skywork.website/#/oto2?session_id={CHECKOUT_SESSION_ID}'
          : 'https://sucvkph8vu.skywork.website/#/confirmation?session_id={CHECKOUT_SESSION_ID}',
        'cancel_url': 'https://sucvkph8vu.skywork.website/#/order',
        'customer_email': customerInfo?.email || '',
        'metadata[order_type]': orderType,
        'metadata[quantity]': quantity?.toString() || '1',
        'metadata[selected_color]': selectedColor || 'pink',
        'metadata[premium_stencils]': addOns?.premiumStencils?.toString() || 'false',
        'metadata[express_shipping]': addOns?.expressShipping?.toString() || 'false',
        'metadata[shipping_protection]': addOns?.shippingProtection?.toString() || 'false',
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Stripe API error:', response.status, errorText);
      throw new Error(`Stripe API error: ${response.status} ${errorText}`);
    }

    const session = await response.json();

    // Store order in database
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (supabaseUrl && supabaseServiceKey) {
      const orderData = {
        stripe_session_id: session.id,
        email: customerInfo?.email || '',
        first_name: customerInfo?.firstName || '',
        last_name: customerInfo?.lastName || '',
        phone: customerInfo?.phone || '',
        shipping_address: customerInfo?.shippingAddress || {},
        order_items: {
          orderType,
          quantity,
          selectedColor,
          addOns,
          lineItems
        },
        total_amount: totalAmount,
        status: 'pending'
      };

      await fetch(`${supabaseUrl}/rest/v1/orders_20241128_220500`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${supabaseServiceKey}`,
          'Content-Type': 'application/json',
          'apikey': supabaseServiceKey,
        },
        body: JSON.stringify(orderData),
      });
    }

    return new Response(
      JSON.stringify({ sessionId: session.id, url: session.url }),
      { 
        headers: { 
          ...corsHeaders, 
          'Content-Type': 'application/json' 
        } 
      }
    );

  } catch (error) {
    console.error('Error creating checkout session:', error);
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