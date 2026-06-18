CREATE TABLE diagnoses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  crop TEXT NOT NULL,
  disease TEXT NOT NULL,
  pathogen_type TEXT NOT NULL,
  confidence INTEGER NOT NULL,
  severity TEXT NOT NULL,
  symptoms_observed TEXT[] NOT NULL DEFAULT '{}',
  affected_parts TEXT[] NOT NULL DEFAULT '{}',
  treatment_immediate TEXT NOT NULL DEFAULT '',
  treatment_organic TEXT NOT NULL DEFAULT '',
  treatment_chemical TEXT NOT NULL DEFAULT '',
  treatment_preventive TEXT NOT NULL DEFAULT '',
  spread_risk TEXT NOT NULL DEFAULT '',
  economic_impact TEXT NOT NULL DEFAULT '',
  consult_expert BOOLEAN NOT NULL DEFAULT false,
  user_session TEXT NOT NULL DEFAULT 'anonymous'
);

ALTER TABLE diagnoses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_own_diagnoses" ON diagnoses FOR SELECT
  TO authenticated USING (auth.uid()::text = user_session);

CREATE POLICY "insert_own_diagnoses" ON diagnoses FOR INSERT
  TO authenticated WITH CHECK (auth.uid()::text = user_session);

CREATE POLICY "update_own_diagnoses" ON diagnoses FOR UPDATE
  TO authenticated USING (auth.uid()::text = user_session) WITH CHECK (auth.uid()::text = user_session);

CREATE POLICY "delete_own_diagnoses" ON diagnoses FOR DELETE
  TO authenticated USING (auth.uid()::text = user_session);

-- Also allow anonymous inserts for demo purposes
CREATE POLICY "insert_anon_diagnoses" ON diagnoses FOR INSERT
  TO anon WITH CHECK (true);

CREATE POLICY "select_anon_diagnoses" ON diagnoses FOR SELECT
  TO anon USING (true);
