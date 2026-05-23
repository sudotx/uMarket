import { useState } from 'react';
import { formatEther } from 'ethers';
import { MarketCard, CategoryFilter, ActivityFeed, type Market } from '../components/ui';
import { useMarkets } from '../evm';

const categories = [
  { id: 'trending', name: 'Trending' },
  { id: 'new', name: 'New' },
  { id: 'closing', name: 'Closing Soon' },
  { id: 'crypto', name: 'Crypto' },
  { id: 'sports', name: 'Sports' },
  { id: 'culture', name: 'Culture' },
  { id: 'social', name: 'Social' },
  { id: 'web3', name: 'Web3' },
  { id: 'finance', name: 'Finance' },
  { id: 'tech', name: 'Tech' },
];

const fallbackFeaturedMarket: Market = {
  id: '0',
  title: 'Welcome to uMarket',
  description: 'Decentralised prediction markets on Base. Connect your wallet to explore live markets.',
  volume: '0 ETH',
  timeLeft: 'Active',
  conviction: 50,
  categories: ['Prediction'],
};

const MarketsPage = () => {
  const [activeCategory, setActiveCategory] = useState('trending');
  const [searchQuery, setSearchQuery] = useState('');

  const { markets: evmMarkets, loading, error, loadMore, hasMore } = useMarkets(20n);

  const allMarkets: Market[] = evmMarkets.map((m) => ({
    id: m.id.toString(),
    title: m.description,
    description: m.description,
    volume: `${parseFloat(formatEther(m.pot)).toFixed(4)} ETH`,
    conviction: m.yesProbability,
    outcome: m.yesProbability > 50 ? 'YES' : 'NO',
    categories: ['Prediction'],
    timeLeft: m.resolved ? 'Resolved' : 'Active',
    creator: { name: `${m.resolver.slice(0, 6)}…${m.resolver.slice(-4)}` },
  }));

  const featuredMarket: Market = allMarkets[0] ?? fallbackFeaturedMarket;

  const filteredMarkets = allMarkets.filter((market) => {
    const matchesSearch = market.title.toLowerCase().includes(searchQuery.toLowerCase());
    if (activeCategory === 'trending' || activeCategory === 'new' || activeCategory === 'closing') {
      return matchesSearch;
    }
    return matchesSearch && market.categories.some(
      (cat) => cat.toLowerCase() === activeCategory.toLowerCase()
    );
  });

  return (
    <div className="min-h-screen">
      {/* Featured Market Hero */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <MarketCard market={featuredMarket} variant="featured" />
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Left Column - Markets */}
          <div className="flex-1 min-w-0">
            {/* Search + Filter Bar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
              {/* Category Filter scrolls horizontally */}
              <div className="flex-1 min-w-0">
                <CategoryFilter
                  categories={categories}
                  activeCategory={activeCategory}
                  onCategoryChange={setActiveCategory}
                />
              </div>

              {/* Search + Sort */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button className="btn btn-ghost px-3 py-2 rounded-full text-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                  </svg>
                  <span className="hidden sm:inline ml-1">Sort</span>
                </button>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search markets..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input pl-10 py-2.5 w-44 focus:w-64 transition-all text-sm rounded-full"
                  />
                  <svg className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Loading state */}
            {loading && allMarkets.length === 0 && (
              <div className="flex justify-center py-20">
                <div
                  className="animate-spin w-8 h-8 border-2 rounded-full"
                  style={{ borderColor: 'rgba(124,58,237,0.3)', borderTopColor: '#7C3AED' }}
                />
              </div>
            )}

            {/* Error */}
            {error && (
              <div className="rounded-2xl border border-error/20 bg-error/10 p-4 text-sm text-error/90 text-center">
                {error}
              </div>
            )}

            {(!loading || allMarkets.length > 0) && !error && (
              <>
                {/* Trending carousel */}
                <div className="mb-8">
                  <h2 className="text-base font-display font-semibold text-secondary mb-4 flex items-center gap-2">
                    <span
                      style={{
                        background: 'linear-gradient(135deg, #7C3AED, #FF2E93)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                      }}
                    >
                      +
                    </span>
                    Trending Markets
                  </h2>
                  <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4">
                    {allMarkets.slice(0, 4).map((market) => (
                      <div key={market.id} className="flex-shrink-0 w-72">
                        <MarketCard market={market} variant="compact" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* All Markets Grid */}
                <div>
                  <h2 className="text-base font-display font-semibold text-secondary mb-4">
                    All Markets
                  </h2>

                  {filteredMarkets.length > 0 ? (
                    <div className="grid md:grid-cols-2 gap-5">
                      {filteredMarkets.map((market) => (
                        <MarketCard key={market.id} market={market} />
                      ))}
                    </div>
                  ) : (
                    <div className="glass rounded-3xl p-12 text-center border border-white/[0.06]">
                      <div className="w-12 h-12 rounded-full bg-white/[0.05] flex items-center justify-center mx-auto mb-4">
                        <svg className="w-6 h-6 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                      </div>
                      <p className="text-muted font-medium">No markets found matching your criteria.</p>
                    </div>
                  )}

                  {filteredMarkets.length > 0 && (
                    <div className="text-center mt-8">
                      <button
                        className="btn btn-outline px-8"
                        onClick={loadMore}
                        disabled={!hasMore || loading}
                      >
                        {loading ? (
                          <span className="flex items-center gap-2">
                            <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H18" />
                            </svg>
                            Loading…
                          </span>
                        ) : 'Load More Markets'}
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Right Column - Activity Feed */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-24">
              <ActivityFeed />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MarketsPage;
