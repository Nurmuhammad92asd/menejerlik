CREATE TABLE IF NOT EXISTS community_discovery(owner TEXT PRIMARY KEY,token TEXT NOT NULL UNIQUE,alias TEXT NOT NULL,enabled INTEGER NOT NULL DEFAULT 0,updated_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS community_discovery_enabled ON community_discovery(enabled,alias);
CREATE TABLE IF NOT EXISTS community_intro_requests(id TEXT PRIMARY KEY,pair TEXT NOT NULL UNIQUE,sender TEXT NOT NULL,recipient TEXT NOT NULL,status TEXT NOT NULL CHECK(status IN ('pending','accepted','declined','cancelled')),room TEXT,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL);
CREATE INDEX IF NOT EXISTS community_intro_sender ON community_intro_requests(sender,created_at);
CREATE INDEX IF NOT EXISTS community_intro_recipient ON community_intro_requests(recipient,status,updated_at);
CREATE INDEX IF NOT EXISTS community_intro_room ON community_intro_requests(room);
