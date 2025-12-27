import { useState } from 'react';

// Mock Ambiguity Scenarios
const SCENARIOS = [
    {
        id: 1,
        // Foggy path / Mystery
        image: "https://images.unsplash.com/photo-1444703686981-a3abbc4d4fe3?auto=format&fit=crop&q=80&w=600",
        question: "What is the first thing you feel looking at this path?",
        options: [
            { label: "Mystery / Adventure", value: "high_flexibility" },
            { label: "Uncertainty / Fear", value: "low_flexibility" },
            { label: "Peace / Quiet", value: "moderate_flexibility" }
        ]
    },
    {
        id: 2,
        // Abstract Art / Colors
        image: "https://images.unsplash.com/photo-1549490349-8643362247b5?auto=format&fit=crop&q=80&w=600",
        question: "Does this image verify or disrupt your mood?",
        options: [
            { label: "Verifies (It fits)", value: "structure_seeking" },
            { label: "Disrupts (It clashes)", value: "sensitivity" },
            { label: "Neither", value: "neutral" }
        ]
    },
    {
        id: 3,
        // Starry Night / Vastness
        image: "https://images.unsplash.com/photo-1519681393798-38e43269d877?auto=format&fit=crop&q=80&w=600",
        question: "Does the vastness make you feel small or expanded?",
        options: [
            { label: "Small / Insignificant", value: "low_flexibility" },
            { label: "Expanded / Connected", value: "high_flexibility" },
            { label: "Indifferent", value: "neutral" }
        ]
    },
    {
        id: 4,
        // Rushing Water
        image: "https://images.unsplash.com/photo-1470770903676-69b98201ea1c?auto=format&fit=crop&q=80&w=600",
        question: "Is this water flow chaotic or energetic?",
        options: [
            { label: "Chaotic / Dangerous", value: "structure_seeking" },
            { label: "Energetic / Powerful", value: "high_flexibility" },
            { label: "Just water", value: "neutral" }
        ]
    },
    {
        id: 5,
        // Clouds / Pareidolia
        image: "https://images.unsplash.com/photo-1534237190048-93ae3b95eb9c?auto=format&fit=crop&q=80&w=600",
        question: "Look at the shape in the clouds. What do you see first?",
        options: [
            { label: "An Animal", value: "concrete_thinking" },
            { label: "A Face / Person", value: "social_thinking" },
            { label: "Just Clouds", value: "neutral" }
        ]
    },
    {
        id: 6,
        // Silhouette / Contrast
        image: "https://images.unsplash.com/photo-1494587351196-bbf5f29cff42?auto=format&fit=crop&q=80&w=600",
        question: "Focus on the dark shape. Do you see...",
        options: [
            { label: "A Person standing", value: "foreground_focus" },
            { label: "A Doorway / Void", value: "background_focus" },
            { label: "It switches back and forth", value: "high_flexibility" }
        ]
    }
];

export default function VisualAmbiguityTest({ onComplete }) {
    const [index, setIndex] = useState(0);
    const [responses, setResponses] = useState([]);

    const handleSelect = (val) => {
        const newResponses = [...responses, { id: SCENARIOS[index].id, value: val }];

        if (index < SCENARIOS.length - 1) {
            setResponses(newResponses);
            setIndex(index + 1);
        } else {
            onComplete(newResponses);
        }
    };

    const scenario = SCENARIOS[index];

    return (
        <div className="flex flex-col items-center">
            <h2 className="text-xl font-medium mb-8 text-white/60">
                Perception Check ({index + 1}/{SCENARIOS.length})
            </h2>

            <div className="w-full max-w-lg mb-8 rounded-3xl overflow-hidden shadow-2xl border border-white/10">
                <img src={scenario.image} alt="Ambiguous" className="w-full h-80 object-cover" />
            </div>

            <h3 className="text-2xl font-bold mb-8 text-center text-white">{scenario.question}</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
                {scenario.options.map((opt, i) => (
                    <button
                        key={i}
                        onClick={() => handleSelect(opt.value)}
                        className="py-4 px-6 rounded-xl border border-white/20 bg-white/5 hover:bg-white/20 text-white transition-all font-medium backdrop-blur-sm"
                    >
                        {opt.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
