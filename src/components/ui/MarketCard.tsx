import { useNavigate } from 'react-router-dom';
import { useMemo } from 'react';

export interface Market {
  id: string;
  title: string;
  description?: string;
  image?: string;
  volume: string;
  timeLeft: string;
  conviction: number;
  outcome?: string;
  categories: string[];
  creator?: {
    name: string;
    avatar?: string;
  };
  isFree?: boolean;
}

interface MarketCardProps {
  market: Market;
  variant?: 'default' | 'compact' | 'featured';
}

const MarketCard = ({ market, variant = 'default' }: MarketCardProps) => {
  const navigate = useNavigate();
  const prob = market.conviction || 50;

  const { spread, liquidity } = useMemo(() => {
    const seed = parseInt(market.id.replace(/\D/g, '')) || 5;
    const spreadPct = ((seed % 3) + 1) * 0.5 + 0.1; // 0.6% to 1.6%
    const liqEth = ((seed * 17) % 80) + 12; // 12 ETH to 92 ETH
    return {
      spread: `${spreadPct.toFixed(1)}%`,
      liquidity: `$${(liqEth * 3100).toLocaleString()}`,
    };
  }, [market.id]);

  const getCategoryStyle = (category: string) => {
    const colors: Record<string, string> = {
      'Crypto':   'text-emerald-400 border border-emerald-500/20 bg-emerald-500/5',
      'Sports':   'text-blue-400 border border-blue-500/20 bg-blue-500/5',
      'Politics': 'text-purple-400 border border-purple-500/20 bg-purple-500/5',
      'Culture':  'text-amber-400 border border-amber-500/20 bg-amber-500/5',
      'Tech':     'text-indigo-400 border border-indigo-500/20 bg-indigo-500/5',
      'Finance':  'text-cyan-400 border border-cyan-500/20 bg-cyan-500/5',
      'AI':       'text-pink-400 border border-pink-500/20 bg-pink-500/5',
    };
    return colors[category] || 'text-muted border border-white/[0.06] bg-white/[0.02]';
  };

  // ─── Compact Variant ───
  if (variant === 'compact') {
    return (
      <div
        className="group relative cursor-pointer p-5 bg-[#101016] border border-white/[0.06] hover:border-white/[0.12] rounded-xl transition-all duration-300 hover:shadow-lg"
        onClick={() => navigate(`/markets/${market.id}`)}
      >
        <div className="flex justify-between items-start gap-4 mb-3">
          <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider ${getCategoryStyle(market.categories[0] || 'Tech')}`}>
            {market.categories[0] || 'AI'}
          </span>
          <span className="text-[11px] font-mono text-muted">{market.timeLeft}</span>
        </div>
        <h3 className="font-display font-semibold text-white text-sm leading-snug group-hover:text-purple-400 transition-colors duration-300 mb-4 line-clamp-2">
          {market.title}
        </h3>
        
        {/* Simple conviction probability */}
        <div className="flex items-center justify-between text-xs pt-3 border-t border-white/[0.04] font-mono">
          <div className="flex items-center gap-1.5">
            <span className="text-muted text-[10px] uppercase">YES ODDS</span>
            <span className="text-emerald-400 font-bold">{prob}%</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-muted text-[10px] uppercase">VOLUME</span>
            <span className="text-white font-bold">{market.volume}</span>
          </div>
        </div>
      </div>
    );
  }

  // ─── Featured Variant ───
  if (variant === 'featured') {
    return (
      <div 
        onClick={() => navigate(`/markets/${market.id}`)} 
        className="group relative cursor-pointer rounded-2xl overflow-hidden border border-white/[0.08] hover:border-white/[0.15] bg-[#101016] shadow-xl transition-all duration-300 p-6 md:p-8"
      >
        <div className="grid lg:grid-cols-[1.3fr_1fr] gap-8">
          {/* Left Column */}
          <div className="flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2 flex-wrap">
                {market.categories.map((cat) => (
                  <span key={cat} className={`text-[10px] px-2.5 py-0.5 rounded font-bold uppercase tracking-wider ${getCategoryStyle(cat)}`}>
                    {cat}
                  </span>
                ))}
                <span className="text-muted text-xs">• Featured Market</span>
              </div>

              <h2 className="text-xl md:text-2xl lg:text-3xl font-display font-extrabold text-white leading-tight tracking-tight group-hover:text-purple-400 transition-colors duration-300">
                {market.title}
              </h2>

              {market.description && (
                <p className="text-muted text-xs md:text-sm leading-relaxed max-w-xl font-sans font-normal">
                  {market.description}
                </p>
              )}
            </div>

            {/* Grid Metadata */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-white/[0.06] pt-5 font-mono">
              <div>
                <span className="block text-[10px] text-muted uppercase">SPREAD</span>
                <span className="text-sm font-bold text-white">{spread}</span>
              </div>
              <div>
                <span className="block text-[10px] text-muted uppercase">LIQUIDITY</span>
                <span className="text-sm font-bold text-white">{liquidity}</span>
              </div>
              <div>
                <span className="block text-[10px] text-muted uppercase">VOLUME</span>
                <span className="text-sm font-bold text-white">{market.volume}</span>
              </div>
              <div>
                <span className="block text-[10px] text-muted uppercase">EXPIRATION</span>
                <span className="text-sm font-bold text-white">{market.timeLeft}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Clean Visual Conviction Indicator */}
          <div className="rounded-xl bg-[#0a0a0e] border border-white/[0.05] p-6 flex flex-col justify-between gap-6">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-muted uppercase tracking-wider font-mono">Consensus Probability</span>
              <span className="text-[10px] text-muted uppercase tracking-wider font-mono">Real-Time Pricing</span>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-5xl md:text-6xl font-display font-black text-white tracking-tighter">
                {prob}%
              </span>
              <div className="flex flex-col font-mono">
                <span className="text-[10px] font-bold text-emerald-400">YES price</span>
                <span className="text-sm text-white font-bold">{(prob / 100).toFixed(2)} USDC</span>
              </div>
            </div>

            {/* High-Contrast Accessible Progress Bar */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono font-bold">
                <span className="text-emerald-400">YES {prob}%</span>
                <span className="text-red-400">NO {100 - prob}%</span>
              </div>
              <div className="w-full h-3 rounded-full bg-white/[0.05] overflow-hidden flex border border-white/[0.08]">
                <div 
                  className="bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-300"
                  style={{ width: `${prob}%` }}
                />
                <div 
                  className="bg-gradient-to-r from-red-500 to-red-400 transition-all duration-300 flex-1"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ─── Default Feed Variant ───
  return (
    <div
      className="group relative flex flex-col justify-between bg-[#101016] border border-white/[0.06] hover:border-white/[0.12] rounded-2xl transition-all duration-300 shadow-md p-6 cursor-pointer"
      onClick={() => navigate(`/markets/${market.id}`)}
    >
      <div className="space-y-4">
        {/* Header: Category Badge + Expiration */}
        <div className="flex justify-between items-center text-xs font-mono">
          <div className="flex gap-1.5 flex-wrap">
            {market.categories.slice(0, 2).map((cat) => (
              <span key={cat} className={`text-[10px] px-2.5 py-0.5 rounded font-bold uppercase tracking-wider ${getCategoryStyle(cat)}`}>
                {cat}
              </span>
            ))}
          </div>
          <span className="text-muted">{market.timeLeft}</span>
        </div>

        {/* Body: Headline */}
        <h3 className="font-display font-bold text-white text-base leading-snug group-hover:text-purple-400 transition-colors duration-300 line-clamp-3">
          {market.title}
        </h3>
      </div>

      {/* Footer: Conviction Meter + Volume */}
      <div className="mt-6 pt-5 border-t border-white/[0.04] space-y-4">
        {/* Conviction Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-mono font-bold">
            <span className="text-emerald-400">YES {prob}%</span>
            <span className="text-red-400">NO {100 - prob}%</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-white/[0.05] overflow-hidden flex border border-white/[0.06]">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all duration-300"
              style={{ width: `${prob}%` }}
            />
            <div 
              className="bg-gradient-to-r from-red-500 to-red-400 transition-all duration-300 flex-1"
            />
          </div>
        </div>

        {/* Volume & Liquidity Summary */}
        <div className="flex justify-between text-[11px] font-mono text-muted">
          <span>VOLUME: <strong className="text-white font-bold">{market.volume}</strong></span>
          <span>LIQ: <strong className="text-white font-bold">{liquidity}</strong></span>
        </div>
      </div>
    </div>
  );
};

export default MarketCard;
