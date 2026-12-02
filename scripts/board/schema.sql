CREATE TABLE IF NOT EXISTS board_posts (id serial PRIMARY KEY, title varchar(100) NOT NULL, body varchar(2000) NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), password_hash text);
CREATE TABLE IF NOT EXISTS board_replies (id serial PRIMARY KEY, post_id integer NOT NULL REFERENCES board_posts(id) ON DELETE CASCADE, body varchar(2000) NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), password_hash text);
ALTER TABLE board_posts ADD COLUMN IF NOT EXISTS password_hash text;
ALTER TABLE board_replies ADD COLUMN IF NOT EXISTS password_hash text;
CREATE INDEX IF NOT EXISTS board_replies_post_id ON board_replies(post_id);
CREATE TABLE IF NOT EXISTS board_rate_limits (bucket text PRIMARY KEY, count integer NOT NULL, day date NOT NULL);
