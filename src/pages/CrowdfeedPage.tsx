import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TiltCard } from '../components/ui';

interface FeedItem {
  id: string;
  type: 'prediction' | 'comment' | 'trade';
  user: {
    name: string;
    avatar?: string;
    verified?: boolean;
  };
  content: string;
  market?: {
    id: string;
    title: string;
    outcome?: string;
  };
  timestamp: string;
  likes: number;
  comments: number;
  reposts: number;
}

const mockFeed: FeedItem[] = [
  {
    id: '1',
    type: 'prediction',
    user: { name: 'cryptowhale', verified: true },
    content: "Going big on PARIVISION here. Astralis has been underperforming lately and PARIVISION's recent form is incredible. Easy 2-0.",
    market: { id: '7', title: 'PARIVISION to defeat Astralis in CS2 BLAST Bounty S1 Round or 16', outcome: 'PARIVISION Wins' },
    timestamp: '2 hours ago',
    likes: 45,
    comments: 12,
    reposts: 8,
  },
  {
    id: '2',
    type: 'trade',
    user: { name: '0x_Himeno' },
    content: "Just bought 5000 shares of INDIA at 0.73. The home advantage is real and India's batting lineup is on fire.",
    market: { id: '2', title: 'India vs New Zealand, 3rd ODI at Indore, Jan 18 2026', outcome: 'INDIA' },
    timestamp: '4 hours ago',
    likes: 23,
    comments: 5,
    reposts: 2,
  },
  {
    id: '3',
    type: 'comment',
    user: { name: 'prediction_king', verified: true },
    content: 'The La Liga race is getting intense! Real Madrid vs Barcelona showdown coming up. Market is undervaluing Barca imo.',
    market: { id: '1', title: 'Who will be on top of La Liga at the end of Matchday 23 of 38?' },
    timestamp: '6 hours ago',
    likes: 67,
    comments: 23,
    reposts: 15,
  },
  {
    id: '4',
    type: 'prediction',
    user: { name: 'defi_degen' },
    content: 'MegaETH hype is real. The tech is solid and the community is growing fast. $10B FDV is definitely achievable.',
    market: { id: '5', title: 'MegaETH FDV to Exceed $10B?', outcome: 'YES' },
    timestamp: '8 hours ago',
    likes: 89,
    comments: 34,
    reposts: 21,
  },
  {
    id: '5',
    type: 'trade',
    user: { name: 'market_maven', verified: true },
    content: 'Selling my NO position on Bank of Japan rate change. Recent economic data suggests they might actually move this time.',
    market: { id: '6', title: 'Will the Bank of Japan change interest rates?', outcome: 'NO' },
    timestamp: '10 hours ago',
    likes: 34,
    comments: 8,
    reposts: 4,
  },
];

const filters = ['All', 'Predictions', 'Trades', 'Comments', 'Following'];

const typeConfig = {
  prediction: {
    bg: 'rgba(255,46,147,0.1)',
    border: 'rgba(255,46,147,0.2)',
    color: '#FF2E93',
    label: 'Prediction',
  },
  trade: {
    bg: 'rgba(6,182,212,0.1)',
    border: 'rgba(6,182,212,0.2)',
    color: '#06B6D4',
    label: 'Trade',
  },
  comment: {
    bg: 'rgba(124,58,237,0.1)',
    border: 'rgba(124,58,237,0.2)',
    color: '#7C3AED',
    label: 'Comment',
  },
};

const CrowdfeedPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] mb-2" style={{ color: '#7C3AED' }}>
            Community
          </p>
          <h1 className="text-display font-display font-bold text-secondary mb-2 leading-tight">
            Crowdfeed
          </h1>
          <p className="text-sm text-muted font-sans font-medium">
            See what traders are saying about the markets
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto no-scrollbar pb-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`pill whitespace-nowrap ${activeFilter === filter ? 'pill-active' : 'pill-default'}`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Compose Box */}
        <div className="glass rounded-3xl border border-white/[0.06] p-5 mb-6 shadow-elevated">
          <div className="flex gap-4">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-white font-display font-bold flex-shrink-0 select-none"
              style={{ background: 'linear-gradient(135deg, #7C3AED, #FF2E93)' }}
            >
              ?
            </div>
            <div className="flex-1">
              <textarea
                placeholder="Share your prediction or market insight..."
                className="w-full resize-none border-0 focus:ring-0 text-secondary placeholder:text-muted/40 bg-transparent text-sm font-sans focus:outline-none leading-relaxed"
                rows={2}
              />
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.05]">
                <div className="flex items-center gap-1">
                  <button className="p-2 rounded-full text-muted hover:text-secondary hover:bg-white/[0.05] transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </button>
                  <button className="p-2 rounded-full text-muted hover:text-secondary hover:bg-white/[0.05] transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </button>
                </div>
                <button className="btn btn-primary px-6 py-2 text-sm font-semibold">
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Feed Items */}
        <div className="space-y-4">
          {mockFeed.map((item) => {
            const tc = typeConfig[item.type];
            return (
              <TiltCard
                key={item.id}
                className="card card-hover p-5"
              >
                <div className="flex gap-4">
                  {/* Avatar */}
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-display font-black flex-shrink-0 select-none"
                    style={{ background: 'linear-gradient(135deg, #7C3AED, #FF2E93)' }}
                  >
                    {item.user.name.charAt(0).toUpperCase()}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    {/* User Info */}
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="font-semibold text-secondary text-sm">@{item.user.name}</span>
                      {item.user.verified && (
                        <svg
                          className="w-4 h-4"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          style={{ color: '#7C3AED', filter: 'drop-shadow(0 0 4px rgba(124,58,237,0.4))' }}
                        >
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                        </svg>
                      )}
                      <span className="text-xs text-muted">• {item.timestamp}</span>
                      {/* Type badge */}
                      <span
                        className="ml-auto flex-shrink-0 text-[10px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full"
                        style={{ background: tc.bg, border: `1px solid ${tc.border}`, color: tc.color }}
                      >
                        {tc.label}
                      </span>
                    </div>

                    {/* Text */}
                    <p className="text-secondary text-sm font-sans leading-relaxed mb-4">{item.content}</p>

                    {/* Linked Market */}
                    {item.market && (
                      <Link
                        to={`/markets/${item.market.id}`}
                        className="block rounded-2xl p-3.5 mb-4 transition-all duration-200 hover:border-white/10"
                        style={{ background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.12)' }}
                      >
                        <p className="text-[10px] font-bold text-muted uppercase tracking-wider mb-1">
                          Prediction Market
                        </p>
                        <p className="text-sm font-semibold text-secondary leading-tight line-clamp-2">
                          {item.market.title}
                        </p>
                        {item.market.outcome && (
                          <span
                            className="inline-block mt-2 text-[10px] font-bold px-2.5 py-0.5 rounded-full"
                            style={{ background: 'linear-gradient(135deg, #7C3AED, #FF2E93)', color: '#fff' }}
                          >
                            Bet: {item.market.outcome}
                          </span>
                        )}
                      </Link>
                    )}

                    {/* Actions */}
                    <div className="flex items-center gap-5 text-muted border-t border-white/[0.05] pt-3">
                      <button className="flex items-center gap-1.5 hover:text-error transition-colors duration-200 group">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <span className="text-xs font-bold">{item.likes}</span>
                      </button>
                      <button className="flex items-center gap-1.5 hover:text-purple transition-colors duration-200 group">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <span className="text-xs font-bold">{item.comments}</span>
                      </button>
                      <button className="flex items-center gap-1.5 hover:text-success transition-colors duration-200 group">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        <span className="text-xs font-bold">{item.reposts}</span>
                      </button>
                      <button className="flex items-center gap-1.5 hover:text-secondary transition-colors duration-200 ml-auto">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="btn btn-outline px-8 py-2.5 font-semibold">
            Load More
          </button>
        </div>
      </div>
    </div>
  );
};

export default CrowdfeedPage;
