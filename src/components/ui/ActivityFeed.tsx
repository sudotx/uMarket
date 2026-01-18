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
          <div className="w-5 h-5 rounded-full bg-success/10 flex items-center justify-center">
            <svg className="w-3 h-3 text-success" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </div>
        );
      case 'sell':
        return (
          <div className="w-5 h-5 rounded-full bg-error/10 flex items-center justify-center">
            <svg className="w-3 h-3 text-error" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        );
      case 'resolve':
        return (
          <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
            <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        );
    }
  };

  const getActivityText = (activity: Activity) => {
    switch (activity.type) {
      case 'buy':
        return 'Bought';
      case 'sell':
        return 'Sold';
      case 'resolve':
        return 'Resolved';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-border">
      {/* Header */}
      <div className="px-4 py-3 border-b border-border">
        <h3 className="font-display font-semibold text-secondary">{title}</h3>
      </div>

      {/* Activities */}
      <div className="divide-y divide-border max-h-[600px] overflow-y-auto no-scrollbar">
        {activities.map((activity) => (
          <div key={activity.id} className="p-4 hover:bg-surface-alt transition-colors">
            <div className="flex items-start gap-3">
              {/* Icon */}
              {getActivityIcon(activity.type)}

              {/* Content */}
              <div className="flex-1 min-w-0">
                {/* User and Action */}
                <p className="text-sm">
                  <span className="text-muted">{getActivityText(activity)} </span>
                  <span className="font-medium text-secondary">{activity.shares}</span>
                  <span className="text-muted"> shares</span>
                </p>

                {/* Market */}
                <p className="text-sm text-muted truncate mt-0.5">
                  {activity.market}
                </p>

                {/* Meta */}
                <div className="flex items-center gap-2 mt-1 text-xs text-muted">
                  {activity.amount && (
                    <>
                      <span className="font-medium text-secondary">{activity.amount} Vol.</span>
                      <span className="w-1 h-1 rounded-full bg-muted"></span>
                    </>
                  )}
                  {activity.price && (
                    <>
                      <span>@ {activity.price}</span>
                      <span className="w-1 h-1 rounded-full bg-muted"></span>
                    </>
                  )}
                  <span>{activity.timestamp}</span>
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
