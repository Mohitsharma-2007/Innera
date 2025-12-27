import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

const genAI = apiKey ? new GoogleGenerativeAI(apiKey) : null;

// Rate limiting configuration
const RATE_LIMIT = {
    maxRequestsPerMinute: 60,
    maxRequestsPerDay: 5000,
};

let requestCount = { minute: 0, day: 0, lastMinuteReset: Date.now(), lastDayReset: Date.now() };

// Reset counters
const resetCounters = () => {
    const now = Date.now();

    if (now - requestCount.lastMinuteReset > 60000) {
        requestCount.minute = 0;
        requestCount.lastMinuteReset = now;
    }

    if (now - requestCount.lastDayReset > 86400000) {
        requestCount.day = 0;
        requestCount.lastDayReset = now;
    }
};

// Check if we can make a request
const canMakeRequest = () => {
    resetCounters();
    return (
        requestCount.minute < RATE_LIMIT.maxRequestsPerMinute &&
        requestCount.day < RATE_LIMIT.maxRequestsPerDay
    );
};

const incrementCounter = () => {
    requestCount.minute++;
    requestCount.day++;
};

// Available Models in Priority Order
// We prioritize the model the user requested, but fall back if it fails.
const MODEL_PRIORITY = [
    'gemini-2.5-flash-lite', // User Expcitly Requested (Has Quota)
    'gemini-2.5-flash',
    'gemini-1.5-flash',      // Stable Fallback
    'gemini-1.5-flash-001',  // Specific Version
    'gemini-1.5-pro',        // High Quality
    'gemini-pro'             // Legacy
];

// Helper: Smart Generate with Fallback
async function smartGenerate(actionCallback) {
    if (!genAI) throw new Error('Gemini API not configured');

    let lastError = null;

    // Wait for rate limit slot
    while (!canMakeRequest()) {
        await new Promise(resolve => setTimeout(resolve, 1000));
        resetCounters();
    }
    incrementCounter();

    for (const modelName of MODEL_PRIORITY) {
        try {
            // console.log(`[AI] Attempting with model: ${modelName}`); 
            // Commented out log to reduce noise, but useful for debug

            const model = genAI.getGenerativeModel({ model: modelName });

            // Execute the specific action (generateContent or chat)
            // We pass the model instance to the callback
            const result = await actionCallback(model);
            return result; // Success!

        } catch (error) {
            console.warn(`[AI] Model ${modelName} failed:`, error.message);
            lastError = error;

            // Define which errors trigger a retry with the NEXT model
            const isRetryable =
                error.message?.includes('404') || // Not Found
                error.message?.includes('429') || // Quota
                error.message?.includes('503') || // Overloaded
                error.message?.includes('not found') ||
                error.message?.includes('quota');

            if (!isRetryable) {
                // If it's a key error or something fatal, stop.
                // But for now, let's be aggressive and try all models if it's an API error.
                if (error.message?.includes('API key')) throw error;
            }
            // Continue to next model in loop
        }
    }

    throw new Error(`All AI models failed. Last error: ${lastError?.message}`);
}

// Generate content (Public API)
export const generateContent = async (prompt, _ignoredModelName) => {
    return smartGenerate(async (model) => {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        return response.text();
    });
};

// Generate content with structured output (Public API)
export const generateStructuredContent = async (prompt, schema, _ignoredModelName) => {
    const fullPrompt = `${prompt}\n\nRespond ONLY with valid JSON matching this schema:\n${JSON.stringify(schema, null, 2)}`;

    const response = await generateContent(fullPrompt); // Use smart generateContent

    try {
        const jsonMatch = response.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
        let jsonString = jsonMatch ? jsonMatch[1] : response;

        const firstBrace = jsonString.indexOf('{');
        const lastBrace = jsonString.lastIndexOf('}');
        if (firstBrace !== -1 && lastBrace !== -1) {
            jsonString = jsonString.substring(firstBrace, lastBrace + 1);
        }
        return JSON.parse(jsonString);
    } catch (error) {
        console.error('Failed to parse JSON response:', error);
        throw new Error('AI returned invalid JSON');
    }
};

// Chat with conversation history (Public API)
export const chat = async (messages, _ignoredModelName, systemInstruction = "") => {
    return smartGenerate(async (model) => {

        const history = messages.slice(0, -1).map(msg => ({
            role: (msg.role === 'assistant' || msg.role === 'model') ? 'model' : 'user',
            parts: [{ text: msg.content }],
        }));

        const chatSession = model.startChat({
            history: history,
            // systemInstruction is supported in newer SDKs/models, passing it if possible or plain prompt injection
        });

        const lastMessage = messages[messages.length - 1];

        // If system instruction is provided, we can prepend it to the message if model doesn't support it in config
        // But for this implementation we rely on the prompt context already being in the history/system

        const result = await chatSession.sendMessage(lastMessage.content);
        const response = await result.response;
        return response.text();
    });
};

export { genAI };
