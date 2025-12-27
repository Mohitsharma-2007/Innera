-- Create table for storing test definitions
CREATE TABLE tests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL -- e.g. 'visual', 'personality', 'stress'
);

-- Create table for storing test questions/items
CREATE TABLE questions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  test_id UUID REFERENCES tests(id) ON DELETE CASCADE,
  content JSONB NOT NULL, -- Stores image_url, question_text, options, etc.
  order_index INTEGER NOT NULL
);

-- Create table for storing user assessment sessions
CREATE TABLE user_assessments (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  completed_at TIMESTAMP WITH TIME ZONE,
  results JSONB -- Detailed storage of their answers
);

-- RLS Policies
ALTER TABLE tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_assessments ENABLE ROW LEVEL SECURITY;

-- Allow read access to tests and questions for everyone (or auth users)
CREATE POLICY "Public read tests" ON tests FOR SELECT USING (true);
CREATE POLICY "Public read questions" ON questions FOR SELECT USING (true);

-- Allow users to manage their own assessments
CREATE POLICY "Users can create their own assessments" ON user_assessments FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can view their own assessments" ON user_assessments FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own assessments" ON user_assessments FOR UPDATE USING (auth.uid() = user_id);

-- Seed Data (Initial 'MVP' Tests)
INSERT INTO tests (slug, name, category) VALUES 
('big_five_visual', 'Image-Based Big Five', 'personality'),
('mind_in_eyes', 'Reading the Mind in the Eyes', 'empathy'),
('perceived_stress', 'Perceived Stress Indicator', 'stress'),
('visual_ambiguity', 'Visual Ambiguity Perception', 'cognitive'),
('first_click_bias', 'First-Click Bias Test', 'behavioral'),
('thematic_interpretation', 'Thematic Picture Interpretation', 'emotional');
