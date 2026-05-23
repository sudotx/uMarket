import { useParams, Link } from 'react-router-dom';
import { formatEther } from 'ethers';
import { PriceChart, TradingPanel } from '../components/ui';
import { useMarket } from '../evm';

const MarketDetailPage = () => {
  const { marketId } = useParams<{ marketId: string }>();
  const { market, loading, error } = useMarket(marketId);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-40">
        <div
          className="animate-spin w-10 h-10 border-2 rounded-full"
          style={{ borderColor: 'rgba(124,58,237,0.3)', borderTopColor: '#7C3AED' }}
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-40">
        <div className="rounded-2xl border border-error/20 bg-error/10 p-6 text-error/90 text-center font-medium">
          {error}
        </div>
      </div>
    );
  }

  if (!market) {
    return (
      <div className="text-center py-40 text-muted font-medium">Market not found</div>
    );
  }

  const title = market.description;
  const volume = parseFloat(formatEther(market.pot)).toFixed(4) + ' ETH';
  const timeLeft = market.resolved ? 'Resolved' : 'Active';
  const creator = {
    name: market.resolver.slice(0, 6) + '…' + market.resolver.slice(-4),
  };
  const outcomes = [
    { name: 'YES', price: market.yesProbability / 100, color: '#FF4D8D' },
    { name: 'NO', price: 1 - market.yesProbability / 100, color: '#8B5CF6' },
  ];
  const rules = 'Resolved by: ' + market.resolver;
  const resolution = market.resolved
    ? 'Outcome: ' + (market.outcome ? 'YES' : 'NO')
    : 'Market is currently open for trading.';

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link to="/markets" className="text-muted hover:text-secondary transition-colors">
                Markets
              </Link>
            </li>
            <li className="text-muted/40">›</li>
            <li className="text-secondary font-medium truncate max-w-md">{title}</li>
          </ol>
        </nav>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex-1">
            <h1 className="text-2xl font-display font-bold text-secondary mb-3 leading-tight">
              {title}
            </h1>
            <div className="flex items-center gap-3 flex-wrap">
              {/* Creator pill */}
              <div className="flex items-center gap-2 bg-white/[0.04] border border-white/[0.06] rounded-full px-3 py-1.5">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0"
                  style={{ background: 'linear-gradient(135deg, #7C3AED, #FF2E93)' }}
                >
                  {creator.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-xs font-mono text-muted">@{creator.name}</span>
              </div>
              <span className="text-muted/30">•</span>
              <span className="text-xs text-muted">1 day ago</span>
            </div>
          </div>

          {/* Meta badges */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="flex items-center gap-1.5 text-xs font-semibold text-muted bg-white/[0.04] border border-white/[0.06] rounded-full px-3 py-1.5">
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
              </svg>
              <span className="font-mono">{volume}</span>
            </span>
            <span
              className={`flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1.5 ${
                market.resolved
                  ? 'text-muted bg-white/[0.04] border border-white/[0.06]'
                  : 'text-success bg-success/10 border border-success/20'
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${market.resolved ? 'bg-muted/40' : 'bg-success animate-pulse'}`}
              />
              {timeLeft}
            </span>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1 min-w-0 space-y-5">
            {/* Outcome Selection Bar */}
            <div className="glass rounded-3xl p-4 border border-white/[0.06]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-muted uppercase tracking-wider">All outcomes</span>
                <div className="flex items-center gap-2">
                  {outcomes.map((outcome) => (
                    <div
                      key={outcome.name}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                      style={{ backgroundColor: `${outcome.color}12`, border: `1px solid ${outcome.color}25` }}
                    >
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: outcome.color }} />
                      <span className="text-sm font-semibold font-mono" style={{ color: outcome.color }}>
                        {outcome.name}
                      </span>
                      <span className="text-xs font-bold font-mono" style={{ color: outcome.color }}>
                        {Math.round(outcome.price * 100)}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Price Chart */}
            <PriceChart outcomes={outcomes} />

            {/* Rules & Resolution */}
            <div className="glass rounded-3xl p-6 border border-white/[0.06]">
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-5 h-5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h2 className="font-display font-semibold text-secondary">Rules & Resolution</h2>
                <Link to="#" className="ml-auto text-xs font-semibold text-purple hover:opacity-80 transition-opacity">
                  See all rules
                </Link>
              </div>
              <div className="space-y-3">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-1.5">Resolution</h3>
                  <p className="text-sm text-secondary font-mono">{rules}</p>
                </div>
                <div className="pt-3 border-t border-white/[0.05]">
                  <p className="text-sm text-muted">{resolution}</p>
                </div>
              </div>
            </div>

            {/* Discussion */}
            <div className="glass rounded-3xl p-6 border border-white/[0.06]">
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-5 h-5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <h2 className="font-display font-semibold text-secondary">Discussion</h2>
                <button className="ml-auto text-xs text-muted flex items-center gap-1 hover:text-secondary transition-colors">
                  Oldest
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
              </div>

              <div className="text-center py-10">
                <div
                  className="w-12 h-12 mx-auto mb-4 rounded-full flex items-center justify-center"
                  style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.2)' }}
                >
                  <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <p className="text-muted text-sm">No comments yet. Be the first to share your analysis.</p>
              </div>
            </div>
          </div>

          {/* Trading Panel */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24">
              <TradingPanel
                outcomes={outcomes}
                endDate={timeLeft}
                marketId={marketId}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketDetailPage;
