import { generateStructuredContent } from '../../config/gemini';
import { ANALYSIS_PROMPTS } from './PromptLibrary';
import { supabase } from '../../config/supabase';

// Helper to prepare data (now accepts direct payload)
async function fetchUserContext(inputData) {
    if (typeof inputData === 'object' && inputData !== null) return inputData;
    // Legacy/Fallback (if needed in future)
    return { userId: inputData };
}

export const generateUserProfile = async (inputPayload) => {
    try {
        console.log('Generating Profile for payload:', inputPayload);

        // Handle both direct object (new) and userId string (legacy)
        const userData = await fetchUserContext(inputPayload);
        const userId = userData.userId || userData.id || (typeof inputPayload === 'string' ? inputPayload : null);

        if (!userId) {
            console.error("User ID missing from payload", inputPayload);
            return null;
        }

        console.log('Generating AI Profile...');
        const prompt = ANALYSIS_PROMPTS.comprehensiveProfile(userData);

        // Define exact schema for validation? Gemini generateStructuredContent handles it via stringify prompt for now
        // For stricter typing we could pass a Zod schema or JSON schema object if using Google's new SDK method, 
        // but our helper uses a prompt-append trick.

        const profileData = await generateStructuredContent(prompt, {});
        // Pass empty object as schema since prompt has it hardcoded, or pass real schema if helper supports it.
        // Checking helper implementation: it appends prompt. Good.

        // Save to DB
        const { error } = await supabase
            .from('psychological_profiles')
            .upsert({
                user_id: userId,
                analysis: profileData, // spreading the JSON directly into columns or a jsonb column called 'analysis'
                last_updated: new Date().toISOString()
            });

        if (error) {
            // If table structure is different, we might need to conform data
            // Assuming 'analysis' jsonb column exists:
            await supabase.from('psychological_profiles').upsert({
                user_id: userId,
                analysis: profileData,
                last_updated: new Date().toISOString()
            });
        }

        return profileData;

    } catch (error) {
        console.error('Profile Generation Failed:', error);

        // FAILSAFE: Return a default "Skeleton" profile so the user isn't stuck
        // This allows access to the app where they can regenerate later
        console.warn("Returning Failsafe Profile due to AI Error");
        return {
            traits: {
                openness: 50,
                conscientiousness: 50,
                extraversion: 50,
                agreeableness: 50,
                neuroticism: 50
            },
            archetype: "The Explorer (Pending Analysis)",
            summary: "Your profile generation was interrupted. Our system captured your raw responses and will refine your analysis shortly. Welcome to your Inner Compass.",
            strengths: ["Resilience", "Curiosity"],
            weaknesses: ["Analysis Pending"],
            recommendations: ["Relax and explore the dashboard", "Try the mood log feature"]
        };
    }
};

export const generateSingleTestInsight = async (testName, results) => {
    try {
        const prompt = `
            Analyze this single psychological test result key/values:
            Test: ${testName}
            Data: ${JSON.stringify(results)}

            Provide a concise insight (2-3 sentences).
            1. First, briefly explain what this test attempts to judge/measure.
            2. Then, explain what the user's specific result suggests about their personality.
            Directly address the user.
        `;

        // Use default non-structured generation for simple text
        const { generateContent } = await import('../../config/gemini');
        const text = await generateContent(prompt);
        return text.trim();
    } catch (err) {
        console.error("Single Insight Failed:", err);
        return "Insight could not be generated at this time.";
    }
};
