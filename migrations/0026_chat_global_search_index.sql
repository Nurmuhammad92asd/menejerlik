CREATE INDEX IF NOT EXISTS community_global_visible_time ON community_messages(hidden,created_at DESC,id DESC);
