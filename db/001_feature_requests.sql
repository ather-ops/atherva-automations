CREATE TABLE IF NOT EXISTS feature_requests (
  id uuid PRIMARY KEY,
  full_name varchar(100) NOT NULL,
  email varchar(254) NOT NULL,
  role varchar(60) NOT NULL,
  business_name varchar(120),
  website varchar(2048),
  business_type varchar(60) NOT NULL,
  requested_features text[] NOT NULL,
  usage_type varchar(80) NOT NULL,
  feature_description text NOT NULL,
  additional_suggestions text,
  consent boolean NOT NULL CHECK (consent),
  request_hash char(64) NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  status varchar(30) NOT NULL DEFAULT 'new'
);
CREATE TABLE IF NOT EXISTS feature_request_rate_limits (
  client_hash char(64) PRIMARY KEY,
  window_start timestamptz NOT NULL,
  count integer NOT NULL
);
