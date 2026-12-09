-- Every website lead is stored here before it is sent to Follow Up Boss.
CREATE TABLE IF NOT EXISTS leads (
  id TEXT PRIMARY KEY,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now')),
  form_type TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT,
  email TEXT NOT NULL,
  phone TEXT,
  consent INTEGER NOT NULL DEFAULT 0,
  page_url TEXT,
  fields TEXT NOT NULL,          -- JSON of every submitted field
  user_agent TEXT,
  ip_country TEXT,
  fub_status TEXT NOT NULL DEFAULT 'pending',  -- pending | sent | failed
  fub_attempts INTEGER NOT NULL DEFAULT 0,
  fub_http_status INTEGER,
  fub_last_error TEXT,
  fub_sent_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_leads_fub_status ON leads (fub_status, created_at);
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads (email);
