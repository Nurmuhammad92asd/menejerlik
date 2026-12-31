ALTER TABLE community_room_members ADD COLUMN member_token TEXT;
UPDATE community_room_members SET member_token=lower(hex(randomblob(16))) WHERE member_token IS NULL;
CREATE UNIQUE INDEX IF NOT EXISTS community_member_token ON community_room_members(member_token);
CREATE TABLE IF NOT EXISTS community_room_pins(room TEXT PRIMARY KEY,message_id TEXT NOT NULL,pinned_at INTEGER NOT NULL,owner TEXT NOT NULL);
