ALTER TABLE community_rooms ADD COLUMN join_approval INTEGER NOT NULL DEFAULT 0;
CREATE TABLE IF NOT EXISTS community_class_join_requests(id TEXT PRIMARY KEY,room TEXT NOT NULL,requester TEXT NOT NULL,status TEXT NOT NULL CHECK(status IN ('pending','accepted','declined','cancelled','expired')),created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,UNIQUE(room,requester));
CREATE INDEX IF NOT EXISTS community_class_join_room ON community_class_join_requests(room,status,created_at);
CREATE INDEX IF NOT EXISTS community_class_join_requester ON community_class_join_requests(requester,status,updated_at);
