import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { generateContent } from '../../config/gemini';
import { supabase } from '../../config/supabase';
import { useAuthStore } from '../../store/authStore';

export default function DynamicExplorationTest({ onComplete, results }) {
    const { user } = useAuthStore();
    const [loading, setLoading] = useState(true);
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const generateQuestion = async () => {
            try {
                // Use previous results to contextually generate a question
                // Simple summary of previous results for context
                const context = JSON.stringify(results).substring(0, 1000); // Limit context size

                const prompt = `
                    You are a compassionate psychological AI. 
                    Based on these raw assessment signals: ${context}
                    
                    Generate ONE deep, reflective, open-ended question to ask the user.
                    The question should probe deeper into their potential emotional state or personality.
                    Keep it under 20 words. Be gentle but direct.
                    Do NOT include quotes. Just the question text.
                `;

                const generatedQ = await generateContent(prompt, 'gemini-2.5-flash');
                setQuestion(generatedQ.trim());
                setLoading(false);
            } catch (err) {
                console.error("Failed to generate dynamic question:", err);
                setQuestion("If you could change one thing about how you handle stress, what would it be?"); // Fallback
                setLoading(false);
            }
        };

        generateQuestion();
    }, []); // Run once on mount

    const handleSubmit = async () => {
        if (!answer.trim()) return;
        setSubmitting(true);

        try {
            // Save to Supabase (Dynamic Assessment Table)
            if (user) {
                await supabase.from('dynamic_assessment_responses').insert({
                    user_id: user.id,
                    question_text: question,
                    user_answer: answer
                });
            }

            // Also pass to parent to include in final analysis context
            onComplete({ dynamic_question: question, dynamic_answer: answer });
        } catch (err) {
            console.error("Failed to save dynamic response:", err);
            onComplete({ dynamic_question: question, dynamic_answer: answer }); // Proceed anyway
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6 w-full max-w-2xl mx-auto">
            <AnimatePresence mode='wait'>
                {loading ? (
                    <motion.div
                        key="loading"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-4"
                    >
                        <div className="w-12 h-12 border-4 border-white/20 border-t-purple-500 rounded-full animate-spin"></div>
                        <p className="text-white/60 font-light animate-pulse">Consulting AI for your personalized question...</p>
                    </motion.div>
                ) : (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="w-full"
                    >
                        <h2 className="text-3xl font-light text-white mb-8 leading-relaxed">
                            "{question}"
                        </h2>

                        <div className="relative group">
                            <textarea
                                value={answer}
                                onChange={(e) => setAnswer(e.target.value)}
                                placeholder="Type your reflection here..."
                                className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-4 text-white placeholder-white/30 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all resize-none"
                            />
                            <div className="absolute bottom-3 right-3 text-xs text-white/20">
                                AI Powered
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={handleSubmit}
                            disabled={!answer.trim() || submitting}
                            className="mt-8 px-8 py-3 bg-gradient-to-r from-purple-500/80 to-blue-600/80 hover:from-purple-500 hover:to-blue-600 text-white rounded-full font-medium transition-all shadow-lg hover:shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed backdrop-blur-sm"
                        >
                            {submitting ? 'Saving...' : 'Continue'}
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
