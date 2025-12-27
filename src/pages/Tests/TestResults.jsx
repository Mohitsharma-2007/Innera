import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useLocation, Link } from 'react-router-dom';
import { generateSingleTestInsight } from '../../services/ai/GeminiAnalyzer';

export default function TestResults() {
    const location = useLocation();
    const { testId, results } = location.state || {};
    const [insight, setInsight] = useState(null);
    const [loading, setLoading] = useState(!!results);

    useEffect(() => {
        const fetchInsight = async () => {
            if (results) {
                const text = await generateSingleTestInsight(testId, results);
                setInsight(text);
                setLoading(false);
            }
        };
        fetchInsight();
    }, [testId, results]);

    return (
        <div className="min-h-screen bg-neutral-900 flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-black/40 backdrop-blur-md border border-white/10 rounded-[2rem] max-w-lg w-full text-center py-12 px-8 shadow-2xl"
            >
                <div className="text-6xl mb-6 animate-bounce">✨</div>
                <h1 className="text-3xl font-display font-bold text-white mb-4">
                    Assessment Completed
                </h1>

                {loading ? (
                    <div className="my-8">
                        <div className="w-8 h-8 border-2 border-white/20 border-t-purple-500 rounded-full animate-spin mx-auto mb-4" />
                        <p className="text-gray-400 animate-pulse">Analyzing your response...</p>
                    </div>
                ) : insight ? (
                    <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8 text-left">
                        <h3 className="text-purple-400 text-xs font-bold uppercase tracking-wider mb-2">AI Insight</h3>
                        <p className="text-gray-200 leading-relaxed font-light">
                            "{insight}"
                        </p>
                    </div>
                ) : (
                    <p className="text-gray-400 mb-8">
                        Your responses have been saved. Complete all tests for a full profile.
                    </p>
                )}

                <div className="flex flex-col gap-3">
                    <Link to="/tests/visual" className="px-6 py-3 bg-white text-black rounded-full font-bold hover:bg-gray-200 transition-colors">
                        Explore More Tests
                    </Link>
                    <Link to="/dashboard" className="px-6 py-3 border border-white/20 text-white rounded-full hover:bg-white/10 transition-colors">
                        Return to Dashboard
                    </Link>
                </div>
            </motion.div>
        </div>
    );
}
