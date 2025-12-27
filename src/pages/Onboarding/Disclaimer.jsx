import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Disclaimer({ onNext, onBack }) {
    const [understood, setUnderstood] = useState(false);

    return (
        <div className="relative w-full max-w-5xl mx-auto overflow-hidden rounded-3xl shadow-2xl h-[85vh] flex flex-col md:flex-row bg-white/90 backdrop-blur-xl border border-white/40">

            {/* Left Side - Content */}
            <div className="w-full md:w-3/5 p-8 md:p-10 flex flex-col relative overflow-y-auto custom-scrollbar">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                >
                    <button onClick={onBack} className="text-brown-500 hover:text-brown-700 font-medium mb-4 flex items-center gap-1 transition-colors">
                        ← Back
                    </button>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-3xl">⚠️</span>
                        <h2 className="text-2xl font-display font-bold text-brown-900">
                            Safety First
                        </h2>
                    </div>
                </motion.div>

                <div className="space-y-4 mb-6">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="p-4 bg-red-50 rounded-xl border border-red-100"
                    >
                        <h3 className="font-bold text-red-900 text-sm mb-1">
                            ❌ Not a Medical Service
                        </h3>
                        <ul className="text-xs text-red-800 space-y-1 ml-4 list-disc">
                            <li>Innera provides emotional support and coaching.</li>
                            <li>We do <strong>not</strong> provide medical diagnosis or treatment.</li>
                            <li>AI responses are generated and may occasionally be inaccurate.</li>
                        </ul>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="p-4 bg-olive-50 rounded-xl border border-olive-100"
                    >
                        <h3 className="font-bold text-olive-900 text-sm mb-1">
                            ✅ Our Role
                        </h3>
                        <p className="text-xs text-olive-800">
                            We are here to help you understand your mind, learn coping strategies, and track your emotional health journey.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="p-4 bg-brown-50 rounded-xl border border-brown-100"
                    >
                        <h3 className="font-bold text-brown-900 text-sm mb-2">
                            🆘 Emergency Resources
                        </h3>
                        <div className="grid grid-cols-2 gap-2 text-xs text-brown-800">
                            <div>
                                <strong className="block text-brown-900">India</strong>
                                <span>NIMHANS: 080-46110007</span><br />
                                <span>AASRA: 91-22-27546669</span>
                            </div>
                            <div>
                                <strong className="block text-brown-900">International</strong>
                                <span>US Suicide Lifeline: 988</span><br />
                                <span>UK Samaritans: 116 123</span>
                            </div>
                        </div>
                    </motion.div>
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100">
                    <label className="flex items-start gap-3 cursor-pointer group">
                        <div className="relative flex-shrink-0 mt-1">
                            <input
                                type="checkbox"
                                checked={understood}
                                onChange={(e) => setUnderstood(e.target.checked)}
                                className="peer sr-only"
                            />
                            <div className="w-5 h-5 border-2 border-brown-400 rounded transition-colors peer-checked:bg-brown-600 peer-checked:border-brown-600"></div>
                            <svg className="absolute top-0.5 left-0.5 w-4 h-4 text-white opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                <polyline points="20 6 9 17 4 12"></polyline>
                            </svg>
                        </div>
                        <span className="text-xs text-brown-700 leading-snug group-hover:text-brown-900 transition-colors font-medium">
                            I understand that Innera is not a replacement for professional care. If I am in crisis, I will seek immediate professional help.
                        </span>
                    </label>

                    <button
                        onClick={onNext}
                        disabled={!understood}
                        className={`w-full mt-6 py-3 rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2
                            ${understood
                                ? 'bg-olive-700 text-white hover:bg-olive-800 hover:shadow-xl transform hover:-translate-y-0.5'
                                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                            }`}
                    >
                        Start Your Journey
                    </button>
                </div>
            </div>

            {/* Right Side - Image */}
            <div className="relative w-full md:w-2/5 hidden md:block h-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-l from-brown-900/40 to-transparent z-10" />
                <img
                    src="https://images.unsplash.com/photo-1454593469085-79730d1e3d31?q=80&w=1000&auto=format&fit=crop"
                    alt="Lighthouse Guidance"
                    className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute bottom-8 right-8 z-20 text-white text-right max-w-xs">
                    <p className="font-display font-bold text-2xl mb-1">Guiding Light</p>
                    <p className="text-white/80 text-xs">We're here to support you, every step of the way.</p>
                </div>
            </div>
        </div>
    );
}
