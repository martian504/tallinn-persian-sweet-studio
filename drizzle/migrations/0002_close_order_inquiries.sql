DROP POLICY IF EXISTS "Anyone can send an order inquiry" ON public.order_inquiries;
REVOKE ALL ON public.order_inquiries FROM anon, authenticated;
COMMENT ON TABLE public.order_inquiries IS 'DEPRECATED: the site is a portfolio and no longer accepts order inquiries. Nothing reads or writes this table.';