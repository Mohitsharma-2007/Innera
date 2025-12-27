import { useState } from 'react';

const BLOTS = [
    {
        id: 1,
        // Using an abstract symmetrical smoke/ink image as proxy
        image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=600&h=600&fit=crop&q=80&sat=-100",
        question: "What do you see in this shape?",
        options: ["A Mask / Face", "Two Animals", "A Butterfly", "Nothing specific"]
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&h=600&fit=crop&q=80&sat=-100",
        question: "Does this look more like...",
        options: ["Fighting / Conflict", "Dancing / Celebration", "Reflection / Water", "Explosion"]
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?w=600&h=600&fit=crop&q=80&sat=-100",
        question: "This image gives you a feeling of:",
        options: ["Heaviness / Burden", "Freedom / Flight", "Fear / Darkness", "Curiosity"]
    }
];

export default function RorschachTest({ onComplete }) {
    const [index, setIndex] = useState(0);
    const [answers, setAnswers] = useState([]);

    const handleSelect = (choice) => {
        const newAnswers = [...answers, { blotId: BLOTS[index].id, choice }];
        if (index < BLOTS.length - 1) {
            setAnswers(newAnswers);
            setIndex(index + 1);
        } else {
            onComplete(newAnswers);
        }
    };

    const current = BLOTS[index];

    return (
        <div className="max-w-2xl mx-auto flex flex-col items-center">
            <h2 className="text-xl font-medium mb-2 text-white/60">
                Imagination Check ({index + 1}/{BLOTS.length})
            </h2>
            <p className="text-sm text-gray-400 mb-6">There are no wrong answers.</p>

            <div className="w-80 h-80 mb-8 opacity-80 mix-blend-screen filter contrast-125">
                {/* CSS Filter to make it look more like an inkblot */}
                <img
                    src={current.image}
                    alt="Inkblot"
                    className="w-full h-full object-cover rounded-2xl grayscale invert pointer-events-none"
                    style={{ filter: "grayscale(100%) contrast(150%)" }}
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                {current.options.map((opt, i) => (
                    <button
                        key={i}
                        onClick={() => handleSelect(opt)}
                        className="py-4 px-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/20 text-white transition-all font-medium backdrop-blur-sm"
                    >
                        {opt}
                    </button>
                ))}
            </div>

            <div className="mt-8 text-xs text-center text-gray-500 max-w-sm">
                * This is a recreational projection exercise, not a clinical Rorschach diagnostic.
            </div>
        </div>
    );
}
