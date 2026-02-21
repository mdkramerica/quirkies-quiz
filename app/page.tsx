import Link from 'next/link';
import Image from 'next/image';
import { homepageGallery, collectionLabels } from '@/lib/quirkies';

export default function Home() {
  return (
    <main className="min-h-screen bg-quirksville text-white overflow-x-hidden">

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 glass-dark border-b border-lime-500/10">
        <span className="font-display text-2xl tracking-widest text-white">QUIRKIES</span>
        <Link
          href="/quiz"
          className="font-condensed font-semibold text-sm uppercase tracking-widest px-5 py-2 border border-[#39FF14]/40 text-[#39FF14] hover:border-[#39FF14] hover:text-white hover:bg-[#39FF14]/10 transition-all duration-200 rounded-sm"
        >
          Take the Quiz
        </Link>
      </nav>

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20">

        {/* Ambient glow orbs */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-[#39FF14]/5 blur-[120px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] rounded-full bg-purple-900/20 blur-[100px]" />
          <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-[#E040FB]/10 blur-[80px]" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto">

          <p className="font-condensed text-sm uppercase tracking-[0.4em] text-[#39FF14] mb-6 animate-in" style={{animationDelay: '0ms'}}>
            Welcome to Quirksville
          </p>

          <h1 className="font-display text-[clamp(4rem,14vw,10rem)] leading-none text-white text-glow-lime mb-6 animate-in" style={{animationDelay: '100ms'}}>
            EMBRACE<br />YOUR QUIRK
          </h1>

          {/* Divider */}
          <div className="flex items-center justify-center gap-4 mb-8 animate-in" style={{animationDelay: '200ms'}}>
            <div className="h-px w-24 bg-gradient-to-r from-transparent to-[#39FF14]/60" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14]" style={{boxShadow: '0 0 8px #39FF14'}} />
            <div className="h-px w-24 bg-gradient-to-l from-transparent to-[#39FF14]/60" />
          </div>

          <p className="font-condensed italic text-2xl md:text-3xl text-[#E040FB] mb-4 animate-in" style={{animationDelay: '250ms'}}>
            &ldquo;We celebrate our own and everyone else&apos;s quirks.&rdquo;
          </p>
          <p className="font-condensed text-lg text-slate-300 mb-2 animate-in" style={{animationDelay: '300ms'}}>
            An art-based project rooted in surf, skate &amp; streetwear culture.
          </p>
          <p className="font-condensed font-semibold text-xl text-white mb-12 animate-in" style={{animationDelay: '350ms'}}>
            Quirkies. Quirklings. INX. One universe.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in" style={{animationDelay: '400ms'}}>
            <Link
              href="/quiz"
              className="font-condensed font-bold text-lg uppercase tracking-widest px-10 py-4 bg-[#39FF14]/10 border border-[#39FF14]/60 text-[#39FF14] hover:bg-[#39FF14]/20 hover:border-[#39FF14] hover:text-white transition-all duration-300 rounded-sm border-glow-lime"
            >
              Discover Your Quirk
            </Link>
            <a
              href="https://magiceden.io/collections/ethereum/quirkiesoriginals"
              target="_blank"
              rel="noopener noreferrer"
              className="font-condensed font-semibold text-lg uppercase tracking-widest px-10 py-4 border border-white/20 text-white/70 hover:border-white/50 hover:text-white transition-all duration-300 rounded-sm"
            >
              Explore the Collection
            </a>
          </div>
        </div>

        {/* Floating NFT previews — desktop only */}
        <div className="hidden lg:block pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-1/3 left-8 -translate-y-1/2 opacity-70 animate-in" style={{animationDelay: '500ms'}}>
            <div style={{border: '1px solid rgba(57,255,20,0.35)', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 0 24px rgba(57,255,20,0.15)', width: 110, height: 110}}>
              <Image src={homepageGallery[0].image} alt={`${collectionLabels[homepageGallery[0].collection]} #${homepageGallery[0].tokenId}`} width={110} height={110} style={{objectFit: 'cover'}} />
            </div>
            <p style={{textAlign: 'center', color: 'rgba(57,255,20,0.6)', fontSize: '10px', fontFamily: '"Barlow Condensed", sans-serif', letterSpacing: '0.15em', marginTop: '6px'}}>#{homepageGallery[0].tokenId}</p>
          </div>
          <div className="absolute top-1/4 right-8 opacity-70 animate-in" style={{animationDelay: '600ms'}}>
            <div style={{border: '1px solid rgba(57,255,20,0.35)', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 0 24px rgba(57,255,20,0.15)', width: 110, height: 110}}>
              <Image src={homepageGallery[6].image} alt={`${collectionLabels[homepageGallery[6].collection]} #${homepageGallery[6].tokenId}`} width={110} height={110} style={{objectFit: 'cover'}} />
            </div>
            <p style={{textAlign: 'center', color: 'rgba(224,64,251,0.6)', fontSize: '10px', fontFamily: '"Barlow Condensed", sans-serif', letterSpacing: '0.15em', marginTop: '6px'}}>INX #{homepageGallery[6].tokenId}</p>
          </div>
          <div className="absolute bottom-1/3 left-16 opacity-50 animate-in" style={{animationDelay: '700ms'}}>
            <div style={{border: '1px solid rgba(123,47,255,0.4)', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 0 20px rgba(123,47,255,0.15)', width: 80, height: 80}}>
              <Image src={homepageGallery[4].image} alt={`${collectionLabels[homepageGallery[4].collection]} #${homepageGallery[4].tokenId}`} width={80} height={80} style={{objectFit: 'cover'}} />
            </div>
          </div>
          <div className="absolute bottom-1/4 right-16 opacity-50 animate-in" style={{animationDelay: '800ms'}}>
            <div style={{border: '1px solid rgba(123,47,255,0.4)', borderRadius: '4px', overflow: 'hidden', boxShadow: '0 0 20px rgba(123,47,255,0.15)', width: 80, height: 80}}>
              <Image src={homepageGallery[3].image} alt={`${collectionLabels[homepageGallery[3].collection]} #${homepageGallery[3].tokenId}`} width={80} height={80} style={{objectFit: 'cover'}} />
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-12 bg-gradient-to-b from-transparent to-[#39FF14]" />
        </div>
      </section>

      {/* Mission Statement */}
      <section className="relative py-14 sm:py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="glass border border-[#39FF14]/20 border-glow-lime rounded-sm p-6 sm:p-10 text-center">
            <p className="font-condensed text-lg sm:text-xl text-slate-200 leading-relaxed">
              Quirkies is a cutting-edge streetwear brand born from Web3. We celebrate individuality, creativity, and community — proving that{' '}
              <span className="text-[#39FF14] font-semibold">everyone&apos;s quirks deserve to shine</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="py-14 sm:py-20 px-4">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-10 sm:mb-14">
            <p className="font-condensed text-sm uppercase tracking-[0.4em] text-[#39FF14] mb-2">The Universe</p>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl text-white">THREE PILLARS</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-4 sm:gap-6">

            {/* The Characters */}
            <div className="glass border border-white/10 rounded-sm p-6 sm:p-8 group hover:border-[#39FF14]/40 hover-glow transition-all duration-300">
              <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[#39FF14] mb-4">Chapter I</p>
              <h3 className="font-display text-4xl text-white mb-4">THE CHARACTERS</h3>
              <div className="h-px bg-gradient-to-r from-[#39FF14]/40 to-transparent mb-6" />
              <p className="font-condensed text-slate-300 mb-6 leading-relaxed">
                5,000 Quirkies Originals. 10,000 Quirklings. 2,500 INX. Three collections, one universe — Quirksville.
              </p>
              <a
                href="https://www.quirkies360.com/nft"
                target="_blank"
                rel="noopener noreferrer"
                className="font-condensed font-semibold text-sm uppercase tracking-widest text-[#39FF14] hover:text-white transition-colors"
              >
                Explore Collections &rarr;
              </a>
            </div>

            {/* The Culture */}
            <div className="glass border border-white/10 rounded-sm p-6 sm:p-8 group hover:border-[#39FF14]/40 hover-glow transition-all duration-300">
              <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[#E040FB] mb-4">Chapter II</p>
              <h3 className="font-display text-4xl text-white mb-4">THE CULTURE</h3>
              <div className="h-px bg-gradient-to-r from-[#E040FB]/40 to-transparent mb-6" />
              <p className="font-condensed text-slate-300 mb-6 leading-relaxed">
                Surf. Skate. Streetwear. Quirkies blends action-sports culture with Web3 innovation and tech-enabled apparel.
              </p>
              <a
                href="https://quirkiesstreetwear.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-condensed font-semibold text-sm uppercase tracking-widest text-[#E040FB] hover:text-white transition-colors"
              >
                Shop Streetwear &rarr;
              </a>
            </div>

            {/* The Quest */}
            <div className="glass border border-white/10 rounded-sm p-6 sm:p-8 group hover:border-[#39FF14]/40 hover-glow transition-all duration-300">
              <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[#FF6B00] mb-4">Chapter III</p>
              <h3 className="font-display text-4xl text-white mb-4">THE QUEST</h3>
              <div className="h-px bg-gradient-to-r from-[#FF6B00]/40 to-transparent mb-6" />
              <p className="font-condensed text-slate-300 mb-6 leading-relaxed">
                GOO questing, the Pyramid of Incineration, the Great Burn — an evolving ecosystem of rewards and strategy.
              </p>
              <a
                href="https://www.quirkies360.com/questing"
                target="_blank"
                rel="noopener noreferrer"
                className="font-condensed font-semibold text-sm uppercase tracking-widest text-[#FF6B00] hover:text-white transition-colors"
              >
                Learn About Questing &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quiz CTA Banner */}
      <section className="py-16 sm:py-24 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="relative glass-dark border border-[#39FF14]/20 border-glow-lime rounded-sm p-8 sm:p-12 md:p-14 text-center overflow-hidden">
            <div className="pointer-events-none absolute inset-0">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-40 rounded-full bg-[#39FF14]/5 blur-[80px]" />
            </div>
            <p className="font-condensed text-sm uppercase tracking-[0.4em] text-[#39FF14] mb-4">Discover Your Quirk</p>
            <h2 className="font-display text-[clamp(2.8rem,10vw,8rem)] leading-none text-white text-glow-lime mb-5 sm:mb-6">
              WHO ARE YOU<br />IN QUIRKSVILLE?
            </h2>
            <p className="font-condensed text-lg sm:text-xl text-slate-300 mb-8 sm:mb-10 max-w-xl mx-auto">
              12 questions. Quirksville vibes. Find which character from the Quirkies universe matches your energy.
            </p>
            <Link
              href="/quiz"
              className="inline-block font-condensed font-bold text-base sm:text-xl uppercase tracking-widest px-8 sm:px-14 py-4 sm:py-5 bg-[#39FF14]/15 border border-[#39FF14]/70 text-[#39FF14] hover:bg-[#39FF14]/25 hover:border-[#39FF14] hover:text-white transition-all duration-300 rounded-sm border-glow-lime"
            >
              Begin Your Quest
            </Link>
          </div>
        </div>
      </section>

      {/* NFT Gallery */}
      <section className="py-14 sm:py-20 px-4 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <p className="font-condensed text-xs uppercase tracking-[0.4em] text-[#39FF14] mb-2">The Collections</p>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl text-white mb-3 sm:mb-4">THE QUIRKSVILLE NFTs</h2>
            <p className="font-condensed text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
              Quirkies Originals, Quirklings, and INX — each one is unique, each one tells a story.
            </p>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 sm:gap-3 mb-8 sm:mb-10">
            {homepageGallery.map((nft) => (
              <a
                key={`${nft.collection}-${nft.tokenId}`}
                href={nft.marketplaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden"
                style={{borderRadius: '4px', border: '1px solid rgba(255,255,255,0.12)'}}
              >
                <Image
                  src={nft.image}
                  alt={`${collectionLabels[nft.collection]} #${nft.tokenId}`}
                  width={180}
                  height={180}
                  style={{objectFit: 'cover', width: '100%', height: 'auto', display: 'block', transition: 'transform 0.3s'}}
                  className="group-hover:scale-110"
                />
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" style={{background: 'rgba(57,255,20,0.15)', borderBottom: '2px solid rgba(57,255,20,0.7)'}}>
                  <div className="absolute bottom-0 left-0 right-0 p-1.5">
                    <p style={{fontFamily: '"Barlow Condensed", sans-serif', fontSize: '10px', color: '#39FF14', letterSpacing: '0.1em', textAlign: 'center'}}>#{nft.tokenId}</p>
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="text-center">
            <a
              href="https://magiceden.io/collections/ethereum/quirkiesoriginals"
              target="_blank"
              rel="noopener noreferrer"
              className="font-condensed font-semibold text-sm uppercase tracking-widest text-[#39FF14] hover:text-white transition-colors"
            >
              Browse on Magic Eden &rarr;
            </a>
          </div>
        </div>
      </section>

      {/* Ecosystem */}
      <section className="py-14 sm:py-20 px-4 border-t border-white/5">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-10 sm:mb-14">
            <p className="font-condensed text-sm uppercase tracking-[0.4em] text-[#FF6B00] mb-2">The Ecosystem</p>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl text-white mb-4">QUIRKSVILLE WORLD</h2>
            <p className="font-condensed text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
              Quirkies is more than art. It&apos;s a living ecosystem of questing, burns, lore, and community.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 mb-8 sm:mb-12">

            {/* GOO Questing */}
            <div className="glass border border-white/10 rounded-sm p-6 sm:p-8 group hover:border-[#FF6B00]/30 transition-all duration-300 hover-glow-orange">
              <div className="flex items-start gap-4 mb-5">
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{background: 'rgba(255,107,0,0.12)', border: '1px solid rgba(255,107,0,0.3)'}}>
                  🧪
                </div>
                <div>
                  <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[#FF6B00] mb-1">Currency</p>
                  <h3 className="font-display text-2xl sm:text-3xl text-white leading-tight">GOO QUESTING</h3>
                </div>
              </div>
              <div className="h-px bg-gradient-to-r from-[#FF6B00]/30 to-transparent mb-5" />
              <p className="font-condensed text-slate-300 leading-relaxed mb-5 text-sm sm:text-base">
                Team a Quirkie with one or more Quirklings to quest for <span className="text-[#FF6B00] font-semibold">GOO</span> — the off-chain XP currency of Quirksville. Alpha Sets earn 2.5x, 1-of-1s earn even more.
              </p>
              <a
                href="https://www.quirkies360.com/questing"
                target="_blank"
                rel="noopener noreferrer"
                className="font-condensed font-semibold text-xs uppercase tracking-widest text-[#FF6B00] hover:text-white transition-colors"
              >
                Learn About GOO &rarr;
              </a>
            </div>

            {/* Alpha Sets */}
            <div className="glass border border-white/10 rounded-sm p-6 sm:p-8 group hover:border-[#FF6B00]/30 transition-all duration-300 hover-glow-orange">
              <div className="flex items-start gap-4 mb-5">
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{background: 'rgba(255,107,0,0.12)', border: '1px solid rgba(255,107,0,0.3)'}}>
                  🔗
                </div>
                <div>
                  <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[#FF6B00] mb-1">Pairing</p>
                  <h3 className="font-display text-2xl sm:text-3xl text-white leading-tight">ALPHA SETS</h3>
                </div>
              </div>
              <div className="h-px bg-gradient-to-r from-[#FF6B00]/30 to-transparent mb-5" />
              <p className="font-condensed text-slate-300 leading-relaxed mb-5 text-sm sm:text-base">
                Pair a Quirkie with its <span className="text-[#FF6B00] font-semibold">matching ID# Quirkling</span> to form an Alpha Set — the highest tier of community membership, unlocking exclusive rewards and benefits.
              </p>
              <a
                href="https://www.quirkies360.com/quirkies"
                target="_blank"
                rel="noopener noreferrer"
                className="font-condensed font-semibold text-xs uppercase tracking-widest text-[#FF6B00] hover:text-white transition-colors"
              >
                Explore Alpha Sets &rarr;
              </a>
            </div>

            {/* The Great War */}
            <div className="glass border border-white/10 rounded-sm p-6 sm:p-8 group hover:border-[#E040FB]/30 transition-all duration-300 hover-glow-pink">
              <div className="flex items-start gap-4 mb-5">
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{background: 'rgba(224,64,251,0.12)', border: '1px solid rgba(224,64,251,0.3)'}}>
                  ⚔️
                </div>
                <div>
                  <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[#E040FB] mb-1">Lore</p>
                  <h3 className="font-display text-2xl sm:text-3xl text-white leading-tight">THE GREAT WAR</h3>
                </div>
              </div>
              <div className="h-px bg-gradient-to-r from-[#E040FB]/30 to-transparent mb-5" />
              <p className="font-condensed text-slate-300 leading-relaxed mb-5 text-sm sm:text-base">
                The <span className="text-[#E040FB] font-semibold">INX — evil squids</span> — flooded Quirksville, overwhelming the Quirklings. The battle for Quirksville rages on through comics, community, and gaming.
              </p>
              <a
                href="https://www.quirkies360.com/inx"
                target="_blank"
                rel="noopener noreferrer"
                className="font-condensed font-semibold text-xs uppercase tracking-widest text-[#E040FB] hover:text-white transition-colors"
              >
                Read the Lore &rarr;
              </a>
            </div>

            {/* Streetwear */}
            <div className="glass border border-white/10 rounded-sm p-6 sm:p-8 group hover:border-[#E040FB]/30 transition-all duration-300 hover-glow-pink">
              <div className="flex items-start gap-4 mb-5">
                <div className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl" style={{background: 'rgba(224,64,251,0.12)', border: '1px solid rgba(224,64,251,0.3)'}}>
                  👕
                </div>
                <div>
                  <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[#E040FB] mb-1">Brand</p>
                  <h3 className="font-display text-2xl sm:text-3xl text-white leading-tight">STREETWEAR</h3>
                </div>
              </div>
              <div className="h-px bg-gradient-to-r from-[#E040FB]/30 to-transparent mb-5" />
              <p className="font-condensed text-slate-300 leading-relaxed mb-5 text-sm sm:text-base">
                Tech-enabled apparel with <span className="text-[#E040FB] font-semibold">scannable authentication</span>. Limited edition tees, hoodies, sweatsuits, and skate decks — bridging Web2 and Web3.
              </p>
              <a
                href="https://quirkiesstreetwear.com"
                target="_blank"
                rel="noopener noreferrer"
                className="font-condensed font-semibold text-xs uppercase tracking-widest text-[#E040FB] hover:text-white transition-colors"
              >
                Shop Now &rarr;
              </a>
            </div>

          </div>

          {/* Pull quote */}
          <div
            className="rounded-sm p-6 sm:p-8 text-center"
            style={{background: 'linear-gradient(135deg, rgba(57,255,20,0.05), rgba(224,64,251,0.05))', border: '1px solid rgba(57,255,20,0.2)'}}
          >
            <p className="font-condensed italic text-lg sm:text-2xl text-[#39FF14] mb-3">
              &ldquo;We are above all else entirely inclusive and will always celebrate our own and everyone else&apos;s quirks.&rdquo;
            </p>
            <p className="font-condensed text-xs uppercase tracking-[0.3em] text-slate-500">&mdash; Quirkies Mission Statement</p>
          </div>

        </div>
      </section>

      {/* About */}
      <section className="py-14 sm:py-20 px-4 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <p className="font-condensed text-xs uppercase tracking-[0.4em] text-[#39FF14] mb-4">The Project</p>
          <h2 className="font-display text-4xl sm:text-5xl text-white mb-6">QUIRKIES</h2>
          <div className="h-px w-16 bg-[#39FF14]/40 mx-auto mb-8" />
          <p className="font-condensed text-slate-300 text-lg leading-relaxed mb-4">
            Quirkies is an art-based Web3 project with a focus on community, culture, and building a globally recognized action-sports brand.
          </p>
          <p className="font-condensed text-slate-400 leading-relaxed">
            Inspired by surf and skate culture, Quirkies launched in February 2022 with 5,000 unique NFTs on the Ethereum blockchain.
            Since then, the universe has expanded with Quirklings, INX, GOO questing, streetwear, and an ever-evolving lore
            that the community builds together.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 sm:py-10 px-4 pb-safe">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-xl tracking-widest text-white/60">QUIRKIES</span>
          <p className="font-condensed text-sm text-slate-500">
            Built for the Quirkies community
          </p>
          <div className="flex gap-6">
            <a href="https://www.quirkies.io" target="_blank" rel="noopener noreferrer" className="font-condensed text-xs uppercase tracking-widest text-slate-500 hover:text-[#39FF14] transition-colors">
              quirkies.io
            </a>
            <a href="https://twitter.com/quirkiesnft" target="_blank" rel="noopener noreferrer" className="font-condensed text-xs uppercase tracking-widest text-slate-500 hover:text-[#39FF14] transition-colors">
              @quirkiesnft
            </a>
            <a href="https://magiceden.io/collections/ethereum/quirkiesoriginals" target="_blank" rel="noopener noreferrer" className="font-condensed text-xs uppercase tracking-widest text-slate-500 hover:text-[#39FF14] transition-colors">
              Magic Eden
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
