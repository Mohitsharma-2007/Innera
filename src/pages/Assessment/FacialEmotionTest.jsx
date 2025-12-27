import { useState } from 'react';

const TRIALS = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1542596594-649edbc13630?w=500&q=80", // Happy/Joyful
        options: ["Happiness", "Surprise", "Politeness", "Amusement"]
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1513151233558-d860c5398176?w=500&q=80", // Angry/Frustrated
        options: ["Thinking", "Anger", "Confusion", "Disgust"]
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1509460913868-62e70c55d465?w=500&q=80", // Sad/Pensiful
        options: ["Sadness", "Tiredness", "Boredom", "Shame"]
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1582233479366-6d38bc390a08?w=500&q=80", // Fear/Surprise
        options: ["Excitement", "Fear", "Surprise", "Awe"]
    },
    {
        id: 5,
        image: "https://images.unsplash.com/photo-1616790876844-3c2243e80d7c?w=500&q=80", // Disgust/Disapproval
        options: ["Disgust", "Anger", "Skepticism", "Pain"]
    }
];

export default function FacialEmotionTest({ onComplete }) {
    const [index, setIndex] = useState(0);
    const [answers, setAnswers] = useState([]);

    const handleSelect = (choice) => {
        const newAnswers = [...answers, { trialId: TRIALS[index].id, choice }];
        if (index < TRIALS.length - 1) {
            setAnswers(newAnswers);
            setIndex(index + 1);
        } else {
            onComplete(newAnswers);
        }
    };

    const current = TRIALS[index];

    return (
        <div className="max-w-xl mx-auto flex flex-col items-center">
            <h2 className="text-xl font-medium mb-6 text-white/60">
                Which emotion is this person showing? ({index + 1}/{TRIALS.length})
            </h2>

            <div className="w-64 h-64 rounded-full overflow-hidden mb-8 shadow-2xl border-4 border-white/10">
                <img src={current.image} alt="Expression" className="w-full h-full object-cover" />
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
                {current.options.map((opt, i) => (
                    <button
                        key={i}
                        onClick={() => handleSelect(opt)}
                        className="py-3 px-6 bg-white/5 border border-white/10 rounded-xl hover:bg-purple-500/20 hover:border-purple-500/50 hover:text-purple-200 text-white transition-all font-medium backdrop-blur-sm"
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </div>
    );
}
