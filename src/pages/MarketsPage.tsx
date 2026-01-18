import { useState } from 'react';
import { MarketCard, CategoryFilter, ActivityFeed, type Market } from '../components/ui';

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

// Mock data for markets
const allMarkets: Market[] = [
  {
    id: '1',
    title: 'Who will be on top of La Liga at the end of Matchday 23 of 38?',
    description: 'This market predicts which team will be in 1st place in the La Liga table after all matches of Round 23 have been completed in the 2025/2026 season.',
    image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600',
    volume: '$4.0M',
    timeLeft: '20 days left',
    conviction: 11,
    outcome: 'Real Madrid',
    categories: ['Sports'],
    creator: { name: 'xodommarket' },
  },
  {
    id: '2',
    title: 'India vs New Zealand, 3rd ODI at Indore, Jan 18 2026',
    description: 'The series is deadlocked, and the teams step onto the high-scoring turf of Indore with everything on the line.',
    image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600',
    volume: '$119.5k',
    timeLeft: '6 hours left',
    conviction: 73,
    outcome: 'INDIA',
    categories: ['Sports'],
    creator: { name: '0x_Himeno' },
    isFree: true,
  },
  {
    id: '3',
    title: 'Dogecoin to reach $0.16 at?',
    description: 'Will Dogecoin reach $0.16 before the specified date?',
    image: 'https://images.unsplash.com/photo-1621761191319-c6fb62004040?w=600',
    volume: '$67.1k',
    timeLeft: '2 days left',
    conviction: 45,
    outcome: 'YES',
    categories: ['Crypto'],
    creator: { name: 'cryptotrader' },
  },
  {
    id: '4',
    title: 'Will Kaito survive?',
    description: 'Prediction on the future of Kaito platform.',
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600',
    volume: '$1.6M',
    timeLeft: '5 days',
    conviction: 78,
    outcome: 'SURVIVE',
    categories: ['Crypto', 'Tech'],
    creator: { name: 'bloom24850' },
  },
  {
    id: '5',
    title: 'MegaETH FDV to Exceed $10B?',
    description: 'Will MegaETH Fully Diluted Valuation exceed 10 billion dollars?',
    image: 'https://images.unsplash.com/photo-1622630998477-20aa696ecb05?w=600',
    volume: '$3.0M',
    timeLeft: 'a month',
    conviction: 65,
    outcome: 'YES',
    categories: ['Crypto'],
    creator: { name: 'muser24729' },
  },
  {
    id: '6',
    title: 'Will the Bank of Japan change interest rates?',
    description: 'Prediction on Bank of Japan monetary policy decision.',
    image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600',
    volume: '$396.7k',
    timeLeft: '5 days',
    conviction: 33,
    outcome: 'NO',
    categories: ['Finance'],
    creator: { name: 'anon26729' },
  },
  {
    id: '7',
    title: 'PARIVISION to defeat Astralis in CS2 BLAST Bounty S1 Round or 16',
    description: 'PARIVISION officially defeats Astralis in a BO3 match at BLAST Bounty S1 Round of 16.',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600',
    volume: '$52.1k',
    timeLeft: '5 hours left',
    conviction: 57,
    outcome: 'PARIVISION Wins',
    categories: ['Sports'],
    creator: { name: 'ollexuss' },
  },
  {
    id: '8',
    title: 'Will ETH surpass $5000 by Q2 2026?',
    description: 'Ethereum price prediction for the second quarter of 2026.',
    image: 'https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=600',
    volume: '$2.1M',
    timeLeft: '4 months',
    conviction: 42,
    outcome: 'YES',
    categories: ['Crypto'],
    creator: { name: 'ethmaxi' },
  },
];

// Featured market for hero
const featuredMarket: Market = {
  id: '2',
  title: 'India vs New Zealand, 3rd ODI at Indore, Jan 18 2026',
  description: 'The series is deadlocked, and the teams step onto the high-scoring turf of Indore with everything on the line. In the brutal decider of this ODI trilogy, a resurgent New Zealand faces...',
  image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1200',
  volume: '$119.5k',
  timeLeft: '6 hours left',
  conviction: 73,
  outcome: 'INDIA',
  categories: ['Sports'],
  creator: { name: '0x_Himeno' },
  isFree: true,
};

const MarketsPage = () => {
  const [activeCategory, setActiveCategory] = useState('trending');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter markets based on category and search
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
    <div className="min-h-screen bg-surface">
      {/* Hero Section with Featured Market */}
      <section className="bg-gradient-to-b from-surface-alt to-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <MarketCard market={featuredMarket} variant="featured" />
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Left Column - Markets */}
          <div className="flex-1 min-w-0">
            {/* Category Filters */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <CategoryFilter
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />

              {/* Sort and Search */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button className="btn btn-ghost px-3">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9m-9 4h6m4 0l4-4m0 0l4 4m-4-4v12" />
                  </svg>
                  <span className="hidden sm:inline">Sort</span>
                </button>
                <button className="btn btn-ghost px-3">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                  </svg>
                  <span className="hidden sm:inline">Filters</span>
                </button>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input pl-10 py-2 w-40 focus:w-60 transition-all"
                  />
                  <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Trending Markets Section */}
            <div className="mb-8">
              <h2 className="text-lg font-display font-semibold text-secondary mb-4 flex items-center gap-2">
                <span className="text-primary">+</span>
                Trending Markets
              </h2>

              {/* Horizontal Scroll Cards */}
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
              <h2 className="text-lg font-display font-semibold text-secondary mb-4">
                All Markets
              </h2>

              {filteredMarkets.length > 0 ? (
                <div className="grid md:grid-cols-2 gap-4">
                  {filteredMarkets.map((market) => (
                    <MarketCard key={market.id} market={market} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-muted">No markets found matching your criteria.</p>
                </div>
              )}

              {/* Load More */}
              {filteredMarkets.length > 0 && (
                <div className="text-center mt-8">
                  <button className="btn btn-outline">
                    Load More Markets
                  </button>
                </div>
              )}
            </div>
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
