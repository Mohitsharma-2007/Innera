export const textTests = [
    {
        id: 'big_five',
        title: 'Big Five Personality Assessment',
        description: 'Understand your personality traits across 5 dimensions.',
        estimatedTime: '5-7 min',
        category: 'personality',
        questions: [
            { id: 'bf_1', text: 'I am the life of the party.', trait: 'extraversion', reverse: false },
            { id: 'bf_2', text: 'I feel little concern for others.', trait: 'agreeableness', reverse: true },
            { id: 'bf_3', text: 'I am always prepared.', trait: 'conscientiousness', reverse: false },
            { id: 'bf_4', text: 'I get stressed out easily.', trait: 'neuroticism', reverse: false },
            { id: 'bf_5', text: 'I have a rich vocabulary.', trait: 'openness', reverse: false },
            { id: 'bf_6', text: 'I don\'t talk a lot.', trait: 'extraversion', reverse: true },
            { id: 'bf_7', text: 'I am interested in people.', trait: 'agreeableness', reverse: false },
            { id: 'bf_8', text: 'I leave my belongings around.', trait: 'conscientiousness', reverse: true },
            { id: 'bf_9', text: 'I am relaxed most of the time.', trait: 'neuroticism', reverse: true },
            { id: 'bf_10', text: 'I have difficulty understanding abstract ideas.', trait: 'openness', reverse: true },
        ],
        scoringScale: { min: 1, max: 5, labels: ['Strongly Disagree', 'Disagree', 'Neutral', 'Agree', 'Strongly Agree'] }
    },
    {
        id: 'dass_21',
        title: 'DASS-21',
        description: 'Measure of depression, anxiety, and stress levels.',
        estimatedTime: '3-5 min',
        category: 'clinical',
        questions: [
            { id: 'dass_1', text: 'I found it hard to wind down', domain: 'stress' },
            { id: 'dass_2', text: 'I was aware of dryness of my mouth', domain: 'anxiety' },
            { id: 'dass_3', text: 'I couldn\'t seem to experience any positive feeling at all', domain: 'depression' },
            { id: 'dass_4', text: 'I experienced breathing difficulty (e.g. excessively rapid breathing, breathlessness in the absence of physical exertion)', domain: 'anxiety' },
            { id: 'dass_5', text: 'I found it difficult to work up the initiative to do things', domain: 'depression' },
            { id: 'dass_6', text: 'I tended to over-react to situations', domain: 'stress' },
            { id: 'dass_7', text: 'I experienced trembling (e.g. in the hands)', domain: 'anxiety' },
        ],
        scoringScale: { min: 0, max: 3, labels: ['Did not apply to me at all', 'Applied to me to some degree', 'Applied to me a considerable degree', 'Applied to me very much'] }
    },
    {
        id: 'panas',
        title: 'PANAS (Mood Scale)',
        description: 'Positive and Negative Affect Schedule to measure your current mood state.',
        estimatedTime: '2 min',
        category: 'mood',
        instruction: 'Indicate the extent you have felt this way this week:',
        questions: [
            { id: 'panas_1', text: 'Interested', type: 'positive' },
            { id: 'panas_2', text: 'Distressed', type: 'negative' },
            { id: 'panas_3', text: 'Excited', type: 'positive' },
            { id: 'panas_4', text: 'Upset', type: 'negative' },
            { id: 'panas_5', text: 'Strong', type: 'positive' },
            { id: 'panas_6', text: 'Guilty', type: 'negative' },
            { id: 'panas_7', text: 'Scared', type: 'negative' },
            { id: 'panas_8', text: 'Hostile', type: 'negative' },
            { id: 'panas_9', text: 'Enthusiastic', type: 'positive' },
            { id: 'panas_10', text: 'Proud', type: 'positive' },
        ],
        scoringScale: { min: 1, max: 5, labels: ['Very slightly or not at all', 'A little', 'Moderately', 'Quite a bit', 'Extremely'] }
    }
];
