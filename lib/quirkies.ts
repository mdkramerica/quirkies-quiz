// Quirkies, Quirklings & INX NFT images
// Quirkies Originals: 5,000 NFTs — opensea.io/collection/quirkiesoriginals
// Quirklings: 10,000 NFTs — opensea.io/collection/quirklings
// INX: 2,500 NFTs — opensea.io/collection/inxoriginals

const QUIRKIES_IMG = 'https://quirkies-images.s3.ap-southeast-2.amazonaws.com';
const QUIRKLINGS_IPFS = 'https://ipfs.io/ipfs/bafybeib6rkqikdf7czbrtzjphk5k6cdi44smd5ewwc3ysihwr3g2onpwl4';
const INX_CDN = 'https://dq020ns8dls8j.cloudfront.net/images';

const QUIRKIES_CONTRACT = '0xd4b7d9bb20fa20ddada9ecef8a7355ca983cccb1';
const QUIRKLINGS_CONTRACT = '0x8f1b132e9fd2b9a2b210baa186bf1ae650adf7ac';
const INX_CONTRACT = '0x1Dafd82031eff6863AdF3a25907310FaEE72Ca5f';

const ME_BASE = 'https://magiceden.io/item-details/ethereum';

export type CollectionId = 'quirkies' | 'quirklings' | 'inx';

export interface QuirkiesNFT {
  tokenId: string;
  collection: CollectionId;
  image: string;
  marketplaceUrl: string;
}

function quirkie(tokenId: number): QuirkiesNFT {
  return {
    tokenId: String(tokenId),
    collection: 'quirkies',
    image: `${QUIRKIES_IMG}/${tokenId}.png`,
    marketplaceUrl: `${ME_BASE}/${QUIRKIES_CONTRACT}/${tokenId}`,
  };
}

function quirkling(tokenId: number): QuirkiesNFT {
  return {
    tokenId: String(tokenId),
    collection: 'quirklings',
    image: `${QUIRKLINGS_IPFS}/${tokenId}.png`,
    marketplaceUrl: `${ME_BASE}/${QUIRKLINGS_CONTRACT}/${tokenId}`,
  };
}

function inx(tokenId: number, imageFile: string): QuirkiesNFT {
  return {
    tokenId: String(tokenId),
    collection: 'inx',
    image: `${INX_CDN}/${imageFile}`,
    marketplaceUrl: `${ME_BASE}/${INX_CONTRACT}/${tokenId}`,
  };
}

// 16 featured NFTs across all 3 collections
export const allFeaturedNFTs: QuirkiesNFT[] = [
  quirkie(42),
  quirkie(100),
  quirkie(420),
  quirkie(777),
  quirkie(888),
  quirkie(999),
  quirkie(1337),
  quirkie(1500),
  quirkling(1),
  quirkling(100),
  quirkling(500),
  quirkling(777),
  inx(1, '4956.png'),
  inx(2, '5839.png'),
  inx(3, '3203.png'),
  inx(4, '3154.png'),
];

// 2 NFTs matched to each archetype, mixing collections thematically
export const archetypeNFTs: Record<string, QuirkiesNFT[]> = {
  shredder:   [quirkie(420),  quirkie(42)],
  builder:    [quirkie(1337), quirkie(888)],
  og:         [quirkie(1),    quirkie(100)],
  lorekeeper: [quirkie(777),  quirkling(777)],
  dreamer:    [quirkie(999),  quirkie(1500)],
  guardian:   [quirkling(1),  quirkling(500)],
  alchemist:  [quirkie(200),  inx(3, '3203.png')],
  shadow:     [inx(1, '4956.png'), inx(2, '5839.png')],
};

// 8 images for the homepage gallery (one per archetype)
export const homepageGallery: QuirkiesNFT[] = [
  quirkie(42),
  quirkie(100),
  quirkie(420),
  quirkie(777),
  quirkling(1),
  quirkling(100),
  inx(1, '4956.png'),
  inx(2, '5839.png'),
];

// Cycling companion images for the quiz
export const quizCompanions: QuirkiesNFT[] = [
  quirkie(42),
  quirkie(420),
  quirkie(777),
  quirkie(999),
  quirkling(1),
  quirkling(500),
  inx(1, '4956.png'),
  inx(3, '3203.png'),
];

export const collectionLabels: Record<CollectionId, string> = {
  quirkies: 'Quirkie',
  quirklings: 'Quirkling',
  inx: 'INX',
};
