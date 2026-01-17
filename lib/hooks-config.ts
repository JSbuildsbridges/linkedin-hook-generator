export type HookStyle = 'story' | 'contrarian' | 'question' | 'statistic' | 'vulnerable';

export const hookStyles: Record<HookStyle, { name: string; description: string; prompt: string; examples: string[] }> = {
  story: {
    name: 'Story-driven',
    description: 'Open with a personal anecdote',
    prompt: `Every hook MUST start with "I" and share a specific personal moment, failure, or realization about {topic}.`,
    examples: [
      'I got fired on a Tuesday. By Friday, I had 3 job offers.',
      'I spent 10 years climbing the wrong ladder.',
      'I said no to a $500k salary. Here\'s why.',
    ],
  },
  contrarian: {
    name: 'Contrarian take',
    description: 'Challenge conventional wisdom',
    prompt: `Every hook MUST challenge popular advice or conventional wisdom about {topic}. Be provocative but truthful.`,
    examples: [
      'Stop networking. It\'s making you look desperate.',
      'The best employees don\'t work hard. They work different.',
      'Your morning routine isn\'t the problem.',
    ],
  },
  question: {
    name: 'Question',
    description: 'Ask thought-provoking questions',
    prompt: `Every hook MUST be a thought-provoking question about {topic}. No yes/no questions. Make readers pause and reflect.`,
    examples: [
      'What if everything you learned about leadership was wrong?',
      'Why do the smartest people make the dumbest career moves?',
      'When was the last time you did something for the first time?',
    ],
  },
  statistic: {
    name: 'Data-driven',
    description: 'Lead with surprising numbers',
    prompt: `Every hook MUST lead with a specific, surprising number or statistic about {topic}. Make it concrete and eye-catching.`,
    examples: [
      '93% of hiring managers make their decision in the first 7 seconds.',
      'I interviewed 200 CEOs. Only 3 had a traditional career path.',
      '8 out of 10 startups fail. Here\'s what the 2 do differently.',
    ],
  },
  vulnerable: {
    name: 'Vulnerable',
    description: 'Share honest truths or confessions',
    prompt: `Every hook MUST share a vulnerable confession, admission of failure, or uncomfortable truth about {topic}. Be raw and honest.`,
    examples: [
      'I\'m a CEO and I still feel like a fraud.',
      'Nobody tells you success can feel this lonely.',
      'I built a 7-figure business and I\'ve never been more anxious.',
    ],
  },
};
