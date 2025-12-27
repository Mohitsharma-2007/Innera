import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Brain, Eye, Shield, Activity, Sparkles, Fingerprint } from 'lucide-react';
import NeuralNetworkHero from '../components/ui/NeuralNetworkHero';
import ScientificMethodology from '../components/ui/ScientificMethodology';
import TestShowcase from '../components/ui/TestShowcase';

export default function LandingPage() {
    return (
        <div className="bg-black min-h-screen selection:bg-purple-500/30">
            {/* Hero Section */}
            <NeuralNetworkHero
                title="Where emotions meet intelligence."
                description="Innera is your adaptive psychology companion. It listens, learns, and evolves with you—providing deep insights and support when you need it most."
                badgeText="Private Beta"
                badgeLabel="New"
                ctaButtons={[
                    { text: "Start Your Journey", href: "/auth/login", primary: true },
                    { text: "Learn More", href: "#features" }
                ]}
                microDetails={["Values Privacy", "Adaptive AI", "Clinical Depth"]}
            />

            {/* Scientific Methodology Section */}
            <ScientificMethodology />

            {/* Test Showcase Section */}
            <TestShowcase />

            {/* Features Grid */}
            <section id="features" className="relative py-32 px-6 md:px-12 max-w-7xl mx-auto">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-transparent via-white/20 to-transparent" />

                <div className="text-center mb-24">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-medium text-white/70 mb-6 backdrop-blur-sm"
                    >
                        THE INNERA DIFFERENCE
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-light text-white mb-6 tracking-tight"
                    >
                        Psychology, <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400 font-normal">Reimagined</span>.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-lg text-white/60 max-w-2xl mx-auto font-light leading-relaxed"
                    >
                        Most apps just track your mood. Innera helps you understand *why* you feel it, using a unique blend of visual testing and adaptive AI conversation.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: <Eye className="w-8 h-8" />,
                            title: "Visual Assessment",
                            desc: "Words can be hard. Our unique image-based tests bypass conscious filters to reveal your true emotional state."
                        },
                        {
                            icon: <Brain className="w-8 h-8" />,
                            title: "Adaptive Profiling",
                            desc: "An ever-evolving profile that learns your stress triggers, thinking styles, and emotional needs over time."
                        },
                        {
                            icon: <Shield className="w-8 h-8" />,
                            title: "Privacy First",
                            desc: "Your mind is a sanctuary. We use bank-grade encryption and allow anonymous usage without fear of data tracking."
                        }
                    ].map((feature, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 + 0.3 }}
                            className="group p-8 rounded-3xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-500"
                        >
                            <div className="text-purple-400 mb-6 group-hover:scale-110 transition-transform duration-500 bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/5">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-medium text-white mb-3">{feature.title}</h3>
                            <p className="text-white/60 font-light leading-relaxed">{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Methodology / How it Works */}
            <section className="py-32 px-6 md:px-12 bg-white/[0.02]">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
                    <div className="w-full md:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative aspect-square rounded-full overflow-hidden border border-white/10"
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-blue-500/20 animate-pulse-slow" />
                            {/* Placeholder for an app interface screenshot or abstract visual */}
                            <div className="absolute inset-0 flex items-center justify-center text-white/10">
                                <Fingerprint className="w-32 h-32 opacity-20" />
                            </div>
                        </motion.div>
                    </div>
                    <div className="w-full md:w-1/2 space-y-8">
                        <motion.h2
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-light text-white tracking-tight"
                        >
                            How it works
                        </motion.h2>

                        <div className="space-y-6">
                            {[
                                { icon: <Activity className="w-5 h-5" />, step: "01", title: "Set Your Intent", text: "Tell us what brings you here—stress, curiosity, or growth. We align the AI to your goal." },
                                { icon: <Eye className="w-5 h-5" />, step: "02", title: "Take a Visual Pulse", text: "Choose images that resonate with you. It takes 30 seconds and reveals hidden emotional patterns." },
                                { icon: <Sparkles className="w-5 h-5" />, step: "03", title: "Chat & Grow", text: "Talk to an AI that knows your context. Receive personalized insights, not generic advice." }
                            ].map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex gap-6"
                                >
                                    <div className="text-sm font-mono text-purple-400 pt-1 flex flex-col items-center gap-2">
                                        <span>{item.step}</span>
                                        <div className="w-px h-8 bg-purple-500/30" />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-medium text-white mb-2 flex items-center gap-2">
                                            {item.icon}
                                            {item.title}
                                        </h4>
                                        <p className="text-white/60 font-light max-w-md">{item.text}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA / Footer */}
            <footer className="py-32 px-6 text-center border-t border-white/10">
                <div className="max-w-4xl mx-auto">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-5xl md:text-7xl font-extralight text-white mb-8 tracking-tight"
                    >
                        Ready to meet yourself?
                    </motion.h2>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        <Link
                            to="/auth/login"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-black rounded-full text-lg font-medium hover:bg-gray-200 transition-colors"
                        >
                            Get Started Now
                        </Link>
                    </motion.div>

                    <div className="mt-24 flex flex-col md:flex-row justify-between items-center text-sm text-white/40 pt-8 border-t border-white/5">
                        <p>&copy; 2025 Innera AI. All rights reserved.</p>
                        <div className="flex gap-6 mt-4 md:mt-0">
                            <a href="#" className="hover:text-white transition-colors">Privacy</a>
                            <a href="#" className="hover:text-white transition-colors">Terms</a>
                            <a href="#" className="hover:text-white transition-colors">Contact</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
