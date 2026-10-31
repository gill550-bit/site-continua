CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role public.app_role NOT NULL,
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "Users read own roles" ON public.user_roles FOR SELECT TO authenticated
  USING (user_id = auth.uid());

CREATE TABLE public.site_text_overrides (
  path text PRIMARY KEY CHECK (char_length(path) BETWEEN 1 AND 200),
  value text NOT NULL CHECK (char_length(value) <= 5000),
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid DEFAULT auth.uid()
);
GRANT SELECT ON public.site_text_overrides TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_text_overrides TO authenticated;
GRANT ALL ON public.site_text_overrides TO service_role;
ALTER TABLE public.site_text_overrides ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone reads site texts" ON public.site_text_overrides FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "Admins insert site texts" ON public.site_text_overrides FOR INSERT TO authenticated
  WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update site texts" ON public.site_text_overrides FOR UPDATE TO authenticated
  USING (public.has_role(auth.uid(), 'admin')) WITH CHECK (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins delete site texts" ON public.site_text_overrides FOR DELETE TO authenticated
  USING (public.has_role(auth.uid(), 'admin'));