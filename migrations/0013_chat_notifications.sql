ALTER TABLE community_room_members ADD COLUMN notification_muted INTEGER NOT NULL DEFAULT 0;
CREATE TABLE IF NOT EXISTS community_chat_notifications(owner TEXT PRIMARY KEY,telegram_id TEXT NOT NULL,enabled INTEGER NOT NULL DEFAULT 0,last_sent_at INTEGER NOT NULL DEFAULT 0);
