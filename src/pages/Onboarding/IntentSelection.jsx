import { useState } from 'react';
import { motion } from 'framer-motion';

export default function IntentSelection({ onNext, onBack, onSaveIntent }) {
    const [selectedIntent, setSelectedIntent] = useState(null);

    const intents = [
        {
            id: 'stress',
            emoji: '😫',
            title: 'Manage Stress',
            desc: 'I feel overwhelmed and need calm.',
            color: 'bg-orange-50 border-orange-200 text-orange-900'
        },
        {
            id: 'loneliness',
            emoji: '😔',
            title: 'Cope with Loneliness',
            desc: 'I feel isolated and need connection.',
            color: 'bg-blue-50 border-blue-200 text-blue-900'
        },
        {
            id: 'curiosity',
            emoji: '🤔',
            title: 'Explore My Mind',
            desc: 'I want to understand myself better.',
            color: 'bg-purple-50 border-purple-200 text-purple-900'
        },
        {
            id: 'growth',
            emoji: '🌱',
            title: 'Personal Growth',
            desc: 'I want to improve and thrive.',
            color: 'bg-green-50 border-green-200 text-green-900'
        }
    ];

    const handleSelect = (id) => {
        setSelectedIntent(id);
    };

    const handleContinue = () => {
        if (selectedIntent) {
            onSaveIntent(selectedIntent);
            onNext();
        }
    };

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
                    <h2 className="text-3xl font-display font-bold text-brown-900 mb-2">
                        What brings you here?
                    </h2>
                    <p className="text-brown-600 text-sm mb-6">
                        We'll customize your Innera experience based on your goal.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 gap-4 mb-8">
                    {intents.map((item, index) => (
                        <motion.button
                            key={item.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 * index }}
                            onClick={() => handleSelect(item.id)}
                            className={`p-4 rounded-xl border-2 text-left transition-all duration-200 relative overflow-hidden group
                                ${selectedIntent === item.id
                                    ? `${item.color.replace('bg-', 'bg-opacity-100 ')} border-current shadow-md scale-[1.02]`
                                    : 'bg-white/50 border-transparent hover:border-brown-200 hover:bg-white/80'
                                }
                            `}
                        >
                            <div className="flex items-center gap-4 relative z-10">
                                <span className="text-3xl filter drop-shadow-sm">{item.emoji}</span>
                                <div>
                                    <h3 className={`font-bold text-lg ${selectedIntent === item.id ? 'text-gray-900' : 'text-brown-900'}`}>
                                        {item.title}
                                    </h3>
                                    <p className={`text-sm ${selectedIntent === item.id ? 'text-gray-800' : 'text-brown-600'}`}>
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                            {selectedIntent === item.id && (
                                <motion.div
                                    layoutId="highlight"
                                    className="absolute inset-0 bg-white/10 z-0"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                            )}
                        </motion.button>
                    ))}
                </div>

                <div className="mt-auto pt-4 border-t border-gray-100">
                    <button
                        onClick={handleContinue}
                        disabled={!selectedIntent}
                        className={`w-full py-4 rounded-xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2
                            ${selectedIntent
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
                    src="https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?q=80&w=1000&auto=format&fit=crop"
                    alt="Path in Nature"
                    className="w-full h-full object-cover"
                />
                <div className="absolute bottom-8 right-8 z-20 text-white text-right max-w-xs">
                    <p className="font-display font-bold text-2xl mb-1">Your Path Awaits</p>
                    <p className="text-white/80 text-xs">Every journey begins with a single step.</p>
                </div>
            </div>
        </div>
    );
}
