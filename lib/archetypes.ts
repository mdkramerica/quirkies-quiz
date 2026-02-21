// Quirksville Personality Archetypes

export type ArchetypeId = 
  | 'shredder'
  | 'builder'
  | 'og'
  | 'lorekeeper'
  | 'dreamer'
  | 'guardian'
  | 'alchemist'
  | 'shadow';

export interface Archetype {
  id: ArchetypeId;
  name: string;
  tagline: string;
  description: string;
  traits: {
    antenna: string;
    face: string;
    body: string;
    background: string;
    squad: string;
  };
  traitMeanings: {
    antenna: string;
    face: string;
    body: string;
    background: string;
    squad: string;
  };
  cultureIcons: Array<{
    name: string;
    achievement: string;
    quote: string;
  }>;
  qualities: string[];
  mission: string;
}

export const archetypes: Record<ArchetypeId, Archetype> = {
  shredder: {
    id: 'shredder',
    name: 'The Shredder',
    tagline: 'You ride where others won\'t',
    description: 'You live for the rush. Whether it\'s dropping into a halfpipe or diving into a new mint, you\'re always first in line for the thrill. Quirksville is your playground.',
    traits: {
      antenna: 'Lightning Rod',
      face: 'Stoked Grin',
      body: 'Board Carrier',
      background: 'Sunset Pier',
      squad: 'Wave Riders'
    },
    traitMeanings: {
      antenna: 'You channel raw energy from every direction',
      face: 'Your enthusiasm is contagious',
      body: 'You\'re always ready to shred',
      background: 'You thrive where the action is',
      squad: 'You ride with the fearless ones'
    },
    cultureIcons: [
      {
        name: 'Tony Hawk',
        achievement: 'Landed the first documented 900, revolutionized skateboarding',
        quote: 'I won\'t quit skating until I am physically unable.'
      },
      {
        name: 'Bethany Hamilton',
        achievement: 'Returned to pro surfing after a shark attack at age 13',
        quote: 'Courage doesn\'t mean you don\'t get afraid. Courage means you don\'t let fear stop you.'
      }
    ],
    qualities: [
      'Thrill-seeking',
      'Fearless in the face of risk',
      'First to try new things',
      'Inspires others through action'
    ],
    mission: 'Your Quirkie shreds through Quirksville, turning every obstacle into a launch ramp.'
  },

  builder: {
    id: 'builder',
    name: 'The Builder',
    tagline: 'You construct what others only imagine',
    description: 'Systems, smart contracts, and community infrastructure — you make the ecosystem work. Without you, Quirksville would still be a whitepaper.',
    traits: {
      antenna: 'Signal Amplifier',
      face: 'Focus Lens',
      body: 'Tool Belt',
      background: 'Workshop District',
      squad: 'Dev Crew'
    },
    traitMeanings: {
      antenna: 'You pick up signals others miss',
      face: 'You see through complexity to find solutions',
      body: 'You always have the right tool for the job',
      background: 'Your workshop is where the future gets built',
      squad: 'You build alongside fellow creators'
    },
    cultureIcons: [
      {
        name: 'Vitalik Buterin',
        achievement: 'Co-founder of Ethereum, enabled the NFT ecosystem',
        quote: 'The thing that I often ask startups on top of Ethereum is, would you please tell me why using the Ethereum blockchain is better than using Excel?'
      }
    ],
    qualities: [
      'Problem-solver',
      'Detail-oriented',
      'Builds reliable systems',
      'Thrives on technical challenges'
    ],
    mission: 'Your Quirkie builds the infrastructure that keeps Quirksville running and growing.'
  },

  og: {
    id: 'og',
    name: 'The OG',
    tagline: 'You set the standard others follow',
    description: 'You were here before it was cool. Your conviction built the foundation of this community. When others look for direction, they look to you.',
    traits: {
      antenna: 'Crown Signal',
      face: 'Veteran Gaze',
      body: 'OG Streetwear',
      background: 'Quirksville Plaza',
      squad: 'Founding Circle'
    },
    traitMeanings: {
      antenna: 'Your signal rises above the noise',
      face: 'You\'ve seen it all and stayed true',
      body: 'You wear your history with pride',
      background: 'You stand at the center of it all',
      squad: 'You lead the original crew'
    },
    cultureIcons: [
      {
        name: 'Stacy Peralta',
        achievement: 'Legendary skater, Zephyr team co-founder, shaped modern skate culture',
        quote: 'Skateboarding teaches you how to take a releasing, and to get up and keep going.'
      }
    ],
    qualities: [
      'Natural leader',
      'Community-first mindset',
      'Decisive under pressure',
      'Builds culture through example'
    ],
    mission: 'Your Quirkie leads Quirksville with the conviction of someone who believed from day one.'
  },

  lorekeeper: {
    id: 'lorekeeper',
    name: 'The Lore Keeper',
    tagline: 'You hold the keys to the story',
    description: 'Every quest, every burn, every chapter of the Great War — you know it by heart. You\'re the living memory of Quirksville, and you make sure the story never gets lost.',
    traits: {
      antenna: 'Archive Receiver',
      face: 'Scholar\'s Gaze',
      body: 'Scroll Keeper',
      background: 'The Great Library',
      squad: 'Chroniclers Guild'
    },
    traitMeanings: {
      antenna: 'You receive transmissions from Quirksville\'s past',
      face: 'You study every detail others overlook',
      body: 'You carry the weight of the story',
      background: 'Your knowledge fills entire archives',
      squad: 'You preserve history with fellow keepers'
    },
    cultureIcons: [
      {
        name: 'Punk6529',
        achievement: 'Influential NFT collector and cultural historian of the digital art movement',
        quote: 'NFTs are important because they will be the mechanism by which our cultural heritage is preserved digitally.'
      }
    ],
    qualities: [
      'Methodical researcher',
      'Deep knowledge seeker',
      'Community historian',
      'Connects past to future'
    ],
    mission: 'Your Quirkie guards the lore of Quirksville, making sure every chapter is remembered.'
  },

  dreamer: {
    id: 'dreamer',
    name: 'The Dreamer',
    tagline: 'You imagine worlds that don\'t exist yet',
    description: 'While others see what Quirksville is, you see what it could become. Your vision stretches beyond the next drop — you\'re designing the future of the entire ecosystem.',
    traits: {
      antenna: 'Vision Pulse',
      face: 'Horizon Gaze',
      body: 'Star Compass',
      background: 'Neon Skyline',
      squad: 'Visionary Collective'
    },
    traitMeanings: {
      antenna: 'You pick up frequencies from the future',
      face: 'You see possibilities before anyone else',
      body: 'You navigate by vision, not just data',
      background: 'Your dreams light up the horizon',
      squad: 'You inspire others to think bigger'
    },
    cultureIcons: [
      {
        name: 'Virgil Abloh',
        achievement: 'Founder of Off-White, artistic director at Louis Vuitton, redefined streetwear',
        quote: 'Everything I do is for the 17-year-old version of myself.'
      }
    ],
    qualities: [
      'Visionary thinker',
      'Future-focused',
      'Inspires the community',
      'Turns ideas into movements'
    ],
    mission: 'Your Quirkie dreams up the next era of Quirksville — and makes believers out of everyone.'
  },

  guardian: {
    id: 'guardian',
    name: 'The Guardian',
    tagline: 'You defend what the community built',
    description: 'When the INX attack, you\'re on the front line. You protect Quirksville with Quirkling energy — loyal, brave, and always ready. The community sleeps easy because you don\'t.',
    traits: {
      antenna: 'Shield Beacon',
      face: 'Watchful Eyes',
      body: 'Battle Ready',
      background: 'Quirksville Walls',
      squad: 'Quirkling Defense Force'
    },
    traitMeanings: {
      antenna: 'You detect threats before they arrive',
      face: 'Nothing gets past your watch',
      body: 'You\'re always geared up and ready',
      background: 'You patrol the borders of Quirksville',
      squad: 'You stand with the Quirklings in defense'
    },
    cultureIcons: [
      {
        name: 'Laird Hamilton',
        achievement: 'Big wave surfing pioneer who pushed the limits of what\'s survivable',
        quote: 'Make sure your worst enemy doesn\'t live between your own two ears.'
      }
    ],
    qualities: [
      'Fiercely protective',
      'Reliable under pressure',
      'Always prepared',
      'Community-first loyalty'
    ],
    mission: 'Your Quirkie stands guard over Quirksville, ensuring the community stays strong against any threat.'
  },

  alchemist: {
    id: 'alchemist',
    name: 'The Alchemist',
    tagline: 'You turn GOO into gold',
    description: 'Burns, quests, pyramids — you see opportunity where others see complexity. You experiment with the mechanics, hack the meta, and always find the edge. GOO runs through your veins.',
    traits: {
      antenna: 'GOO Sensor',
      face: 'Experiment Eyes',
      body: 'Alchemist\'s Kit',
      background: 'The Pyramid Chamber',
      squad: 'GOO Masters Guild'
    },
    traitMeanings: {
      antenna: 'You sense GOO opportunities instantly',
      face: 'You see value others overlook',
      body: 'You carry the tools of transformation',
      background: 'The Pyramid of Incineration is your domain',
      squad: 'You collaborate with fellow masters of the burn'
    },
    cultureIcons: [
      {
        name: 'Beeple',
        achievement: 'Digital artist whose Everydays sold for $69M, pioneered the NFT art movement',
        quote: 'The technology is just a tool. The art is what matters.'
      }
    ],
    qualities: [
      'Creative strategist',
      'Risk-taker with purpose',
      'Sees opportunity in complexity',
      'Masters the meta'
    ],
    mission: 'Your Quirkie experiments with the alchemy of Quirksville — turning burns into bounty and GOO into legend.'
  },

  shadow: {
    id: 'shadow',
    name: 'The Shadow',
    tagline: 'You play by your own rules',
    description: 'INX energy runs deep. You don\'t follow the crowd — you move in the dark, make power plays, and keep everyone guessing. Edgy, strategic, and always one step ahead.',
    traits: {
      antenna: 'Dark Frequency',
      face: 'INX Mask',
      body: 'Stealth Gear',
      background: 'The Deep',
      squad: 'INX Operatives'
    },
    traitMeanings: {
      antenna: 'You tune into frequencies others can\'t hear',
      face: 'Your intentions stay hidden until you strike',
      body: 'You move without being detected',
      background: 'You operate from the depths',
      squad: 'You run with the INX — feared and respected'
    },
    cultureIcons: [
      {
        name: 'Banksy',
        achievement: 'Anonymous street artist whose work challenges authority and convention',
        quote: 'Art should comfort the disturbed and disturb the comfortable.'
      }
    ],
    qualities: [
      'Strategically minded',
      'Independent operator',
      'Unpredictable edge',
      'Thrives in chaos'
    ],
    mission: 'Your Quirkie moves through the shadows of Quirksville — an INX force that keeps the game interesting.'
  }
};
