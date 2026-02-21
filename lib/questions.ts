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

// Sequential lore chapters shown at breakpoints between questions.
// These tell the Quirkies origin story in order as the quiz progresses.
export interface LoreChapter {
  chapter: number;
  title: string;
  eyebrow: string;
  body: string;
  afterQuestion: number; // shown after this question index (0-based)
}

export const loreChapters: LoreChapter[] = [
  {
    chapter: 1,
    title: 'THE ORIGIN',
    eyebrow: 'Chapter I — How It All Began',
    afterQuestion: 0,
    body: 'Quirkies are an ancient race filled with a rich and glorious history. Evolving throughout a millennia, they are leaders, pioneers, innovators, creators, and builders. In February 2022, 5,000 unique Quirkies emerged onto the Ethereum blockchain — each one celebrating what makes us different. Because in Quirksville, your quirks aren\'t flaws. They\'re your superpower.',
  },
  {
    chapter: 2,
    title: 'THE QUIRKLINGS',
    eyebrow: 'Chapter II — Born to Protect',
    afterQuestion: 3,
    body: 'It\'s said in Quirk mythology that when a Quirkie is born, so is a Quirkling — tied together at the soul. While Quirkies were made to explore, innovate, and create, Quirklings were sent to protect. 10,000 strong, they are the heroes of Quirksville. Pair a Quirkling with its matching ID# Quirkie and you form an Alpha Set — the highest tier of membership, unlocking exclusive rewards.',
  },
  {
    chapter: 3,
    title: 'THE GREAT WAR',
    eyebrow: 'Chapter III — The INX Invasion',
    afterQuestion: 6,
    body: 'An evil force flooded Quirksville, leaving the Quirkies no choice but to call upon their long-lost allies, the Quirklings. The INX — 2,500 evil squids — launched wave after wave. The Quirklings stood their ground. The INX strategy was simple: overwhelm and conquer. But the Quirklings kept fighting. The Great War rages on through comics, community quests, and the evolving lore of Quirksville.',
  },
  {
    chapter: 4,
    title: 'THE QUEST',
    eyebrow: 'Chapter IV — GOO & The Pyramid',
    afterQuestion: 9,
    body: 'To fight the INX, Quirksville developed GOO — a powerful currency earned through questing. Teams of Quirkies and Quirklings quest together, earning rewards across four episodes: Orbs, Keys, Hourglasses, and Skateboards. These rewards load the Pyramid of Incineration — and through "The Great Burn," they forge INX from the ashes. Every burn makes the ecosystem stronger. Every quest writes the next chapter.',
  },
];

