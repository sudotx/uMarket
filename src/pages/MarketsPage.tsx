import { useState, useMemo } from 'react';
import { formatEther } from 'ethers';
import { useMarkets } from '../evm';
import MarketCard, { type Market } from '../components/ui/MarketCard';

const CATEGORIES = [
  { id: 'all', name: 'All Narratives', count: 148, icon: '🌐' },
  { id: 'politics', name: 'Politics', count: 24, icon: '⚖️' },
  { id: 'crypto', name: 'Crypto', count: 38, icon: '🪙' },
  { id: 'ai', name: 'AI & Future', count: 21, icon: '🤖' },
  { id: 'sports', name: 'Sports', count: 18, icon: '🏆' },
  { id: 'culture', name: 'Culture', count: 12, icon: '🔥' },
  { id: 'tech', name: 'Technology', count: 15, icon: '💻' },
  { id: 'science', name: 'Science', count: 9, icon: '🧬' },
  { id: 'economy', name: 'Macro Economy', count: 11, icon: '📈' },
];

const PRESET_MARKETS: Market[] = [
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
    title: 'WILL BITCOIN HIT $500K USD BEFORE 2030?',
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
  {
    id: '4',
    title: 'WILL US DEPLOY DIRECT MILITARY DEFENSE FORCES BY Q4?',
    description: 'Resolves to YES if the United States officially deploys active-duty combat troops or launches kinetic strikes in defense of sovereign borders under active conflict.',
    volume: '9.4M USDC',
    timeLeft: 'Ends Dec 31, 2026',
    conviction: 12,
    categories: ['Politics', 'Tech'],
  },
  {
    id: '5',
    title: 'WILL SOLANA FLIP ETHEREUM IN TOTAL MARKET CAP BY 2026?',
    description: 'Resolves to YES if Solana market capitalization exceeds Ethereum market capitalization at daily close on CoinGecko at any point before January 1, 2026.',
    volume: '14.5M USDC',
    timeLeft: 'Ends Dec 31, 2025',
    conviction: 19,
    categories: ['Crypto', 'Finance'],
  },
  {
    id: '6',
    title: 'WILL A DECENTRALIZED AUTONOMOUS PROTOCOL PURCHASE A NATION STATE?',
    description: 'Resolves to YES if a DAO, smart contract, or protocol treasury officially acquires legal ownership, sovereign lease, or charter rights of any internationally recognized land mass.',
    volume: '4.2M USDC',
    timeLeft: 'Ends Dec 31, 2028',
    conviction: 8,
    categories: ['Politics', 'Crypto'],
  },
];

