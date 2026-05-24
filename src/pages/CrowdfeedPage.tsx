import { useState } from 'react';
import { Link } from 'react-router-dom';

interface FeedItem {
  id: string;
  type: 'prediction' | 'trade' | 'comment';
  user: {
    name: string;
    verified?: boolean;
    accuracy?: string;
  };
  content: string;
  market?: {
    id: string;
    title: string;
    outcome?: string;
    odds?: string;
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
    user: { name: 'cryptowhale', verified: true, accuracy: '68%' },
    content: "OpenAI is shipping models fast. Scaling indicators are holding solid. The market is seriously mispricing YES on AGI BY 2028. Deployed another 12k YES contracts on Base.",
    market: { id: '1', title: 'WILL OPENAI RELEASE AGI NATIVELY BEFORE 2028?', outcome: 'YES', odds: '74¢' },
    timestamp: '14s ago',
    likes: 84,
    comments: 12,
    reposts: 9,
  },
  {
    id: '2',
    type: 'trade',
    user: { name: '0x_quantum_whale', accuracy: '71%' },
    content: "Just bought 15,000 YES contracts on BTC HIT $500K. With the current institutional inflows and sovereign backing rumors, $500k by 2030 is near inevitable. Implied odds are incredibly favorable.",
    market: { id: '2', title: 'WILL BITCOIN HIT $500K USD BEFORE 2030?', outcome: 'YES', odds: '62¢' },
    timestamp: '2m ago',
    likes: 42,
    comments: 4,
    reposts: 1,
  },
  {
    id: '3',
    type: 'comment',
    user: { name: 'prediction_king', verified: true, accuracy: '71%' },
    content: "Sam Altman's recent comments on cluster infrastructure verify the bear case compute bottlenecks. Power grid issues cannot support scaling requirements in this timeframe. Hedging my bets.",
    market: { id: '1', title: 'WILL OPENAI RELEASE AGI NATIVELY BEFORE 2028?', odds: '74¢' },
    timestamp: '12m ago',
    likes: 104,
    comments: 38,
    reposts: 15,
  },
  {
    id: '4',
    type: 'prediction',
    user: { name: 'defi_degen', accuracy: '59%' },
    content: "Going max size on DECENTRALIZED PROTOCOL BUY A NATION STATE. Absurd? Intentionally degenerate? Yes. But there are already three treasury groups auditing island charters. Risk-adjust this.",
    market: { id: '6', title: 'WILL A DECENTRALIZED AUTONOMOUS PROTOCOL PURCHASE A NATION STATE?', outcome: 'YES', odds: '8¢' },
    timestamp: '34m ago',
    likes: 198,
    comments: 42,
    reposts: 31,
  },
];

const filters = ['All Convictions', 'Predictions', 'Trades', 'Discussions'];

const typeConfig = {
  prediction: {
    color: 'text-pink-400 border-pink-500/20 bg-pink-500/5',
    label: 'PREDICTION',
  },
  trade: {
    color: 'text-emerald-400 border-emerald-500/20 bg-emerald-500/5',
    label: 'TRADE ORDER',
  },
  comment: {
    color: 'text-cyan-400 border-cyan-500/20 bg-cyan-500/5',
    label: 'DISCOURSE',
  },
};

