CREATE TABLE disease_reports (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  crop TEXT NOT NULL,
  disease TEXT NOT NULL,
  severity TEXT NOT NULL,
  latitude DOUBLE PRECISION NOT NULL,
  longitude DOUBLE PRECISION NOT NULL,
  location_name TEXT NOT NULL DEFAULT '',
  reporter_id TEXT NOT NULL DEFAULT 'anonymous',
  notes TEXT NOT NULL DEFAULT ''
);

ALTER TABLE disease_reports ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_disease_reports" ON disease_reports FOR SELECT
  TO anon USING (true);

CREATE POLICY "select_own_disease_reports" ON disease_reports FOR SELECT
  TO authenticated USING (true);

CREATE POLICY "insert_disease_reports" ON disease_reports FOR INSERT
  TO authenticated WITH CHECK (true);

CREATE POLICY "insert_anon_disease_reports" ON disease_reports FOR INSERT
  TO anon WITH CHECK (true);

CREATE TABLE forum_posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  author_name TEXT NOT NULL DEFAULT 'Anonymous Farmer',
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  crop TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'general',
  upvotes INTEGER NOT NULL DEFAULT 0,
  reply_count INTEGER NOT NULL DEFAULT 0,
  author_id TEXT NOT NULL DEFAULT 'anonymous'
);

ALTER TABLE forum_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_forum_posts" ON forum_posts FOR SELECT
  TO anon USING (true);

CREATE POLICY "select_own_forum_posts" ON forum_posts FOR SELECT
  TO authenticated USING (true);

CREATE POLICY "insert_forum_posts" ON forum_posts FOR INSERT
  TO authenticated WITH CHECK (true);

CREATE POLICY "insert_anon_forum_posts" ON forum_posts FOR INSERT
  TO anon WITH CHECK (true);

CREATE TABLE forum_replies (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  post_id UUID NOT NULL REFERENCES forum_posts(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL DEFAULT 'Anonymous Farmer',
  content TEXT NOT NULL,
  author_id TEXT NOT NULL DEFAULT 'anonymous'
);

ALTER TABLE forum_replies ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_forum_replies" ON forum_replies FOR SELECT
  TO anon USING (true);

CREATE POLICY "insert_forum_replies" ON forum_replies FOR INSERT
  TO authenticated WITH CHECK (true);

CREATE POLICY "insert_anon_forum_replies" ON forum_replies FOR INSERT
  TO anon WITH CHECK (true);
