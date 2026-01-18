import { useState } from 'react';

interface Outcome {
  name: string;
  price: number;
  color: string;
}

interface TradingPanelProps {
  outcomes: Outcome[];
  marketTitle: string;
  endDate?: string;
  resolveDate?: string;
}

const TradingPanel = ({ outcomes, marketTitle, endDate, resolveDate }: TradingPanelProps) => {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [selectedOutcome, setSelectedOutcome] = useState<string>(outcomes[0]?.name || '');
  const [amount, setAmount] = useState<string>('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const selectedOutcomeData = outcomes.find((o) => o.name === selectedOutcome);
  const estimatedShares = amount && selectedOutcomeData
    ? (parseFloat(amount) / selectedOutcomeData.price).toFixed(2)
    : '0';

  return (
    <div className="bg-white rounded-2xl border border-border overflow-hidden">
      {/* Header Info */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between text-sm text-muted mb-2">
          <span>ding</span>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse"></span>
              Active
            </span>
            <span className="badge badge-muted">Resolve</span>
          </div>
        </div>
        {endDate && (
          <p className="text-xs text-muted">
            January 18th, 2026 at 10:15 PM UTC
          </p>
        )}
      </div>

      {/* Buy/Sell Tabs */}
      <div className="tabs m-4">
        <button
          onClick={() => setActiveTab('buy')}
          className={`tab ${activeTab === 'buy' ? 'tab-active' : ''}`}
        >
          Buy
        </button>
        <button
          onClick={() => setActiveTab('sell')}
          className={`tab ${activeTab === 'sell' ? 'tab-active' : ''}`}
        >
          Sell
        </button>
      </div>

      {/* Outcome Selection */}
      <div className="px-4 pb-4 space-y-4">
        {/* Outcomes List */}
        <div className="space-y-2">
          {outcomes.map((outcome) => (
            <button
              key={outcome.name}
              onClick={() => setSelectedOutcome(outcome.name)}
              className={`w-full flex items-center justify-between p-3 rounded-xl border transition-all ${
                selectedOutcome === outcome.name
                  ? 'border-primary bg-primary/5'
                  : 'border-border hover:border-border-dark'
              }`}
            >
              <span className="font-medium text-secondary">{outcome.name}</span>
              <span
                className="font-bold"
                style={{ color: outcome.color }}
              >
                {Math.round(outcome.price * 100)}%
              </span>
            </button>
          ))}
        </div>

        {/* Amount Input */}
        <div>
          <label className="block text-sm text-muted mb-2">Amount (USDC)</label>
          <div className="relative">
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="input pr-20"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button className="text-xs text-primary font-medium hover:underline">
                MAX
              </button>
              <span className="text-sm text-muted">USDC</span>
            </div>
          </div>
        </div>

        {/* Estimated Shares */}
        <div className="bg-surface-alt rounded-xl p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Estimated shares</span>
            <span className="font-medium text-secondary">
              {estimatedShares} {selectedOutcome}
            </span>
          </div>
          {selectedOutcomeData && (
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-muted">Price per share</span>
              <span className="font-medium text-secondary">
                ${selectedOutcomeData.price.toFixed(2)}
              </span>
            </div>
          )}
        </div>

        {/* Sign In Notice */}
        <div className="bg-surface-alt rounded-xl p-3 text-center">
          <p className="text-sm text-muted mb-2">
            You need to be signed in to buy or sell shares in this market
          </p>
        </div>

        {/* CTA Button */}
        <button className="btn btn-primary w-full py-3">
          Sign In to Trade
        </button>
      </div>
    </div>
  );
};

export default TradingPanel;
