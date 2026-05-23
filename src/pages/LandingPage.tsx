import { Link } from 'react-router-dom';
import { useEffect, useRef, useState } from 'react';
import { TiltCard } from '../components/ui';

// ─── Static data ─────────────────────────────────────────────────────────────

const CONVICTION_FEED = [
  { id: 1, market: 'BTC > $100K by Dec 2025', yes: 67, change: +2.1 },
  { id: 2, market: 'Fed cuts rates in Sept', yes: 52, change: -1.4 },
  { id: 3, market: 'ETH 2.0 fully live Q3', yes: 44, change: +0.8 },
  { id: 4, market: 'Apple AR glasses launch', yes: 38, change: +3.2 },
  { id: 5, market: 'US recession by mid 2025', yes: 61, change: -0.6 },
  { id: 6, market: 'OpenAI IPO this year', yes: 29, change: +1.5 },
  { id: 7, market: 'Solana flips BNB market cap', yes: 73, change: +4.0 },
];

const MARKET_CARDS = [
  {
    id: 1,
    category: 'CRYPTO',
    title: 'Will BTC surpass $100K before end of 2025?',
    yes: 67,
    volume: '$4.2M',
    ends: '127 days',
    hot: true,
    accent: '#FF2E93',
  },
  {
    id: 2,
    category: 'MACRO',
    title: 'Will the Fed cut rates at the September meeting?',
    yes: 52,
    volume: '$2.8M',
    ends: '44 days',
    hot: false,
    accent: '#F59E0B',
  },
  {
    id: 3,
    category: 'TECH',
    title: 'OpenAI goes public via IPO before 2026?',
    yes: 29,
    volume: '$1.1M',
    ends: '210 days',
    hot: false,
    accent: '#06B6D4',
  },
];

const STEPS = [
  {
    n: '01',
    title: 'Browse Markets',
    body: 'Scan hundreds of live questions across crypto, macro, politics, and culture. Each market is a real-time price of belief.',
    accent: '#FF2E93',
    glow: 'rgba(255,46,147,0.15)',
  },
  {
    n: '02',
    title: 'Take a Position',
    body: "Buy YES or NO shares at market price. Every trade you make moves the needle — you're not just predicting, you're signaling.",
    accent: '#06B6D4',
    glow: 'rgba(6,182,212,0.15)',
  },
  {
    n: '03',
    title: 'Collect Your Edge',
    body: 'When reality resolves your market, winning shares pay out at $1.00. The sharper your conviction, the bigger your edge.',
    accent: '#10B981',
    glow: 'rgba(16,185,129,0.15)',
  },
];

