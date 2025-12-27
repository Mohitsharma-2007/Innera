import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../config/supabase';
import { useAuthStore } from '../../store/authStore';
import { textTests } from '../../data/textTests';

export default function TextTestRunner() {
    const { testId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuthStore();

    const [test, setTest] = useState(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const foundTest = textTests.find(t => t.id === testId);
        if (foundTest) {
            setTest(foundTest);
        } else {
            navigate('/tests/text');
        }
    }, [testId, navigate]);

    const handleAnswer = (value) => {
        const currentQuestion = test.questions[currentQuestionIndex];
        setAnswers(prev => ({
            ...prev,
            [currentQuestion.id]: value
        }));

        // Move to next or submit
        if (currentQuestionIndex < test.questions.length - 1) {
            setTimeout(() => setCurrentQuestionIndex(prev => prev + 1), 300);
        } else {
            setTimeout(() => submitTest(), 300);
        }
    };

    const submitTest = async () => {
        setIsSubmitting(true);

        // Calculate Score (Simple summation for now, can be expanded for specific trait scoring)
        let scoreData = {};
        if (test.category === 'personality') {
            // Group by trait
            test.questions.forEach(q => {
                const val = answers[q.id] || 3; // default neutral if missing
                const points = q.reverse ? (test.scoringScale.max + 1 - val) : val;
                scoreData[q.trait] = (scoreData[q.trait] || 0) + points;
            });
        } else {
            // Flat score
            const total = Object.values(answers).reduce((a, b) => a + b, 0);
            scoreData = { total };
        }

        try {
            const { error } = await supabase
                .from('text_test_results')
                .insert({
                    user_id: user.id,
                    test_type: testId,
                    responses: answers,
                    scores: scoreData,
                    completed_at: new Date().toISOString()
                });

            if (error) throw error;

            navigate('/tests/results', { state: { testId, scores: scoreData } });

        } catch (err) {
            console.error('Error saving test results:', err);
            // Fallback or error shows
            setIsSubmitting(false);
        }
    };

    if (!test) return <div className="p-10 text-center">Loading assessment...</div>;

    const currentQuestion = test.questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex) / test.questions.length) * 100;

    return (
        <div className="min-h-screen py-10 px-6 max-w-3xl mx-auto">
            {/* Header */}
            <div className="mb-10 text-center">
                <h1 className="text-2xl font-display font-bold text-brown-900 mb-2">
                    {test.title}
                </h1>
                <div className="w-full bg-cream-300 h-2 rounded-full overflow-hidden">
                    <motion.div
                        className="bg-brown-500 h-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>
                <p className="text-sm text-brown-600 mt-2">
                    Question {currentQuestionIndex + 1} of {test.questions.length}
                </p>
            </div>

            {/* Question Card */}
            <AnimatePresence mode="wait">
                {!isSubmitting ? (
                    <motion.div
                        key={currentQuestion.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="card-premium py-12 px-8 text-center"
                    >
                        <h2 className="text-xl md:text-2xl font-medium text-brown-900 mb-10 leading-relaxed">
                            {currentQuestion.text}
                        </h2>

                        {/* Options */}
                        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
                            {test.scoringScale.labels.map((label, idx) => {
                                const value = idx + test.scoringScale.min;
                                return (
                                    <button
                                        key={value}
                                        onClick={() => handleAnswer(value)}
                                        className="p-4 rounded-xl border-2 border-cream-300 hover:border-brown-500 hover:bg-brown-50 transition-colors text-sm font-medium text-brown-800"
                                    >
                                        {label}
                                    </button>
                                );
                            })}
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-20"
                    >
                        <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-brown-500 mx-auto mb-4"></div>
                        <h2 className="text-xl text-brown-800">Saving your responses...</h2>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
