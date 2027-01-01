-- Private, account-scoped presentation drafts. Revision checks prevent stale overwrites.
CREATE TABLE IF NOT EXISTS presentation_drafts (
 owner TEXT NOT NULL,
 id TEXT NOT NULL,
 topic TEXT NOT NULL,
 slide_count INTEGER NOT NULL,
 payload TEXT NOT NULL,
 revision INTEGER NOT NULL DEFAULT 1,
 updated_at INTEGER NOT NULL,
 PRIMARY KEY (owner,id)
);
CREATE INDEX IF NOT EXISTS presentation_drafts_owner_updated ON presentation_drafts(owner,updated_at DESC);
