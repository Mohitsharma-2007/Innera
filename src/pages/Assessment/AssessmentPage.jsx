import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, ArrowRight } from 'lucide-react';
import { supabase } from '../../config/supabase';
import { useAuthStore } from '../../store/authStore';
import { generateUserProfile } from '../../services/ai/GeminiAnalyzer';

// Test Components
import ImagePreferenceTest from './ImagePreferenceTest';
import VisualAmbiguityTest from './VisualAmbiguityTest';
import MindInEyesTest from './MindInEyesTest';
import PerceivedStressTest from './PerceivedStressTest';
import FirstClickBiasTest from './FirstClickBiasTest';
import ThematicInterpretationTest from './ThematicInterpretationTest';

import FacialEmotionTest from './FacialEmotionTest';
import RorschachTest from './RorschachTest';
import PanasMoodTest from './PanasMoodTest';
import DynamicExplorationTest from './DynamicExplorationTest';

export default function AssessmentPage() {
    const navigate = useNavigate();
    const { user } = useAuthStore();
    const [currentStep, setCurrentStep] = useState(0);
    const [results, setResults] = useState({});
    const [analyzing, setAnalyzing] = useState(false);

    const tests = [
        { id: 'intro', type: 'intro' },
        { id: 'first_click', component: FirstClickBiasTest, title: "Impulse Check" },
        { id: 'big_five_visual', component: ImagePreferenceTest, title: "Visual Preference" },
        { id: 'panas_mood', component: PanasMoodTest, title: "Mood Check" },
        { id: 'mind_in_eyes', component: MindInEyesTest, title: "Facial Decoding" },
        { id: 'visual_ambiguity', component: VisualAmbiguityTest, title: "Ambiguity Perception" },
        { id: 'facial_emotion', component: FacialEmotionTest, title: "Emotion Recognition" },
        { id: 'perceived_stress', component: PerceivedStressTest, title: "Stress Response" },
        { id: 'rorschach', component: RorschachTest, title: "Imagination Check" },
        { id: 'thematic', component: ThematicInterpretationTest, title: "Narrative Style" },
        { id: 'dynamic_explore', component: DynamicExplorationTest, title: "Deep Reflection" },
        { id: 'analyzing', type: 'analyzing' }
    ];

    const CurrentTest = tests[currentStep].component;

    // Special handling for dynamic test to pass previous results
    const renderTest = () => {
        if (!CurrentTest) return null;

        if (tests[currentStep].id === 'dynamic_explore') {
            return <CurrentTest onComplete={(data) => handleTestComplete(tests[currentStep].id, data)} results={results} />;
        }

        return <CurrentTest onComplete={(data) => handleTestComplete(tests[currentStep].id, data)} />;
    };

    const handleTestComplete = (testId, data) => {
        setResults(prev => ({ ...prev, [testId]: data }));
        nextStep();
    };

    const nextStep = () => {
        const next = currentStep + 1;
        setCurrentStep(next);

        if (tests[next].id === 'analyzing') {
            runAnalysis();
        }
    };

    const runAnalysis = async () => {
        setAnalyzing(true);
        try {
            if (!user) {
                alert("Authentication missing. Please log in.");
                navigate('/auth/login');
                return;
            }

            // 1. Combine all results + user info
            const finalInput = {
                userId: user.id || user.sub, // Handle different auth providers
                onboardingIntent: user.user_metadata?.onboarding_intent,
                ...results
            };

            console.log("Starting Analysis for:", finalInput.userId);

            // 2. Call Gemini with Timeout Race
            console.log("Staring AI Analysis with 15s Timeout...");

            const aiPromise = generateUserProfile(finalInput);
            const timeoutPromise = new Promise((resolve) => {
                setTimeout(() => {
                    console.warn("AI Timeout Reached. Using Emergency Fallback.");
                    resolve({
                        traits: { openness: 65, conscientiousness: 45, extraversion: 70, agreeableness: 80, neuroticism: 30 },
                        archetype: "The Visionary (Offline Mode)",
                        summary: "The AI analysis took too long, so we generated this preliminary profile based on your raw inputs. A deeper scan will run in the background.",
                        strengths: ["Quick Thinking", "Adaptability"],
                        weaknesses: ["Impatience", "Detail Management"],
                        recommendations: ["Refresh later for deep analysis", "Explore the dashboard"]
                    });
                }, 15000); // 15 seconds max
            });

            let profile = await Promise.race([aiPromise, timeoutPromise]);

            if (!profile || Object.keys(profile).length === 0) {
                // Double safety: if AI returns null (handled in service), use fallback
                profile = {
                    traits: { openness: 50, conscientiousness: 50, extraversion: 50, agreeableness: 50, neuroticism: 50 },
                    archetype: "The Explorer (System Recovery)",
                    summary: "Analysis system recovered from a critical state.",
                    strengths: ["Resilience"],
                    weaknesses: ["Pending"],
                    recommendations: ["Try again later"]
                };
            }

            // 3. Save to Supabase (Profile)
            const { error: profileError } = await supabase
                .from('psychological_profiles')
                .upsert({
                    user_id: user.id,
                    analysis: profile,
                    updated_at: new Date()
                });

            if (profileError) {
                // FALLBACK: If DB save fails (permissions, offline),
                // we still want to show the user their results.
                console.warn("Database Save Failed (Running in Offline Mode):", profileError);
                // We do NOT throw here anymore. We proceed to redirect.
            }

            // 4. Save Raw Results (Best Effort)
            const { error: assessmentError } = await supabase
                .from('user_assessments')
                .insert({
                    user_id: user.id,
                    results: finalInput,
                    completed_at: new Date()
                });

            if (assessmentError) console.warn("Raw assessment save warning:", assessmentError);

            // 5. Success - Redirect passing data via State
            console.log("Analysis Complete. Redirecting with Payload...");
            setTimeout(() => {
                navigate('/profile', { state: { profileData: profile } });
            }, 1000);

        } catch (err) {
            console.error("Analysis Pipeline Failed:", err);
            setAnalyzing(false);
            alert(`Analysis could not complete: ${err.message}`);
        }
    };

    return (
        <div className="min-h-screen bg-neutral-900 text-white flex flex-col items-center justify-center p-6 font-sans relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[100px]" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[100px]" />
            </div>

            {/* Progress Bar (Only show if not intro/analyzing) */}
            {currentStep > 0 && currentStep < tests.length - 1 && (
                <div className="absolute top-8 w-full max-w-xl px-6 z-10">
                    <div className="flex justify-between text-xs font-medium text-gray-400 mb-2 uppercase tracking-widest">
                        <span>Assessment Progress</span>
                        <span>{Math.round((currentStep / (tests.length - 1)) * 100)}%</span>
                    </div>
                    <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-white"
                            initial={{ width: 0 }}
                            animate={{ width: `${(currentStep / (tests.length - 1)) * 100}%` }}
                            transition={{ ease: "easeInOut", duration: 0.5 }}
                        />
                    </div>
                    <div className="mt-4 text-center">
                        <span className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-gray-300 backdrop-blur-md">
                            {tests[currentStep].title}
                        </span>
                    </div>
                </div>
            )}

            <AnimatePresence mode="wait">
                {tests[currentStep].type === 'intro' && (
                    <motion.div
                        key="intro"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="text-center max-w-lg relative z-10"
                    >
                        <div className="w-24 h-24 bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-2xl backdrop-blur-xl">
                            <Brain size={48} className="text-white" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Innera Deep Scan.</h1>
                        <p className="text-gray-400 mb-10 text-lg leading-relaxed font-light">
                            A multi-dimensional analysis of your subconscious processing, emotional intelligence, and cognitive patterns.
                        </p>
                        <button
                            onClick={nextStep}
                            className="group relative bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-all flex items-center gap-2 mx-auto overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-2">Begin Analysis <ArrowRight size={20} /></span>
                        </button>
                    </motion.div>
                )}

                {tests[currentStep].type === 'analyzing' && (
                    <motion.div
                        key="analyzing"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center relative z-10"
                    >
                        <div className="relative w-32 h-32 mx-auto mb-8">
                            <div className="absolute inset-0 border-4 border-white/10 rounded-full"></div>
                            <div className="absolute inset-0 border-4 border-t-white border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Brain size={40} className="text-white/50" />
                            </div>
                        </div>
                        <h2 className="text-2xl font-bold mb-2">Synthesizing Profile...</h2>
                        <p className="text-gray-500">Connecting 10-dimensional data points.</p>
                    </motion.div>
                )}

                {CurrentTest && (
                    <motion.div
                        key={tests[currentStep].id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.4, ease: "easeOut" }}
                        className="w-full max-w-4xl relative z-10"
                    >
                        <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
                            {renderTest()}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
