DROP POLICY IF EXISTS "Anyone can view lesson view counts" ON public.lesson_views;
REVOKE SELECT ON TABLE public.lesson_views FROM PUBLIC, anon, authenticated;