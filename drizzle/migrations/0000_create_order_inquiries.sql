CREATE TABLE public.order_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL CHECK (char_length(name) BETWEEN 1 AND 100),
  email text NOT NULL CHECK (char_length(email) BETWEEN 3 AND 255),
  phone text CHECK (phone IS NULL OR char_length(phone) <= 40),
  product text CHECK (product IS NULL OR char_length(product) <= 150),
  quantity text CHECK (quantity IS NULL OR char_length(quantity) <= 60),
  message text CHECK (message IS NULL OR char_length(message) <= 2000)
);
CREATE INDEX order_inquiries_created_at_idx ON public.order_inquiries (created_at DESC);
GRANT INSERT ON public.order_inquiries TO anon, authenticated;
GRANT ALL ON public.order_inquiries TO service_role;
ALTER TABLE public.order_inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can send an order inquiry" ON public.order_inquiries
  FOR INSERT TO anon, authenticated
  WITH CHECK (char_length(name) > 0 AND char_length(email) > 2);