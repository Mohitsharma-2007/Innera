import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ThematicInterpretationTest({ onComplete }) {
    const [selectedOption, setSelectedOption] = useState(null);

    // Using a moody, ambiguous image
    const IMAGE_URL = "https://images.unsplash.com/photo-1518098268026-4e1878517fac?w=800&q=80"; // Solitary figure or ambiguous scene

    const options = [
        { id: 'achievement', text: "They are planning a great journey ahead.", trait: "Hope/Achievement" },
        { id: 'loss', text: "They are mourning something they lost.", trait: "Grief/Reflection" },
        { id: 'peace', text: "They are enjoying a moment of pure silence.", trait: "Peace/Solitude" }
    ];

    const handleSelect = (option) => {
        setSelectedOption(option);
    };

    const handleSubmit = () => {
        if (!selectedOption) return;
        onComplete({
            description: selectedOption.text,
            inferredTrait: selectedOption.trait
        });
    };

    return (
        <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-xl font-medium mb-2 text-white/60">
                What is happening in this picture?
            </h2>
            <p className="text-sm text-gray-400 mb-8">Choose the interpretation that feels most true to you.</p>

            <div className="w-full h-80 rounded-2xl overflow-hidden mb-8 shadow-2xl bg-black/50 border border-white/10">
                <img src={IMAGE_URL} alt="Ambiguous Scene" className="w-full h-full object-cover opacity-80" />
            </div>

            <div className="grid grid-cols-1 gap-4 mb-8">
                {options.map((opt) => (
                    <button
                        key={opt.id}
                        onClick={() => handleSelect(opt)}
                        className={`p-4 rounded-xl border text-left transition-all ${selectedOption?.id === opt.id
                            ? 'bg-white text-black border-white shadow-lg font-bold'
                            : 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:border-white/20'
                            } `}
                    >
                        {opt.text}
                    </button>
                ))}
            </div>

            <button
                onClick={handleSubmit}
                disabled={!selectedOption}
                className="bg-white text-black px-8 py-3 rounded-full font-bold flex items-center gap-2 mx-auto hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
            >
                Confirm Choice <ArrowRight size={18} />
            </button>
        </div>
    );
}

