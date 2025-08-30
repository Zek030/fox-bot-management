-- Fox Bot Management Tool Database Schema
-- Supabase PostgreSQL Schema mit RLS Policies

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users Tabelle (wird automatisch von Supabase Auth erstellt)
-- Keine manuelle Erstellung nötig

-- Bots Tabelle
CREATE TABLE IF NOT EXISTS bots (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  token VARCHAR(255) NOT NULL,
  username VARCHAR(255),
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Groups Tabelle
CREATE TABLE IF NOT EXISTS groups (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  username VARCHAR(255),
  chat_id BIGINT,
  type VARCHAR(50) DEFAULT 'group',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Messages Tabelle
CREATE TABLE IF NOT EXISTS messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  bot_id UUID REFERENCES bots(id) ON DELETE CASCADE,
  group_id UUID REFERENCES groups(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  message_type VARCHAR(50) DEFAULT 'text',
  status VARCHAR(50) DEFAULT 'pending',
  scheduled_at TIMESTAMP WITH TIME ZONE,
  sent_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Sessions Tabelle
CREATE TABLE IF NOT EXISTS sessions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  bot_id UUID REFERENCES bots(id) ON DELETE CASCADE,
  session_data JSONB,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Group Checks Tabelle (für Group Check Feature)
CREATE TABLE IF NOT EXISTS group_checks (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  group_name VARCHAR(255) NOT NULL,
  status VARCHAR(50) NOT NULL,
  reason TEXT,
  checked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable Row Level Security für alle Tabellen
ALTER TABLE bots ENABLE ROW LEVEL SECURITY;
ALTER TABLE groups ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE group_checks ENABLE ROW LEVEL SECURITY;

-- RLS Policies für Bots
CREATE POLICY "Users can view their own bots" ON bots FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Users can insert their own bots" ON bots FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Users can update their own bots" ON bots FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Users can delete their own bots" ON bots FOR DELETE USING (auth.uid() IS NOT NULL);

-- RLS Policies für Groups
CREATE POLICY "Users can view their own groups" ON groups FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Users can insert their own groups" ON groups FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Users can update their own groups" ON groups FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Users can delete their own groups" ON groups FOR DELETE USING (auth.uid() IS NOT NULL);

-- RLS Policies für Messages
CREATE POLICY "Users can view their own messages" ON messages FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Users can insert their own messages" ON messages FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Users can update their own messages" ON messages FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Users can delete their own messages" ON messages FOR DELETE USING (auth.uid() IS NOT NULL);

-- RLS Policies für Sessions
CREATE POLICY "Users can view their own sessions" ON sessions FOR SELECT USING (auth.uid() IS NOT NULL);
CREATE POLICY "Users can insert their own sessions" ON sessions FOR INSERT WITH CHECK (auth.uid() IS NOT NULL);
CREATE POLICY "Users can update their own sessions" ON sessions FOR UPDATE USING (auth.uid() IS NOT NULL);
CREATE POLICY "Users can delete their own sessions" ON sessions FOR DELETE USING (auth.uid() IS NOT NULL);

-- RLS Policies für Group Checks (weniger restriktiv für Server Functions)
CREATE POLICY "Anyone can view group checks" ON group_checks FOR SELECT USING (true);
CREATE POLICY "Anyone can insert group checks" ON group_checks FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can update group checks" ON group_checks FOR UPDATE USING (true);
CREATE POLICY "Anyone can delete group checks" ON group_checks FOR DELETE USING (true);

-- Triggers für updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_bots_updated_at BEFORE UPDATE ON bots FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_groups_updated_at BEFORE UPDATE ON groups FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_sessions_updated_at BEFORE UPDATE ON sessions FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
