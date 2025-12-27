import { useState } from 'react';
import { motion } from 'framer-motion';

// Mock Image Pairs (In production these would be curated Unsplash URLs)
const PAIRS = [
    {
        id: 1,
        trait: 'Openness',
        left: { src: 'https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?w=500&q=80', label: 'Abstract', value: 'high' },
        right: { src: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&q=80', label: 'Structured', value: 'low' }
    },
    {
        id: 2,
        trait: 'Neuroticism',
        left: { src: 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=500&q=80', label: 'Intense', value: 'high' },
        right: { src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=500&q=80', label: 'Calm', value: 'low' }
    },
    {
        id: 3,
        trait: 'Conscientiousness',
        left: { src: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=500&q=80', label: 'Organic', value: 'low' },
        right: { src: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=500&q=80', label: 'Organized', value: 'high' }
    },
    {
        id: 4,
        trait: 'Extraversion',
        left: { src: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=500&q=80', label: 'Crowd/Party', value: 'high' },
        right: { src: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=500&q=80', label: 'Solitude', value: 'low' }
    },
    {
        id: 5,
        trait: 'Agreeableness',
        left: { src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=500&q=80', label: 'Team/Unity', value: 'high' },
        right: { src: 'https://images.unsplash.com/photo-1506784365847-bbad939e9335?w=500&q=80', label: 'Individual', value: 'low' }
    }
];

export default function ImagePreferenceTest({ onComplete }) {
    const [index, setIndex] = useState(0);
    const [choices, setChoices] = useState([]);

    const handleChoice = (choice) => {
        const newChoices = [...choices, { trait: PAIRS[index].trait, value: choice.value }];

        if (index < PAIRS.length - 1) {
            setChoices(newChoices);
            setIndex(index + 1);
        } else {
            onComplete(newChoices);
        }
    };

    const pair = PAIRS[index];

    return (
        <div className="text-center">
            <h2 className="text-xl font-medium mb-8 text-white/60">
                Which scene draws you in more? ({index + 1}/{PAIRS.length})
            </h2>

            <div className="grid grid-cols-2 gap-8">
                {/* Left Option */}
                <button
                    onClick={() => handleChoice(pair.left)}
                    className="group relative rounded-[2rem] overflow-hidden aspect-square shadow-2xl border border-white/10 hover:border-white/30 transition-all hover:scale-[1.02]"
                >
                    <img
                        src={pair.left.src}
                        alt="Option A"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </button>

                {/* Right Option */}
                <button
                    onClick={() => handleChoice(pair.right)}
                    className="group relative rounded-[2rem] overflow-hidden aspect-square shadow-2xl border border-white/10 hover:border-white/30 transition-all hover:scale-[1.02]"
                >
                    <img
                        src={pair.right.src}
                        alt="Option B"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </button>
            </div>

            <div className="mt-8 text-gray-500 text-sm">
                Trust your first instinct.
            </div>
        </div>
    );
}
