CREATE TABLE IF NOT EXISTS problem_reports (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  problem_id varchar(120) NOT NULL,
  page varchar(200) NOT NULL,
  type text NOT NULL CHECK (type IN ('answer', 'logic', 'typo', 'source', 'other')),
  message varchar(500) NOT NULL CHECK (length(message) > 0),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS report_rate_limits (
  bucket text PRIMARY KEY,
  count integer NOT NULL,
  day date NOT NULL
);

CREATE INDEX IF NOT EXISTS report_rate_limits_day ON report_rate_limits(day);
