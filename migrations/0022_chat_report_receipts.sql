CREATE TABLE IF NOT EXISTS community_report_receipts(reporter TEXT NOT NULL,message_id TEXT NOT NULL,reason TEXT NOT NULL,status TEXT NOT NULL,created_at INTEGER NOT NULL,updated_at INTEGER NOT NULL,reviewed_at INTEGER,PRIMARY KEY(reporter,message_id));
CREATE INDEX IF NOT EXISTS community_report_receipts_owner ON community_report_receipts(reporter,updated_at DESC);
CREATE INDEX IF NOT EXISTS community_report_receipts_message ON community_report_receipts(message_id);
INSERT OR IGNORE INTO community_report_receipts(reporter,message_id,reason,status,created_at,updated_at,reviewed_at)
SELECT r.reporter,r.message_id,r.reason,t.status,r.created_at,COALESCE(t.reviewed_at,r.created_at),t.reviewed_at FROM community_reports r JOIN community_report_tickets t ON t.message_id=r.message_id;
