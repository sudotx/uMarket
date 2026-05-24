import { Link } from 'react-router-dom';
import MarketCard, { type Market } from '../components/ui/MarketCard';

const HOT_MARKETS_PRESETS: Market[] = [
  {
    id: '1',
    title: 'WILL OPENAI RELEASE AGI NATIVELY BEFORE 2028?',
    description: 'Resolves to YES if OpenAI officially declares the release of an Artificial General Intelligence system that achieves human parity across broad cognitive tasks before January 1, 2028.',
    volume: '24.2M USDC',
    timeLeft: 'Ends Dec 31, 2027',
    conviction: 74,
    categories: ['AI', 'Tech'],
  },
  {
    id: '2',
    title: 'WILL BITCOIN SURPASS $500K USD BEFORE 2030?',
    description: 'Resolves to YES if BTC/USD spot price reaches or exceeds $500,000.00 on any major centralized index (Coinbase/Binance) before December 31, 2029.',
    volume: '18.1M USDC',
    timeLeft: 'Ends Dec 31, 2029',
    conviction: 62,
    categories: ['Crypto', 'Finance'],
  },
  {
    id: '3',
    title: 'WILL A MAJOR TOP-5 VALUED AI COMPANY COLLAPSE THIS YEAR?',
    description: 'Resolves to YES if any of the top 5 AI foundation model companies by valuation (OpenAI, Anthropic, xAI, Cohere, Mistral) files for bankruptcy, dissolves, or undergoes distressed acquisition.',
    volume: '11.8M USDC',
    timeLeft: 'Ends Dec 31, 2026',
    conviction: 38,
    categories: ['AI', 'Tech'],
  },
];

interface SpecStep {
  n: string;
  title: string;
  body: string;
  accent: string;
}

