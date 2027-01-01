ALTER TABLE community_messages ADD COLUMN forwarded INTEGER NOT NULL DEFAULT 0 CHECK(forwarded IN (0,1));
