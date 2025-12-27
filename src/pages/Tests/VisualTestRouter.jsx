import { motion } from 'framer-motion';
import { visualTests } from '../../data/visualTests';

export default function VisualTestRouter() {
    return (
        <div className="min-h-screen p-6 md:p-10">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-8"
            >
                <div className="flex items-center gap-3 mb-2">
                    <span className="text-4xl">🎨</span>
                    <h1 className="text-3xl font-display font-bold text-brown-900">Visual Psychology</h1>
                </div>
                <p className="text-brown-700 max-w-2xl">
                    Projective tests tap into your subconscious by analyzing how you interpret ambiguous stimuli and abstract forms.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {visualTests.map((test, index) => (
                    <motion.div
                        key={test.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -5 }}
                        className="card-premium overflow-hidden p-0 group cursor-pointer"
                        onClick={() => window.location.href = `/tests/visual/${test.id}`}
                    >
                        <div className="h-48 bg-gray-100 overflow-hidden relative">
                            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors z-10" />
                            <img
                                src={test.imageUrl}
                                alt={test.title}
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                        <div className="p-6">
                            <div className="flex justify-between items-start mb-2">
                                <h3 className="text-xl font-bold text-brown-900">{test.descriptionShort}</h3>
                                <div className="flex gap-1">
                                    {test.badges.map((badge, i) => (
                                        <span
                                            key={i}
                                            className={`text-xs px-2 py-1 rounded-md font-bold
                                                ${badge.color === 'purple' ? 'bg-purple-100 text-purple-800' : ''}
                                                ${badge.color === 'blue' ? 'bg-blue-100 text-blue-800' : ''}
                                                ${badge.color === 'orange' ? 'bg-orange-100 text-orange-800' : ''}
                                            `}
                                        >
                                            {badge.text}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            <p className="text-sm text-brown-600 mb-4 line-clamp-2">
                                {test.description}
                            </p>
                            <div className="flex items-center text-xs font-semibold text-olive-700 gap-1">
                                START ASSESSMENT <span>→</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="mt-12 text-center text-brown-400 text-sm">
                <p>Innera Visual Analysis Engine • Powered by Gemini Vision</p>
            </div>
        </div>
    );
}
