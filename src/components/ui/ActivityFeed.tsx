interface Activity {
  id: string;
  type: 'buy' | 'sell' | 'resolve';
  user: {
    name: string;
    avatar?: string;
  };
  market: string;
  marketId: string;
  amount?: string;
  shares?: string;
  outcome?: string;
  price?: string;
  timestamp: string;
}

interface ActivityFeedProps {
  activities?: Activity[];
  title?: string;
}

const defaultActivities: Activity[] = [
  {
    id: '1',
    type: 'buy',
    user: { name: 'muser24729' },
    market: 'MegaETH FDV to Exceed...',
    marketId: '1',
    amount: '$3.0M',
    shares: '9,517 MEGAETH FDV',
    price: '0.83',
    timestamp: 'a few seconds ago',
  },
  {
    id: '2',
    type: 'sell',
    user: { name: 'anon26729' },
    market: 'Will the Bank of Japan cha...',
    marketId: '2',
    amount: '$396.7k',
    shares: '8,0441 NO',
    price: '0.99',
    timestamp: '2 minutes ago',
  },
  {
    id: '3',
    type: 'buy',
    user: { name: 'bloom24850' },
    market: 'Will Kaito survive?',
    marketId: '3',
    amount: '$1.6M',
    shares: '10215 KAITO TO SURVIVE',
    price: '0.95',
    timestamp: '2 minutes ago',
  },
  {
    id: '4',
    type: 'sell',
    user: { name: 'trader0x' },
    market: 'ETH to reach $5000 by...',
    marketId: '4',
    amount: '$250k',
    shares: '5,000 YES',
    price: '0.72',
    timestamp: '5 minutes ago',
  },
  {
    id: '5',
    type: 'buy',
    user: { name: 'cryptowhale' },
    market: 'Trump wins 2024 election',
    marketId: '5',
    amount: '$1.2M',
    shares: '15,000 YES',
    price: '0.65',
    timestamp: '8 minutes ago',
  },
];

const ActivityFeed = ({ activities = defaultActivities, title = '+ Activity' }: ActivityFeedProps) => {
  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'buy':
        return (
          <div className="w-7 h-7 rounded-full bg-success/10 border border-success/20 flex items-center justify-center flex-shrink-0">
            <svg className="w-3.5 h-3.5 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </div>
        );
      case 'sell':
        return (
          <div className="w-7 h-7 rounded-full bg-error/10 border border-error/20 flex items-center justify-center flex-shrink-0">
            <svg className="w-3.5 h-3.5 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        );
      case 'resolve':
        return (
          <div className="w-7 h-7 rounded-full bg-purple/10 border border-purple/20 flex items-center justify-center flex-shrink-0">
            <svg className="w-3.5 h-3.5 text-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        );
    }
  };

  const getActionLabel = (type: Activity['type']) => {
    switch (type) {
      case 'buy':    return 'Bought';
      case 'sell':   return 'Sold';
      case 'resolve': return 'Resolved';
    }
  };

  return (
    <div className="glass rounded-3xl border border-white/[0.06] shadow-elevated relative z-10">
      {/* Header */}
      <div className="px-5 py-4 border-b border-white/[0.05]">
        <h3 className="font-display font-semibold text-secondary">{title}</h3>
      </div>

      {/* Activities */}
      <div className="divide-y divide-white/[0.04] max-h-[600px] overflow-y-auto no-scrollbar">
        {activities.map((activity) => (
          <div key={activity.id} className="p-4 hover:bg-white/[0.03] rounded-2xl mx-1 my-0.5 transition-colors duration-200">
            <div className="flex items-start gap-3">
              {getActivityIcon(activity.type)}

              <div className="flex-1 min-w-0">
                <p className="text-sm leading-normal">
                  <span className="text-muted text-xs">{getActionLabel(activity.type)} </span>
                  <span className="font-semibold text-secondary text-sm font-mono">{activity.shares}</span>
                </p>

                <p className="text-xs text-muted truncate mt-0.5">
                  {activity.market}
                </p>

                <div className="flex items-center gap-2 mt-1.5 text-xs text-muted font-mono">
                  {activity.amount && (
                    <>
                      <span className="text-secondary/70">{activity.amount}</span>
                      <span className="w-0.5 h-0.5 rounded-full bg-muted/30" />
                    </>
                  )}
                  {activity.price && (
                    <>
                      <span>@ {activity.price}</span>
                      <span className="w-0.5 h-0.5 rounded-full bg-muted/30" />
                    </>
                  )}
                  <span className="text-muted/50 font-sans">{activity.timestamp}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityFeed;
