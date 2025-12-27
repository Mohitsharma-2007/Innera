import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Consent({ onNext, onBack }) {
    const [agreed, setAgreed] = useState(false);

    return (
        <div className="relative w-full max-w-4xl mx-auto overflow-hidden rounded-3xl shadow-2xl h-[85vh] flex flex-col md:flex-row bg-white/90 backdrop-blur-xl border border-white/40">

            {/* Left Side - Content */}
            <div className="w-full md:w-3/5 p-8 md:p-10 flex flex-col relative overflow-y-auto custom-scrollbar">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <button onClick={onBack} className="text-brown-500 hover:text-brown-700 font-medium mb-4 flex items-center gap-1 transition-colors">
                        ← Back
                    </button>
                    <h2 className="text-3xl font-display font-bold text-brown-900 mb-2">
                        Privacy & Consent
                    </h2>
                    <p className="text-brown-600 text-sm mb-6">
                        Transparancy is our core value. Here is how we handle your data.
                    </p>
                </motion.div>

                <div className="space-y-4 mb-8">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="p-4 bg-sage-50 rounded-xl border border-sage-100"
                    >
                        <h3 className="font-bold text-olive-900 text-sm mb-1 flex items-center gap-2">
                            <span>📊</span> What We Collect
                        </h3>
                        <p className="text-xs text-olive-800 leading-relaxed">
                            Responses to assessments, chat logs, and mood patterns to personalize your experience.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="p-4 bg-blue-50 rounded-xl border border-blue-100"
                    >
                        <h3 className="font-bold text-blue-900 text-sm mb-1 flex items-center gap-2">
                            <span>🔒</span> Data Protection
                        </h3>
                        <p className="text-xs text-blue-800 leading-relaxed">
                            End-to-end encryption. Your data is yours. We never sell it to third parties.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="p-4 bg-orange-50 rounded-xl border border-orange-100"
                    >
                        <h3 className="font-bold text-orange-900 text-sm mb-1 flex items-center gap-2">
                            <span>🎯</span> Purpose
                        </h3>
                        <p className="text-xs text-orange-800 leading-relaxed">
                            Solely to generate your psychological profile and provide relevant AI support.
                        </p>
                    </motion.div>
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100">
                    <label className="flex items-start gap-3 cursor-pointer group">
                        <div className="relative flex-shrink-0 mt-1">
                            <input
                                type="checkbox"
                                checked={agreed}
                                onChange={(e) => setAgreed(e.target.checked)}
                                className="peer sr-only"
                            />
                            <div className="w-5 h-5 border-2 border-brown-400 rounded transition-colors peer-checked:bg-brown-600 peer-checked:border-brown-600"></div>
                            <svg className="absolute top-0.5 left-0.5 w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                        <span className="text-xs text-brown-700 leading-snug group-hover:text-brown-900 transition-colors">
                            I consent to the collection and use of my data. I understand I can withdraw consent in settings.
                        </span>
                    </label>

                    <button
                        onClick={onNext}
                        disabled={!agreed}
                        className={`w-full mt-6 py-3 rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2
                            ${agreed
                                ? 'bg-brown-900 text-white hover:bg-brown-800 hover:shadow-xl transform hover:-translate-y-0.5'
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            }`}
                    >
                        Continue
                    </button>
                </div>
            </div>

            {/* Right Side - Image */}
            <div className="relative w-full md:w-2/5 hidden md:block h-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-l from-brown-900/40 to-transparent z-10" />
                <img
                    src="https://images.unsplash.com/photo-1555532538-dcdbd01d373d?q=80&w=1000&auto=format&fit=crop"
                    alt="Privacy Journal"
                    className="w-full h-full object-cover"
                />
                <div className="absolute bottom-8 right-8 z-20 text-white text-right max-w-xs">
                    <p className="font-display font-bold text-2xl mb-1">Your Sacred Space</p>
                    <p className="text-white/80 text-xs">A secure environment for your thoughts.</p>
                </div>
            </div>
        </div>
    );
}
