-- SEMARYX (semaglutide) brand. Doses per pen and volume are optional because
-- they are not confirmed for every SEMARYX strength; the shop hides them when null.
ALTER TABLE public.products DROP CONSTRAINT IF EXISTS products_brand_check;
ALTER TABLE public.products ADD CONSTRAINT products_brand_check
  CHECK (brand = ANY (ARRAY['atheryx'::text, 'elysion'::text, 'semaryx'::text]));
ALTER TABLE public.products ALTER COLUMN doses_per_pen DROP NOT NULL;
ALTER TABLE public.products ALTER COLUMN volume_ml DROP NOT NULL;

-- Rollback (only after removing the SEMARYX rows):
--   ALTER TABLE public.products DROP CONSTRAINT products_brand_check;
--   ALTER TABLE public.products ADD CONSTRAINT products_brand_check CHECK (brand = ANY (ARRAY['atheryx','elysion']));
--   ALTER TABLE public.products ALTER COLUMN doses_per_pen SET NOT NULL;
--   ALTER TABLE public.products ALTER COLUMN volume_ml SET NOT NULL;
