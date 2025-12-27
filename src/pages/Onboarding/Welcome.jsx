import { motion } from 'framer-motion';

export default function Welcome({ onNext }) {
    return (
        <div className="relative w-full max-w-4xl mx-auto overflow-hidden rounded-3xl shadow-2xl h-[80vh] flex flex-col md:flex-row bg-white/90 backdrop-blur-xl border border-white/40">

            {/* Left Side - Image */}
            <div className="relative w-full md:w-1/2 h-64 md:h-full overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-brown-900/60 to-transparent z-10" />
                <img
                    src="https://images.unsplash.com/photo-1499209974431-9dddcece7f88?q=80&w=1000&auto=format&fit=crop"
                    alt="Serene Landscape"
                    className="w-full h-full object-cover"
                />
                <div className="absolute bottom-0 left-0 p-8 z-20 text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h2 className="text-3xl font-display font-bold mb-2">Begin Your Journey</h2>
                        <p className="text-white/90 text-sm">Discover the depths of your mind with Innera.</p>
                    </motion.div>
                </div>
            </div>

            {/* Right Side - Content */}
            <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="mb-8"
                >
                    <div className="flex items-center gap-3 mb-4">
                        <span className="text-4xl bg-brown-100 p-3 rounded-2xl">🧠</span>
                        <h1 className="text-4xl font-display font-bold text-brown-900">
                            Innera
                        </h1>
                    </div>
                </motion.div>

                <div className="space-y-6 mb-10">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="flex items-center gap-4 p-4 rounded-xl bg-orange-50 border border-orange-100"
                    >
                        <div className="bg-white p-2 rounded-full shadow-sm">🎯</div>
                        <div>
                            <h3 className="font-bold text-brown-900 text-sm">Self Discovery</h3>
                            <p className="text-xs text-brown-600">Deep psychological profiling</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center gap-4 p-4 rounded-xl bg-green-50 border border-green-100"
                    >
                        <div className="bg-white p-2 rounded-full shadow-sm">🌱</div>
                        <div>
                            <h3 className="font-bold text-brown-900 text-sm">Emotional Growth</h3>
                            <p className="text-xs text-brown-600">Guidance for every mood</p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 }}
                        className="flex items-center gap-4 p-4 rounded-xl bg-blue-50 border border-blue-100"
                    >
                        <div className="bg-white p-2 rounded-full shadow-sm">🔒</div>
                        <div>
                            <h3 className="font-bold text-brown-900 text-sm">Safe & Private</h3>
                            <p className="text-xs text-brown-600">Your mind, your data</p>
                        </div>
                    </motion.div>
                </div>

                <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={onNext}
                    className="w-full bg-brown-900 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl hover:bg-brown-800 transition-all flex items-center justify-center gap-2 group"
                >
                    Get Started
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                </motion.button>
            </div>
        </div>
    );
}
