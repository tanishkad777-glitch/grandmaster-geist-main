-- Lesson view counter for the Strategy Lab
CREATE TABLE public.lesson_views (
  lesson_id TEXT PRIMARY KEY,
  view_count BIGINT NOT NULL DEFAULT 0,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.lesson_views ENABLE ROW LEVEL SECURITY;

-- Public read (counts are not sensitive)
CREATE POLICY "Anyone can view lesson view counts"
  ON public.lesson_views
  FOR SELECT
  USING (true);

-- Atomic increment via SECURITY DEFINER function (no direct insert/update grants)
CREATE OR REPLACE FUNCTION public.increment_lesson_view(_lesson_id TEXT)
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_count BIGINT;
BEGIN
  -- Whitelist input so callers cannot create arbitrary rows
  IF _lesson_id IS NULL OR length(_lesson_id) > 64 THEN
    RAISE EXCEPTION 'Invalid lesson_id';
  END IF;

  INSERT INTO public.lesson_views (lesson_id, view_count)
    VALUES (_lesson_id, 1)
  ON CONFLICT (lesson_id)
    DO UPDATE SET
      view_count = public.lesson_views.view_count + 1,
      updated_at = now()
  RETURNING view_count INTO new_count;

  RETURN new_count;
END;
$$;

GRANT EXECUTE ON FUNCTION public.increment_lesson_view(TEXT) TO anon, authenticated;