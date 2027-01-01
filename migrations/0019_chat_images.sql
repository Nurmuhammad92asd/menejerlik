ALTER TABLE community_rooms ADD COLUMN images_allowed INTEGER NOT NULL DEFAULT 0;
ALTER TABLE community_room_members ADD COLUMN image_enabled INTEGER NOT NULL DEFAULT 0;
CREATE TABLE IF NOT EXISTS community_image_clips(message_id TEXT PRIMARY KEY,data TEXT NOT NULL,width INTEGER NOT NULL,height INTEGER NOT NULL);
