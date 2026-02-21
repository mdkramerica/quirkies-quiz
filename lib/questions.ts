// Quiz Questions & Scoring Logic

import { ArchetypeId } from './archetypes';

export interface Answer {
  text: string;
  scores: Partial<Record<ArchetypeId, number>>;
  insight?: string;
}

export interface Question {
  id: number;
  text: string;
  category: string;
  answers: Answer[];
  educationalNote?: string;
}

export const questions: Question[] = [
  {
    id: 1,
    text: "The INX army is attacking Quirksville. What's your first move?",
    category: 'Problem Solving',
    answers: [
      {
        text: 'Check the defenses and patch any weak spots in the wall',
        scores: { builder: 3, lorekeeper: 1 },
        insight: 'The Great War between Quirkies and INX is central to Quirksville lore. The INX — 2,500 evil squids — seek to overwhelm the Quirklings and take over.'
      },
      {
        text: 'Rally the Quirklings and lead the counterattack',
        scores: { og: 3, guardian: 1 },
        insight: 'Quirklings are the 10,000-strong companion collection — heroes who protect Quirksville from the INX invasion. Pairing a Quirkling with an OG Quirkie creates an Alpha Set.'
      },
      {
        text: 'Find a creative way to use GOO as a weapon',
        scores: { alchemist: 3, shadow: 1 },
        insight: 'GOO is the XP currency earned through questing. It fuels burns, mints, and powers the Pyramid of Incineration — central to Quirksville\'s deflationary mechanics.'
      },
      {
        text: 'Slip behind enemy lines and gather intel on the INX',
        scores: { shadow: 3, alchemist: 1 },
        insight: 'INX can be minted through "The Great Burn" — permanently removing other NFTs from circulation. Some say understanding the enemy means becoming one.'
      }
    ]
  },

  {
    id: 2,
    text: "How do you spend downtime in Quirksville?",
    category: 'Values & Interests',
    answers: [
      {
        text: 'Hitting the skatepark or catching waves at the pier',
        scores: { shredder: 3, dreamer: 1 }
      },
      {
        text: 'Reading through old quest logs and studying the lore',
        scores: { lorekeeper: 3, builder: 1 }
      },
      {
        text: 'Running defense drills with the Quirklings',
        scores: { guardian: 3, og: 1 }
      },
      {
        text: 'Experimenting with new burn strategies at the Pyramid',
        scores: { alchemist: 3, shadow: 1 }
      }
    ]
  },

  {
    id: 3,
    text: "Your squad disagrees on the best strategy for the GOO quest. You...",
    category: 'Team Dynamics',
    answers: [
      {
        text: 'Let everyone vote and go with the majority',
        scores: { guardian: 3, og: 1 }
      },
      {
        text: 'Trust your gut and make the call — you\'ve been here longest',
        scores: { og: 3, shadow: 1 }
      },
      {
        text: 'Propose a wild third option nobody\'s thought of',
        scores: { shredder: 3, alchemist: 1 }
      },
      {
        text: 'Calculate the GOO yield for each route before deciding',
        scores: { builder: 3, lorekeeper: 1 }
      }
    ]
  },

  {
    id: 4,
    text: "What motivates you most about being part of Quirksville?",
    category: 'Core Values',
    answers: [
      {
        text: 'The thrill of new drops, quests, and the unknown',
        scores: { shredder: 3, dreamer: 1 }
      },
      {
        text: 'Building something that lasts — tools, community, culture',
        scores: { builder: 3, og: 1 }
      },
      {
        text: 'Imagining what this world could become in five years',
        scores: { dreamer: 3, lorekeeper: 1 }
      },
      {
        text: 'Protecting the community from threats and rug pulls',
        scores: { guardian: 3, shadow: 1 }
      }
    ]
  },

  {
    id: 5,
    text: "A surprise drop is announced in 60 seconds. You feel...",
    category: 'Mindset',
    answers: [
      {
        text: 'Pure adrenaline — fingers on the mint button',
        scores: { shredder: 3, alchemist: 1 }
      },
      {
        text: 'Curious — pulling up the contract to check the details',
        scores: { lorekeeper: 3, builder: 1 }
      },
      {
        text: 'Cautious — watching for red flags before committing',
        scores: { guardian: 3, og: 1 }
      },
      {
        text: 'Calculating — figuring out the optimal play instantly',
        scores: { shadow: 3, alchemist: 1 }
      }
    ]
  },

  {
    id: 6,
    text: "Your ideal role in Quirksville is...",
    category: 'Role Identity',
    answers: [
      {
        text: 'Leading the community and setting the direction',
        scores: { og: 3, guardian: 1 }
      },
      {
        text: 'Building the platforms and tools everyone uses',
        scores: { builder: 3, lorekeeper: 1 }
      },
      {
        text: 'Pushing boundaries — first to try every new feature',
        scores: { shredder: 3, alchemist: 1 }
      },
      {
        text: 'Creating art and telling the story of this world',
        scores: { dreamer: 3, lorekeeper: 1 }
      }
    ]
  },

  {
    id: 7,
    text: "You discover a hidden passageway under Quirksville. You...",
    category: 'Response to Unknown',
    answers: [
      {
        text: 'Charge in immediately — adventure awaits',
        scores: { shredder: 3, shadow: 1 }
      },
      {
        text: 'Document everything and cross-reference it with the lore',
        scores: { lorekeeper: 3, builder: 1 }
      },
      {
        text: 'Secure the entrance and warn the community first',
        scores: { guardian: 3, og: 1 }
      },
      {
        text: 'Wonder what it means for the future of Quirksville',
        scores: { dreamer: 3, alchemist: 1 }
      }
    ]
  },

  {
    id: 8,
    text: "The floor drops 80% overnight. How do you handle it?",
    category: 'Resilience',
    answers: [
      {
        text: 'Diamond hands — you were never here for the floor',
        scores: { og: 3, dreamer: 1 }
      },
      {
        text: 'Analyze the market data to understand what happened',
        scores: { builder: 3, lorekeeper: 1 }
      },
      {
        text: 'Rally the community — morale is more important than price',
        scores: { guardian: 3, og: 1 }
      },
      {
        text: 'Look for the arbitrage angle — chaos is opportunity',
        scores: { shadow: 3, alchemist: 1 }
      }
    ]
  },

  {
    id: 9,
    text: "Your communication style in the Discord is...",
    category: 'Communication',
    answers: [
      {
        text: 'Hype and energy — first to drop the fire emojis',
        scores: { shredder: 3, dreamer: 1 }
      },
      {
        text: 'Detailed write-ups and analysis threads',
        scores: { lorekeeper: 3, builder: 1 }
      },
      {
        text: 'Clear, direct callouts when things need to change',
        scores: { og: 3, guardian: 1 }
      },
      {
        text: 'Cryptic hints that keep people guessing',
        scores: { shadow: 3, alchemist: 1 }
      }
    ]
  },

  {
    id: 10,
    text: "Your favorite spot in Quirksville is...",
    category: 'Environment',
    answers: [
      {
        text: 'The skatepark — boards, bowls, and good vibes',
        scores: { shredder: 3, dreamer: 1 }
      },
      {
        text: 'The workshop — where things get built and fixed',
        scores: { builder: 3, guardian: 1 }
      },
      {
        text: 'The Pyramid of Incineration — where the burns happen',
        scores: { alchemist: 3, shadow: 1 }
      },
      {
        text: 'The central plaza — where the community gathers',
        scores: { og: 3, lorekeeper: 1 }
      }
    ]
  },

  {
    id: 11,
    text: "When Quirksville wins, you're most proud of...",
    category: 'Achievement',
    answers: [
      {
        text: 'The squad coming together when it mattered',
        scores: { og: 3, guardian: 1 }
      },
      {
        text: 'The wild ride and memories made along the way',
        scores: { shredder: 3, dreamer: 1 }
      },
      {
        text: 'The systems and infrastructure that held up',
        scores: { builder: 3, lorekeeper: 1 }
      },
      {
        text: 'The plays you made that nobody saw coming',
        scores: { shadow: 3, alchemist: 1 }
      }
    ]
  },

  {
    id: 12,
    text: "Your legacy in Quirksville would be...",
    category: 'Legacy',
    answers: [
      {
        text: 'Opening doors and blazing trails for new members',
        scores: { shredder: 3, og: 1 },
        insight: 'Quirkies Originals are the 5,000-piece foundation of the ecosystem — the highest tier of community membership. Owning one means you\'re part of the origin story.'
      },
      {
        text: 'Technology and tools that changed how the community works',
        scores: { builder: 3, alchemist: 1 }
      },
      {
        text: 'The lore and stories that will be told for generations',
        scores: { lorekeeper: 3, dreamer: 1 }
      },
      {
        text: 'Proof that believing in something early pays off',
        scores: { dreamer: 3, og: 1 },
        insight: 'Alpha Sets — matching Quirkies and Quirklings by ID# — unlock exclusive rewards. They represent the ultimate commitment to the ecosystem and its long-term vision.'
      }
    ]
  }
];

// Scoring function
export function calculateArchetype(answers: number[][]): ArchetypeId {
  const scores: Partial<Record<ArchetypeId, number>> = {};
  
  answers.forEach((selectedAnswers, questionIndex) => {
    selectedAnswers.forEach(answerIndex => {
      const answer = questions[questionIndex].answers[answerIndex];
      Object.entries(answer.scores).forEach(([archetype, points]) => {
        scores[archetype as ArchetypeId] = (scores[archetype as ArchetypeId] || 0) + points;
      });
    });
  });

  let maxScore = 0;
  let result: ArchetypeId = 'shredder';
  
  Object.entries(scores).forEach(([archetype, score]) => {
    if (score > maxScore) {
      maxScore = score;
      result = archetype as ArchetypeId;
    }
  });

  return result;
}