const STATS = [
  { value: 24, suffix: 'M+', prefix: '$', label: 'Volume Traded' },
  { value: 150, suffix: 'K+', prefix: '', label: 'Active Traders' },
  { value: 500, suffix: '+', prefix: '', label: 'Live Markets' },
  { value: 89, suffix: '%', prefix: '', label: 'Resolution Rate' },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function ConvictionFeed() {
  const [items, setItems] = useState(CONVICTION_FEED);

  useEffect(() => {
    const id = setInterval(() => {
      setItems(prev =>
        prev.map(item => ({
          ...item,
          yes: Math.max(5, Math.min(95, item.yes + (Math.random() - 0.5) * 1.2)),
          change: parseFloat(((Math.random() - 0.45) * 3).toFixed(1)),
        }))
      );
    }, 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className="relative h-64 overflow-hidden"
      style={{ maskImage: 'linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)' }}
    >
      <div className="animate-scroll-up space-y-2">
        {[...items, ...items].map((item, i) => (
          <div
            key={i}
            className="glass rounded-2xl px-4 py-3 flex items-center justify-between gap-4 border border-white/[0.06]"
          >
            <span className="text-xs font-medium text-secondary/80 leading-tight flex-1 min-w-0 truncate">
              {item.market}
            </span>
            <div className="flex items-center gap-3 flex-shrink-0">
              <div className="w-16 h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{ width: `${item.yes}%`, background: 'linear-gradient(90deg, #7C3AED, #FF2E93)' }}
                />
              </div>
              <span className="text-xs font-mono font-bold text-primary w-8 text-right">
                {Math.round(item.yes)}¢
              </span>
              <span className={`text-[10px] font-mono w-10 text-right ${item.change >= 0 ? 'text-success' : 'text-error'}`}>
                {item.change >= 0 ? '+' : ''}{item.change.toFixed(1)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function MarketCardUI({ card }: { card: typeof MARKET_CARDS[0] }) {
  return (
    <TiltCard className="card card-hover p-5 flex flex-col gap-4 cursor-pointer">
      <div className="flex items-center justify-between">
        <span
          className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full"
          style={{ color: card.accent, background: `${card.accent}15`, border: `1px solid ${card.accent}30` }}
        >
          {card.category}
        </span>
        {card.hot && (
          <span className="text-[10px] font-bold text-warning bg-warning/10 border border-warning/20 px-2.5 py-0.5 rounded-full">
            HOT
          </span>
        )}
      </div>
      <p className="text-sm font-semibold text-secondary leading-snug line-clamp-2">{card.title}</p>
      <div className="space-y-2">
        <div className="flex justify-between text-[10px] font-semibold uppercase tracking-wider">
          <span style={{ color: card.accent }}>YES {Math.round(card.yes)}¢</span>
          <span className="text-muted">NO {Math.round(100 - card.yes)}¢</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{ width: `${card.yes}%`, background: `linear-gradient(90deg, #7C3AED, ${card.accent})` }}
          />
        </div>
      </div>
      <div className="flex justify-between text-[10px] text-muted font-medium pt-2 border-t border-white/[0.05]">
        <span className="font-mono">{card.volume} vol</span>
        <span>{card.ends} left</span>
      </div>
    </TiltCard>
  );
}

function AnimatedStat({ value, suffix, prefix, label }: typeof STATS[0]) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const animated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const start = performance.now();
          const duration = 1600;
          const raf = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setCount(Math.round(eased * value));
            if (p < 1) requestAnimationFrame(raf);
          };
          requestAnimationFrame(raf);
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className="text-center group">
      <div className="text-4xl font-display font-black mb-2 tabular-nums text-secondary drop-shadow-[0_0_12px_rgba(255,255,255,0.08)]">
        {prefix}{count}{suffix}
      </div>
      <div className="text-xs font-semibold text-muted uppercase tracking-widest">{label}</div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

const LandingPage = () => {
  return (
    <div className="min-h-screen overflow-x-hidden relative">
      {/* ── HERO ── */}
      <section className="relative min-h-[92vh] flex items-center pt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-[1fr_1.1fr] gap-8 lg:gap-0 items-center py-16 lg:py-0 lg:min-h-[88vh]">

            {/* LEFT — headline + feed + CTAs */}
            <div className="flex flex-col gap-8 lg:pr-12">
              {/* Tag */}
              <div className="flex items-center gap-2 animate-fade-in">
                <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_#FF2E93] animate-pulse" />
                <span className="text-xs font-mono font-bold text-primary uppercase tracking-[0.2em]">
                  Live Prediction Markets
                </span>
              </div>

              {/* Headline */}
              <div className="animate-slide-up">
                <h1 className="text-display-xl font-display font-black text-secondary leading-none tracking-tight">
                  The Market<br />
                  <span className="text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.22)]">
                    Never Lies.
                  </span>
                </h1>
                <p className="mt-5 text-base sm:text-lg text-muted font-sans font-medium max-w-md leading-relaxed">
                  Trade your convictions on real-world events.
                  Every position is priced by the crowd in real time.
                  Be early. Be right. Get paid.
                </p>
              </div>

              {/* Live conviction feed */}
              <div className="animate-slide-up stagger-2">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
                  <span className="text-[10px] font-mono font-bold text-success uppercase tracking-widest">Live Odds Feed</span>
                </div>
                <ConvictionFeed />
              </div>

              {/* CTAs */}
              <div className="flex items-center gap-4 animate-slide-up stagger-3">
                <Link
                  to="/markets"
                  className="btn btn-primary px-8 py-3.5 text-sm font-bold shadow-glow-purple hover:shadow-glow-purple-lg transition-all duration-300"
                >
                  Start Trading
                </Link>
                <button className="btn btn-outline px-8 py-3.5 text-sm font-semibold">
                  How It Works
                </button>
              </div>

              {/* Micro social proof */}
              <div className="flex items-center gap-3 animate-fade-in stagger-4">
                <div className="flex -space-x-2">
                  {['#7C3AED', '#FF2E93', '#06B6D4', '#10B981'].map((c, i) => (
                    <div
                      key={i}
                      className="w-7 h-7 rounded-full border-2 flex items-center justify-center text-[10px] font-bold text-white"
                      style={{ background: c, borderColor: '#080012', zIndex: 4 - i }}
                    >
                      {String.fromCharCode(65 + i)}
                    </div>
                  ))}
                </div>
                <span className="text-xs text-muted font-medium">
                  <span className="text-secondary font-semibold">150K+ traders</span> active now
                </span>
              </div>
            </div>

            {/* RIGHT — Floating text belief cards */}
            <div className="relative h-[500px] lg:h-[600px] flex items-center justify-center animate-fade-in stagger-2">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.06) 0%, rgba(255,46,147,0.04) 40%, transparent 75%)',
                }}
              />
              
              {/* Floating quotes/opinions block */}
              <div className="relative w-full max-w-lg h-[400px]">
                
                {/* Float Card 1 */}
                <TiltCard className="absolute top-[3%] left-[2%] w-[85%] md:w-[75%] p-5 rounded-3xl glass card-hover border border-white/10 shadow-soft animate-float select-none">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[9px] font-mono font-bold tracking-widest text-primary bg-primary/10 border border-primary/20 px-2.5 py-0.5 rounded-full">
                      BELIEF INDEX
                    </span>
                    <span className="text-[10px] font-mono font-bold text-success bg-success/15 px-2 py-0.5 rounded-full border border-success/10">
                      +4.2% Vol
                    </span>
                  </div>
                  <h4 className="font-display font-semibold text-secondary text-sm md:text-base leading-snug mb-2">
                    "Bitcoin will flip the market cap of Gold before 2030."
                  </h4>
                  <div className="flex items-center gap-3 mt-4 pt-3 border-t border-white/[0.05] text-[11px] text-muted">
                    <span className="font-mono">Conviction: <strong className="text-secondary">62% YES</strong></span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span>$1.4M traded</span>
                  </div>
                </TiltCard>

                {/* Float Card 2 */}
                <TiltCard className="absolute top-[35%] right-[2%] w-[85%] md:w-[75%] p-5 rounded-3xl glass card-hover border border-white/10 shadow-soft animate-float-slow select-none">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[9px] font-mono font-bold tracking-widest text-no bg-no/10 border border-no/20 px-2.5 py-0.5 rounded-full">
                      AI & FUTURE
                    </span>
                    <span className="text-[10px] font-mono font-bold text-success bg-success/15 px-2 py-0.5 rounded-full border border-success/10">
                      +1.8% Vol
                    </span>
                  </div>
                  <h4 className="font-display font-semibold text-secondary text-sm md:text-base leading-snug mb-2">
                    "Autonomous AI agents will handle over 40% of internet traffic."
                  </h4>
                  <div className="flex items-center gap-3 mt-4 pt-3 border-t border-white/[0.05] text-[11px] text-muted">
                    <span className="font-mono">Conviction: <strong className="text-secondary">48% YES</strong></span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span>$890K traded</span>
                  </div>
                </TiltCard>

                {/* Float Card 3 */}
                <TiltCard className="absolute bottom-[3%] left-[5%] w-[85%] md:w-[75%] p-5 rounded-3xl glass card-hover border border-white/10 shadow-soft animate-float select-none">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[9px] font-mono font-bold tracking-widest text-warning bg-warning/10 border border-warning/20 px-2.5 py-0.5 rounded-full">
                      DECENTRALIZATION
                    </span>
                    <span className="text-[10px] font-mono font-bold text-error bg-error/15 px-2 py-0.5 rounded-full border border-error/10">
                      -2.4% Vol
                    </span>
                  </div>
                  <h4 className="font-display font-semibold text-secondary text-sm md:text-base leading-snug mb-2">
                    "Decentralized social networks will flip mainstream active user bases."
                  </h4>
                  <div className="flex items-center gap-3 mt-4 pt-3 border-t border-white/[0.05] text-[11px] text-muted">
                    <span className="font-mono">Conviction: <strong className="text-secondary">33% YES</strong></span>
                    <span className="w-1 h-1 rounded-full bg-white/20" />
                    <span>$420K traded</span>
                  </div>
                </TiltCard>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARKET PREVIEWS ── */}
      <section className="py-20 px-4 relative">
        {/* Gradient fade separator */}
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.3), rgba(255,46,147,0.3), transparent)' }} />
        <div className="max-w-6xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] mb-2" style={{ color: '#7C3AED' }}>Trending Now</p>
              <h2 className="text-display font-display font-black text-secondary">Hot Markets</h2>
            </div>
            <Link
              to="/markets"
              className="btn btn-outline text-sm px-5 py-2.5 hidden md:inline-flex"
            >
              View All →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {MARKET_CARDS.map(card => (
              <MarketCardUI key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ── */}
      <section className="py-20 px-4 relative">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(6,182,212,0.2), rgba(124,58,237,0.2), transparent)' }} />
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] mb-3" style={{ color: '#06B6D4' }}>The Mechanics</p>
            <h2 className="text-display font-display font-black text-secondary">How It Works</h2>
            <p className="text-muted text-base max-w-xl mx-auto mt-4 font-sans">
              Three steps between you and the market.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {STEPS.map((step) => (
              <TiltCard key={step.n} className="card card-hover p-8 group cursor-default relative overflow-hidden">
                {/* Ambient glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                  style={{ background: `radial-gradient(ellipse at top left, ${step.glow}, transparent 60%)` }}
                />
                <div
                  className="text-5xl font-display font-black mb-6 opacity-20 group-hover:opacity-50 transition-opacity duration-300 relative"
                  style={{ color: step.accent }}
                >
                  {step.n}
                </div>
                <h3 className="text-lg font-display font-bold text-secondary mb-3 relative">{step.title}</h3>
                <p className="text-sm text-muted leading-relaxed font-sans relative">{step.body}</p>
                <div
                  className="mt-6 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full"
                  style={{ background: `linear-gradient(90deg, #7C3AED, ${step.accent})` }}
                />
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 px-4 relative">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,46,147,0.2), rgba(124,58,237,0.2), transparent)' }} />
        <div className="max-w-6xl mx-auto">
          <div className="glass rounded-3xl p-10 border border-white/[0.06] shadow-elevated">
            <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10">
              {STATS.map(stat => (
                <AnimatedStat key={stat.label} {...stat} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-4 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(124,58,237,0.3), rgba(255,46,147,0.3), transparent)' }} />
        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse at center, rgba(124,58,237,0.06) 0%, transparent 65%)' }}
        />
        <div className="max-w-2xl mx-auto text-center relative z-10">
          <TiltCard>
            {/* Gradient border wrapper */}
            <div
              className="rounded-4xl p-px"
              style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.5), rgba(255,46,147,0.5), rgba(124,58,237,0.3))' }}
            >
              <div
                className="rounded-4xl p-12"
                style={{ background: 'rgba(22,2,42,0.85)', backdropFilter: 'blur(32px)' }}
              >
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-6"
                  style={{ background: 'linear-gradient(135deg, #7C3AED, #FF2E93)' }}
                >
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
                    <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                  </svg>
                </div>
                <h2 className="text-display font-display font-black text-secondary mb-4 leading-tight">
                  Your conviction<br />
                  <span className="text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.18)]">
                    has a price.
                  </span>
                </h2>
                <p className="text-muted text-base mb-8 font-sans leading-relaxed">
                  Join 150,000+ traders who put their analysis on the line — not just in a chat, but in a market.
                </p>
                <div className="flex items-center justify-center gap-4">
                  <Link
                    to="/markets"
                    className="btn btn-primary px-10 py-4 text-base font-bold"
                  >
                    Open Markets
                  </Link>
                  <button className="btn btn-ghost text-sm font-semibold px-6 py-4">
                    Read the Docs →
                  </button>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
