CREATE TYPE public.app_role AS ENUM ('admin');

CREATE TABLE public.user_roles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  role public.app_role NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can read their own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role public.app_role)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, public.app_role) TO authenticated, service_role;

-- A role waiting for someone who has not signed in yet; applied once at their first sign-in.
CREATE TABLE public.invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  role public.app_role NOT NULL DEFAULT 'admin',
  used_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX invitations_email_role_idx ON public.invitations (lower(email), role);
GRANT SELECT ON public.invitations TO authenticated;
GRANT ALL ON public.invitations TO service_role;
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can read invitations" ON public.invitations
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- One row per visitor's expression of interest. Holds no personal details.
CREATE TABLE public.interest_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  submission_key uuid NOT NULL UNIQUE,
  products text[] NOT NULL DEFAULT '{}',
  frequency text CHECK (frequency IN ('monthly', 'special_occasions', 'few_times_a_year', 'just_curious')),
  price_range text CHECK (price_range IN ('under_15', '15_25', '25_40', 'over_40', 'not_sure')),
  location text CHECK (location IN ('tallinn', 'harjumaa', 'elsewhere_estonia')),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX interest_submissions_created_at_idx ON public.interest_submissions (created_at);
GRANT SELECT ON public.interest_submissions TO authenticated;
GRANT ALL ON public.interest_submissions TO service_role;
ALTER TABLE public.interest_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can read interest submissions" ON public.interest_submissions
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Email addresses of people who asked for launch news, kept apart from the survey answers.
CREATE TABLE public.waitlist_signups (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL,
  consent_given boolean NOT NULL CHECK (consent_given),
  consent_text text NOT NULL,
  consented_at timestamptz NOT NULL DEFAULT now(),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE UNIQUE INDEX waitlist_signups_email_idx ON public.waitlist_signups (lower(email));
CREATE INDEX waitlist_signups_created_at_idx ON public.waitlist_signups (created_at);
GRANT SELECT, DELETE ON public.waitlist_signups TO authenticated;
GRANT ALL ON public.waitlist_signups TO service_role;
ALTER TABLE public.waitlist_signups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can read the waitlist" ON public.waitlist_signups
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can remove waitlist entries" ON public.waitlist_signups
  FOR DELETE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- One row per visit to the interest page. Holds only the time of the visit.
CREATE TABLE public.interest_page_visits (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX interest_page_visits_created_at_idx ON public.interest_page_visits (created_at);
GRANT SELECT ON public.interest_page_visits TO authenticated;
GRANT ALL ON public.interest_page_visits TO service_role;
ALTER TABLE public.interest_page_visits ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Admins can read page visits" ON public.interest_page_visits
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));