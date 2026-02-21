'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { questions, calculateArchetype } from '@/lib/questions';
import Link from 'next/link';
import Image from 'next/image';
import { quizCompanions, collectionLabels } from '@/lib/quirkies';

const interstitialQuotes = [
  {
    quote: "Everything I do is for the 17-year-old version of myself.",
    author: "Virgil Abloh",
    title: "Founder of Off-White, Streetwear Visionary",
  },
  {
    quote: "I won't quit skating until I am physically unable.",
    author: "Tony Hawk",
    title: "Skateboarding Legend",
  },
  {
    quote: "Art should comfort the disturbed and disturb the comfortable.",
    author: "Banksy",
    title: "Anonymous Street Artist",
  },
  {
    quote: "The only way to do great work is to love what you do.",
    author: "Steve Jobs",
    title: "Tech Visionary & Culture Shaper",
  },
  {
    quote: "Creativity is intelligence having fun.",
    author: "Albert Einstein",
    title: "Theoretical Physicist",
  },
  {
    quote: "We are above all else entirely inclusive and will always celebrate our own and everyone else's quirks.",
    author: "Quirkies",
    title: "Quirksville Mission Statement",
  },
  {
    quote: "The best way to predict the future is to create it.",
    author: "Peter Drucker",
    title: "Management Thinker",
  },
  {
    quote: "Skateboarding teaches you how to take a fall and get up and keep going.",
    author: "Stacy Peralta",
    title: "Skate Legend, Z-Boys Co-founder",
  },
  {
    quote: "NFTs are important because they will be the mechanism by which our cultural heritage is preserved digitally.",
    author: "Punk6529",
    title: "NFT Collector & Cultural Historian",
  },
  {
    quote: "Make sure your worst enemy doesn't live between your own two ears.",
    author: "Laird Hamilton",
    title: "Big Wave Surfing Pioneer",
  },
];

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<number[][]>(Array(questions.length).fill([]));
  const [showInsight, setShowInsight] = useState(false);
  const [selectedInsight, setSelectedInsight] = useState('');
  const [started, setStarted] = useState(false);
  const [showInterstitial, setShowInterstitial] = useState(false);
  const [interstitialQuote, setInterstitialQuote] = useState(interstitialQuotes[0]);
  const pendingAnswers = useRef<number[][] | null>(null);

  useEffect(() => {
    const idx = Math.floor(Math.random() * interstitialQuotes.length);
    setInterstitialQuote(interstitialQuotes[idx]);
  }, []);

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = [answerIndex];
    setAnswers(newAnswers);

    const selectedAnswer = questions[currentQuestion].answers[answerIndex];

    if (currentQuestion === 0) {
      pendingAnswers.current = newAnswers;
      if (selectedAnswer.insight) {
        setSelectedInsight(selectedAnswer.insight);
        setShowInsight(true);
        setTimeout(() => {
          setShowInsight(false);
          setShowInterstitial(true);
          setTimeout(() => {
            setShowInterstitial(false);
            moveToNext(newAnswers);
          }, 4500);
        }, 3200);
      } else {
        setShowInterstitial(true);
        setTimeout(() => {
          setShowInterstitial(false);
          moveToNext(newAnswers);
        }, 4500);
      }
      return;
    }

    if (selectedAnswer.insight) {
      setSelectedInsight(selectedAnswer.insight);
      setShowInsight(true);
      setTimeout(() => {
        setShowInsight(false);
        moveToNext(newAnswers);
      }, 3200);
    } else {
      moveToNext(newAnswers);
    }
  };

  const moveToNext = (currentAnswers: number[][]) => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const archetype = calculateArchetype(currentAnswers);
      router.push(`/results/${archetype}`);
    }
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  // Intro screen
  if (!started) {
    return (
      <main className="min-h-screen bg-quirksville flex items-center justify-center p-4 pb-safe">

        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[#39FF14]/5 blur-[120px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] rounded-full bg-purple-900/15 blur-[100px]" />
        </div>

        <div className="relative z-10 max-w-2xl w-full text-center animate-in-zoom">

          <p className="font-condensed text-xs uppercase tracking-[0.4em] text-[#39FF14] mb-4">
            Quirksville Quest Briefing
          </p>

          <h1 className="font-display text-[clamp(3rem,12vw,7rem)] leading-none text-white text-glow-lime mb-5 sm:mb-6">
            DISCOVER<br />YOUR QUIRK
          </h1>

          <div className="flex items-center justify-center gap-4 mb-6 sm:mb-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-[#39FF14]/50" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#39FF14]" style={{boxShadow: '0 0 8px #39FF14'}} />
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-[#39FF14]/50" />
          </div>

          <p className="font-condensed text-lg sm:text-xl text-slate-300 mb-2">
            Every Quirkie, Quirkling, and INX has a unique vibe.
          </p>
          <p className="font-condensed text-base sm:text-lg text-slate-400 mb-8 sm:mb-10">
            Answer 12 questions to reveal your Quirksville archetype.
          </p>

          <div className="rounded-sm p-5 sm:p-8 mb-8 sm:mb-10 text-left" style={{background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.18)'}}>
            <p className="font-condensed text-xs uppercase tracking-widest text-[#39FF14] mb-4 sm:mb-5">Quest Parameters</p>
            <ul className="space-y-3 sm:space-y-4">
              {[
                'Your Quirksville personality & style',
                'Culture icons that match your archetype',
                'The NFT that shares your energy',
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="font-display text-[#39FF14] text-lg leading-none mt-0.5 flex-shrink-0">&#x2726;</span>
                  <span className="font-condensed text-white text-sm sm:text-base">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            onClick={() => setStarted(true)}
            className="font-condensed font-bold text-lg sm:text-xl uppercase tracking-widest px-10 sm:px-14 py-4 sm:py-5 transition-all duration-200 rounded-sm w-full sm:w-auto"
            style={{background: 'rgba(57,255,20,0.15)', border: '1px solid rgba(57,255,20,0.7)', color: '#c8ffc0', boxShadow: '0 0 20px rgba(57,255,20,0.2)'}}
          >
            Begin Quest
          </button>

          <div className="mt-6">
            <Link href="/" className="font-condensed text-xs uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
              &larr; Back to Quirksville
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const question = questions[currentQuestion];

  return (
    <main className="min-h-screen bg-quirksville p-4 overflow-x-hidden">

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full bg-[#39FF14]/5 blur-[100px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto pt-6 sm:pt-10 pb-24 sm:pb-16">

        {/* Top nav */}
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <Link href="/" className="font-display text-xl tracking-widest text-white/70 hover:text-white transition-colors">
            QUIRKIES
          </Link>
          <p className="font-condensed text-xs uppercase tracking-widest text-slate-300">
            {currentQuestion + 1} / {questions.length}
          </p>
        </div>

        {/* Progress bar */}
        <div className="mb-8 sm:mb-10">
          <div className="w-full h-px bg-white/10 relative overflow-hidden rounded-full">
            <div
              className="absolute left-0 top-0 h-full bg-[#39FF14] transition-all duration-700 ease-out"
              style={{
                width: `${progress}%`,
                boxShadow: '0 0 8px rgba(57, 255, 20, 0.8)',
              }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="font-condensed text-xs text-slate-400 uppercase tracking-wider">{Math.round(progress)}% Complete</span>
            <span className="font-condensed text-xs text-slate-400 uppercase tracking-wider">{questions.length - currentQuestion - 1} left</span>
          </div>
        </div>

        {/* Category badge */}
        <p style={{
          fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif',
          fontSize: '11px',
          letterSpacing: '0.4em',
          textTransform: 'uppercase',
          color: '#39FF14',
          marginBottom: '14px',
        }}>
          {question.category}
        </p>

        {/* Question */}
        <h2 style={{
          fontFamily: '"Bebas Neue", "Arial Narrow", sans-serif',
          fontSize: 'clamp(2rem, 6vw, 3.5rem)',
          lineHeight: '1.1',
          color: '#ffffff',
          marginBottom: '36px',
          letterSpacing: '0.03em',
        }}>
          {question.text}
        </h2>

        {/* Floating companion */}
        <div className="hidden md:block" style={{position: 'fixed', bottom: '28px', right: '28px', zIndex: 20}}>
          <div style={{border: '1px solid rgba(57,255,20,0.4)', borderRadius: '6px', overflow: 'hidden', boxShadow: '0 0 24px rgba(57,255,20,0.2)', width: 90, height: 90}}>
            <Image
              src={quizCompanions[currentQuestion % quizCompanions.length].image}
              alt="Quirkies companion"
              width={90}
              height={90}
              style={{objectFit: 'cover', display: 'block'}}
            />
          </div>
          <p style={{textAlign: 'center', color: 'rgba(57,255,20,0.5)', fontSize: '9px', fontFamily: '"Barlow Condensed", sans-serif', letterSpacing: '0.12em', marginTop: '5px', textTransform: 'uppercase'}}>
            {collectionLabels[quizCompanions[currentQuestion % quizCompanions.length].collection]} #{quizCompanions[currentQuestion % quizCompanions.length].tokenId}
          </p>
        </div>

        {/* Answers */}
        <div className="flex flex-col gap-2 sm:gap-[10px]">
          {question.answers.map((answer, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(index)}
              className="w-full text-left transition-all duration-150 active:scale-[0.99]"
              style={{
                background: 'rgba(255,255,255,0.08)',
                border: '1px solid rgba(255,255,255,0.30)',
                borderRadius: '3px',
                padding: '14px 16px',
              }}
              onMouseEnter={e => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = 'rgba(57, 255, 20, 0.12)';
                el.style.border = '1px solid rgba(57, 255, 20, 0.8)';
                el.style.boxShadow = '0 0 22px rgba(57,255,20,0.2), inset 0 0 16px rgba(57,255,20,0.05)';
              }}
              onMouseLeave={e => {
                const el = e.currentTarget as HTMLButtonElement;
                el.style.background = 'rgba(255,255,255,0.08)';
                el.style.border = '1px solid rgba(255,255,255,0.30)';
                el.style.boxShadow = 'none';
              }}
            >
              <div className="flex items-center gap-3 sm:gap-[18px]">
                <span style={{
                  fontFamily: '"Bebas Neue", "Arial Narrow", sans-serif',
                  fontSize: '18px',
                  color: '#39FF14',
                  lineHeight: '1',
                  flexShrink: 0,
                  letterSpacing: '0.08em',
                  width: '20px',
                  textAlign: 'center',
                }}>
                  {String.fromCharCode(65 + index)}
                </span>
                <div style={{
                  width: '1px',
                  height: '24px',
                  background: 'rgba(57, 255, 20, 0.25)',
                  flexShrink: 0,
                }} />
                <span style={{
                  fontFamily: '"Barlow Condensed", "Arial Narrow", sans-serif',
                  fontSize: 'clamp(15px, 4vw, 19px)',
                  color: '#ffffff',
                  lineHeight: '1.3',
                  fontWeight: 400,
                }}>
                  {answer.text}
                </span>
              </div>
            </button>
          ))}
        </div>

      </div>

      {/* Interstitial Quote */}
      {showInterstitial && (
        <div className="fixed inset-0 flex items-center justify-center p-4 pb-safe z-50" style={{background: 'rgba(8,8,14,0.97)', backdropFilter: 'blur(20px)'}}>
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[#39FF14]/5 blur-[120px]" />
            <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-[#E040FB]/8 blur-[100px]" />
          </div>

          <div className="relative z-10 max-w-2xl w-full text-center animate-in-zoom">
            <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full" style={{background: 'rgba(57,255,20,0.08)', border: '1px solid rgba(57,255,20,0.2)'}}>
              <span style={{width: 5, height: 5, borderRadius: '50%', background: '#39FF14', boxShadow: '0 0 8px #39FF14', display: 'inline-block'}} />
              <span className="font-condensed text-xs uppercase tracking-[0.4em] text-[#39FF14]">Transmission from Quirksville</span>
            </div>

            <div className="font-display text-[8rem] leading-none text-[#39FF14]/10 select-none mb-[-2rem]">&ldquo;</div>

            <p className="font-condensed italic text-xl sm:text-2xl md:text-3xl text-white leading-relaxed mb-8 px-2" style={{textShadow: '0 0 40px rgba(57,255,20,0.2)'}}>
              {interstitialQuote.quote}
            </p>

            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-[#39FF14]/40" />
              <div className="w-1 h-1 rounded-full bg-[#39FF14]/60" />
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-[#39FF14]/40" />
            </div>

            <p className="font-display text-lg sm:text-xl text-white tracking-wider mb-1">
              {interstitialQuote.author.toUpperCase()}
            </p>
            <p className="font-condensed text-xs uppercase tracking-[0.3em] text-[#39FF14]/70">
              {interstitialQuote.title}
            </p>

            <div className="flex items-center justify-center gap-2 mt-10">
              <span className="font-condensed text-xs uppercase tracking-widest text-slate-600">Continuing quest</span>
              <span className="inline-flex gap-1">
                {[0,1,2].map(i => (
                  <span key={i} className="w-1 h-1 rounded-full bg-[#39FF14]/40" style={{animation: `pulse 1.2s ease-in-out ${i * 0.3}s infinite`}} />
                ))}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Insight Popup */}
      {showInsight && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 pb-safe z-50 animate-in">
          <div className="rounded-sm max-w-xl w-full p-6 sm:p-10" style={{background: 'rgba(8,8,14,0.97)', border: '1px solid rgba(57,255,20,0.55)', boxShadow: '0 0 40px rgba(57,255,20,0.25)'}}>
            <p className="font-condensed text-xs uppercase tracking-[0.4em] text-[#39FF14] mb-3 sm:mb-4">
              Quirksville Lore
            </p>
            <h3 className="font-display text-2xl sm:text-3xl text-white mb-4 sm:mb-6">DID YOU KNOW?</h3>
            <div className="h-px bg-gradient-to-r from-[#39FF14]/60 to-transparent mb-4 sm:mb-6" />
            <p className="font-condensed text-base sm:text-lg text-white leading-relaxed">
              {selectedInsight}
            </p>
            <p className="font-condensed text-xs text-slate-400 mt-5 sm:mt-6 uppercase tracking-widest">
              Continuing in a moment...
            </p>
          </div>
        </div>
      )}
    </main>
  );
}
