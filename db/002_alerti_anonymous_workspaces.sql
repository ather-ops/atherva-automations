-- Alerti anonymous beta foundation.
-- Browser sessions are opaque bearer tokens stored only as SHA-256 hashes.
-- No Supabase client-side table access is granted by this migration.

CREATE TABLE IF NOT EXISTS public.alerti_anonymous_workspaces (
  id uuid PRIMARY KEY,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL
);

CREATE TABLE IF NOT EXISTS public.alerti_anonymous_sessions (
  id uuid PRIMARY KEY,
  workspace_id uuid NOT NULL REFERENCES public.alerti_anonymous_workspaces(id) ON DELETE CASCADE,
  token_hash char(64) NOT NULL UNIQUE,
  created_at timestamptz NOT NULL DEFAULT now(),
  last_seen_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz NOT NULL,
  revoked_at timestamptz
);

CREATE INDEX IF NOT EXISTS alerti_anonymous_sessions_workspace_idx
  ON public.alerti_anonymous_sessions (workspace_id);

CREATE INDEX IF NOT EXISTS alerti_anonymous_sessions_expiry_idx
  ON public.alerti_anonymous_sessions (expires_at)
  WHERE revoked_at IS NULL;

-- Keep these tables inaccessible through Supabase's browser-facing roles.
ALTER TABLE public.alerti_anonymous_workspaces ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.alerti_anonymous_sessions ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON public.alerti_anonymous_workspaces FROM anon, authenticated;
REVOKE ALL ON public.alerti_anonymous_sessions FROM anon, authenticated;

COMMENT ON TABLE public.alerti_anonymous_workspaces IS
  'Temporary, isolated workspaces for no-login Alerti beta visitors.';
COMMENT ON TABLE public.alerti_anonymous_sessions IS
  'Hashed opaque session tokens. Raw bearer tokens exist only in HttpOnly browser cookies.';

CREATE TABLE IF NOT EXISTS public.alerti_session_rate_limits (
  client_hash char(64) PRIMARY KEY,
  window_start timestamptz NOT NULL,
  count integer NOT NULL CHECK (count >= 0)
);

ALTER TABLE public.alerti_session_rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON public.alerti_session_rate_limits FROM anon, authenticated;

COMMENT ON TABLE public.alerti_session_rate_limits IS
  'Hourly rate limits for anonymous workspace creation. Stores keyed IP hashes, never raw IP addresses.';
