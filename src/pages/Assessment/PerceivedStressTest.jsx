import { useState } from 'react';

const QUESTIONS = [
    {
        id: 1,
        text: "In the last month, how often have you felt that you were unable to control the important things in your life?",
        options: ["Never", "Almost Never", "Sometimes", "Fairly Often", "Very Often"]
    },
    {
        id: 2,
        text: "When you see this shape, what is your immediate feeling?",
        fallbackVisual: "⚡ (Sharp/Jagged)",
        options: ["Alert/Danger", "Curiosity", "Neutral", "Comfort"]
    },
    {
        id: 3,
        text: "How frequently have you felt confident about your ability to handle your personal problems?",
        options: ["Never", "Almost Never", "Sometimes", "Fairly Often", "Very Often"]
    },
    {
        id: 4,
        text: "Looking at this color field (Red), do you feel energized or overwhelmed?",
        fallbackVisual: "🔴 (Intense Red)",
        options: ["Energized/Deep", "Overwhelmed/Anxious", "Warm/Safe", "Angry/Hostile"]
    },
    {
        id: 5,
        text: "How often have you felt that things were going your way?",
        options: ["Never", "Almost Never", "Sometimes", "Fairly Often", "Very Often"]
    }
];

export default function PerceivedStressTest({ onComplete }) {
    const [index, setIndex] = useState(0);
    const [answers, setAnswers] = useState([]);

    const handleSelect = (choice) => {
        const newAnswers = [...answers, { qId: QUESTIONS[index].id, choice }];
        if (index < QUESTIONS.length - 1) {
            setAnswers(newAnswers);
            setIndex(index + 1);
        } else {
            onComplete(newAnswers);
        }
    };

    const q = QUESTIONS[index];

    return (
        <div className="max-w-2xl mx-auto flex flex-col items-center text-center">
            <div className="w-16 h-1 bg-white/10 rounded-full mb-8">
                <div
                    className="h-full bg-orange-500 rounded-full transition-all duration-300"
                    style={{ width: `${((index + 1) / QUESTIONS.length) * 100}%` }}
                />
            </div>

            <h2 className="text-2xl font-bold mb-8 text-white">{q.text}</h2>

            {q.fallbackVisual && (
                <div className="text-6xl mb-8 animate-pulse text-white font-bold">
                    {q.fallbackVisual}
                </div>
            )}

            <div className="flex flex-col gap-3 w-full max-w-md">
                {q.options.map((opt, i) => (
                    <button
                        key={i}
                        onClick={() => handleSelect(opt)}
                        className="py-4 px-6 bg-white/5 border border-white/10 rounded-xl hover:bg-orange-500/20 hover:border-orange-500/50 hover:text-white transition-all font-medium text-left text-gray-300 backdrop-blur-sm"
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </div>
    );
}
