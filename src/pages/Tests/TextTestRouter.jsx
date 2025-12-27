import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { textTests } from '../../data/textTests';

export default function TextTestRouter() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen p-6 md:p-10">
            <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-3xl font-display font-bold text-brown-900 mb-2">
                    Psychological Assessments
                </h1>
                <p className="text-brown-700 max-w-2xl">
                    Standardized questionnaires to help Innera understand your personality, emotional baseline, and current mental state.
                </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {textTests.map((test, index) => (
                    <motion.div
                        key={test.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="card-premium flex flex-col hover:shadow-xl transition-shadow cursor-pointer"
                        onClick={() => navigate(`/tests/text/${test.id}`)}
                    >
                        <div className="mb-4">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider
                    ${test.category === 'personality' ? 'bg-indigo-100 text-indigo-800' : ''}
                    ${test.category === 'clinical' ? 'bg-rose-100 text-rose-800' : ''}
                    ${test.category === 'mood' ? 'bg-amber-100 text-amber-800' : ''}
                  `}>
                                {test.category}
                            </span>
                        </div>

                        <h3 className="text-xl font-bold text-brown-900 mb-2">{test.title}</h3>
                        <p className="text-brown-700 text-sm mb-6 flex-grow">{test.description}</p>

                        <div className="flex items-center justify-between text-xs text-gray-500 border-t border-gray-100 pt-4">
                            <div className="flex items-center gap-1">
                                <span>⏱️</span> {test.estimatedTime}
                            </div>
                            <div className="flex items-center gap-1 text-brown-600 font-medium group">
                                Start <span className="group-hover:translate-x-1 transition-transform">→</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
