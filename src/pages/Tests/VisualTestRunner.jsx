import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../config/supabase';
import { useAuthStore } from '../../store/authStore';

// Premium Components
import RorschachTest from '../Assessment/RorschachTest';
import ThematicInterpretationTest from '../Assessment/ThematicInterpretationTest';
import FacialEmotionTest from '../Assessment/FacialEmotionTest';
import MindInEyesTest from '../Assessment/MindInEyesTest';
import VisualAmbiguityTest from '../Assessment/VisualAmbiguityTest';
import PerceivedStressTest from '../Assessment/PerceivedStressTest';
import FirstClickBiasTest from '../Assessment/FirstClickBiasTest';
import ImagePreferenceTest from '../Assessment/ImagePreferenceTest';
import PanasMoodTest from '../Assessment/PanasMoodTest';

// Map slugs to components
const COMPONENT_MAP = {
    'rorschach': { component: RorschachTest, title: 'Rorschach Inkblot' },
    'tat': { component: ThematicInterpretationTest, title: 'Thematic Interpretation' },
    'thematic': { component: ThematicInterpretationTest, title: 'Thematic Interpretation' }, // Alias
    'facial_emotion': { component: FacialEmotionTest, title: 'Facial Emotion' },
    'facial': { component: FacialEmotionTest, title: 'Facial Emotion' }, // Alias
    'mind_in_eyes': { component: MindInEyesTest, title: 'Reading the Mind in the Eyes' },
    'eyes': { component: MindInEyesTest, title: 'Reading the Mind in the Eyes' }, // Alias
    'visual_ambiguity': { component: VisualAmbiguityTest, title: 'Visual Ambiguity' },
    'ambiguity': { component: VisualAmbiguityTest, title: 'Visual Ambiguity' }, // Alias
    'perceived_stress': { component: PerceivedStressTest, title: 'Perceived Stress' },
    'stress': { component: PerceivedStressTest, title: 'Perceived Stress' }, // Alias
    'first_click': { component: FirstClickBiasTest, title: 'First Click Bias' },
    'bias': { component: FirstClickBiasTest, title: 'First Click Bias' }, // Alias
    'big_five_visual': { component: ImagePreferenceTest, title: 'Visual Preference' },
    'preference': { component: ImagePreferenceTest, title: 'Visual Preference' }, // Alias
    'panas_mood': { component: PanasMoodTest, title: 'Mood Check' },
    'mood': { component: PanasMoodTest, title: 'Mood Check' } // Alias
};

// Legacy Config (keep for backward compatibility)
const visualTestConfig = {
    '1': {
        title: 'Rorschach Inkblot Analysis',
        type: 'rorschach',
        images: [
            'https://upload.wikimedia.org/wikipedia/commons/7/70/Rorschach_blot_01.jpg',
            'https://upload.wikimedia.org/wikipedia/commons/9/93/Rorschach_blot_05.jpg'
        ],
        prompt: 'What do you see in this inkblot? Describe the first thing that comes to mind.'
    }
};

export default function VisualTestRunner() {
    const { testId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuthStore();

    // Generic State
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [response, setResponse] = useState('');
    const [responses, setResponses] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // 1. Check for Premium Component
    const PremiumFeature = COMPONENT_MAP[testId];

    const handlePremiumComplete = async (data) => {
        setIsSubmitting(true);
        if (user) {
            await supabase.from('user_assessments').insert({
                user_id: user.id,
                results: { [testId]: data },
                completed_at: new Date()
            });
        }
        // Pass actual results to results page for immediate analysis
        navigate('/tests/results', { state: { testId: PremiumFeature.title, type: 'visual', results: data } });
    };

    if (PremiumFeature) {
        const Component = PremiumFeature.component;
        return (
            <div className="min-h-screen bg-neutral-900 flex items-center justify-center p-6">
                <div className="w-full max-w-4xl bg-black/40 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-2xl">
                    <Component onComplete={handlePremiumComplete} />
                </div>
            </div>
        );
    }

    // 2. Legacy Runner Logic
    const testData = visualTestConfig[testId];

    if (!testData) {
        return <div className="p-10 text-center text-white">Test not found. <button onClick={() => navigate('/tests/visual')} className="text-blue-500 underline">Go Back</button></div>;
    }

    const handleNext = () => {
        setResponses(prev => ({
            ...prev,
            [`image_${currentImageIndex}`]: response
        }));
        setResponse('');

        if (currentImageIndex < testData.images.length - 1) {
            setCurrentImageIndex(prev => prev + 1);
        } else {
            submitTest();
        }
    };

    const submitTest = async () => {
        setIsSubmitting(true);
        const finalResponses = { ...responses, [`image_${currentImageIndex}`]: response };

        try {
            if (user) {
                const { error } = await supabase
                    .from('visual_test_results')
                    .insert({
                        user_id: user.id,
                        test_type: testData.type,
                        responses: finalResponses,
                        completed_at: new Date().toISOString()
                    });
                if (error) throw error;
            }
            navigate('/tests/results', { state: { testId: testData.title, type: 'visual' } });
        } catch (err) {
            console.error('Error saving visual test:', err);
            navigate('/tests/results', { state: { testId: testData.title, type: 'visual' } });
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10 px-4">
            <div className="w-full max-w-4xl">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-display font-bold text-brown-900">{testData.title}</h1>
                    <span className="text-sm text-gray-500">Image {currentImageIndex + 1} of {testData.images.length}</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    {/* Image Area */}
                    <motion.div
                        key={currentImageIndex}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
                    >
                        <img
                            src={testData.images[currentImageIndex]}
                            alt="Test Output"
                            className="w-full h-auto object-contain max-h-[500px]"
                        />
                    </motion.div>

                    {/* Input Area */}
                    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                        <label className="block text-lg font-medium text-brown-800 mb-4">
                            {testData.prompt}
                        </label>
                        <textarea
                            value={response}
                            onChange={(e) => setResponse(e.target.value)}
                            className="flex-1 w-full p-4 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brown-500 focus:border-transparent resize-none bg-gray-50 text-base"
                            placeholder="Type your interpretation here... there are no wrong answers."
                            autoFocus
                        />
                        <div className="mt-6 flex justify-end">
                            <button
                                onClick={handleNext}
                                disabled={!response.trim() || isSubmitting}
                                className="btn-primary"
                            >
                                {isSubmitting ? 'Saving...' : (currentImageIndex < testData.images.length - 1 ? 'Next Image →' : 'Complete Assessment')}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