const CrowdfeedPage = () => {
  const [activeFilter, setActiveFilter] = useState('All Convictions');
  const [feedItems, setFeedItems] = useState(mockFeed);
  const [newPostText, setNewPostText] = useState('');
  const [activePostType, setActivePostType] = useState<'prediction' | 'comment'>('prediction');

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const newFeed: FeedItem = {
      id: Date.now().toString(),
      type: activePostType,
      user: { name: 'you_dtrader_0x', accuracy: '84%' },
      content: newPostText,
      timestamp: 'Just now',
      likes: 0,
      comments: 0,
      reposts: 0,
    };
    setFeedItems((prev) => [newFeed, ...prev]);
    setNewPostText('');
  };

  const filteredFeed = feedItems.filter((item) => {
    if (activeFilter === 'All Convictions') return true;
    if (activeFilter === 'Predictions') return item.type === 'prediction';
    if (activeFilter === 'Trades') return item.type === 'trade';
    if (activeFilter === 'Discussions') return item.type === 'comment';
    return true;
  });

  return (
    <div className="min-h-screen text-secondary font-sans bg-[#0a0a0e] pb-20">
      
      {/* Background Soft Glow */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-3xl mx-auto px-6 pt-12 space-y-8 relative z-10">
        
        {/* Header */}
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] uppercase tracking-wider text-purple-400">
            Ecosystem Feed
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-black text-white uppercase tracking-tight">
            CROWDFEED DISCOURSE
          </h1>
          <p className="text-sm text-muted font-normal">
            Real-time narrative aggregates, crowdsourced predictions, and market convictions from uMarket.
          </p>
        </div>

        {/* Filters */}
        <div className="flex gap-2 pb-3 overflow-x-auto border-b border-white/[0.06] -mx-6 px-6 sm:mx-0 sm:px-0">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wider uppercase transition-all whitespace-nowrap shrink-0 border ${
                activeFilter === filter
                  ? 'text-white bg-white/[0.08] border-white/[0.12] shadow-sm'
                  : 'text-muted hover:text-white bg-white/[0.02] border-transparent hover:bg-white/[0.04]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Compose Form */}
        <form onSubmit={handlePostSubmit} className="rounded-2xl border border-white/[0.08] p-6 bg-[#101016] shadow-xl">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 text-white font-mono font-bold flex items-center justify-center text-xs shrink-0 select-none">
              0X
            </div>
            
            <div className="flex-1 space-y-4">
              <textarea
                placeholder="Broadcast your narrative analysis or tactical prediction to the ecosystem..."
                value={newPostText}
                onChange={(e) => setNewPostText(e.target.value)}
                className="w-full resize-none border-0 text-white placeholder:text-muted/30 bg-transparent text-xs md:text-sm font-sans focus:outline-none leading-relaxed min-h-[60px]"
                rows={2.5}
              />
              
              <div className="flex items-center justify-between pt-3 border-t border-white/[0.05] text-[10px] font-mono">
                <div className="flex items-center gap-2">
                  <span className="text-muted">TYPE:</span>
                  {(['prediction', 'comment'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setActivePostType(type)}
                      className={`px-2.5 py-1 rounded-lg border text-[9px] font-bold uppercase transition-colors ${
                        activePostType === type 
                          ? 'bg-white/[0.08] text-white border-white/[0.12]' 
                          : 'border-transparent text-muted hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
                <button 
                  type="submit" 
                  className="px-5 py-2 rounded-lg font-bold uppercase text-[10px] bg-purple-500 hover:bg-purple-600 text-white transition-all shadow-md"
                >
                  BROADCAST INSIGHT
                </button>
              </div>
            </div>
          </div>
        </form>

        {/* Feed List */}
        <div className="space-y-6">
          {filteredFeed.map((item) => {
            const config = typeConfig[item.type];
            return (
              <div
                key={item.id}
                className="rounded-2xl bg-[#101016] border border-white/[0.06] hover:border-white/[0.12] transition-all p-6 relative overflow-hidden font-sans"
              >
                {/* Side highlight */}
                <div className="absolute top-0 left-0 bottom-0 w-[3px] bg-gradient-to-b from-purple-500 to-pink-500" />
                
                <div className="flex gap-4">
                  {/* User Profile */}
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white font-mono font-bold flex items-center justify-center shrink-0 select-none">
                    {item.user.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="flex-1 min-w-0 space-y-3">
                    
                    {/* User Info header */}
                    <div className="flex items-center gap-2 flex-wrap text-[10px] font-mono">
                      <span className="font-bold text-white text-xs">@{item.user.name}</span>
                      {item.user.accuracy && (
                        <span className="text-emerald-400 font-bold">({item.user.accuracy} Acc)</span>
                      )}
                      <span className="text-muted">• {item.timestamp}</span>
                      
                      <span
                        className={`ml-auto text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${config.color}`}
                      >
                        {config.label}
                      </span>
                    </div>

                    {/* Content */}
                    <p className="text-muted text-xs md:text-sm leading-relaxed">{item.content}</p>

                    {/* Integrated Market Card snippet */}
                    {item.market && (
                      <Link
                        to={`/markets/${item.market.id}`}
                        className="block rounded-xl p-4 transition-all duration-200 bg-[#0a0a0e] border border-white/[0.04] hover:border-white/[0.1] relative group"
                      >
                        <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-purple-500" />
                        <div className="flex justify-between items-center text-[9px] font-mono font-bold text-muted uppercase tracking-wider mb-2">
                          <span>Target Feed Outcome</span>
                          <span className="text-white">{item.market.odds}</span>
                        </div>
                        <p className="text-xs font-bold text-white leading-snug uppercase tracking-tight font-mono">
                          {item.market.title}
                        </p>
                        {item.market.outcome && (
                          <span className="inline-block mt-2.5 text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/25">
                            Position: {item.market.outcome}
                          </span>
                        )}
                      </Link>
                    )}

                    {/* Controls */}
                    <div className="flex items-center gap-4 text-muted border-t border-white/[0.04] pt-3 text-[10px] font-mono font-bold">
                      <button className="flex items-center gap-1 hover:text-emerald-400 transition-colors">
                        ▲ UPVOTE ({item.likes})
                      </button>
                      <button className="flex items-center gap-1 hover:text-white transition-colors">
                        💬 DISCOURSE ({item.comments})
                      </button>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};

export default CrowdfeedPage;
