DO $$ BEGIN
  CREATE TYPE assistant_chat_status AS ENUM ('new', 'in_review', 'closed');
EXCEPTION WHEN duplicate_object THEN NULL;
END $$;

CREATE TABLE IF NOT EXISTS assistant_chats (
  id UUID PRIMARY KEY DEFAULT (md5(random()::text || clock_timestamp()::text)::uuid),
  preview TEXT,
  status assistant_chat_status NOT NULL DEFAULT 'new',
  notes TEXT,
  page_path VARCHAR(255),
  ip VARCHAR(80),
  user_agent TEXT,
  message_count INT NOT NULL DEFAULT 0,
  last_message_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS assistant_messages (
  id UUID PRIMARY KEY DEFAULT (md5(random()::text || clock_timestamp()::text)::uuid),
  chat_id UUID NOT NULL REFERENCES assistant_chats(id) ON DELETE CASCADE,
  role VARCHAR(20) NOT NULL,
  content TEXT NOT NULL,
  source VARCHAR(20),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_assistant_chats_last ON assistant_chats (last_message_at DESC);
CREATE INDEX IF NOT EXISTS idx_assistant_chats_status ON assistant_chats (status);
CREATE INDEX IF NOT EXISTS idx_assistant_messages_chat ON assistant_messages (chat_id, created_at);
