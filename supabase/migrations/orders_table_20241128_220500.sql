-- Create orders table to track purchases
CREATE TABLE IF NOT EXISTS public.orders_20241128_220500 (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    stripe_session_id TEXT UNIQUE,
    stripe_payment_intent_id TEXT,
    email TEXT NOT NULL,
    first_name TEXT,
    last_name TEXT,
    phone TEXT,
    shipping_address JSONB,
    order_items JSONB NOT NULL,
    total_amount DECIMAL(10,2) NOT NULL,
    currency TEXT DEFAULT 'usd',
    status TEXT DEFAULT 'pending',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_orders_stripe_session ON public.orders_20241128_220500(stripe_session_id);
CREATE INDEX IF NOT EXISTS idx_orders_email ON public.orders_20241128_220500(email);
CREATE INDEX IF NOT EXISTS idx_orders_status ON public.orders_20241128_220500(status);

-- Enable RLS
ALTER TABLE public.orders_20241128_220500 ENABLE ROW LEVEL SECURITY;

-- Create policy for authenticated users to view their own orders
CREATE POLICY "Users can view their own orders" ON public.orders_20241128_220500
    FOR SELECT USING (auth.role() = 'authenticated');

-- Create policy for service role to manage all orders
CREATE POLICY "Service role can manage orders" ON public.orders_20241128_220500
    FOR ALL USING (auth.role() = 'service_role');