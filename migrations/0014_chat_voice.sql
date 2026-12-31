ALTER TABLE community_room_members ADD COLUMN voice_enabled INTEGER NOT NULL DEFAULT 0;
CREATE TABLE IF NOT EXISTS community_voice_clips(message_id TEXT PRIMARY KEY,mime TEXT NOT NULL,data TEXT NOT NULL,duration INTEGER NOT NULL);
