import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  createBasePmAdapter,
  createBasePmContract,
  ensureBaseChain,
  connectInjectedWallet,
  findUserPosition,
  formatTokenAmount,
  getExplorerTxUrl,
  getReadOnlyProvider,
  parseEthAmount,
  parseShareAmount,
  shortAddress,
  toWalletErrorMessage,
  type EvmMarket,
  type TradeSide,
  type UserMarketPosition,
} from '../../evm';

interface Outcome {
  name: string;
  price: number;
  color: string;
}

interface TradingPanelProps {
  outcomes: Outcome[];
  endDate?: string;
  marketId?: string;
}

const zeroAddress = '0x0000000000000000000000000000000000000000';

const toMarketId = (value?: string): bigint | undefined => {
  if (!value || !/^\d+$/.test(value)) {
    return undefined;
  }

  return BigInt(value);
};

const TradingPanel = ({ outcomes, endDate, marketId }: TradingPanelProps) => {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [selectedOutcome, setSelectedOutcome] = useState<string>(outcomes[0]?.name || '');
  const [amount, setAmount] = useState<string>('');
  const [account, setAccount] = useState<string>('');
  const [market, setMarket] = useState<EvmMarket | null>(null);
  const [position, setPosition] = useState<UserMarketPosition | null>(null);
  const [loadingMarket, setLoadingMarket] = useState(true);
  const [connecting, setConnecting] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState('');
  const [txHash, setTxHash] = useState('');

  const displayOutcomes = useMemo(() => {
    if (!market) {
      return outcomes;
    }

    const yesLabel = outcomes[0]?.name ?? 'YES';
    const noLabel = outcomes[1]?.name ?? 'NO';
    const yesPrice = market.yesProbability / 100;
    const noPrice = Math.max(0, 1 - yesPrice);

    return [
      { name: yesLabel, price: yesPrice, color: outcomes[0]?.color ?? '#FF4D8D' },
      { name: noLabel, price: noPrice, color: outcomes[1]?.color ?? '#8B5CF6' },
    ];
  }, [market, outcomes]);

  const selectedOutcomeData = displayOutcomes.find((o) => o.name === selectedOutcome);
  const selectedSide: TradeSide = displayOutcomes.findIndex((o) => o.name === selectedOutcome) === 1 ? 'no' : 'yes';
  const estimatedShares = amount && selectedOutcomeData
    ? (parseFloat(amount) / selectedOutcomeData.price).toFixed(2)
    : '0';
  const explorerTxUrl = txHash ? getExplorerTxUrl(txHash) : '';
  const isTradingOpen = market ? !market.resolved : false;
  const hasClaim = position ? position.claimable > 0n : false;
  const canSubmit = Boolean(account && market && amount && !pending && isTradingOpen);

  const loadMarket = useCallback(async (connectedAccount = account) => {
    setLoadingMarket(true);
    setError('');

    try {
      const adapter = createBasePmAdapter(createBasePmContract(getReadOnlyProvider()));
      const requestedMarketId = toMarketId(marketId);
      let nextMarket: EvmMarket | null = null;

      if (requestedMarketId) {
        const candidate = await adapter.getMarket(requestedMarketId);
        if (candidate.resolver !== zeroAddress) {
          nextMarket = candidate;
        }
      }

      if (!nextMarket) {
        const page = await adapter.getMarkets(0n, 20n);
        nextMarket = page.markets[0] ?? null;
      }

      setMarket(nextMarket);

      if (connectedAccount && nextMarket) {
        const userPage = await adapter.getUserMarkets(connectedAccount, 0n, 20n);
        setPosition(findUserPosition(userPage, nextMarket.id) ?? null);
      }
    } catch (caught) {
      setError(toWalletErrorMessage(caught));
    } finally {
      setLoadingMarket(false);
    }
  }, [account, marketId]);

  useEffect(() => {
    void loadMarket();
  }, [loadMarket]);

  useEffect(() => {
    if (displayOutcomes.length > 0 && !displayOutcomes.some((outcome) => outcome.name === selectedOutcome)) {
      setSelectedOutcome(displayOutcomes[0]?.name ?? '');
    }
  }, [displayOutcomes, selectedOutcome]);

  const connectWallet = async () => {
    setConnecting(true);
    setError('');

    try {
      await ensureBaseChain();
      const wallet = await connectInjectedWallet();
      setAccount(wallet.account);
      await loadMarket(wallet.account);
    } catch (caught) {
      setError(toWalletErrorMessage(caught));
    } finally {
      setConnecting(false);
    }
  };

  const submitTrade = async () => {
    if (!market || !account) {
      await connectWallet();
      return;
    }

    setPending(true);
    setError('');
    setTxHash('');

    try {
      await ensureBaseChain();
      const wallet = await connectInjectedWallet();
      const signer = await wallet.provider.getSigner();
      const adapter = createBasePmAdapter(createBasePmContract(signer));
      const result = activeTab === 'buy'
        ? await adapter.buy(selectedSide, market.id, parseEthAmount(amount), wallet.account)
        : await adapter.sell(selectedSide, market.id, parseShareAmount(amount), wallet.account);

      setAccount(wallet.account);
      setTxHash(result.hash);
      setAmount('');
      await loadMarket(wallet.account);
    } catch (caught) {
      setError(toWalletErrorMessage(caught));
    } finally {
      setPending(false);
    }
  };

  const claim = async () => {
    if (!market || !account) {
      return;
    }

    setPending(true);
    setError('');
    setTxHash('');

    try {
      await ensureBaseChain();
      const wallet = await connectInjectedWallet();
      const signer = await wallet.provider.getSigner();
      const adapter = createBasePmAdapter(createBasePmContract(signer));
      const result = await adapter.claim(market.id, wallet.account);

      setAccount(wallet.account);
      setTxHash(result.hash);
      await loadMarket(wallet.account);
    } catch (caught) {
      setError(toWalletErrorMessage(caught));
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="glass-dark rounded-3xl border border-white/[0.07] overflow-hidden shadow-elevated relative z-10">
      {/* Header Info */}
      <div className="p-5 border-b border-white/[0.05]" style={{ background: 'rgba(8,0,18,0.3)' }}>
        <div className="flex items-center justify-between text-xs font-semibold text-muted mb-2">
          <span className="font-display text-sm">{market ? `MARKET #${market.id.toString()}` : 'BASE MARKET'}</span>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 bg-white/[0.05] border border-white/[0.06] px-2.5 py-1 rounded-full">
              <span className={`w-1.5 h-1.5 rounded-full ${isTradingOpen ? 'bg-success shadow-[0_0_8px_#10B981] animate-pulse' : 'bg-muted/40'}`} />
              <span className="text-[10px] font-bold uppercase tracking-wide">{isTradingOpen ? 'Active' : 'Closed'}</span>
            </span>
            {account && (
              <span className="text-[10px] font-mono font-bold text-muted bg-white/[0.04] border border-white/[0.06] px-2.5 py-1 rounded-full">
                {shortAddress(account)}
              </span>
            )}
          </div>
        </div>
        {endDate && (
          <p className="text-xs text-muted/70 font-medium">{endDate}</p>
        )}
      </div>

      {/* Buy/Sell Tabs */}
      <div className="tabs mx-5 mt-5 mb-4">
        <button onClick={() => setActiveTab('buy')} className={`tab ${activeTab === 'buy' ? 'tab-active' : ''}`}>
          Buy
        </button>
        <button onClick={() => setActiveTab('sell')} className={`tab ${activeTab === 'sell' ? 'tab-active' : ''}`}>
          Sell
        </button>
      </div>

      {/* Outcome Selection */}
      <div className="px-5 pb-5 space-y-4">
        {/* Outcome Buttons — pill-style */}
        <div className="space-y-2">
          {displayOutcomes.map((outcome) => (
            <button
              key={outcome.name}
              onClick={() => setSelectedOutcome(outcome.name)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${
                selectedOutcome === outcome.name
                  ? 'bg-white/[0.07]'
                  : 'border-white/[0.06] hover:border-white/10 bg-white/[0.02]'
              }`}
              style={{
                borderColor: selectedOutcome === outcome.name ? outcome.color + '60' : undefined,
                boxShadow: selectedOutcome === outcome.name ? `0 0 20px ${outcome.color}15` : undefined,
              }}
            >
              <span className={`font-semibold text-sm ${selectedOutcome === outcome.name ? 'text-white' : 'text-muted'}`}>
                {outcome.name}
              </span>
              <span className="font-bold text-base font-mono" style={{ color: outcome.color }}>
                {Math.round(outcome.price * 100)}%
              </span>
            </button>
          ))}
        </div>

        {/* Amount Input */}
        <div className="space-y-2">
          <label className="block text-xs uppercase font-bold tracking-wider text-muted">
            {activeTab === 'buy' ? 'Amount (ETH)' : 'Shares to sell'}
          </label>
          <div className="relative">
            <input
              type="number"
              min="0"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="input pr-20 py-3.5 text-base font-semibold font-mono"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button className="text-xs font-bold transition-colors" style={{ color: '#7C3AED' }}>
                MAX
              </button>
              <span className="text-sm font-mono font-semibold text-muted/60">{activeTab === 'buy' ? 'ETH' : 'bPM'}</span>
            </div>
          </div>
        </div>

        {/* Estimated Shares */}
        <div className="rounded-2xl p-4 space-y-3 border border-white/[0.05]" style={{ background: 'rgba(8,0,18,0.5)' }}>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted font-medium">{activeTab === 'buy' ? 'Estimated shares' : 'Receives WSTETH'}</span>
            <span className="font-bold text-secondary font-mono">
              {activeTab === 'buy' ? `${estimatedShares} ${selectedOutcome}` : 'Estimated on-chain'}
            </span>
          </div>
          {selectedOutcomeData && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted font-medium">Price per share</span>
              <span className="font-semibold text-secondary font-mono">
                {selectedOutcomeData.price.toFixed(2)} ETH
              </span>
            </div>
          )}
          {market && (
            <div className="flex items-center justify-between text-sm border-t border-white/[0.05] pt-2">
              <span className="text-muted font-medium">Market pot</span>
              <span className="font-semibold text-secondary font-mono">{formatTokenAmount(market.pot)} WSTETH</span>
            </div>
          )}
          {position && (
            <div className="grid grid-cols-2 gap-2 text-sm pt-2 border-t border-white/[0.05]">
              <div className="rounded-2xl bg-white/[0.04] border border-white/[0.05] p-3">
                <span className="block text-xs font-bold uppercase tracking-wide text-muted mb-0.5">YES balance</span>
                <span className="font-bold text-primary font-mono">{formatTokenAmount(position.yesBalance)}</span>
              </div>
              <div className="rounded-2xl bg-white/[0.04] border border-white/[0.05] p-3">
                <span className="block text-xs font-bold uppercase tracking-wide text-muted mb-0.5">NO balance</span>
                <span className="font-bold text-no font-mono">{formatTokenAmount(position.noBalance)}</span>
              </div>
            </div>
          )}
        </div>

        {loadingMarket && (
          <div className="bg-white/[0.04] border border-white/[0.06] rounded-2xl p-4 text-xs font-medium text-muted flex items-center gap-2">
            <svg className="w-4 h-4 animate-spin" style={{ color: '#7C3AED' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 1121.21 8H18" />
            </svg>
            Loading Base market data...
          </div>
        )}

        {error && (
          <div className="rounded-2xl border border-error/20 bg-error/10 p-3.5 text-xs font-semibold text-error/90 flex items-start gap-2">
            <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {txHash && (
          <a
            href={explorerTxUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-success/20 bg-success/10 p-3.5 text-xs font-bold text-success hover:bg-success/15 transition-all duration-300"
          >
            <span className="flex items-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Transaction Successful
            </span>
            <span className="underline">View in Explorer &rarr;</span>
          </a>
        )}

        {/* CTA Button — full-width gradient pill */}
        <button
          type="button"
          onClick={account ? submitTrade : connectWallet}
          disabled={connecting || pending || loadingMarket || (account ? !canSubmit : false)}
          className="btn btn-primary w-full py-3.5 font-bold uppercase tracking-wider disabled:cursor-not-allowed disabled:opacity-40"
        >
          {connecting && 'Connecting...'}
          {pending && 'Confirming...'}
          {!connecting && !pending && !account && 'Connect Wallet'}
          {!connecting && !pending && account && activeTab === 'buy' && `Buy ${selectedSide.toUpperCase()}`}
          {!connecting && !pending && account && activeTab === 'sell' && `Sell ${selectedSide.toUpperCase()}`}
        </button>

        {hasClaim && (
          <button
            type="button"
            onClick={claim}
            disabled={pending}
            className="btn btn-outline w-full py-3.5 font-bold"
          >
            Claim {formatTokenAmount(position?.claimable ?? 0n)} WSTETH
          </button>
        )}
      </div>
    </div>
  );
};

export default TradingPanel;
