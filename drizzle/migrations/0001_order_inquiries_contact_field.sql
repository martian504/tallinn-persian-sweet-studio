ALTER TABLE public.order_inquiries ADD COLUMN contact text CHECK (contact IS NULL OR char_length(contact) <= 255);
ALTER TABLE public.order_inquiries ALTER COLUMN email DROP NOT NULL;
COMMENT ON COLUMN public.order_inquiries.email IS 'DEPRECATED: replaced by contact';
COMMENT ON COLUMN public.order_inquiries.phone IS 'DEPRECATED: replaced by contact';
DROP POLICY "Anyone can send an order inquiry" ON public.order_inquiries;
CREATE POLICY "Anyone can send an order inquiry" ON public.order_inquiries
  FOR INSERT TO anon, authenticated
  WITH CHECK (char_length(name) > 0 AND char_length(contact) > 1);