import { useState } from 'react';

interface Trader {
  rank: number;
  name: string;
  avatarColor: string;
  volume: string;
  profit: string;
  profitPercent: number;
  winRate: number;
  streak: number;
  influence: string;
}

const mockTraders: Trader[] = [
  { rank: 1, name: 'cryptowhale', avatarColor: 'from-purple-500 to-indigo-500', volume: '$2.42M', profit: '+$340.5k', profitPercent: 14.2, winRate: 68, streak: 8, influence: '98/100' },
  { rank: 2, name: 'prediction_king', avatarColor: 'from-blue-500 to-indigo-500', volume: '$1.85M', profit: '+$280.2k', profitPercent: 15.6, winRate: 71, streak: 12, influence: '94/100' },
  { rank: 3, name: '0x_quantum_whale', avatarColor: 'from-pink-500 to-rose-500', volume: '$1.51M', profit: '+$195.4k', profitPercent: 13.0, winRate: 65, streak: 5, influence: '91/100' },
  { rank: 4, name: 'alpha_trader', avatarColor: 'from-emerald-500 to-teal-500', volume: '$1.24M', profit: '+$156.1k', profitPercent: 12.5, winRate: 62, streak: 3, influence: '88/100' },
  { rank: 5, name: 'market_maven', avatarColor: 'from-purple-500 to-pink-500', volume: '$980k', profit: '+$127.8k', profitPercent: 13.0, winRate: 64, streak: 4, influence: '86/100' },
  { rank: 6, name: 'defi_degen', avatarColor: 'from-blue-500 to-emerald-500', volume: '$850k', profit: '+$102.3k', profitPercent: 12.0, winRate: 59, streak: -2, influence: '81/100' },
  { rank: 7, name: 'conviction_caller', avatarColor: 'from-pink-500 to-amber-500', volume: '$720k', profit: '+$86.5k', profitPercent: 11.9, winRate: 61, streak: 6, influence: '79/100' },
  { rank: 8, name: 'smart_money', avatarColor: 'from-purple-500 to-blue-500', volume: '$650k', profit: '+$78.1k', profitPercent: 12.0, winRate: 63, streak: 1, influence: '74/100' },
];

const timeFilters = ['24H', '7D', '30D', 'All Time'];

