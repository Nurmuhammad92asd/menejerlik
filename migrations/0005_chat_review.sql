ALTER TABLE community_reports ADD COLUMN reason TEXT NOT NULL DEFAULT 'other';
CREATE TABLE IF NOT EXISTS community_report_tickets(message_id TEXT PRIMARY KEY,status TEXT NOT NULL DEFAULT 'pending',created_at INTEGER NOT NULL,reviewed_at INTEGER,reviewed_by TEXT,decision_id TEXT);
INSERT OR IGNORE INTO community_report_tickets(message_id,created_at) SELECT message_id,MIN(created_at) FROM community_reports GROUP BY message_id;
CREATE INDEX IF NOT EXISTS community_ticket_status ON community_report_tickets(status,created_at);
CREATE TABLE IF NOT EXISTS community_contact_settings(id TEXT PRIMARY KEY,owner TEXT NOT NULL,target TEXT NOT NULL,mode TEXT NOT NULL CHECK(mode IN ('mute','block')),created_at INTEGER NOT NULL,UNIQUE(owner,target));
INSERT OR IGNORE INTO community_contact_settings(id,owner,target,mode,created_at) SELECT lower(hex(randomblob(16))),owner,blocked,'block',0 FROM community_blocks;
CREATE TABLE IF NOT EXISTS community_chat_suspensions(id TEXT PRIMARY KEY,owner TEXT NOT NULL UNIQUE,alias TEXT NOT NULL,until_at INTEGER NOT NULL,created_at INTEGER NOT NULL);
