CREATE TABLE IF NOT EXISTS community_messages(id TEXT PRIMARY KEY,room TEXT NOT NULL,owner TEXT NOT NULL,alias TEXT NOT NULL,body TEXT NOT NULL,created_at INTEGER NOT NULL,hidden INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS community_room_time ON community_messages(room,created_at DESC);
CREATE INDEX IF NOT EXISTS community_owner_time ON community_messages(owner,created_at DESC);
CREATE TABLE IF NOT EXISTS community_reports(message_id TEXT NOT NULL,reporter TEXT NOT NULL,created_at INTEGER NOT NULL,PRIMARY KEY(message_id,reporter));
CREATE TABLE IF NOT EXISTS community_blocks(owner TEXT NOT NULL,blocked TEXT NOT NULL,PRIMARY KEY(owner,blocked));
CREATE INDEX IF NOT EXISTS community_message_expiry ON community_messages(created_at);
