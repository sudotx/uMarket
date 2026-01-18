import { Link } from 'react-router-dom';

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
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Crypto': 'bg-crypto/10 text-crypto',
      'Sports': 'bg-success/10 text-success',
      'Politics': 'bg-no/10 text-no',
      'Culture': 'bg-primary/10 text-primary',
      'Tech': 'bg-blue-500/10 text-blue-500',
      'Finance': 'bg-warning/10 text-warning',
    };
    return colors[category] || 'bg-border text-muted';
  };

  if (variant === 'compact') {
    return (
      <Link to={`/markets/${market.id}`} className="card card-hover p-4 block">
        <div className="flex gap-3">
          {market.image && (
            <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
              <img src={market.image} alt="" className="w-full h-full object-cover" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              {market.categories.slice(0, 2).map((cat) => (
                <span key={cat} className={`badge text-[10px] ${getCategoryColor(cat)}`}>
                  {cat}
                </span>
              ))}
            </div>
            <h3 className="font-medium text-secondary text-sm line-clamp-2 mb-2">
              {market.title}
            </h3>
            <div className="flex items-center justify-between text-xs text-muted">
              <span>{market.volume} Vol.</span>
              <span>{market.timeLeft}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === 'featured') {
    return (
      <Link to={`/markets/${market.id}`} className="block group">
        <div className="relative rounded-3xl overflow-hidden">
          {/* Background Image */}
          <div className="aspect-[16/9] relative">
            {market.image ? (
              <img
                src={market.image}
                alt=""
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary/20 to-no/20" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          </div>

          {/* Content Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            {/* Categories and Meta */}
            <div className="flex items-center gap-3 mb-3">
              <span className="badge bg-primary text-white">Active</span>
              {market.categories.slice(0, 1).map((cat) => (
                <span key={cat} className="badge bg-white/20 text-white backdrop-blur-sm">
                  {cat}
                </span>
              ))}
            </div>

            {/* Creator */}
            {market.creator && (
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-white/20 overflow-hidden">
                  {market.creator.avatar ? (
                    <img src={market.creator.avatar} alt="" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-white text-sm font-medium">
                      {market.creator.name.charAt(0)}
                    </div>
                  )}
                </div>
                <span className="text-white/80 text-sm">@{market.creator.name}</span>
                <span className="text-white/50 text-sm">2 days ago</span>
              </div>
            )}

            {/* Stats */}
            <div className="flex items-center gap-4 mb-3 text-sm text-white/80">
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
                </svg>
                {market.volume}
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                </svg>
                {market.timeLeft}
              </span>
              {market.isFree && (
                <span className="flex items-center gap-1 text-success">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                  Free
                </span>
              )}
            </div>

            {/* Title */}
            <h2 className="text-2xl font-display font-bold text-white mb-4 line-clamp-2">
              {market.title}
            </h2>

            {/* Description */}
            {market.description && (
              <p className="text-white/70 text-sm mb-4 line-clamp-2">
                {market.description}
              </p>
            )}

            {/* Conviction Bar */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/80">Conviction</span>
                <span className="font-medium text-white">{market.conviction}%</span>
              </div>
              <div className="relative">
                <select className="w-full appearance-none bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl px-4 py-3 text-white font-medium cursor-pointer hover:bg-white/20 transition-colors">
                  <option value={market.outcome}>{market.outcome || 'Select outcome'}</option>
                </select>
                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
    <Link to={`/markets/${market.id}`} className="card card-hover block">
      {/* Image */}
      {market.image && (
        <div className="aspect-video relative overflow-hidden">
          <img
            src={market.image}
            alt=""
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="p-4">
        {/* Categories */}
        <div className="flex items-center gap-2 mb-2">
          {market.categories.slice(0, 2).map((cat) => (
            <span key={cat} className={`badge ${getCategoryColor(cat)}`}>
              {cat}
            </span>
          ))}
        </div>

        {/* Title */}
        <h3 className="font-display font-semibold text-secondary mb-3 line-clamp-2">
          {market.title}
        </h3>

        {/* Meta */}
        <div className="flex items-center gap-3 text-sm text-muted mb-3">
          <span>{market.volume} Vol.</span>
          <span className="w-1 h-1 rounded-full bg-muted"></span>
          <span>{market.timeLeft}</span>
        </div>

        {/* Conviction */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Conviction</span>
            <span className="font-medium text-secondary">{market.conviction}%</span>
          </div>
          <div className="conviction-bar">
            <div
              className="conviction-fill bg-primary"
              style={{ width: `${market.conviction}%` }}
            />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default MarketCard;
