-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE text_test_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE visual_test_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE psychological_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE mood_logs ENABLE ROW LEVEL SECURITY;

-- Users Table Policies
CREATE POLICY "Users can view their own profile" 
ON users FOR SELECT 
USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile" 
ON users FOR UPDATE 
USING (auth.uid() = id);

CREATE POLICY "Users can insert their own profile" 
ON users FOR INSERT 
WITH CHECK (auth.uid() = id);

-- Test Results Policies
CREATE POLICY "Users can view their own test results" 
ON text_test_results FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own test results" 
ON text_test_results FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own visual test results" 
ON visual_test_results FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own visual test results" 
ON visual_test_results FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Psychological Profiles Policies
CREATE POLICY "Users can view their own profile analysis" 
ON psychological_profiles FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert/update their own profile analysis" 
ON psychological_profiles FOR ALL 
USING (auth.uid() = user_id);

-- Chat Policies
CREATE POLICY "Users can view their own chat sessions" 
ON chat_sessions FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own chat sessions" 
ON chat_sessions FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own chat messages" 
ON chat_messages FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own chat messages" 
ON chat_messages FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Mood Logs Policies
CREATE POLICY "Users can view their own mood logs" 
ON mood_logs FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own mood logs" 
ON mood_logs FOR INSERT 
WITH CHECK (auth.uid() = user_id);
