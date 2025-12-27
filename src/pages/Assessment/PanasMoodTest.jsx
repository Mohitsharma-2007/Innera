import { useState } from 'react';

const MOOD_WORDS = [
    { word: "Interested", type: "positive" },
    { word: "Distressed", type: "negative" },
    { word: "Excited", type: "positive" },
    { word: "Upset", type: "negative" },
    { word: "Strong", type: "positive" },
    { word: "Guilty", type: "negative" },
    { word: "Enthusiastic", type: "positive" },
    { word: "Irritable", type: "negative" }
];

const SCALE = [
    { label: "Not at all", val: 1 },
    { label: "A little", val: 2 },
    { label: "Moderately", val: 3 },
    { label: "Quite a bit", val: 4 },
    { label: "Extremely", val: 5 }
];

export default function PanasMoodTest({ onComplete }) {
    const [index, setIndex] = useState(0);
    const [scores, setScores] = useState({});

    const handleRate = (value) => {
        const newScores = { ...scores, [MOOD_WORDS[index].word]: value };

        if (index < MOOD_WORDS.length - 1) {
            setScores(newScores);
            setIndex(index + 1);
        } else {
            // Calculate simple Positive/Negative Affect Score
            // This logic can be done here or sent raw
            onComplete(newScores);
        }
    };

    const current = MOOD_WORDS[index];

    return (
        <div className="max-w-2xl mx-auto text-center">
            <div className="mb-4 text-sm text-gray-400 uppercase tracking-widest font-semibold">
                Current Mood State ({index + 1}/{MOOD_WORDS.length})
            </div>

            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">
                {current.word}
            </h2>

            <p className="text-gray-400 mb-8">To what extent do you feel this way right now?</p>

            <div className="flex flex-col md:flex-row justify-center gap-3">
                {SCALE.map((opt) => (
                    <button
                        key={opt.val}
                        onClick={() => handleRate(opt.val)}
                        className="flex-1 py-4 px-2 rounded-xl border border-white/20 hover:bg-white/20 hover:text-white bg-white/5 text-white/80 transition-all font-medium text-sm md:text-base min-w-[100px] backdrop-blur-sm"
                    >
                        <span className="block text-2xl mb-1 opacity-50">{opt.val}</span>
                        {opt.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