const LeaderboardPage = () => {
  const [activeFilter, setActiveFilter] = useState('All Time');

  const getRankStyle = (rank: number) => {
    if (rank === 1) return { text: 'text-amber-400', border: 'border-amber-500/30' };
    if (rank === 2) return { text: 'text-slate-300', border: 'border-slate-400/30' };
    if (rank === 3) return { text: 'text-amber-600', border: 'border-amber-700/30' };
    return { text: 'text-muted', border: 'border-white/[0.06]' };
  };

  const podium = [mockTraders[1], mockTraders[0], mockTraders[2]]; // 2nd, 1st, 3rd
  const podiumLabels = ['2nd Place', '1st Place', '3rd Place'];

  return (
    <div className="min-h-screen text-secondary font-sans bg-[#0a0a0e] pb-20">
      
      {/* Soft background glow */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6 pt-12 space-y-12 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] uppercase tracking-wider text-purple-400">
            Speculator Roster
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-black text-white uppercase tracking-tight">
            LEADERBOARD WORKSPACE
          </h1>
          <p className="text-sm text-muted leading-relaxed font-normal">
            Traders ranked by absolute net returns and prediction streaks. Performance aggregates resolved directly on-chain.
          </p>
        </div>

        {/* Time Filters */}
        <div className="flex items-center justify-center gap-1 bg-[#060608] border border-white/[0.05] p-1 rounded-xl max-w-sm mx-auto font-mono text-[10px]">
          {timeFilters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`flex-1 py-2 rounded-lg font-bold uppercase transition-all ${
                activeFilter === filter
                  ? 'bg-white text-black font-extrabold shadow-sm'
                  : 'text-muted hover:text-white'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Top 3 Podium Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto items-end pt-4">
          {podium.map((trader, i) => {
            const style = getRankStyle(trader.rank);
            const isFirst = trader.rank === 1;

            return (
              <div
                key={trader.rank}
                className={`rounded-2xl border p-6 text-center bg-[#101016] transition-all relative ${
                  isFirst
                    ? 'border-amber-400/40 shadow-lg shadow-amber-400/5 py-8 md:scale-[1.04]'
                    : 'border-white/[0.06] hover:border-white/[0.12]'
                }`}
              >
                {/* Visual Rank Tag */}
                <span className="absolute top-4 left-4 font-mono text-[9px] font-bold text-muted">RANK #{trader.rank}</span>
                
                {/* Avatar Badge */}
                <div className="relative w-16 h-16 mx-auto mb-4">
                  <div
                    className={`rounded-xl w-full h-full bg-gradient-to-r ${trader.avatarColor} text-white font-display font-extrabold text-xl flex items-center justify-center`}
                  >
                    {trader.name.charAt(0).toUpperCase()}
                  </div>
                  {trader.streak > 0 && (
                    <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white border border-[#0a0a0e] text-[8px] font-mono font-bold px-1.5 py-0.5 rounded-md">
                      🔥 {trader.streak}
                    </span>
                  )}
                </div>

                <h3 className="font-display font-extrabold text-white text-base">@{trader.name}</h3>
                <p className="text-xs text-muted mb-4 font-mono">Influence: <span className="text-purple-400 font-bold">{trader.influence}</span></p>

                <div className="space-y-2 border-t border-white/[0.04] pt-4 text-xs font-mono">
                  <div className="flex justify-between">
                    <span className="text-muted">VOLUME:</span>
                    <strong className="text-white">{trader.volume}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">NET PROFIT:</span>
                    <strong className="text-emerald-400">{trader.profit}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted">WIN RATE:</span>
                    <strong className="text-white">{trader.winRate}%</strong>
                  </div>
                </div>

                {/* Pedestal Tag */}
                <div className={`mt-6 text-[10px] font-mono font-bold uppercase tracking-wider ${style.text}`}>
                  {podiumLabels[i]}
                </div>
              </div>
            );
          })}
        </div>

        {/* Dense Leaderboard Table */}
        <div className="rounded-2xl border border-white/[0.06] overflow-hidden bg-[#101016] shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-white/[0.05] bg-black/35 text-[10px] text-muted font-mono font-bold uppercase tracking-wider text-left">
                  <th className="px-6 py-4">Rank</th>
                  <th className="px-6 py-4">Trader Account</th>
                  <th className="px-6 py-4 text-right">Volume</th>
                  <th className="px-6 py-4 text-right">Net Return</th>
                  <th className="px-6 py-4 text-right">Streak</th>
                  <th className="px-6 py-4 text-right">Influence</th>
                  <th className="px-6 py-4 text-right">Win Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.03] text-xs font-mono font-bold">
                {mockTraders.map((trader) => {
                  const style = getRankStyle(trader.rank);
                  const isPositiveStreak = trader.streak > 0;
                  return (
                    <tr
                      key={trader.rank}
                      className="hover:bg-white/[0.02] transition-colors duration-200"
                    >
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center justify-center w-6 h-6 rounded-lg bg-white/[0.03] border border-white/[0.06] ${style.text}`}
                        >
                          {trader.rank}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-8 h-8 rounded-lg bg-gradient-to-r ${trader.avatarColor} text-white font-display font-extrabold text-xs flex items-center justify-center`}
                          >
                            {trader.name.charAt(0).toUpperCase()}
                          </div>
                          <span className="text-white">@{trader.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-white">
                        {trader.volume}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <span className="text-emerald-400 font-bold">{trader.profit}</span>
                        <span className="text-[10px] text-muted ml-1.5 font-normal">({trader.profitPercent}%)</span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right">
                        <span className={`px-2 py-0.5 rounded-lg ${
                          isPositiveStreak ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                        }`}>
                          {isPositiveStreak ? `🔥 +${trader.streak}` : `❄️ ${trader.streak}`}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-purple-400">
                        {trader.influence}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-white">
                        {trader.winRate}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
};

export default LeaderboardPage;
