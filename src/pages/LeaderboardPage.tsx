import { useState } from 'react';

interface Trader {
  rank: number;
  name: string;
  avatar?: string;
  volume: string;
  profit: string;
  profitPercent: number;
  trades: number;
  winRate: number;
}

const mockTraders: Trader[] = [
  { rank: 1, name: 'cryptowhale', volume: '$2.4M', profit: '+$340k', profitPercent: 14.2, trades: 1245, winRate: 68 },
  { rank: 2, name: 'prediction_king', volume: '$1.8M', profit: '+$280k', profitPercent: 15.6, trades: 892, winRate: 71 },
  { rank: 3, name: '0x_hunter', volume: '$1.5M', profit: '+$195k', profitPercent: 13.0, trades: 654, winRate: 65 },
  { rank: 4, name: 'alpha_trader', volume: '$1.2M', profit: '+$156k', profitPercent: 13.0, trades: 543, winRate: 62 },
  { rank: 5, name: 'market_maven', volume: '$980k', profit: '+$127k', profitPercent: 13.0, trades: 432, winRate: 64 },
  { rank: 6, name: 'defi_degen', volume: '$850k', profit: '+$102k', profitPercent: 12.0, trades: 387, winRate: 59 },
  { rank: 7, name: 'conviction_caller', volume: '$720k', profit: '+$86k', profitPercent: 11.9, trades: 298, winRate: 61 },
  { rank: 8, name: 'smart_money', volume: '$650k', profit: '+$78k', profitPercent: 12.0, trades: 265, winRate: 63 },
  { rank: 9, name: 'trend_follower', volume: '$590k', profit: '+$65k', profitPercent: 11.0, trades: 234, winRate: 58 },
  { rank: 10, name: 'risk_taker', volume: '$520k', profit: '+$57k', profitPercent: 11.0, trades: 198, winRate: 55 },
];

const timeFilters = ['24H', '7D', '30D', 'All Time'];

const LeaderboardPage = () => {
  const [activeFilter, setActiveFilter] = useState('All Time');

  const getRankBadge = (rank: number) => {
    if (rank === 1) return 'bg-yellow-400 text-yellow-900';
    if (rank === 2) return 'bg-gray-300 text-gray-700';
    if (rank === 3) return 'bg-orange-400 text-orange-900';
    return 'bg-surface-alt text-muted';
  };

  return (
    <div className="min-h-screen bg-surface">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-display font-display font-bold text-secondary mb-4">
            Leaderboard
          </h1>
          <p className="text-lg text-muted max-w-2xl mx-auto">
            Top traders ranked by profit. See who's making the best predictions.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {timeFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`pill ${
                activeFilter === filter ? 'pill-active' : 'pill-default'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Top 3 Podium */}
        <div className="flex items-end justify-center gap-4 mb-12">
          {/* 2nd Place */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center text-2xl font-bold text-white mb-3">
              {mockTraders[1].name.charAt(0).toUpperCase()}
            </div>
            <div className="w-6 h-6 rounded-full bg-gray-300 text-gray-700 flex items-center justify-center text-xs font-bold -mt-1 mb-2">
              2
            </div>
            <p className="font-medium text-secondary">{mockTraders[1].name}</p>
            <p className="text-sm text-success font-medium">{mockTraders[1].profit}</p>
            <div className="w-24 h-24 bg-gray-200 rounded-t-lg mt-4"></div>
          </div>

          {/* 1st Place */}
          <div className="flex flex-col items-center -mb-4">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-500 flex items-center justify-center text-3xl font-bold text-white mb-3 ring-4 ring-yellow-300/50">
              {mockTraders[0].name.charAt(0).toUpperCase()}
            </div>
            <div className="w-8 h-8 rounded-full bg-yellow-400 text-yellow-900 flex items-center justify-center text-sm font-bold -mt-1 mb-2">
              1
            </div>
            <p className="font-semibold text-secondary text-lg">{mockTraders[0].name}</p>
            <p className="text-success font-bold">{mockTraders[0].profit}</p>
            <div className="w-28 h-32 bg-yellow-100 rounded-t-lg mt-4"></div>
          </div>

          {/* 3rd Place */}
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center text-2xl font-bold text-white mb-3">
              {mockTraders[2].name.charAt(0).toUpperCase()}
            </div>
            <div className="w-6 h-6 rounded-full bg-orange-400 text-orange-900 flex items-center justify-center text-xs font-bold -mt-1 mb-2">
              3
            </div>
            <p className="font-medium text-secondary">{mockTraders[2].name}</p>
            <p className="text-sm text-success font-medium">{mockTraders[2].profit}</p>
            <div className="w-24 h-16 bg-orange-100 rounded-t-lg mt-4"></div>
          </div>
        </div>

        {/* Full Leaderboard Table */}
        <div className="card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="px-6 py-4 text-left text-xs font-medium text-muted uppercase tracking-wider">
                    Rank
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-muted uppercase tracking-wider">
                    Trader
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-medium text-muted uppercase tracking-wider">
                    Volume
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-medium text-muted uppercase tracking-wider">
                    Profit
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-medium text-muted uppercase tracking-wider">
                    Trades
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-medium text-muted uppercase tracking-wider">
                    Win Rate
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {mockTraders.map((trader) => (
                  <tr key={trader.rank} className="hover:bg-surface-alt transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold ${getRankBadge(trader.rank)}`}>
                        {trader.rank}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-no flex items-center justify-center text-white font-medium">
                          {trader.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-medium text-secondary">@{trader.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right font-medium text-secondary">
                      {trader.volume}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className="font-bold text-success">{trader.profit}</span>
                      <span className="text-xs text-muted ml-1">({trader.profitPercent}%)</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-muted">
                      {trader.trades.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <span className={`font-medium ${trader.winRate >= 60 ? 'text-success' : 'text-muted'}`}>
                        {trader.winRate}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="btn btn-outline">
            Load More Traders
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;
