export const visualTests = [
    {
        id: 'rorschach',
        title: 'Rorschach Inkblot Test',
        description: 'Reveal hidden personality dynamics and emotional functioning through inkblot interpretation.',
        descriptionShort: 'Inkblot Analysis',
        imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/7/70/Rorschach_blot_01.jpg',
        category: 'projective',
        badges: [{ text: 'DEEP', color: 'purple' }],
        estimatedTime: '5-10 min',
        instruction: 'What might this be? Describe what you see in the inkblot.',
        items: [
            { id: 1, url: 'https://upload.wikimedia.org/wikipedia/commons/7/70/Rorschach_blot_01.jpg' },
            { id: 2, url: 'https://upload.wikimedia.org/wikipedia/commons/9/98/Rorschach_blot_02.jpg' },
            { id: 3, url: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Rorschach_blot_03.jpg' },
            { id: 4, url: 'https://upload.wikimedia.org/wikipedia/commons/9/94/Rorschach_blot_04.jpg' },
            { id: 5, url: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Rorschach_blot_05.jpg' },
        ]
    },
    {
        id: 'tat',
        title: 'Thematic Apperception',
        description: 'Analyze your social cognition and relationship models by telling stories about ambiguous scenes.',
        descriptionShort: 'Scene Interpretation',
        imageUrl: 'https://images.unsplash.com/photo-1516575150278-77136aed6920?auto=format&fit=crop&q=80&w=600',
        category: 'social',
        badges: [{ text: 'COMPLEX', color: 'blue' }],
        estimatedTime: '8-12 min',
        instruction: 'Tell a story about this picture. What led up to it? What is happening? What are the characters feeling?',
        items: [
            { id: 1, url: 'https://images.unsplash.com/photo-1516575150278-77136aed6920?auto=format&fit=crop&q=80&w=600' }, // Lonely figure
            { id: 2, url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=600' }, // Intense stare
            { id: 3, url: 'https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&q=80&w=600' }, // Shadowy figures
            { id: 4, url: 'https://images.unsplash.com/photo-1485230405346-71acb9518d9c?auto=format&fit=crop&q=80&w=600' }, // Couple arguing?
        ]
    },
    {
        id: 'abstract_forms',
        title: 'Abstract Form Preference',
        description: 'Identify your cognitive style through preference for different abstract compositions.',
        descriptionShort: 'Abstract Forms',
        imageUrl: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=600',
        category: 'cognitive',
        badges: [{ text: 'QUICK', color: 'orange' }],
        estimatedTime: '2-3 min',
        instruction: 'How does this shape make you feel? Calming or Chaotic?',
        items: [
            { id: 1, url: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=600' },
            { id: 2, url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=600' },
            { id: 3, url: 'https://images.unsplash.com/photo-1574169208507-84376144848b?auto=format&fit=crop&q=80&w=600' },
        ]
    }
];
