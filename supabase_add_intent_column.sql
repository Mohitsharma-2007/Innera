-- Add intent column to users table
ALTER TABLE users 
ADD COLUMN IF NOT EXISTS onboarding_intent TEXT DEFAULT NULL;

-- Comment on column
COMMENT ON COLUMN users.onboarding_intent IS 'User selected intent from onboarding (stress, loneliness, curiosity, growth)';

-- Add mind_state to mood_logs
ALTER TABLE mood_logs 
ADD COLUMN IF NOT EXISTS mind_state TEXT DEFAULT NULL;

COMMENT ON COLUMN mood_logs.mind_state IS 'Subjective mind state (Light, Heavy, Noisy)';
