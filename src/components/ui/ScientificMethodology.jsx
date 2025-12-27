import { motion } from 'framer-motion';
import { Brain, Shield, Sparkles, Eye, Fingerprint, Activity, Lock } from 'lucide-react';

export default function ScientificMethodology() {
    const flowSteps = [
        { label: "User Onboarding", icon: <Fingerprint size={24} /> },
        { label: "Image-Based Tests", icon: <Eye size={24} /> },
        { label: "Behavioral Analysis", icon: <Activity size={24} /> },
        { label: "Pattern Recognition", icon: <Brain size={24} /> },
        { label: "Inner Profile", icon: <Sparkles size={24} /> }
    ];

    return (
        <section className="py-24 bg-black text-white relative overflow-hidden border-t border-white/5">
            <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

                {/* Header */}
                <div className="text-center mb-20 max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-medium text-purple-300 mb-6"
                    >
                        Our Methodology
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-bold tracking-tight mb-6"
                    >
                        How Innera Works
                    </motion.h2>
                    <p className="text-xl text-gray-400 font-light leading-relaxed">
                        We move beyond simple questions. Innera captures how you <em>perceive</em> the world to understand how you <em>think</em> and <em>feel</em>.
                    </p>
                </div>

                {/* 1. High-Level Flow Visualization */}
                <div className="mb-24">
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 relative">
                        {/* Connector Line (Desktop) */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-purple-900/50 to-transparent -z-10 -translate-y-1/2 transform" />

                        {flowSteps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="flex flex-col items-center text-center bg-white/[0.03] p-6 rounded-2xl border border-white/10 shadow-sm z-10 backdrop-blur-sm"
                            >
                                <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center text-white mb-4 shadow-inner border border-white/5">
                                    {step.icon}
                                </div>
                                <h3 className="font-semibold text-sm md:text-base text-gray-200">{step.label}</h3>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* 2. Why Image-Based + AI */}
                <div className="grid md:grid-cols-2 gap-16 items-center mb-24">
                    <div className="bg-gradient-to-br from-gray-900 to-black border border-white/10 p-10 rounded-[2.5rem] relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Eye size={160} className="text-white" />
                        </div>
                        <h3 className="text-3xl font-bold mb-6">Why Visual Tests?</h3>
                        <p className="text-gray-400 mb-8 leading-relaxed">
                            Traditional apps rely only on what users say. Innera also captures how users <strong>perceive</strong>.
                        </p>
                        <ul className="space-y-4">
                            {[
                                "Reduced self-report bias",
                                "Higher user engagement",
                                "Subconscious pattern detection",
                                "Cross-cultural usability"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-300">
                                    <span className="w-6 h-6 rounded-full bg-purple-500/20 text-purple-300 flex items-center justify-center text-xs">✓</span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-3xl font-bold mb-6">Ethical Artificial Intelligence</h3>
                        <p className="text-gray-400 mb-6 leading-relaxed">
                            We use Gemini AI to identify patterns, cluster behaviors, and interpret trends—not to diagnose. Our system is designed to be a mirror, not a doctor.
                        </p>

                        <div className="space-y-6">
                            <div className="flex gap-4 p-4 bg-green-900/10 rounded-xl border border-green-500/20">
                                <div className="bg-green-500/20 p-2 rounded-lg h-fit text-green-400"><Shield size={20} /></div>
                                <div>
                                    <h4 className="font-bold text-white text-sm mb-1">What AI Does</h4>
                                    <p className="text-sm text-gray-400">Identifies patterns, interprets trends, adapts content, and encourages reflection.</p>
                                </div>
                            </div>
                            <div className="flex gap-4 p-4 bg-red-900/10 rounded-xl border border-red-500/20">
                                <div className="bg-red-500/20 p-2 rounded-lg h-fit text-red-400"><Lock size={20} /></div>
                                <div>
                                    <h4 className="font-bold text-white text-sm mb-1">What AI Does NOT Do</h4>
                                    <p className="text-sm text-gray-400">Diagnose disorders, predict mental illness, or retain biometric face data.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
