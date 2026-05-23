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

  const getRankStyle = (rank: number) => {
    if (rank === 1) return {
      bg: 'rgba(234,179,8,0.15)',
      border: 'rgba(234,179,8,0.35)',
      text: '#FBBF24',
      glow: 'rgba(234,179,8,0.3)',
    };
    if (rank === 2) return {
      bg: 'rgba(148,163,184,0.12)',
      border: 'rgba(148,163,184,0.3)',
      text: '#CBD5E1',
      glow: 'rgba(148,163,184,0.2)',
    };
    if (rank === 3) return {
      bg: 'rgba(180,83,9,0.15)',
      border: 'rgba(180,83,9,0.35)',
      text: '#F59E0B',
      glow: 'rgba(180,83,9,0.2)',
    };
    return {
      bg: 'rgba(255,255,255,0.04)',
      border: 'rgba(255,255,255,0.06)',
      text: 'rgba(255,255,255,0.4)',
      glow: 'transparent',
    };
  };

  const podium = [mockTraders[1], mockTraders[0], mockTraders[2]]; // 2nd, 1st, 3rd
  const podiumHeights = ['110px', '150px', '80px'];
  const podiumLabels = ['2nd', '1st', '3rd'];
  const podiumOrder = [1, 0, 2];

  return (
    <div className="min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <p className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] mb-3" style={{ color: '#7C3AED' }}>
            Top Performers
          </p>
          <h1 className="text-display font-display font-bold text-secondary mb-4 leading-tight">
            Leaderboard
          </h1>
          <p className="text-base text-muted max-w-2xl mx-auto font-sans">
            Top traders ranked by profit. See who's making the best predictions.
          </p>
        </div>

        {/* Time Filters */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {timeFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`pill whitespace-nowrap ${activeFilter === filter ? 'pill-active' : 'pill-default'}`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Top 3 Podium */}
        <div className="flex items-end justify-center gap-3 sm:gap-6 mb-16 px-4">
          {podium.map((trader, i) => {
            const style = getRankStyle(podiumOrder[i] + 1);
            const isFirst = i === 1;

            return (
              <div key={trader.rank} className={`flex flex-col items-center flex-1 max-w-[160px] ${isFirst ? '-mb-4' : ''}`}>
                {/* Avatar */}
                <div className="relative group mb-3">
                  <div
                    className="rounded-full flex items-center justify-center font-display font-bold text-white transition-transform duration-300 group-hover:scale-105"
                    style={{
                      width: isFirst ? '96px' : '80px',
                      height: isFirst ? '96px' : '80px',
                      fontSize: isFirst ? '2rem' : '1.5rem',
                      background: `linear-gradient(135deg, ${style.text}80, ${style.text}40)`,
                      border: `2px solid ${style.border}`,
                      boxShadow: `0 0 ${isFirst ? '30px' : '15px'} ${style.glow}`,
                    }}
                  >
                    {trader.name.charAt(0).toUpperCase()}
                  </div>
                  {/* Rank badge */}
                  <div
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded-full flex items-center justify-center font-bold text-white text-xs shadow-lg"
                    style={{
                      width: isFirst ? '32px' : '24px',
                      height: isFirst ? '32px' : '24px',
                      fontSize: isFirst ? '0.875rem' : '0.75rem',
                      background: style.text,
                      border: '2px solid #080012',
                    }}
                  >
                    {trader.rank}
                  </div>
                </div>

                <p className={`font-semibold text-secondary truncate w-full text-center ${isFirst ? 'text-base font-bold' : 'text-sm'}`}>
                  @{trader.name}
                </p>
                <p className={`text-success font-bold mt-0.5 ${isFirst ? 'text-sm' : 'text-xs'}`}>
                  {trader.profit}
                </p>

                {/* Pedestal */}
                <div
                  className="w-full rounded-t-2xl mt-4 flex items-center justify-center p-4 flex-col"
                  style={{
                    height: podiumHeights[i],
                    background: style.bg,
                    border: `1px solid ${style.border}`,
                    borderBottom: 'none',
                    backdropFilter: 'blur(20px)',
                    boxShadow: `0 -8px 30px ${style.glow}`,
                  }}
                >
                  <span
                    className="font-display font-black"
                    style={{
                      fontSize: isFirst ? '1.75rem' : '1.25rem',
                      color: style.text,
                      filter: isFirst ? `drop-shadow(0 0 8px ${style.glow})` : undefined,
                    }}
                  >
                    {podiumLabels[i]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Full Leaderboard Table */}
        <div className="glass rounded-3xl border border-white/[0.06] overflow-hidden shadow-elevated">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/[0.05]" style={{ background: 'rgba(22,2,42,0.5)' }}>
                  <th className="px-6 py-4 text-left text-[10px] font-bold text-muted uppercase tracking-wider">Rank</th>
                  <th className="px-6 py-4 text-left text-[10px] font-bold text-muted uppercase tracking-wider">Trader</th>
                  <th className="px-6 py-4 text-right text-[10px] font-bold text-muted uppercase tracking-wider">Volume</th>
                  <th className="px-6 py-4 text-right text-[10px] font-bold text-muted uppercase tracking-wider">Profit</th>
                  <th className="px-6 py-4 text-right text-[10px] font-bold text-muted uppercase tracking-wider">Trades</th>
                  <th className="px-6 py-4 text-right text-[10px] font-bold text-muted uppercase tracking-wider">Win Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.04]">
                {mockTraders.map((trader) => {
                  const style = getRankStyle(trader.rank);
                  return (
                    <tr
                      key={trader.rank}
                      className="hover:bg-white/[0.03] transition-colors duration-200 group"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className="inline-flex items-center justify-center w-8 h-8 rounded-full text-xs font-bold"
                          style={{
                            background: style.bg,
                            border: `1px solid ${style.border}`,
                            color: style.text,
                          }}
                        >
                          {trader.rank}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-9 h-9 rounded-full flex items-center justify-center text-white font-display font-semibold text-sm"
                            style={{ background: 'linear-gradient(135deg, #7C3AED, #FF2E93)' }}
                          >
                            {trader.name.charAt(0).toUpperCase()}
                          </div>
                          <span className="font-semibold text-secondary text-sm">@{trader.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right font-semibold text-secondary text-sm font-mono">
                        {trader.volume}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                        <span className="font-bold text-success font-mono">{trader.profit}</span>
                        <span className="text-xs text-muted ml-1.5">({trader.profitPercent}%)</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-muted text-sm font-mono">
                        {trader.trades.toLocaleString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                        <span
                          className={`font-semibold font-mono ${trader.winRate >= 60 ? 'text-success' : 'text-muted'}`}
                        >
                          {trader.winRate}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <button className="btn btn-outline px-8 py-2.5 font-semibold">
            Load More Traders
          </button>
        </div>
      </div>
    </div>
  );
};

export default LeaderboardPage;
