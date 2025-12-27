-- ==========================================
-- FINAL TEST SCHEMA & SEED DATA (v2 - Comprehensive)
-- ==========================================

-- 1. DROP EXISTING
DROP TABLE IF EXISTS questions CASCADE;
DROP TABLE IF EXISTS tests CASCADE;
-- DROP TABLE IF EXISTS user_assessments CASCADE; -- Optional: Keep history

-- 2. CREATE SCHEMA
CREATE TABLE tests (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  description TEXT,
  category TEXT NOT NULL
);

CREATE TABLE questions (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  test_id UUID REFERENCES tests(id) ON DELETE CASCADE,
  content JSONB NOT NULL,
  order_index INTEGER NOT NULL
);

ALTER TABLE tests ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read tests" ON tests FOR SELECT USING (true);
CREATE POLICY "Public read questions" ON questions FOR SELECT USING (true);

-- 3. INSERT TESTS (9 Core Tests)
INSERT INTO tests (slug, name, category) VALUES 
('first_click_bias', 'First-Click Bias Test', 'behavioral'),
('big_five_visual', 'Image-Based Big Five', 'personality'),
('panas_mood', 'PANAS-Inspired Mood Check', 'emotional'),
('mind_in_eyes', 'Reading the Mind in the Eyes', 'empathy'),
('visual_ambiguity', 'Visual Ambiguity Perception', 'cognitive'),
('facial_emotion', 'Facial Emotion Recognition', 'emotional'),
('perceived_stress', 'Perceived Stress Indicator', 'stress'),
('rorschach_projection', 'Rorschach Projective Imagery', 'projective'),
('thematic_interpretation', 'Thematic Picture Interpretation', 'emotional');

-- 4. INSERT QUESTIONS

-- >> First Click Bias
WITH t AS (SELECT id FROM tests WHERE slug = 'first_click_bias')
INSERT INTO questions (test_id, content, order_index) VALUES
((SELECT id FROM t), '{"question": "Click the image that stands out to you.", "options": [{"id": "chaos", "src": "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80", "label": "Detailed/Chaotic"}, {"id": "calm", "src": "https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=400&q=80", "label": "Minimal/Calm"}, {"id": "tech", "src": "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80", "label": "Mechanical"}, {"id": "human", "src": "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80", "label": "Human Connection"}]}', 1);

-- >> Big Five Visual (5 Items)
WITH t AS (SELECT id FROM tests WHERE slug = 'big_five_visual')
INSERT INTO questions (test_id, content, order_index) VALUES
((SELECT id FROM t), '{"trait": "Openness", "left": {"src": "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=500&q=80", "label": "Abstract", "value": "high"}, "right": {"src": "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&q=80", "label": "Structured", "value": "low"}}', 1),
((SELECT id FROM t), '{"trait": "Neuroticism", "left": {"src": "https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=500&q=80", "label": "Intense", "value": "high"}, "right": {"src": "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=80", "label": "Calm", "value": "low"}}', 2),
((SELECT id FROM t), '{"trait": "Conscientiousness", "left": {"src": "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500&q=80", "label": "Organic", "value": "low"}, "right": {"src": "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=500&q=80", "label": "Organized", "value": "high"}}', 3),
((SELECT id FROM t), '{"trait": "Extraversion", "left": {"src": "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&q=80", "label": "Crowd", "value": "high"}, "right": {"src": "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=500&q=80", "label": "Solitude", "value": "low"}}', 4),
((SELECT id FROM t), '{"trait": "Agreeableness", "left": {"src": "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=500&q=80", "label": "Team", "value": "high"}, "right": {"src": "https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=500&q=80", "label": "Individual", "value": "low"}}', 5);

-- >> PANAS Mood (8 items)
WITH t AS (SELECT id FROM tests WHERE slug = 'panas_mood')
INSERT INTO questions (test_id, content, order_index) VALUES
((SELECT id FROM t), '{"word": "Interested", "type": "positive"}', 1),
((SELECT id FROM t), '{"word": "Distressed", "type": "negative"}', 2),
((SELECT id FROM t), '{"word": "Excited", "type": "positive"}', 3),
((SELECT id FROM t), '{"word": "Upset", "type": "negative"}', 4),
((SELECT id FROM t), '{"word": "Strong", "type": "positive"}', 5),
((SELECT id FROM t), '{"word": "Guilty", "type": "negative"}', 6),
((SELECT id FROM t), '{"word": "Enthusiastic", "type": "positive"}', 7),
((SELECT id FROM t), '{"word": "Irritable", "type": "negative"}', 8);

-- >> Mind in Eyes (7 items)
WITH t AS (SELECT id FROM tests WHERE slug = 'mind_in_eyes')
INSERT INTO questions (test_id, content, order_index) VALUES
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=300&fit=crop&q=80", "options": ["Serious", "Ashamed", "Alarmed", "Bewildered"]}', 1),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=300&fit=crop&q=80", "options": ["Jealous", "Playful", "Terrified", "Arrogant"]}', 2),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1618641986557-6bcdd90b5323?w=600&h=300&fit=crop&q=80", "options": ["Despondent", "Relieved", "Shy", "Excited"]}', 3),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=300&fit=crop&q=80", "options": ["Skeptical", "Anticipating", "Accusing", "Contemplative"]}', 4),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&h=300&fit=crop&q=80", "options": ["Decisive", "Amused", "Threatened", "Concerned"]}', 5),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=300&fit=crop&q=80", "options": ["Fantasizing", "Impatient", "Agitated", "Reflective"]}', 6),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1546768292-fb12f6c92568?w=600&h=300&fit=crop&q=80", "options": ["Defeated", "Expectant", "Coy", "Insisting"]}', 7);

