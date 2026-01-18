import { useParams, Link } from 'react-router-dom';
import { PriceChart, TradingPanel } from '../components/ui';

// Mock market data - in real app, fetch based on marketId
const mockMarkets: Record<string, {
  id: string;
  title: string;
  description: string;
  volume: string;
  timeLeft: string;
  creator: { name: string; avatar?: string };
  outcomes: { name: string; price: number; color: string }[];
  rules: string;
  resolution: string;
  creatorNote?: string;
}> = {
  '7': {
    id: '7',
    title: 'PARIVISION to defeat Astralis in CS2 BLAST Bounty S1 Round or 16',
    description: 'This market resolves to YES if PARIVISION officially defeats Astralis in a BO3 match at BLAST Bounty S1 Round of 16.',
    volume: '$52.1k',
    timeLeft: '5 hours left',
    creator: { name: 'ollexuss' },
    outcomes: [
      { name: 'PARIVISION Wins', price: 0.57, color: '#FF4D8D' },
      { name: 'Astralis Wins', price: 0.43, color: '#8B5CF6' },
    ],
    rules: 'PARIVISION officially defeats Astralis in a BO3 match at BLAST Bounty S1 Round of 16.',
    resolution: 'Resolution Source: Official BLAST tournament results',
    creatorNote: "I'm hoping, but I'm placing my bets firmly on PARIVISION for this one! Astralis might be legendary, but their recent form has been shaky. PARIVISION...",
  },
  '1': {
    id: '1',
    title: 'Who will be on top of La Liga at the end of Matchday 23 of 38?',
    description: 'This market predicts which team will be in 1st place in the La Liga table after all matches of Round 23 have been completed in the 2025/2026 season.',
    volume: '$4.0M',
    timeLeft: '20 days left',
    creator: { name: 'xodommarket' },
    outcomes: [
      { name: 'Real Madrid', price: 0.45, color: '#FF4D8D' },
      { name: 'FC Barcelona', price: 0.35, color: '#8B5CF6' },
      { name: 'Atletico Madrid', price: 0.15, color: '#22C55E' },
      { name: 'Other', price: 0.05, color: '#F59E0B' },
    ],
    rules: 'Market resolves based on the official La Liga standings after Matchday 23 concludes.',
    resolution: 'Resolution Source: Official La Liga standings',
  },
  '2': {
    id: '2',
    title: 'India vs New Zealand, 3rd ODI at Indore, Jan 18 2026',
    description: 'The series is deadlocked, and the teams step onto the high-scoring turf of Indore with everything on the line.',
    volume: '$119.5k',
    timeLeft: '6 hours left',
    creator: { name: '0x_Himeno' },
    outcomes: [
      { name: 'INDIA', price: 0.73, color: '#FF4D8D' },
      { name: 'NEW ZEALAND', price: 0.27, color: '#8B5CF6' },
    ],
    rules: 'Market resolves based on the official match result.',
    resolution: 'Resolution Source: ICC Official Results',
  },
};

const MarketDetailPage = () => {
  const { marketId } = useParams<{ marketId: string }>();

  // Get market data or use default
  const market = mockMarkets[marketId || '7'] || mockMarkets['7'];

  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-6">
          <ol className="flex items-center gap-2 text-sm">
            <li>
              <Link to="/markets" className="text-muted hover:text-secondary transition-colors">
                Markets
              </Link>
            </li>
            <li className="text-muted">/</li>
            <li className="text-secondary font-medium truncate max-w-md">
              {market.title}
            </li>
          </ol>
        </nav>

        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div className="flex-1">
            <h1 className="text-2xl font-display font-bold text-secondary mb-3">
              {market.title}
            </h1>
            <div className="flex items-center gap-4">
              {/* Creator */}
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-no flex items-center justify-center text-white text-xs font-medium">
                  {market.creator.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm text-muted">@{market.creator.name}</span>
                <span className="badge badge-success text-[10px]">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                  </svg>
                </span>
              </div>
              <span className="text-muted">•</span>
              <span className="text-sm text-muted">1 day ago</span>
            </div>
          </div>

          {/* Meta badges */}
          <div className="flex items-center gap-2">
            <span className="badge badge-muted">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z"/>
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd"/>
              </svg>
              {market.volume}
            </span>
            <span className="badge badge-muted">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
              </svg>
              {market.timeLeft}
            </span>
            <span className="badge badge-primary">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd"/>
              </svg>
              0.1%
            </span>
            {/* External Link */}
            <button className="p-2 rounded-lg text-muted hover:text-secondary hover:bg-surface-alt transition-all">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </button>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Main Content */}
          <div className="flex-1 min-w-0 space-y-6">
            {/* Outcome Selection Bar */}
            <div className="card p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-muted">All outcomes</span>
                <div className="flex items-center gap-2">
                  {market.outcomes.map((outcome) => (
                    <div
                      key={outcome.name}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                      style={{ backgroundColor: `${outcome.color}10` }}
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: outcome.color }}
                      />
                      <span className="text-sm font-medium" style={{ color: outcome.color }}>
                        {outcome.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Price Chart */}
            <PriceChart outcomes={market.outcomes} />

            {/* Rules & Resolution */}
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-5 h-5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h2 className="font-display font-semibold text-secondary">Rules & Resolution</h2>
                <Link to="#" className="ml-auto text-sm text-primary hover:underline">
                  See all rules
                </Link>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-medium text-muted mb-1">Resolution</h3>
                  <p className="text-secondary">{market.rules}</p>
                </div>
                <div>
                  <p className="text-sm text-muted">{market.resolution}</p>
                </div>
              </div>
            </div>

            {/* Creator Note */}
            {market.creatorNote && (
              <div className="card p-6">
                <div className="flex items-center gap-2 mb-4">
                  <svg className="w-5 h-5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                  <h2 className="font-display font-semibold text-secondary">Creator Note</h2>
                </div>
                <p className="text-muted">{market.creatorNote}</p>
                <button className="text-sm text-primary hover:underline mt-2">
                  See more
                </button>
              </div>
            )}

            {/* Discussion */}
            <div className="card p-6">
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-5 h-5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <h2 className="font-display font-semibold text-secondary">Discussion</h2>
                <span className="text-sm text-muted">• Astralis</span>
                <span className="ml-auto text-sm text-muted">Oldest</span>
                <svg className="w-4 h-4 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>

              {/* Comments */}
              <div className="text-center py-8">
                <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-surface-alt flex items-center justify-center">
                  <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <p className="text-muted">No Comments Yet.</p>
              </div>
            </div>
          </div>

          {/* Trading Panel */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24">
              <TradingPanel
                outcomes={market.outcomes}
                marketTitle={market.title}
                endDate={market.timeLeft}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketDetailPage;
