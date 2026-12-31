ALTER TABLE community_room_members ADD COLUMN receipt_since INTEGER;
CREATE TABLE IF NOT EXISTS community_class_activities(id TEXT PRIMARY KEY,room TEXT NOT NULL,kind TEXT NOT NULL CHECK(kind IN ('poll','assignment')),title TEXT NOT NULL,options TEXT NOT NULL DEFAULT '[]',created_at INTEGER NOT NULL,due_at INTEGER,closed INTEGER NOT NULL DEFAULT 0);
CREATE INDEX IF NOT EXISTS community_class_activity_room ON community_class_activities(room,created_at DESC);
CREATE TABLE IF NOT EXISTS community_activity_responses(activity_id TEXT NOT NULL,owner TEXT NOT NULL,choice INTEGER,answer TEXT,updated_at INTEGER NOT NULL,PRIMARY KEY(activity_id,owner));
