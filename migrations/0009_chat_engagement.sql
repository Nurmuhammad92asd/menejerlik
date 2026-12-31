ALTER TABLE community_rooms ADD COLUMN announce_only INTEGER NOT NULL DEFAULT 0 CHECK(announce_only IN (0,1));
CREATE TABLE IF NOT EXISTS community_message_reactions(message_id TEXT NOT NULL,owner TEXT NOT NULL,emoji TEXT NOT NULL,created_at INTEGER NOT NULL,PRIMARY KEY(message_id,owner));
CREATE TABLE IF NOT EXISTS community_saved_messages(owner TEXT NOT NULL,message_id TEXT NOT NULL,saved_at INTEGER NOT NULL,PRIMARY KEY(owner,message_id));
CREATE INDEX IF NOT EXISTS community_saved_by_time ON community_saved_messages(owner,saved_at DESC);
