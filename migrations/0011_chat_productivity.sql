ALTER TABLE community_room_members ADD COLUMN typing_enabled INTEGER NOT NULL DEFAULT 1;
ALTER TABLE community_activity_responses ADD COLUMN score INTEGER CHECK(score BETWEEN 0 AND 100);
ALTER TABLE community_activity_responses ADD COLUMN feedback TEXT;
CREATE TABLE IF NOT EXISTS community_room_favorites(owner TEXT NOT NULL,room TEXT NOT NULL,PRIMARY KEY(owner,room));
CREATE TABLE IF NOT EXISTS community_typing(room TEXT NOT NULL,owner TEXT NOT NULL,expires_at INTEGER NOT NULL,PRIMARY KEY(room,owner));
CREATE INDEX IF NOT EXISTS community_typing_expiry ON community_typing(expires_at);
