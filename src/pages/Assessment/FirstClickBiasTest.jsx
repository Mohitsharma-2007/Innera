import { useState, useEffect } from 'react';

// Grid of 4 distinct emotional/archetypal images
const IMAGES = [
    { id: 'chaos', src: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80', label: 'Detailed/Chaotic' },
    { id: 'calm', src: 'https://images.unsplash.com/photo-1518173946687-a4c8892bbd9f?w=400&q=80', label: 'Minimal/Calm' },
    { id: 'tech', src: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&q=80', label: 'Mechanical' },
    { id: 'human', src: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=400&q=80', label: 'Human Connection' }
];

export default function FirstClickBiasTest({ onComplete }) {
    const [startTime, setStartTime] = useState(null);

    useEffect(() => {
        setStartTime(Date.now());
    }, []);

    const handleClick = (imgId) => {
        const timeTaken = Date.now() - startTime;
        onComplete({ selectedId: imgId, timeMs: timeTaken });
    };

    return (
        <div className="text-center">
            <h2 className="text-xl font-medium mb-8 text-white/60">
                Click the image that stands out to you. <br />
                <span className="text-xs uppercase tracking-widest text-white/40">Don't think. Act.</span>
            </h2>

            <div className="grid grid-cols-2 gap-4 max-w-2xl mx-auto">
                {IMAGES.map((img) => (
                    <button
                        key={img.id}
                        onClick={() => handleClick(img.id)}
                        className="group relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/10 active:scale-95 transition-all hover:border-white/50"
                    >
                        <img
                            src={img.src}
                            alt={img.label}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    </button>
                ))}
            </div>
        </div>
    );
}