const BLUEPRINT_STEPS: SpecStep[] = [
  {
    n: '01',
    title: 'INGEST THE NARRATIVE',
    body: 'Monitor global geopolitics, AI developments, macroeconomic indices, and technology cycles. Every trend forms a unique price coordinates.',
    accent: 'text-pink-400',
  },
  {
    n: '02',
    title: 'TAKE A DECISIVE POSITION',
    body: 'Express your conviction by buying YES or NO contracts. Your collateral resolves based on actual, transparent real-world outcomes.',
    accent: 'text-cyan-400',
  },
  {
    n: '03',
    title: 'ON-CHAIN ORACLE SETTLEMENT',
    body: 'When verified events take place, contracts settle directly to 1.00 USDC or 0.00 USDC, completely automated via secure smart contracts.',
    accent: 'text-emerald-400',
  },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#0a0a0e] text-secondary font-sans relative overflow-hidden">
      
      {/* Background Soft Gradients */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* ─── SECTION 1: HERO SHOWCASE ─── */}
      <section className="relative min-h-[85vh] flex items-center pt-12 pb-20 px-6 md:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-16 items-center w-full relative z-10">
          
          {/* Left Column: Spacious Cinematic Messaging */}
          <div className="space-y-10 max-w-2xl">
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] uppercase tracking-wider text-purple-400">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
              Base Mainnet Prediction Protocol
            </div>

            <div className="space-y-6">
              <h1 className="text-4xl sm:text-6xl font-display font-black text-white leading-[1.1] uppercase tracking-tight">
                YOUR CONVICTION.<br />
                <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-emerald-400 bg-clip-text text-transparent">PRICED IN REAL TIME.</span>
              </h1>
              <p className="text-base sm:text-lg text-muted font-normal leading-relaxed max-w-lg">
                uMarket is an ultra-clean, high-contrast prediction platform where global events are priced by collective belief coordinates. Simple, powerful, fully decentralized.
              </p>
            </div>

            {/* Quick Action CTAs */}
            <div className="flex items-center gap-4 flex-wrap">
              <Link
                to="/markets"
                className="px-8 py-3.5 rounded-xl text-xs font-bold font-mono tracking-wider bg-white text-black hover:bg-white/90 hover:scale-[1.02] transition-all uppercase shadow-md shadow-white/5"
              >
                Launch Workstation
              </Link>
              <Link
                to="/crowdfeed"
                className="px-8 py-3.5 rounded-xl text-xs font-bold font-mono tracking-wider bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-white transition-all uppercase"
              >
                Community Discourse
              </Link>
            </div>

            {/* Static Premium Micro Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/[0.06] max-w-md font-mono">
              <div>
                <span className="block text-muted text-[10px] uppercase tracking-wider mb-1">CUMULATIVE VOLUME</span>
                <strong className="text-lg font-bold text-white tracking-tight">$1,428,958,284</strong>
              </div>
              <div>
                <span className="block text-muted text-[10px] uppercase tracking-wider mb-1">ACTIVE TRADERS</span>
                <strong className="text-lg font-bold text-white tracking-tight">187,429</strong>
              </div>
              <div>
                <span className="block text-muted text-[10px] uppercase tracking-wider mb-1">RESOLVED MARKETS</span>
                <strong className="text-lg font-bold text-emerald-400 tracking-tight">24,891</strong>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Mockup Graphic (Zero CPU Overhead) */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#101016] p-8 shadow-2xl relative overflow-hidden flex flex-col justify-between gap-6 max-w-md lg:max-w-none mx-auto w-full">
            <div className="absolute top-0 right-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
            
            {/* Mock Header */}
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="px-2.5 py-0.5 rounded font-bold uppercase tracking-wider text-pink-400 border border-pink-500/20 bg-pink-500/5">AI & SPACE</span>
              <span className="text-muted">ENDS DEC 31, 2026</span>
            </div>

            {/* Mock Title */}
            <h3 className="font-display font-extrabold text-white text-xl md:text-2xl uppercase tracking-tight leading-tight">
              WILL SPACEX LAND A STARSHIP ON MARS BEFORE 2027?
            </h3>

            {/* Mock Volume/Liquidity Row */}
            <div className="grid grid-cols-2 gap-4 border-t border-b border-white/[0.06] py-4 font-mono text-xs">
              <div>
                <span className="block text-[10px] text-muted uppercase">POOL VOLUME</span>
                <span className="text-sm font-bold text-white">$42.8M USDC</span>
              </div>
              <div>
                <span className="block text-[10px] text-muted uppercase">MARKET LIQUIDITY</span>
                <span className="text-sm font-bold text-white">$12.4M USDC</span>
              </div>
            </div>

            {/* Mock Pricing Info */}
            <div className="flex items-baseline justify-between py-2">
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-display font-black text-white tracking-tighter">67%</span>
                <span className="text-xs font-mono text-emerald-400 font-bold">▲ YES LIMIT</span>
              </div>
              <div className="text-right font-mono text-xs">
                <span className="block text-muted">CURRENT ESTIMATE</span>
                <span className="text-sm text-white font-bold">0.67 USDC / CONTRACT</span>
              </div>
            </div>

            {/* Mock Area Volatility Graph (Clean SVG Vector) */}
            <div className="h-28 w-full bg-[#0a0a0e]/40 border border-white/[0.05] rounded-xl overflow-hidden relative p-2 flex flex-col justify-end">
              <svg className="w-full h-full overflow-visible" viewBox="0 0 100 30" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="mock-chart-gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M 0 25 Q 20 18 40 22 T 80 10 T 100 5 L 100 30 L 0 30 Z"
                  fill="url(#mock-chart-gradient)"
                />
                <path
                  d="M 0 25 Q 20 18 40 22 T 80 10 T 100 5"
                  fill="none"
                  stroke="#8B5CF6"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute top-2 left-3 font-mono text-[9px] text-muted uppercase">12-HOUR VOLATILITY HISTORY</div>
            </div>

            {/* Mock Custom Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono font-bold">
                <span className="text-emerald-400">YES 67%</span>
                <span className="text-red-400">NO 33%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-white/[0.05] overflow-hidden flex border border-white/[0.08]">
                <div className="w-[67%] bg-gradient-to-r from-emerald-500 to-emerald-400" />
                <div className="flex-1 bg-gradient-to-r from-red-500 to-red-400" />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ─── SECTION 2: HOT MARKET PREVIEWS ─── */}
      <section className="py-24 px-6 md:px-8 border-t border-b border-white/[0.06] bg-[#0c0c12]/40 relative">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/[0.06] pb-6">
            <div className="space-y-2">
              <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-purple-400">Consensus Signals</span>
              <h2 className="text-2xl md:text-3xl font-display font-extrabold text-white uppercase tracking-tight">ACTIVE MARKET FEEDS</h2>
            </div>
            <Link
              to="/markets"
              className="text-xs font-mono font-bold text-white hover:text-purple-400 transition-colors uppercase tracking-wider"
            >
              Explore All Live Markets &rarr;
            </Link>
          </div>

          {/* Simple Spacious Grid of Market Cards */}
          <div className="grid md:grid-cols-3 gap-8">
            {HOT_MARKETS_PRESETS.map((market) => (
              <MarketCard key={market.id} market={market} />
            ))}
          </div>

        </div>
      </section>

      {/* ─── SECTION 3: HOW IT WORKS SYSTEM BLUEPRINT ─── */}
      <section className="py-28 px-6 md:px-8 max-w-7xl mx-auto space-y-16">
        <div className="text-center max-w-xl mx-auto space-y-4">
          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-purple-400">System Blueprint</span>
          <h2 className="text-3xl font-display font-extrabold text-white uppercase tracking-tight">THE ANATOMY OF SYSTEM PROTOCOL</h2>
          <p className="text-sm text-muted leading-relaxed font-sans">
            uMarket replaces complex, cluttered visual layouts with a spacious, robust, and highly secure computational structure.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {BLUEPRINT_STEPS.map((step) => (
            <div
              key={step.n}
              className="rounded-2xl border border-white/[0.06] p-8 bg-[#101016]/60 backdrop-blur-xl relative overflow-hidden transition-all duration-300 hover:border-white/[0.12] hover:shadow-lg"
            >
              <div className={`text-4xl font-display font-black mb-6 ${step.accent} opacity-40 font-mono`}>
                {step.n}
              </div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 font-mono">{step.title}</h3>
              <p className="text-xs md:text-sm text-muted leading-relaxed font-sans">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── SECTION 4: CALL TO ACTION BANNER ─── */}
      <section className="py-24 px-6 md:px-8 relative overflow-hidden max-w-4xl mx-auto">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-20 pointer-events-none blur-[100px]" />
        
        <div className="rounded-2xl p-12 text-center bg-[#101016] border border-white/[0.08] shadow-xl relative overflow-hidden">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 text-white flex items-center justify-center mx-auto mb-6 shadow-md shadow-purple-500/10">
            <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
          </div>
          
          <h2 className="text-2xl sm:text-4xl font-display font-black text-white mb-4 uppercase tracking-tight">
            YOUR CONVICTION HAS AN INDEX.
          </h2>
          
          <p className="text-xs md:text-sm text-muted mb-8 leading-relaxed font-sans max-w-md mx-auto">
            Express opinions, audit real-world evidence feeds, trade peer-to-peer contracts, and claim decentralized on-chain settlement payouts instantly.
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link
              to="/markets"
              className="px-8 py-3.5 rounded-xl text-xs font-bold font-mono tracking-wider bg-white text-black hover:bg-white/90 transition-all uppercase shadow-md"
            >
              Enter Workstation
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default LandingPage;
