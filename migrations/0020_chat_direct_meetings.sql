ALTER TABLE community_room_members ADD COLUMN meeting_enabled INTEGER NOT NULL DEFAULT 0;
CREATE TABLE IF NOT EXISTS community_direct_meetings(id TEXT PRIMARY KEY,room TEXT NOT NULL,sender TEXT NOT NULL,url TEXT NOT NULL,provider TEXT NOT NULL,status TEXT NOT NULL CHECK(status IN ('pending','accepted','declined','cancelled')),created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,expires_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS community_direct_meeting_room ON community_direct_meetings(room,expires_at,created_at);
CREATE INDEX IF NOT EXISTS community_direct_meeting_sender ON community_direct_meetings(sender,created_at);