export const questions: Question[] = [
  {
    id: 1,
    text: "The INX army is attacking Quirksville. What's your first move?",
    category: 'Problem Solving',
    answers: [
      {
        text: 'Check the defenses and patch any weak spots in the wall',
        scores: { builder: 3, lorekeeper: 1 },
        insight: 'Quirksville\'s defenses have been tested since the beginning of the Great War. Builders are the backbone — without infrastructure, the community falls.'
      },
      {
        text: 'Rally the Quirklings and lead the counterattack',
        scores: { og: 3, guardian: 1 },
        insight: 'Quirklings are the 10,000-strong companion collection — heroes who protect Quirksville from the INX invasion. Together with the Quirkies, they form an unbreakable bond.'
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
        scores: { shredder: 3, dreamer: 1 },
        insight: 'Quirkies is inspired by surf and skate culture — the founders\' love of action sports runs through every aspect of the brand, from the art to the streetwear.'
      },
      {
        text: 'Reading through old quest logs and studying the lore',
        scores: { lorekeeper: 3, builder: 1 },
        insight: 'The Quirkies lore spans multiple chapters, delivered through Twitter, comics, and community storytelling. Some characters have been built entirely by the community itself.'
      },
      {
        text: 'Running defense drills with the Quirklings',
        scores: { guardian: 3, og: 1 },
        insight: 'Season 2 questing uses a soft-staking mechanism — your NFTs stay in your wallet but display a map icon showing they\'re actively questing for GOO and rewards.'
      },
      {
        text: 'Experimenting with new burn strategies at the Pyramid',
        scores: { alchemist: 3, shadow: 1 },
        insight: 'The Pyramid of Incineration requires 4 rewards (Orb, Key, Hourglass, Skateboard) plus Quirklings to burn. Each reward comes in 5 rarity levels across the quest episodes.'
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
        scores: { guardian: 3, og: 1 },
        insight: 'Community governance is a core value. Quirkies holders own the IP of their individual NFT — they can use the art however they wish while they hold it.'
      },
      {
        text: 'Trust your gut and make the call — you\'ve been here longest',
        scores: { og: 3, shadow: 1 },
        insight: 'OG holders who\'ve been here since February 2022 have seen the project through highs above 6 ETH and bear market lows. Diamond hands built this community.'
      },
      {
        text: 'Propose a wild third option nobody\'s thought of',
        scores: { shredder: 3, alchemist: 1 },
        insight: 'The Quirkies community has its own language: "LFQ" (Let\'s F***ing Quirk), "Quirkish" (Bullish), "Quircome" (Welcome). Innovation runs through everything here.'
      },
      {
        text: 'Calculate the GOO yield for each route before deciding',
        scores: { builder: 3, lorekeeper: 1 },
        insight: 'GOO multipliers vary by team setup: Omega Sets earn 1x, Alpha Sets earn 2.5x, Quirkling 1-of-1s earn 3x, and Quirkie 1-of-1s earn a massive 5x multiplier.'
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
        scores: { shredder: 3, dreamer: 1 },
        insight: 'Quirksville is always evolving. Season 2 alone featured four 30-day quest episodes, each with its own lore, rewards, and narrative progression.'
      },
      {
        text: 'Building something that lasts — tools, community, culture',
        scores: { builder: 3, og: 1 },
        insight: 'The team is building a bridge between Web2 and Web3 — from tech-enabled streetwear with scannable authentication to IRL events and a planned metaverse experience.'
      },
      {
        text: 'Imagining what this world could become in five years',
        scores: { dreamer: 3, lorekeeper: 1 },
        insight: 'Quirkies has an advisory board and a long-term vision that extends to streetwear, gaming, metaverse integration, and a globally recognized action-sports brand.'
      },
      {
        text: 'Protecting the community from threats and rug pulls',
        scores: { guardian: 3, shadow: 1 },
        insight: 'In the Great War lore, the Quirklings were sent specifically to protect. The guardian instinct isn\'t just lore — it\'s how the community actually operates.'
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
        scores: { shredder: 3, alchemist: 1 },
        insight: 'Quirkies drops have historically sold out fast. The original 5,000 minted in February 2022, and the collection has generated over 21,000 ETH in total volume.'
      },
      {
        text: 'Curious — pulling up the contract to check the details',
        scores: { lorekeeper: 3, builder: 1 },
        insight: 'The Quirkies contract (0xd4b7...cccb1) is a standard ERC-721 on Ethereum. The team intentionally avoids rarity tiers — value comes from art and community, not scores.'
      },
      {
        text: 'Cautious — watching for red flags before committing',
        scores: { guardian: 3, og: 1 },
        insight: 'Quirkies moved trading to Magic Eden from OpenSea. NFTs with map icons in their names are actively questing and can\'t be bought — a built-in protection mechanism.'
      },
      {
        text: 'Calculating — figuring out the optimal play instantly',
        scores: { shadow: 3, alchemist: 1 },
        insight: 'INX minting offers multiple paths: load two Pyramids + burn two Quirklings, or use accumulated GOO once the INX pool opens. Strategy matters.'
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
        scores: { og: 3, guardian: 1 },
        insight: 'There are four membership tiers in Quirksville: Delta (Quirkling), Gamma (OG Quirkie), Omega (Quirkie + any Quirkling), and Alpha (Quirkie + matching ID# Quirkling).'
      },
      {
        text: 'Building the platforms and tools everyone uses',
        scores: { builder: 3, lorekeeper: 1 },
        insight: 'The team has partnered with Helix Metaverse for in-game assets and is building tech-enabled apparel with scannable authentication that transfers ownership on resale.'
      },
      {
        text: 'Pushing boundaries — first to try every new feature',
        scores: { shredder: 3, alchemist: 1 },
        insight: 'Each Quirkie was illustrated using several hundred traits of quirkiness — Antenna (41 types), Heads (49), Hats (92), Faces (106), Body (103), and Backgrounds (22).'
      },
      {
        text: 'Creating art and telling the story of this world',
        scores: { dreamer: 3, lorekeeper: 1 },
        insight: 'Finch, the artist behind Quirkies, is a lifelong illustrator. The art is intentionally family-friendly and universally appreciated — designed so everyone can find a Quirkie that reflects their true self.'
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
        scores: { shredder: 3, shadow: 1 },
        insight: 'Quirkies have the ability to travel through time, space, and dimensions beyond our understanding. Ancient explorers, always pushing forward.'
      },
      {
        text: 'Document everything and cross-reference it with the lore',
        scores: { lorekeeper: 3, builder: 1 },
        insight: 'The official Quirkies lore is delivered through the Twitter page and a digital comic book, but the community also builds their own lore based on characters they\'ve created.'
      },
      {
        text: 'Secure the entrance and warn the community first',
        scores: { guardian: 3, og: 1 },
        insight: 'Quirklings were sent from across dimensions specifically to protect Quirksville. Their comic book tells the story of the search for these long-lost allies.'
      },
      {
        text: 'Wonder what it means for the future of Quirksville',
        scores: { dreamer: 3, alchemist: 1 },
        insight: 'The Quirkies 1-of-1 pieces are handcrafted with meticulous attention to detail — truly unique creations with an aura of unparalleled rarity in the collection.'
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
        scores: { og: 3, dreamer: 1 },
        insight: 'Quirkies survived the NFT bear market with its community intact. The founders, Syntribos and Finch, kept building through every downturn — that\'s OG energy.'
      },
      {
        text: 'Analyze the market data to understand what happened',
        scores: { builder: 3, lorekeeper: 1 },
        insight: 'There\'s a community-maintained Dune Analytics dashboard tracking Quirkies data. Transparency and open data are part of the culture.'
      },
      {
        text: 'Rally the community — morale is more important than price',
        scores: { guardian: 3, og: 1 },
        insight: 'The Quirkies community language includes "Qm" (Quirkie Morning), "Gn" (Quirkie Night), and "Quirkfam" (all family members). It\'s a real community, not just a collection.'
      },
      {
        text: 'Look for the arbitrage angle — chaos is opportunity',
        scores: { shadow: 3, alchemist: 1 },
        insight: 'INX represent a powerful force within the lore — they\'re the edgier, darker side of the Quirkies universe. In comics and gaming, INX continue to evolve as equals to the Quirkies.'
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
        scores: { shredder: 3, dreamer: 1 },
        insight: 'Quirkies has its own album — "Welcome to Quirksville" on SoundCloud by Brandyn Music. The community even has its own soundtrack.'
      },
      {
        text: 'Detailed write-ups and analysis threads',
        scores: { lorekeeper: 3, builder: 1 },
        insight: 'Quirkies has been featured in LA Weekly and Success Magazine. The project\'s growth from NFTs to a full streetwear brand is a documented Web3 success story.'
      },
      {
        text: 'Clear, direct callouts when things need to change',
        scores: { og: 3, guardian: 1 },
        insight: 'Syntribos (aka Syn), co-founder of Quirkies, entered the crypto space in 2013 and was an early investor in BAYC and Cool Cats before creating the Quirkies universe.'
      },
      {
        text: 'Cryptic hints that keep people guessing',
        scores: { shadow: 3, alchemist: 1 },
        insight: 'The Quirklings collection includes ultra-rare 1-of-1 pieces: celestial beings, skull samurai, and five legendary Dragons with their own evolving storylines.'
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
        scores: { shredder: 3, dreamer: 1 },
        insight: 'The streetwear line includes tech-enabled skate decks, sweatsuits, tees, and hoodies — limited drops with scannable NFC chips that verify authenticity and ownership.'
      },
      {
        text: 'The workshop — where things get built and fixed',
        scores: { builder: 3, guardian: 1 },
        insight: 'The team is building concurrently in Web2 and Web3 — IRL streetwear alongside blockchain infrastructure. The goal: a globally accessible, recognized action-sports brand.'
      },
      {
        text: 'The Pyramid of Incineration — where the burns happen',
        scores: { alchemist: 3, shadow: 1 },
        insight: 'To burn for an INX, you need two fully loaded Pyramids (each with an Orb, Key, Hourglass, and Skateboard) plus two Quirklings with IDs above 5000. Strategy is everything.'
      },
      {
        text: 'The central plaza — where the community gathers',
        scores: { og: 3, lorekeeper: 1 },
        insight: 'Quirkies holders get global access to exclusive IRL events and experiences. The membership tiers (Alpha, Omega, Gamma, Delta) determine the level of access.'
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
        scores: { og: 3, guardian: 1 },
        insight: 'The Quirkies mission statement says it all: "We are above all else entirely inclusive and will always celebrate our own and everyone else\'s quirks."'
      },
      {
        text: 'The wild ride and memories made along the way',
        scores: { shredder: 3, dreamer: 1 },
        insight: 'Along the way, Quirkies have picked up our traits and styles — they\'re companions that become your metaverse persona through several hundred traits of quirkiness.'
      },
      {
        text: 'The systems and infrastructure that held up',
        scores: { builder: 3, lorekeeper: 1 },
        insight: 'The questing system tracks GOO accumulation off-chain, tied to your Quirkie OG. If you un-quest your team, you lose your GOO — rewarding long-term commitment.'
      },
      {
        text: 'The plays you made that nobody saw coming',
        scores: { shadow: 3, alchemist: 1 },
        insight: 'The INX apparel release features scannable technology that verifies authenticity and tracks ownership. The first physical collection to bridge NFT tech into streetwear.'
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
        scores: { builder: 3, alchemist: 1 },
        insight: 'From soft-staking quests to the Pyramid burn mechanics, every system in Quirksville was built to reward loyalty and participation over speculation.'
      },
      {
        text: 'The lore and stories that will be told for generations',
        scores: { lorekeeper: 3, dreamer: 1 },
        insight: 'Quirkies\' story spans ancient mythology, dimensional travel, the Great War, and the INX invasion. The lore is delivered through comics, Twitter, community art, and now — this quiz.'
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
