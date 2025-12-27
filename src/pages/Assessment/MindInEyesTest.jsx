import { useState } from 'react';

const TRIALS = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&h=300&fit=crop&q=80",
        options: ["Serious", "Ashamed", "Alarmed", "Bewildered"]
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=300&fit=crop&q=80",
        options: ["Jealous", "Playful", "Terrified", "Arrogant"]
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1618641986557-6bcdd90b5323?w=600&h=300&fit=crop&q=80",
        options: ["Despondent", "Relieved", "Shy", "Excited"]
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=300&fit=crop&q=80",
        options: ["Skeptical", "Anticipating", "Accusing", "Contemplative"]
    },
    {
        id: 5,
        image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=600&h=300&fit=crop&q=80",
        options: ["Decisive", "Amused", "Threatened", "Concerned"]
    },
    {
        id: 6,
        image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=600&h=300&fit=crop&q=80",
        options: ["Fantasizing", "Impatient", "Agitated", "Reflective"]
    },
    {
        id: 7,
        image: "https://images.unsplash.com/photo-1546768292-fb12f6c92568?w=600&h=300&fit=crop&q=80",
        options: ["Defeated", "Expectant", "Coy", "Insisting"]
    }
];

export default function MindInEyesTest({ onComplete }) {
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

    const currentTrial = TRIALS[index];

    return (
        <div className="max-w-2xl mx-auto flex flex-col items-center">
            <h2 className="text-xl font-medium mb-6 text-white/60">
                What is this person thinking or feeling? ({index + 1}/{TRIALS.length})
            </h2>

            <div className="w-full rounded-2xl overflow-hidden shadow-2xl mb-8 border border-white/10">
                <img src={currentTrial.image} alt="Eyes" className="w-full h-72 object-cover" />
            </div>

            <div className="grid grid-cols-2 gap-4 w-full">
                {currentTrial.options.map((opt, i) => (
                    <button
                        key={i}
                        onClick={() => handleSelect(opt)}
                        className="py-4 px-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/20 text-white transition-all text-lg font-medium shadow-sm backdrop-blur-sm"
                    >
                        {opt}
                    </button>
                ))}
            </div>
        </div>
    );
}
