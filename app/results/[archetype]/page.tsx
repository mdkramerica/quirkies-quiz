'use client';

import { archetypes, ArchetypeId } from '@/lib/archetypes';
import { logQuizCompletion } from '@/lib/supabase';
import { archetypeNFTs, collectionLabels } from '@/lib/quirkies';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

const archetypeEmojis: Record<string, string> = {
  shredder:   '🛹',
  builder:    '🔧',
  og:         '👑',
  lorekeeper: '📜',
  dreamer:    '✨',
  guardian:   '🛡️',
  alchemist:  '🧪',
  shadow:     '🦑',
};

export default function ResultPage() {
  const params = useParams();
  const archetypeId = params.archetype as ArchetypeId;
  const archetype = archetypes[archetypeId];
  const matchedNFTs = archetypeNFTs[archetypeId] ?? [];
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (archetype) {
      logQuizCompletion(archetype.id);
    }
  }, [archetype]);

  const quizUrl = typeof window !== 'undefined' ? window.location.origin : 'https://quirkies-quiz-production.up.railway.app';
  const emoji = archetypeEmojis[archetypeId] ?? '🎯';

  const tweetText = [
    `${emoji} I just discovered my Quirksville archetype — I'm ${archetype?.name}!`,
    ``,
    `"${archetype?.tagline}"`,
    ``,
    `12 questions. Quirksville vibes. Find yours 👇`,
    quizUrl,
    ``,
    `#Quirkies #Quirksville #Quirklings #INX`,
  ].join('\n');

  const handleCopy = () => {
    if (typeof window !== 'undefined') {
      navigator.clipboard.writeText(window.location.href).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      });
    }
  };

  if (!archetype) {
    return (
      <main className="min-h-screen bg-quirksville flex items-center justify-center">
        <div className="glass border border-white/10 rounded-sm p-12 text-center">
          <p className="font-condensed text-slate-400 mb-4 uppercase tracking-widest text-sm">Error</p>
          <h1 className="font-display text-4xl text-white mb-6">Archetype Not Found</h1>
          <Link href="/quiz" className="font-condensed text-[#39FF14] hover:text-white transition-colors uppercase tracking-widest text-sm">
            &larr; Retake Quiz
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-quirksville p-4 overflow-x-hidden pb-safe">

      {/* Ambient glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-[#39FF14]/5 blur-[130px]" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] rounded-full bg-purple-900/15 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto pt-6 sm:pt-10">

        {/* Nav */}
        <div className="flex items-center justify-between mb-8 sm:mb-14">
          <Link href="/" className="font-display text-xl tracking-widest text-white/50 hover:text-white transition-colors">
            QUIRKIES
          </Link>
          <Link href="/quiz" className="font-condensed text-xs uppercase tracking-widest text-slate-500 hover:text-[#39FF14] transition-colors py-2 px-1">
            Retake Quiz
          </Link>
        </div>

        {/* HERO REVEAL */}
        <div className="text-center mb-10 sm:mb-16 animate-in">
          <p className="font-condensed text-xs uppercase tracking-[0.4em] text-[#39FF14] mb-3">
            Quest Complete &mdash; Your Quirk Is
          </p>
          <h1 className="font-display text-[clamp(3rem,14vw,8rem)] leading-none text-white text-glow-lime mb-4">
            {archetype.name.toUpperCase()}
          </h1>
          <div className="flex items-center justify-center gap-4 mb-5 sm:mb-6">
            <div className="h-px w-16 sm:w-20 bg-gradient-to-r from-transparent to-[#39FF14]/50" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14]" style={{boxShadow: '0 0 8px #39FF14'}} />
            <div className="h-px w-16 sm:w-20 bg-gradient-to-l from-transparent to-[#39FF14]/50" />
          </div>
          <p className="font-condensed italic text-xl sm:text-2xl text-[#E040FB] mb-5 sm:mb-6">
            &ldquo;{archetype.tagline}&rdquo;
          </p>
          <p className="font-condensed text-base sm:text-xl text-slate-300 max-w-xl mx-auto leading-relaxed">
            {archetype.description}
          </p>
        </div>

        {/* TRAITS */}
        <div className="glass border border-[#39FF14]/20 border-glow-lime rounded-sm p-5 sm:p-8 mb-6 sm:mb-8">
          <p className="font-condensed text-xs uppercase tracking-[0.4em] text-[#39FF14] mb-2">Character Profile</p>
          <h2 className="font-display text-3xl sm:text-4xl text-white mb-6 sm:mb-8">
            YOUR {archetype.name.toUpperCase()} TRAITS
          </h2>
          <div className="space-y-5 sm:space-y-6">
            {Object.entries(archetype.traits).map(([key, value]) => {
              const meaning = archetype.traitMeanings[key as keyof typeof archetype.traitMeanings];
              return (
                <div key={key} className="border-l-2 border-[#39FF14]/40 pl-4 sm:pl-6">
                  <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[#39FF14] mb-1">
                    {key}
                  </p>
                  <p className="font-display text-xl sm:text-2xl text-white mb-1">
                    {value}
                  </p>
                  <p className="font-condensed text-sm sm:text-base text-slate-400">
                    {meaning}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CULTURE ICONS */}
        <div className="glass border border-white/10 rounded-sm p-5 sm:p-8 mb-6 sm:mb-8" style={{background: 'rgba(123, 47, 255, 0.08)'}}>
          <p className="font-condensed text-xs uppercase tracking-[0.4em] text-[#E040FB]/80 mb-2">Inspiration</p>
          <h2 className="font-display text-3xl sm:text-4xl text-white mb-6 sm:mb-8">
            CULTURE ICONS LIKE YOU
          </h2>
          <div className="space-y-6 sm:space-y-8">
            {archetype.cultureIcons.map((icon, index) => (
              <div key={index} className="border-l-2 border-[#E040FB]/40 pl-4 sm:pl-6">
                <p className="font-display text-xl sm:text-2xl text-white mb-1">
                  {icon.name}
                </p>
                <p className="font-condensed text-xs sm:text-sm text-[#E040FB]/80 uppercase tracking-widest mb-2 sm:mb-3">
                  {icon.achievement}
                </p>
                <p className="font-condensed italic text-slate-300 text-base sm:text-lg leading-relaxed">
                  &ldquo;{icon.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* QUALITIES */}
        <div className="mb-6 sm:mb-8">
          <p className="font-condensed text-xs uppercase tracking-[0.4em] text-[#39FF14] mb-2">Your Profile</p>
          <h2 className="font-display text-3xl sm:text-4xl text-white mb-5 sm:mb-6">
            {archetype.name.toUpperCase()} QUALITIES
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3">
            {archetype.qualities.map((quality, index) => (
              <div
                key={index}
                className="glass border border-white/10 rounded-sm p-4 sm:p-5 flex items-center gap-3 sm:gap-4 hover:border-[#39FF14]/30 transition-colors"
              >
                <span className="font-display text-[#39FF14] text-lg leading-none flex-shrink-0">&#x2726;</span>
                <span className="font-condensed text-slate-200 text-sm sm:text-base">{quality}</span>
              </div>
            ))}
          </div>
        </div>

        {/* MISSION */}
        <div className="glass-dark border border-[#39FF14]/20 border-glow-lime rounded-sm p-6 sm:p-10 mb-8 sm:mb-10 text-center">
          <p className="font-condensed text-xs uppercase tracking-[0.4em] text-[#39FF14] mb-3 sm:mb-4">Your Quest</p>
          <p className="font-condensed text-lg sm:text-2xl text-white leading-relaxed">
            {archetype.mission}
          </p>
        </div>

        {/* NFT MATCH */}
        <div className="mb-8 sm:mb-10">
          <p className="font-condensed text-xs uppercase tracking-[0.4em] text-[#39FF14] mb-2">Your Match</p>
          <h2 className="font-display text-3xl sm:text-4xl text-white mb-2">YOUR NFTs</h2>
          <p className="font-condensed text-slate-400 text-sm sm:text-base mb-6 sm:mb-8">
            These NFTs from the Quirkies ecosystem share your {archetype.name.toLowerCase()} energy.
          </p>

          <div className="grid grid-cols-2 gap-3 sm:gap-5 mb-6">
            {matchedNFTs.map((nft) => (
              <a
                key={`${nft.collection}-${nft.tokenId}`}
                href={nft.marketplaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative"
                style={{borderRadius: '6px', overflow: 'hidden', border: '1px solid rgba(57,255,20,0.3)', boxShadow: '0 0 20px rgba(57,255,20,0.1)'}}
              >
                <Image
                  src={nft.image}
                  alt={`${collectionLabels[nft.collection]} #${nft.tokenId}`}
                  width={400}
                  height={400}
                  style={{objectFit: 'cover', width: '100%', height: 'auto', display: 'block', transition: 'transform 0.4s'}}
                  className="group-hover:scale-105"
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{background: 'rgba(57,255,20,0.08)'}}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span style={{fontFamily: '"Bebas Neue", sans-serif', fontSize: 'clamp(10px,3vw,14px)', color: '#39FF14', letterSpacing: '0.12em', background: 'rgba(8,8,14,0.85)', padding: '5px 10px', borderRadius: '2px'}}>VIEW ON MAGIC EDEN &rarr;</span>
                  </div>
                </div>
                <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, padding: '6px 10px', background: 'linear-gradient(to top, rgba(8,8,14,0.95), transparent)'}}>
                  <p style={{fontFamily: '"Bebas Neue", "Arial Narrow", sans-serif', fontSize: 'clamp(13px,4vw,18px)', color: '#ffffff', letterSpacing: '0.05em'}}>{collectionLabels[nft.collection]} #{nft.tokenId}</p>
                  <p style={{fontFamily: '"Barlow Condensed", sans-serif', fontSize: '10px', color: 'rgba(57,255,20,0.7)', letterSpacing: '0.15em', textTransform: 'uppercase'}}>
                    {archetype.name} Energy
                  </p>
                </div>
              </a>
            ))}
          </div>

          <a
            href="https://magiceden.io/collections/ethereum/quirkiesoriginals"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block font-condensed font-bold text-sm uppercase tracking-widest px-6 sm:px-8 py-4 border border-[#39FF14]/50 text-[#39FF14] hover:border-[#39FF14] hover:text-white hover:bg-[#39FF14]/10 transition-all duration-200 rounded-sm border-glow-lime"
          >
            Browse All Collections &rarr;
          </a>
        </div>

        {/* CTA CARDS */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-5 mb-8 sm:mb-10">
          <div className="glass border border-white/10 rounded-sm p-5 sm:p-7 hover:border-white/20 transition-colors">
            <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[#E040FB] mb-3">The Brand</p>
            <h3 className="font-display text-2xl sm:text-3xl text-white mb-3">STREETWEAR</h3>
            <p className="font-condensed text-slate-400 text-sm mb-5 sm:mb-6 leading-relaxed">
              Tech-enabled apparel. Limited drops. Surf &amp; skate culture meets Web3 innovation.
            </p>
            <a
              href="https://quirkiesstreetwear.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-condensed font-semibold text-sm uppercase tracking-widest text-[#E040FB] hover:text-white transition-colors"
            >
              Shop Now &rarr;
            </a>
          </div>

          <div className="glass border border-white/10 rounded-sm p-5 sm:p-7 hover:border-white/20 transition-colors">
            <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[#39FF14] mb-3">The Ecosystem</p>
            <h3 className="font-display text-2xl sm:text-3xl text-white mb-3">QUIRKSVILLE</h3>
            <p className="font-condensed text-slate-400 text-sm mb-5 sm:mb-6 leading-relaxed">
              Explore Quirkies, Quirklings, INX, GOO questing, and the full Quirksville universe.
            </p>
            <a
              href="https://www.quirkies360.com/nft"
              target="_blank"
              rel="noopener noreferrer"
              className="font-condensed font-semibold text-sm uppercase tracking-widest text-[#39FF14] hover:text-white transition-colors"
            >
              Explore &rarr;
            </a>
          </div>
        </div>

        {/* SHARE */}
        <div
          className="rounded-sm p-8 sm:p-10 mb-6 text-center"
          style={{
            background: 'linear-gradient(135deg, rgba(57,255,20,0.06) 0%, rgba(224,64,251,0.10) 100%)',
            border: '1px solid rgba(57,255,20,0.25)',
            boxShadow: '0 0 40px rgba(57,255,20,0.06)',
          }}
        >
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full" style={{background: 'rgba(57,255,20,0.08)', border: '1px solid rgba(57,255,20,0.2)'}}>
            <span style={{width: 6, height: 6, borderRadius: '50%', background: '#39FF14', boxShadow: '0 0 8px #39FF14', display: 'inline-block'}} />
            <span className="font-condensed text-xs uppercase tracking-[0.4em] text-[#39FF14]">Quest Debrief</span>
          </div>

          <h2 className="font-display text-4xl sm:text-5xl text-white mb-3" style={{textShadow: '0 0 30px rgba(57,255,20,0.3)'}}>
            SHARE YOUR QUIRK
          </h2>
          <p className="font-condensed text-slate-400 text-lg mb-8 max-w-md mx-auto">
            Challenge your squad. Who else is built for Quirksville?
          </p>

          {/* Tweet preview card */}
          <div
            className="rounded-sm p-5 mb-8 text-left mx-auto max-w-lg"
            style={{background: 'rgba(8,8,14,0.8)', border: '1px solid rgba(255,255,255,0.08)'}}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center text-base font-bold" style={{background: 'linear-gradient(135deg, #39FF14, #7B2FFF)'}}>
                Q
              </div>
              <div>
                <p className="font-condensed text-white text-sm leading-none">Quirksville Quiz</p>
                <p className="font-condensed text-slate-500 text-xs">@quirkiesnft</p>
              </div>
            </div>
            <p className="font-condensed text-slate-200 text-sm leading-relaxed whitespace-pre-line">
              {emoji} I just discovered my Quirksville archetype — I&apos;m <span className="text-[#39FF14] font-bold">{archetype.name}</span>!{'\n\n'}
              <span className="text-[#E040FB]/90 italic">&ldquo;{archetype.tagline}&rdquo;</span>{'\n\n'}
              12 questions. Quirksville vibes. Find yours 👇{'\n'}
              <span className="text-[#1DA1F2]">{quizUrl}</span>{'\n\n'}
              <span className="text-slate-500">#Quirkies #Quirksville #Quirklings #INX</span>
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 font-condensed font-bold text-base uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-200"
              style={{
                background: 'linear-gradient(135deg, #39FF1422, #1DA1F222)',
                border: '1.5px solid #1DA1F2',
                color: '#ffffff',
                boxShadow: '0 0 20px rgba(29,161,242,0.2)',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 35px rgba(29,161,242,0.45)'; (e.currentTarget as HTMLAnchorElement).style.background = 'linear-gradient(135deg, #1DA1F233, #39FF1422)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 0 20px rgba(29,161,242,0.2)'; (e.currentTarget as HTMLAnchorElement).style.background = 'linear-gradient(135deg, #39FF1422, #1DA1F222)'; }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" style={{color: '#1DA1F2'}}>
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
              Post to X / Twitter
            </a>

            <button
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-3 font-condensed font-bold text-base uppercase tracking-widest px-8 py-4 rounded-sm transition-all duration-200"
              style={{
                background: copied ? 'rgba(57,255,20,0.15)' : 'rgba(255,255,255,0.04)',
                border: copied ? '1.5px solid rgba(57,255,20,0.8)' : '1.5px solid rgba(255,255,255,0.2)',
                color: copied ? '#39FF14' : 'rgba(255,255,255,0.7)',
              }}
            >
              {copied ? (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  Link Copied!
                </>
              ) : (
                <>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M10 13a5 5 0 007.54.54l3-3a5 5 0 00-7.07-7.07l-1.72 1.71"/>
                    <path d="M14 11a5 5 0 00-7.54-.54l-3 3a5 5 0 007.07 7.07l1.71-1.71"/>
                  </svg>
                  Copy Link
                </>
              )}
            </button>
          </div>

          <p className="font-condensed text-slate-600 text-xs mt-6 uppercase tracking-widest">
            8 archetypes &middot; 12 questions &middot; quirksville energy
          </p>
        </div>

      </div>
    </main>
  );
}
