ALTER TABLE community_messages ADD COLUMN kind TEXT NOT NULL DEFAULT 'text';
ALTER TABLE community_messages ADD COLUMN attachment_name TEXT;
CREATE TABLE IF NOT EXISTS community_rooms(id TEXT PRIMARY KEY,kind TEXT NOT NULL CHECK(kind IN ('class','direct')),title TEXT NOT NULL,owner TEXT NOT NULL,invite TEXT NOT NULL UNIQUE,created_at INTEGER NOT NULL,closed INTEGER NOT NULL DEFAULT 0,meeting_url TEXT,meeting_at INTEGER);
CREATE INDEX IF NOT EXISTS community_rooms_owner ON community_rooms(owner,closed);
CREATE TABLE IF NOT EXISTS community_room_members(room_id TEXT NOT NULL,owner TEXT NOT NULL,joined_at INTEGER NOT NULL,PRIMARY KEY(room_id,owner));
CREATE INDEX IF NOT EXISTS community_member_owner ON community_room_members(owner,room_id);
