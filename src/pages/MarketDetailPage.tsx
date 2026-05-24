import { useParams, Link } from 'react-router-dom';
import { useState, useMemo } from 'react';
import { formatEther } from 'ethers';
import { useMarket } from '../evm';
import PriceChart from '../components/ui/PriceChart';
import TradingPanel from '../components/ui/TradingPanel';

interface Comment {
  id: string;
  user: string;
  avatarColor: string;
  content: string;
  sentiment: 'BULL' | 'BEAR' | 'MEME';
  likes: number;
  time: string;
  conviction: string;
}

const mockCommentsPreset: Comment[] = [
  {
    id: '1',
    user: '0x_quantum_whale',
    avatarColor: 'from-[#7C3AED] to-primary',
    content: "OpenAI's Q* framework has already achieved functional symbolic reasoning models in-house. Scaling laws are holding up flawlessly. 2028 is a very conservative timeline; we'll see native AGI by late 2026. Sizing my YES positions.",
    sentiment: 'BULL',
    likes: 84,
    time: '4m ago',
    conviction: '85% YES',
  },
  {
    id: '2',
    user: 'giga_degen',
    avatarColor: 'from-no to-purple',
    content: "Compute bottleneck is real. Power grid infrastructure cannot support next-gen clusters until 2029 at the earliest. In addition, the training data depletion threshold is being hit. AI collapse is more likely than AGI. Buying NO shares.",
    sentiment: 'BEAR',
    likes: 67,
    time: '12m ago',
    conviction: '75% NO',
  },
  {
    id: '3',
    user: 'memetic_liquidity',
    avatarColor: 'from-warning to-[#FF2E93]',
    content: "Sam Altman will announce GPT-5 and the odds will spike to 85% instantly. Buy the rumor, sell the resolution. Doomscrolling AGI debates at 3AM is peak peak human performance.",
    sentiment: 'MEME',
    likes: 104,
    time: '34m ago',
    conviction: '62% YES',
  },
  {
    id: '4',
    user: '0x_alpha_analyst',
    avatarColor: 'from-success to-no',
    content: "If you analyze the hardware shipments from TSMC, CoWoS packaging allocation is booked solid. They are not pacing for stagnation. Bullish thesis holds. YES is heavily undervalued.",
    sentiment: 'BULL',
    likes: 42,
    time: '1h ago',
    conviction: '80% YES',
  },
];

const presetMarketsMap: Record<string, { title: string, volume: string, categories: string[], conv: number, desc: string, timeLeft: string }> = {
  '1': {
    title: 'WILL OPENAI RELEASE AGI NATIVELY BEFORE 2028?',
    volume: '24.2M USDC',
    categories: ['AI', 'Tech'],
    conv: 74,
    desc: 'Resolves to YES if OpenAI officially declares the release of an Artificial General Intelligence system that achieves human parity across broad cognitive tasks before January 1, 2028.',
    timeLeft: 'Ends Dec 31, 2027',
  },
  '2': {
    title: 'WILL BITCOIN SURPASS $500K USD BEFORE 2030?',
    volume: '18.1M USDC',
    categories: ['Crypto', 'Finance'],
    conv: 62,
    desc: 'Resolves to YES if BTC/USD spot price reaches or exceeds $500,000.00 on any major centralized index (Coinbase/Binance) before December 31, 2029.',
    timeLeft: 'Ends Dec 31, 2029',
  },
  '3': {
    title: 'WILL A MAJOR TOP-5 VALUED AI COMPANY COLLAPSE THIS YEAR?',
    volume: '11.8M USDC',
    categories: ['AI', 'Tech'],
    conv: 38,
    desc: 'Resolves to YES if any of the top 5 AI foundation model companies by valuation (OpenAI, Anthropic, xAI, Cohere, Mistral) files for bankruptcy, dissolves, or undergoes distressed acquisition.',
    timeLeft: 'Ends Dec 31, 2026',
  },
  '4': {
    title: 'WILL US DEPLOY DIRECT MILITARY DEFENSE FORCES BY Q4?',
    volume: '9.4M USDC',
    categories: ['Politics', 'Tech'],
    conv: 12,
    desc: 'Resolves to YES if the United States officially deploys active-duty combat troops or launches kinetic strikes in defense of sovereign borders under active conflict.',
    timeLeft: 'Ends Dec 31, 2026',
  },
  '5': {
    title: 'WILL SOLANA FLIP ETHEREUM IN TOTAL MARKET CAP BY 2026?',
    volume: '14.5M USDC',
    categories: ['Crypto', 'Finance'],
    conv: 19,
    desc: 'Resolves to YES if Solana market capitalization exceeds Ethereum market capitalization at daily close on CoinGecko at any point before January 1, 2026.',
    timeLeft: 'Ends Dec 31, 2025',
  },
  '6': {
    title: 'WILL A DECENTRALIZED AUTONOMOUS PROTOCOL PURCHASE A NATION STATE?',
    volume: '4.2M USDC',
    categories: ['Politics', 'Crypto'],
    conv: 8,
    desc: 'Resolves to YES if a DAO, smart contract, or protocol treasury officially acquires legal ownership, sovereign lease, or charter rights of any internationally recognized land mass.',
    timeLeft: 'Ends Dec 31, 2028',
  },
};

