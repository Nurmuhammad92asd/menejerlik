CREATE TABLE IF NOT EXISTS community_class_board(room TEXT NOT NULL,message_id TEXT NOT NULL,category TEXT NOT NULL CHECK(category IN ('lesson','homework','announcement','resource')),created_at INTEGER NOT NULL,PRIMARY KEY(room,message_id));
CREATE INDEX IF NOT EXISTS community_class_board_room ON community_class_board(room,created_at DESC);
