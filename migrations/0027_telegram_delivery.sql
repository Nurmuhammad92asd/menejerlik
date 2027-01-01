-- Store only delivery identifiers and lease state, never Telegram message content.
CREATE TABLE IF NOT EXISTS telegram_delivery (
  update_id INTEGER PRIMARY KEY,
  lease_token TEXT NOT NULL,
  updated_at INTEGER NOT NULL,
  completed INTEGER NOT NULL DEFAULT 0 CHECK (completed IN (0,1))
);
CREATE INDEX IF NOT EXISTS telegram_delivery_age ON telegram_delivery(updated_at);
