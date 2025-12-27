export const ANALYSIS_PROMPTS = {
  personality: (bigFiveScores) => `
    Analyze the following Big Five personality scores (range 1-5):
    ${JSON.stringify(bigFiveScores)}
    
    Generate a psychological profile including:
    1. Dominant traits and what they mean for the user's daily life.
    2. Potential strengths (e.g., high conscientiousness = reliability).
    3. Potential challenges (e.g., high neuroticism = stress sensitivity).
    4. A 'Spirit Animal' metaphor that fits this personality.
  `,

  mood: (recentMoods, dassScores) => `
    Analyze the recent mood log and DASS-21 anxiety/stress scores:
    Moods: ${JSON.stringify(recentMoods)}
    DASS-21: ${JSON.stringify(dassScores)}

    Determine:
    1. Current emotional baseline (Stable, Volatile, Depressive, Anxious).
    2. Primary stress triggers inferred from the data.
    3. A "Resilience Score" (0-100) based on stability.
  `,

  comprehensiveProfile: (userData) => `
    You are an expert clinical psychologist AI named Innera. 
    Analyze the complete user dataset to build a "Psychological DNA" profile.

    User Data:
    User Data:
    - Big Five Scores (Visual): ${JSON.stringify(userData.bigFive || {})}
    - Mind in the Eyes (Empathy): ${JSON.stringify(userData.mindInEyes || {})}
    - Facial Emotion Recognition: ${JSON.stringify(userData.facialEmotion || {})}
    - Visual Ambiguity (Cognitive Flexibility): ${JSON.stringify(userData.visualAmbiguity || {})}
    - First Click Bias (Impulse): ${JSON.stringify(userData.firstClick || {})}
    - Perceived Stress: ${JSON.stringify(userData.stress || {})}
    - PANAS Mood: ${JSON.stringify(userData.mood || {})}
    - Rorschach (Projective): ${JSON.stringify(userData.rorschach || {})}
    - Thematic Interpretation: ${JSON.stringify(userData.thematic || {})}

    Output strictly valid JSON with this schema:
    {
      "summary": "2-sentence executive summary of their mental state.",
      "dominant_archetype": "The label (e.g. The Architect, The Empathetic Healer)",
      "traits": {
        "openness": { "score": 0-100, "label": "High/Med/Low", "desc": "short description" },
        "conscientiousness": { "score": 0-100, "label": "High/Med/Low", "desc": "short description" },
        "extraversion": { "score": 0-100, "label": "High/Med/Low", "desc": "short description" },
        "agreeableness": { "score": 0-100, "label": "High/Med/Low", "desc": "short description" },
        "neuroticism": { "score": 0-100, "label": "High/Med/Low", "desc": "short description" }
      },
      "emotional_health": {
        "current_state": "Calm/Anxious/Burned Out/etc",
        "stability_score": 0-100,
        "stress_level": "Low/Moderate/High/Critical",
        "primary_need": "Rest/Social Connection/Structure/Validation"
      },
      "insights": [
        "Insight 1 (based on data)",
        "Insight 2 (based on data)",
        "Insight 3 (based on data)"
      ],
      "recommended_bot_id": "anger|anxiety|relationships|confidence|general"
    }
  `
};