-- >> Visual Ambiguity (6 items)
WITH t AS (SELECT id FROM tests WHERE slug = 'visual_ambiguity')
INSERT INTO questions (test_id, content, order_index) VALUES
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1516627145497-ae696335096c?w=600&q=80", "question": "What is the first thing you feel looking at this path?", "options": [{"label": "Mystery / Adventure", "value": "high_flexibility"}, {"label": "Uncertainty / Fear", "value": "low_flexibility"}, {"label": "Peace / Quiet", "value": "moderate_flexibility"}]}', 1),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=600&q=80", "question": "Does this image verify or disrupt your mood?", "options": [{"label": "Verifies", "value": "structure_seeking"}, {"label": "Disrupts", "value": "sensitivity"}, {"label": "Neither", "value": "neutral"}]}', 2),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?w=600&q=80", "question": "Does the vastness make you feel small or expanded?", "options": [{"label": "Small", "value": "low_flexibility"}, {"label": "Expanded", "value": "high_flexibility"}, {"label": "Indifferent", "value": "neutral"}]}', 3),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80", "question": "Is this water flow chaotic or energetic?", "options": [{"label": "Chaotic", "value": "structure_seeking"}, {"label": "Energetic", "value": "high_flexibility"}, {"label": "Just water", "value": "neutral"}]}', 4),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&q=80", "question": "Look at the shape in the clouds. What do you see first?", "options": [{"label": "An Animal", "value": "concrete_thinking"}, {"label": "A Face", "value": "social_thinking"}, {"label": "Just Clouds", "value": "neutral"}]}', 5),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1436891620547-a16687439075?w=600&q=80", "question": "Focus on the dark shape. Do you see...", "options": [{"label": "A Person", "value": "foreground_focus"}, {"label": "A Doorway", "value": "background_focus"}, {"label": "Switches", "value": "high_flexibility"}]}', 6);

-- >> Facial Emotion (5 items)
WITH t AS (SELECT id FROM tests WHERE slug = 'facial_emotion')
INSERT INTO questions (test_id, content, order_index) VALUES
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1542596594-649edbc13630?w=500&q=80", "options": ["Happiness", "Surprise", "Politeness", "Amusement"]}', 1),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=500&q=80", "options": ["Thinking", "Anger", "Confusion", "Disgust"]}', 2),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1509460913868-62e70c55d465?w=500&q=80", "options": ["Sadness", "Tiredness", "Boredom", "Shame"]}', 3),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1582233479366-6d38bc390a08?w=500&q=80", "options": ["Excitement", "Fear", "Surprise", "Awe"]}', 4),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1616790876844-3c2243e80d7c?w=500&q=80", "options": ["Disgust", "Anger", "Skepticism", "Pain"]}', 5);

-- >> Perceived Stress (5 items)
WITH t AS (SELECT id FROM tests WHERE slug = 'perceived_stress')
INSERT INTO questions (test_id, content, order_index) VALUES
((SELECT id FROM t), '{"text": "In the last month, how often have you felt that you were unable to control the important things in your life?", "options": ["Never", "Almost Never", "Sometimes", "Fairly Often", "Very Often"]}', 1),
((SELECT id FROM t), '{"text": "When you see this shape, what is your immediate feeling?", "visual_fallback": "⚡", "options": ["Alert/Danger", "Curiosity", "Neutral", "Comfort"]}', 2),
((SELECT id FROM t), '{"text": "How frequently have you felt confident about your ability to handle your personal problems?", "options": ["Never", "Almost Never", "Sometimes", "Fairly Often", "Very Often"]}', 3),
((SELECT id FROM t), '{"text": "Looking at this color field (Red), do you feel energized or overwhelmed?", "visual_fallback": "🔴", "options": ["Energized/Deep", "Overwhelmed/Anxious", "Warm/Safe", "Angry/Hostile"]}', 4),
((SELECT id FROM t), '{"text": "How often have you felt that things were going your way?", "options": ["Never", "Almost Never", "Sometimes", "Fairly Often", "Very Often"]}', 5);

-- >> Rorschach (3 items)
WITH t AS (SELECT id FROM tests WHERE slug = 'rorschach_projection')
INSERT INTO questions (test_id, content, order_index) VALUES
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&h=600&fit=crop&q=80&sat=-100", "question": "What do you see in this shape?", "options": ["A Mask / Face", "Two Animals", "A Butterfly", "Nothing specific"]}', 1),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&h=600&fit=crop&q=80&sat=-100", "question": "Does this look more like...", "options": ["Fighting / Conflict", "Dancing / Celebration", "Reflection / Water", "Explosion"]}', 2),
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=600&h=600&fit=crop&q=80&sat=-100", "question": "This image gives you a feeling of:", "options": ["Heaviness / Burden", "Freedom / Flight", "Fear / Darkness", "Curiosity"]}', 3);

-- >> Thematic Interpretation (1 item)
WITH t AS (SELECT id FROM tests WHERE slug = 'thematic_interpretation')
INSERT INTO questions (test_id, content, order_index) VALUES
((SELECT id FROM t), '{"image": "https://images.unsplash.com/photo-1518098268026-4e1878517fac?w=800&q=80", "question": "What is happening in this picture?", "options": [{"id": "achievement", "text": "They are planning a great journey ahead.", "trait": "Hope/Achievement"}, {"id": "loss", "text": "They are mourning something they lost.", "trait": "Grief/Reflection"}, {"id": "peace", "text": "They are enjoying a moment of pure silence.", "trait": "Peace/Solitude"}]}', 1);
