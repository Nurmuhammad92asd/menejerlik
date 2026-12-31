ALTER TABLE community_messages ADD COLUMN reply_to TEXT;
ALTER TABLE community_messages ADD COLUMN edited_at INTEGER;
CREATE TABLE IF NOT EXISTS community_read_state(owner TEXT NOT NULL,room TEXT NOT NULL,read_at INTEGER NOT NULL,PRIMARY KEY(owner,room));
CREATE INDEX IF NOT EXISTS community_room_visible_time ON community_messages(room,hidden,created_at DESC);