const MarketDetailPage = () => {
  const { marketId } = useParams<{ marketId: string }>();
  const { market, loading, error } = useMarket(marketId);
  const [comments, setComments] = useState<Comment[]>(mockCommentsPreset);
  const [newComment, setNewComment] = useState('');
  const [activeSentiment, setActiveSentiment] = useState<'BULL' | 'BEAR' | 'MEME'>('BULL');

  // Load preset specs or EVM spec
  const spec = useMemo(() => {
    if (market) {
      return {
        title: market.description.toUpperCase(),
        volume: `${parseFloat(formatEther(market.pot)).toFixed(2)} USDC`,
        categories: ['Crypto'],
        conv: market.yesProbability,
        desc: market.description,
        resolver: market.resolver,
        timeLeft: market.resolved ? 'RESOLVED' : 'ACTIVE',
      };
    }
    const fallback = presetMarketsMap[marketId || '1'] || presetMarketsMap['1'];
    return {
      title: fallback.title,
      volume: fallback.volume,
      categories: fallback.categories,
      conv: fallback.conv,
      desc: fallback.desc,
      resolver: '0x000000000071176401AdA1f2CD7748e28E173FCa',
      timeLeft: fallback.timeLeft,
    };
  }, [market, marketId]);

  const outcomes = useMemo(() => [
    { name: 'YES', price: spec.conv / 100, color: '#10B981' },
    { name: 'NO', price: Math.max(0, 1 - spec.conv / 100), color: '#EF4444' },
  ], [spec.conv]);

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    const customComment: Comment = {
      id: Date.now().toString(),
      user: 'you_dtrader_0x',
      avatarColor: 'from-purple-500 to-pink-500',
      content: newComment,
      sentiment: activeSentiment,
      likes: 0,
      time: 'Just now',
      conviction: activeSentiment === 'BULL' ? 'YES POSITION' : 'NO POSITION',
    };
    setComments((prev) => [customComment, ...prev]);
    setNewComment('');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40 bg-[#0a0a0e] text-secondary font-mono">
        <div className="text-center space-y-4">
          <div className="animate-spin w-10 h-10 border-2 rounded-full border-t-[#7C3AED] border-white/10 mx-auto" />
          <p className="text-xs text-muted tracking-widest">LOADING EVIDENCE PROTOCOL...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-40 bg-[#0a0a0e] text-secondary font-mono">
        <div className="rounded border border-red-500/20 bg-red-500/5 p-6 text-red-400 text-center font-bold">
          ⚠️ ERROR RETRIEVING MARKET SPECIFICATION: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen text-secondary font-sans bg-[#0a0a0e] pb-20">
      
      {/* Background soft glow */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-12 space-y-8">
        
        {/* Navigation Breadcrumb */}
        <nav className="border-b border-white/[0.06] pb-4">
          <ol className="flex items-center gap-2 text-[10px] font-mono font-bold text-muted uppercase tracking-wider">
            <li><Link to="/markets" className="hover:text-white transition-colors">MARKETS FEEDS</Link></li>
            <li className="text-muted/40">›</li>
            <li className="text-white truncate">MARKET DETAIL</li>
          </ol>
        </nav>

        {/* Spacious Market Title Block */}
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 p-6 md:p-8 rounded-2xl border border-white/[0.06] bg-[#101016]">
          <div className="space-y-4 max-w-4xl">
            <div className="flex items-center gap-2 flex-wrap">
              {spec.categories.map((cat) => (
                <span key={cat} className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded bg-white/[0.04] border border-white/[0.08] text-white tracking-wider uppercase">
                  {cat}
                </span>
              ))}
              <span className="text-muted text-xs font-mono">• Oracle-Audited</span>
            </div>
            <h1 className="text-xl md:text-3xl font-display font-extrabold text-white leading-tight uppercase tracking-tight">
              {spec.title}
            </h1>
            <p className="text-muted text-xs md:text-sm leading-relaxed font-sans">
              {spec.desc}
            </p>
          </div>

          {/* Key Quick Stats */}
          <div className="flex items-center gap-4 shrink-0 font-mono text-xs">
            <div className="flex flex-col p-4 rounded-xl bg-black/40 border border-white/[0.06] min-w-[120px]">
              <span className="text-[9px] text-muted uppercase tracking-wider mb-1">POOL VOLUME</span>
              <strong className="text-base font-bold text-white">{spec.volume}</strong>
            </div>
            <div className="flex flex-col p-4 rounded-xl bg-black/40 border border-white/[0.06] min-w-[120px]">
              <span className="text-[9px] text-muted uppercase tracking-wider mb-1">RESOLUTION</span>
              <strong className="text-base font-bold text-emerald-400">ON-CHAIN</strong>
            </div>
          </div>
        </div>

        {/* Spacious 2-Column Workstation Layout */}
        <div className="grid lg:grid-cols-[1.8fr_1fr] gap-8 items-start">
          
          {/* ─── LEFT COLUMN: Chart + Discussion ─── */}
          <div className="space-y-8 min-w-0">
            {/* Elegant SVG Volatility Area Chart */}
            <PriceChart outcomes={outcomes} />

            {/* Social Discussion Debate Thread */}
            <div className="rounded-2xl border border-white/[0.06] bg-[#101016] p-6 space-y-6">
              <div className="flex justify-between items-center border-b border-white/[0.06] pb-4">
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                  Evidence Discourse ({comments.length} items)
                </h2>
                <span className="text-[10px] text-muted font-mono">SORT: RECENT</span>
              </div>

              {/* Compose Comment Form */}
              <form onSubmit={handlePostComment} className="p-4 bg-[#0a0a0e] border border-white/[0.06] rounded-xl space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-mono font-bold flex items-center justify-center text-xs self-start shrink-0">
                    0X
                  </div>
                  <textarea
                    placeholder="Contribute your high-conviction analysis, citations or evidence..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="flex-1 bg-transparent text-xs text-white focus:outline-none placeholder:text-muted/30 leading-relaxed font-sans min-h-[60px]"
                  />
                </div>
                
                <div className="flex items-center justify-between border-t border-white/[0.04] pt-3 text-[10px] font-mono">
                  <div className="flex items-center gap-2">
                    <span className="text-muted">SENTIMENT:</span>
                    {(['BULL', 'BEAR', 'MEME'] as const).map((sent) => (
                      <button
                        key={sent}
                        type="button"
                        onClick={() => setActiveSentiment(sent)}
                        className={`px-2.5 py-1 rounded-lg border text-[9px] font-bold ${
                          activeSentiment === sent 
                            ? 'bg-white/[0.08] text-white border-white/[0.12]' 
                            : 'border-transparent text-muted hover:text-white'
                        }`}
                      >
                        {sent}
                      </button>
                    ))}
                  </div>
                  <button 
                    type="submit" 
                    className="px-4 py-2 rounded-lg font-bold uppercase text-[10px] bg-purple-500 hover:bg-purple-600 text-white transition-all shadow-md"
                  >
                    POST ANALYSIS
                  </button>
                </div>
              </form>

              {/* Comments Roster */}
              <div className="space-y-5">
                {comments.map((comment) => (
                  <div key={comment.id} className="p-5 rounded-xl bg-[#0a0a0e]/40 border border-white/[0.04] space-y-3 font-sans">
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                      <div className="flex items-center gap-2">
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${comment.avatarColor} text-white font-black font-mono flex items-center justify-center text-xs`}>
                          {comment.user.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex flex-col font-mono">
                          <span className="font-bold text-xs text-white">@{comment.user}</span>
                          <span className="text-[9px] text-muted">{comment.time}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-2 font-mono text-[9px]">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                          comment.sentiment === 'BULL' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/25' :
                          comment.sentiment === 'BEAR' ? 'bg-red-500/10 text-red-400 border border-red-500/25' :
                          'bg-amber-500/10 text-amber-400 border border-amber-500/25'
                        }`}>
                          {comment.sentiment} • {comment.conviction}
                        </span>
                      </div>
                    </div>

                    <p className="text-muted text-xs md:text-sm leading-relaxed">{comment.content}</p>

                    <div className="flex items-center gap-4 text-[10px] text-muted border-t border-white/[0.03] pt-2 font-mono">
                      <button className="flex items-center gap-1 hover:text-emerald-400 transition-all font-bold">
                        ▲ UPVOTE ({comment.likes})
                      </button>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          </div>

          {/* ─── RIGHT COLUMN: Sticky Execution ticket panel ─── */}
          <aside className="sticky top-28 space-y-6 shrink-0 lg:max-w-none w-full">
            <TradingPanel outcomes={outcomes} endDate={spec.timeLeft} marketId={marketId} />

            {/* Static Market Rules Card */}
            <div className="p-5 rounded-2xl border border-white/[0.06] bg-[#101016] text-[11px] text-muted space-y-3 font-mono">
              <span className="block font-bold text-white uppercase tracking-wider mb-1">MARKET SPECIFICATIONS</span>
              
              <div className="flex justify-between">
                <span>Oracle Provider:</span>
                <span className="text-white font-semibold">Decentralized Multi-Sig</span>
              </div>
              <div className="flex justify-between">
                <span>Maximum Slippage:</span>
                <span className="text-white font-semibold">1.0% Hard Cap</span>
              </div>
              <div className="flex justify-between border-t border-white/[0.04] pt-2">
                <span>On-chain Contract:</span>
                <a 
                  href={`https://basescan.org/address/${spec.resolver}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-purple-400 hover:text-purple-300 underline"
                >
                  View on BaseScan ↗
                </a>
              </div>
            </div>
          </aside>

        </div>
      </div>
    </div>
  );
};

export default MarketDetailPage;
