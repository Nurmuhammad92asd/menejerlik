ALTER TABLE community_messages ADD COLUMN client_id TEXT;
ALTER TABLE community_messages ADD COLUMN client_fingerprint TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS community_message_client_id ON community_messages(owner,client_id) WHERE client_id IS NOT NULL;
