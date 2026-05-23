import { Link, useNavigate } from 'react-router-dom';
import TiltCard from './TiltCard';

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
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Crypto':   'bg-crypto/10 text-crypto border border-crypto/20',
      'Sports':   'bg-success/10 text-success border border-success/20',
      'Politics': 'bg-no/10 text-no border border-no/20',
      'Culture':  'bg-primary/10 text-primary border border-primary/20',
      'Tech':     'bg-blue-500/10 text-blue-400 border border-blue-500/20',
      'Finance':  'bg-warning/10 text-warning border border-warning/20',
    };
    return colors[category] || 'bg-white/5 text-muted border border-white/[0.06]';
  };

  if (variant === 'compact') {
    return (
      <TiltCard
        className="card card-hover p-4 block group cursor-pointer"
        onClick={() => navigate(`/markets/${market.id}`)}
      >
        <div className="flex gap-3">
          {market.image && (
            <div className="w-16 h-16 rounded-2xl overflow-hidden flex-shrink-0 border border-white/[0.06] group-hover:border-purple/20 transition-colors duration-300">
              <img src={market.image} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5 mb-1.5">
              {market.categories.slice(0, 2).map((cat) => (
                <span key={cat} className={`text-[9px] px-2 py-0.5 rounded-full font-semibold uppercase tracking-wide ${getCategoryColor(cat)}`}>
                  {cat}
                </span>
              ))}
            </div>
            <h3 className="font-display font-semibold text-secondary text-sm line-clamp-2 mb-2">
              {market.title}
            </h3>
            <div className="flex items-center justify-between text-xs text-muted font-mono">
              <span>{market.volume} Vol.</span>
              <span>{market.timeLeft}</span>
            </div>
          </div>
        </div>
      </TiltCard>
    );
  }

  if (variant === 'featured') {
    return (
      <Link to={`/markets/${market.id}`} className="block group">
        <div className="relative rounded-4xl overflow-hidden border border-white/[0.08] shadow-elevated" style={{ background: 'rgba(22,2,42,0.6)', backdropFilter: 'blur(32px)' }}>
          {/* Background Image */}
          <div className="aspect-[16/9] md:aspect-[21/9] relative">
            {market.image ? (
              <img
                src={market.image}
                alt=""
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-purple/30 to-primary/20" />
            )}
            <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, #080012 0%, rgba(8,0,18,0.5) 40%, transparent 100%)' }} />
          </div>

          {/* Content Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] font-bold px-3 py-1 rounded-full text-white" style={{ background: 'linear-gradient(135deg, #7C3AED, #FF2E93)' }}>
                Active
              </span>
              {market.categories.slice(0, 1).map((cat) => (
                <span key={cat} className="text-[10px] px-3 py-1 rounded-full font-semibold bg-white/[0.08] border border-white/10 text-white backdrop-blur-md">
                  {cat}
                </span>
              ))}
            </div>

            {market.creator && (
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 rounded-full border border-white/10 overflow-hidden flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #7C3AED, #FF2E93)' }}>
                  {market.creator.avatar ? (
                    <img src={market.creator.avatar} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-white text-xs font-bold">{market.creator.name.charAt(0)}</span>
                  )}
                </div>
                <span className="text-white/90 text-sm font-medium">@{market.creator.name}</span>
                <span className="text-white/40 text-xs">• 2 days ago</span>
              </div>
            )}

            <div className="flex items-center gap-2 mb-4 flex-wrap">
              <span className="flex items-center gap-1 text-xs font-medium text-white/80 bg-white/[0.06] border border-white/[0.08] px-2.5 py-1 rounded-full">
                <svg className="w-3.5 h-3.5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
                </svg>
                <span className="font-mono">{market.volume}</span>
              </span>
              <span className="flex items-center gap-1 text-xs font-medium text-white/80 bg-white/[0.06] border border-white/[0.08] px-2.5 py-1 rounded-full">
                <svg className="w-3.5 h-3.5 text-aurora-cyan" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                </svg>
                {market.timeLeft}
              </span>
              {market.isFree && (
                <span className="flex items-center gap-1 text-xs text-success bg-success/10 border border-success/20 px-2.5 py-1 rounded-full">
                  Free
                </span>
              )}
            </div>

            <h2 className="text-xl md:text-3xl font-display font-bold text-white mb-3 line-clamp-2 leading-tight">
              {market.title}
            </h2>

            {market.description && (
              <p className="text-white/60 text-sm mb-6 line-clamp-2 max-w-2xl leading-relaxed">
                {market.description}
              </p>
            )}

            <div className="max-w-sm">
              <div className="relative">
                <select className="w-full appearance-none bg-white/[0.06] backdrop-blur-md border border-white/10 rounded-2xl px-4 py-3 text-white font-medium cursor-pointer hover:bg-white/10 focus:border-purple/50 focus:outline-none transition-colors duration-300 text-sm">
                  <option className="bg-slate-900 text-white" value={market.outcome}>{market.outcome || 'Select outcome'}</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-4 h-4 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Default variant
  return (
    <TiltCard
      className="card card-hover block group cursor-pointer"
      onClick={() => navigate(`/markets/${market.id}`)}
    >
      {market.image && (
        <div className="aspect-video relative overflow-hidden">
          <img
            src={market.image}
            alt=""
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(8,0,18,0.7) 0%, transparent 60%)' }} />
        </div>
      )}

      <div className="p-5">
        {/* Categories */}
        <div className="flex items-center gap-1.5 mb-3">
          {market.categories.slice(0, 2).map((cat) => (
            <span key={cat} className={`text-[10px] px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wide ${getCategoryColor(cat)}`}>
              {cat}
            </span>
          ))}
        </div>

        <h3 className="font-display font-semibold text-secondary text-base mb-3 line-clamp-2">
          {market.title}
        </h3>

        <div className="flex items-center gap-2 text-xs text-muted mb-4 font-mono">
          <span>{market.volume} Vol.</span>
          <span className="w-1 h-1 rounded-full bg-muted/30" />
          <span>{market.timeLeft}</span>
        </div>

        {/* Conviction bar — gradient fill */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-muted">Conviction</span>
            <span className="text-secondary font-mono">{market.conviction}%</span>
          </div>
          <div className="conviction-bar">
            <div
              className="conviction-fill"
              style={{ width: `${market.conviction}%` }}
            />
          </div>
        </div>

        {/* Creator */}
        {market.creator && (
          <div className="flex items-center gap-2 mt-4 pt-4 border-t border-white/[0.05]">
            <div className="w-6 h-6 rounded-full border border-white/10 overflow-hidden flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0" style={{ background: 'linear-gradient(135deg, #7C3AED, #FF2E93)' }}>
              {market.creator.avatar ? (
                <img src={market.creator.avatar} alt="" className="w-full h-full object-cover" />
              ) : (
                market.creator.name.charAt(0)
              )}
            </div>
            <span className="text-xs text-muted truncate">@{market.creator.name}</span>
          </div>
        )}
      </div>
    </TiltCard>
  );
};

export default MarketCard;
