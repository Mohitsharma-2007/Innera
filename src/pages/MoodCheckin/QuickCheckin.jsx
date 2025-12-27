import { useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../../config/supabase';
import { useAuthStore } from '../../store/authStore';

const moods = [
    { emoji: '😊', label: 'Happy', value: 'happy' },
    { emoji: '😌', label: 'Calm', value: 'calm' },
    { emoji: '😐', label: 'Neutral', value: 'neutral' },
    { emoji: '😰', label: 'Anxious', value: 'anxious' },
    { emoji: '😢', label: 'Sad', value: 'sad' },
    { emoji: '😤', label: 'Angry', value: 'angry' },
    { emoji: '😴', label: 'Tired', value: 'tired' },
];

export default function QuickCheckin() {
    const [selectedMood, setSelectedMood] = useState(null);
    const [mindState, setMindState] = useState(null);
    const [journalEntry, setJournalEntry] = useState('');
    const [submitted, setSubmitted] = useState(false);
    const { user } = useAuthStore();

    const handleSubmit = async () => {
        if (!selectedMood || !mindState) return;

        try {
            const { error } = await supabase
                .from('mood_logs')
                .insert({
                    user_id: user.id,
                    mood_emoji: moods.find(m => m.value === selectedMood).emoji,
                    mind_state: mindState,
                    journal_entry: journalEntry || null,
                    late_night_session: new Date().getHours() >= 23 || new Date().getHours() < 6,
                });

            if (!error) {
                setSubmitted(true);
                setTimeout(() => {
                    setSubmitted(false);
                    setSelectedMood(null);
                    setJournalEntry('');
                }, 2000);
            }
        } catch (err) {
            console.error('Error submitting mood log:', err);
        }
    };

    return (
        <div className="min-h-screen p-6 flex items-center justify-center">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="card-premium max-w-2xl w-full py-12"
            >
                <h2 className="text-3xl font-display font-bold text-brown-900 mb-2 text-center">
                    How are you feeling?
                </h2>
                <p className="text-brown-700 mb-8 text-center">
                    Quick check-in to track your emotional wellbeing
                </p>

                {submitted ? (
                    <motion.div
                        initial={{ scale: 0.8 }}
                        animate={{ scale: 1 }}
                        className="text-center py-12"
                    >
                        <div className="text-6xl mb-4">✅</div>
                        <h3 className="text-2xl font-bold text-olive-900">Logged!</h3>
                        <p className="text-gray-600">Thank you for checking in</p>
                    </motion.div>
                ) : (
                    <div className="space-y-8">
                        {/* Mood selection */}
                        <div>
                            <label className="block text-lg font-medium text-brown-900 mb-4">
                                Select your mood
                            </label>
                            <div className="grid grid-cols-4 md:grid-cols-7 gap-4">
                                {moods.map((mood) => (
                                    <button
                                        key={mood.value}
                                        onClick={() => setSelectedMood(mood.value)}
                                        className={`p-4 rounded-2xl transition-all ${selectedMood === mood.value
                                            ? 'bg-brown-500 shadow-lg scale-110'
                                            : 'bg-gray-100 hover:bg-gray-200'
                                            }`}
                                    >
                                        <div className="text-4xl mb-1">{mood.emoji}</div>
                                        <div className={`text-xs ${selectedMood === mood.value ? 'text-white font-semibold' : 'text-gray-600'}`}>
                                            {mood.label}
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Mind State Selection */}
                        <div>
                            <label className="block text-lg font-medium text-brown-900 mb-4">
                                Mind feels...
                            </label>
                            <div className="flex gap-4">
                                {['Light 🍃', 'Heavy 🗿', 'Noisy 🌪️'].map((state) => (
                                    <button
                                        key={state}
                                        onClick={() => setMindState(state.split(' ')[0].toLowerCase())}
                                        className={`flex-1 py-4 px-2 rounded-xl border-2 transition-all font-medium ${mindState === state.split(' ')[0].toLowerCase()
                                            ? 'bg-brown-100 border-brown-500 text-brown-900 shadow-md'
                                            : 'bg-white border-transparent hover:bg-gray-50 text-gray-600'
                                            }`}
                                    >
                                        {state}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Optional journal */}
                        <div>
                            <label className="block text-lg font-medium text-brown-900 mb-2">
                                One-line Thought (Optional)
                            </label>
                            <input
                                type="text"
                                value={journalEntry}
                                onChange={(e) => setJournalEntry(e.target.value)}
                                placeholder="What's going on?"
                                className="input-field w-full"
                            />
                        </div>

                        <button
                            onClick={handleSubmit}
                            disabled={!selectedMood || !mindState}
                            className={`btn-primary w-full ${(!selectedMood || !mindState) && 'opacity-50 cursor-not-allowed'}`}
                        >
                            Submit Check-in
                        </button>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
