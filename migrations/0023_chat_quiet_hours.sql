ALTER TABLE community_chat_notifications ADD COLUMN quiet_start INTEGER CHECK(quiet_start BETWEEN 0 AND 1439);
ALTER TABLE community_chat_notifications ADD COLUMN quiet_end INTEGER CHECK(quiet_end BETWEEN 0 AND 1439);