const MarketsPage = () => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState<'volume' | 'conviction'>('volume');

  // Hook up base chain markets from EVM provider
  const { markets: evmMarkets, loading, error } = useMarkets(20n);

  // Merge Base on-chain markets if present
  const allMarkets = useMemo(() => {
    if (!evmMarkets || evmMarkets.length === 0) {
      return PRESET_MARKETS;
    }

    const normalizedEvm: Market[] = evmMarkets.map((m: any) => ({
      id: m.id.toString(),
      title: m.description.toUpperCase(),
      description: m.description,
      volume: `${parseFloat(formatEther(m.pot)).toFixed(2)} USDC`,
      conviction: m.yesProbability,
      categories: ['Crypto'],
      timeLeft: m.resolved ? 'RESOLVED' : 'ACTIVE',
    }));

    // Dedup and merge with presets
    const evmIds = new Set(normalizedEvm.map((m: Market) => m.title));
    const uniquePresets = PRESET_MARKETS.filter((m: Market) => !evmIds.has(m.title));
    return [...normalizedEvm, ...uniquePresets];
  }, [evmMarkets]);

  // Apply search query and category filtering
  const filteredMarkets = useMemo(() => {
    const filtered = allMarkets.filter((m: Market) => {
      const matchesSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
        (m.description && m.description.toLowerCase().includes(searchQuery.toLowerCase()));
      
      if (activeCategory === 'all') {
        return matchesSearch;
      }
      
      const categoryMap: Record<string, string[]> = {
        politics: ['politics'],
        crypto: ['crypto', 'finance'],
        ai: ['ai', 'tech'],
        sports: ['sports'],
        culture: ['culture'],
        tech: ['tech', 'ai'],
        science: ['science', 'bio'],
        economy: ['economy', 'finance'],
      };

      const targets = categoryMap[activeCategory] || [activeCategory];
      const matchesCategory = m.categories.some((cat: string) =>
        targets.some((target) => cat.toLowerCase().includes(target.toLowerCase()))
      );
      
      return matchesSearch && matchesCategory;
    });

    // Apply sorting
    return [...filtered].sort((a, b) => {
      if (sortOption === 'volume') {
        const valA = parseFloat(a.volume.replace(/[^\d.]/g, '')) || 0;
        const valB = parseFloat(b.volume.replace(/[^\d.]/g, '')) || 0;
        return valB - valA;
      } else {
        return b.conviction - a.conviction;
      }
    });
  }, [allMarkets, activeCategory, searchQuery, sortOption]);

  const featuredMarket = filteredMarkets[0];

  return (
    <div className="min-h-screen text-secondary font-sans bg-[#0a0a0e] relative pb-20">
      
      {/* Background decoration */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-12 space-y-12 relative z-10">
        
        {/* Header Block */}
        <div className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] uppercase tracking-wider text-purple-400">
            Console Workspace
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-black text-white uppercase tracking-tight">
            ACTIVE PREDICTION FEEDS
          </h1>
          <p className="text-sm md:text-base text-muted font-normal leading-relaxed">
            Audit high-conviction narrative streams, view crowdsourced consensus probabilities, and execute peer-to-peer prediction contracts.
          </p>
        </div>

        {/* ─── Category Pills Navigation (Horizontal & Scrollable) ─── */}
        <div className="flex gap-2.5 overflow-x-auto pb-3 scrollbar-hide border-b border-white/[0.06] -mx-6 px-6 sm:mx-0 sm:px-0">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all whitespace-nowrap shrink-0 border ${
                  isActive
                    ? 'text-white bg-white/[0.08] border-white/[0.12] shadow-md'
                    : 'text-muted hover:text-white bg-white/[0.02] border-transparent hover:bg-white/[0.04]'
                }`}
              >
                <span>{cat.icon}</span>
                <span>{cat.name}</span>
                <span className="text-[10px] opacity-40 font-mono bg-white/[0.04] px-1.5 py-0.5 rounded">
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* ─── Workspace Controls ─── */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 p-6 rounded-2xl border border-white/[0.06] bg-[#101016]">
          <div className="relative w-full md:max-w-md">
            <input
              type="text"
              placeholder="Search markets by title, keywords or details..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#060608] text-white placeholder:text-muted/40 text-xs px-5 py-3 rounded-xl border border-white/[0.08] focus:outline-none focus:border-purple-500/40 transition-colors font-mono"
            />
          </div>
          
          <div className="flex items-center gap-3 shrink-0 self-end md:self-auto font-mono text-xs">
            <span className="text-muted text-[10px] tracking-wider uppercase">SORT FEED BY:</span>
            <button 
              onClick={() => setSortOption('volume')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                sortOption === 'volume'
                  ? 'bg-white text-black border-transparent'
                  : 'bg-white/[0.02] border-white/[0.08] text-muted hover:text-white'
              }`}
            >
              VOLUME
            </button>
            <button 
              onClick={() => setSortOption('conviction')}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                sortOption === 'conviction'
                  ? 'bg-white text-black border-transparent'
                  : 'bg-white/[0.02] border-white/[0.08] text-muted hover:text-white'
              }`}
            >
              ODDS
            </button>
          </div>
        </div>

        {/* Loading Overlay */}
        {loading && allMarkets.length === 0 && (
          <div className="p-24 text-center rounded-2xl border border-white/[0.06] bg-[#101016]">
            <span className="inline-block animate-spin w-8 h-8 border-2 rounded-full border-t-purple-500 border-white/10 mb-4" />
            <p className="text-xs text-muted font-mono">LOADING ON-CHAIN DATA...</p>
          </div>
        )}

        {/* EVM Error notification */}
        {error && (
          <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-xs text-red-400 font-mono font-bold">
            ⚠️ NETWORK WARNING: EVM fetch error ({error}). Displaying local simulation.
          </div>
        )}

        {(!loading || allMarkets.length > 0) && (
          <div className="space-y-12">
            
            {/* Featured Showcase Market */}
            {featuredMarket && searchQuery === '' && activeCategory === 'all' && (
              <div className="space-y-4">
                <div className="font-mono text-xs text-muted tracking-wider uppercase">FEATURED MARKET CONTEXT</div>
                <MarketCard market={featuredMarket} variant="featured" />
              </div>
            )}

            {/* Remaining Grid Markets */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-muted">
                  Consensus Markets ({filteredMarkets.length})
                </h2>
                <span className="text-[10px] text-muted font-mono">STATUS: SYNCED</span>
              </div>

              {filteredMarkets.length > 0 ? (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {/* If we showed featured market above, skip the first one to avoid duplicate */}
                  {filteredMarkets.slice(searchQuery === '' && activeCategory === 'all' ? 1 : 0).map((market: Market) => (
                    <MarketCard key={market.id} market={market} />
                  ))}
                </div>
              ) : (
                <div className="p-16 text-center rounded-2xl border border-white/[0.06] bg-[#101016]">
                  <p className="text-xs text-muted font-mono">No active prediction feeds match your filter parameters.</p>
                </div>
              )}
            </div>

          </div>
        )}

      </div>
    </div>
  );
};

export default MarketsPage;
