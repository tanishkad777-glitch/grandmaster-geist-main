CREATE OR REPLACE FUNCTION public.increment_lesson_view(_lesson_id TEXT)
RETURNS BIGINT
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  new_count BIGINT;
BEGIN
  -- Strict allow-list: only known lesson IDs may be incremented
  IF _lesson_id IS NULL OR _lesson_id NOT IN ('italian', 'fork', 'scholar', 'queens-gambit') THEN
    RAISE EXCEPTION 'Unknown lesson_id';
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