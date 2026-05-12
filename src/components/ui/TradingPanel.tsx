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
    <div className="bg-white rounded-2xl border border-border overflow-hidden">
      {/* Header Info */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between text-sm text-muted mb-2">
            <span>{market ? `Market #${market.id.toString()}` : 'Base market'}</span>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${isTradingOpen ? 'bg-success animate-pulse' : 'bg-muted'}`}></span>
              {isTradingOpen ? 'Active' : 'Closed'}
            </span>
            {account && <span className="badge badge-muted">{shortAddress(account)}</span>}
          </div>
        </div>
        {endDate && (
          <p className="text-xs text-muted">
            {endDate}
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
          {displayOutcomes.map((outcome) => (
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
          <label className="block text-sm text-muted mb-2">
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
              className="input pr-20"
            />
            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button className="text-xs text-primary font-medium hover:underline">
                MAX
              </button>
              <span className="text-sm text-muted">{activeTab === 'buy' ? 'ETH' : 'bPM'}</span>
            </div>
          </div>
        </div>

        {/* Estimated Shares */}
        <div className="bg-surface-alt rounded-xl p-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">{activeTab === 'buy' ? 'Estimated shares' : 'Receives WSTETH'}</span>
            <span className="font-medium text-secondary">
              {activeTab === 'buy' ? `${estimatedShares} ${selectedOutcome}` : 'Estimated on-chain'}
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
          {market && (
            <div className="flex items-center justify-between text-sm mt-2">
              <span className="text-muted">Market pot</span>
              <span className="font-medium text-secondary">{formatTokenAmount(market.pot)} WSTETH</span>
            </div>
          )}
          {position && (
            <div className="grid grid-cols-2 gap-2 text-sm mt-3">
              <div className="rounded-lg bg-white p-2">
                <span className="block text-muted">YES balance</span>
                <span className="font-medium text-secondary">{formatTokenAmount(position.yesBalance)}</span>
              </div>
              <div className="rounded-lg bg-white p-2">
                <span className="block text-muted">NO balance</span>
                <span className="font-medium text-secondary">{formatTokenAmount(position.noBalance)}</span>
              </div>
            </div>
          )}
        </div>

        {loadingMarket && (
          <div className="bg-surface-alt rounded-xl p-3 text-sm text-muted">
            Loading Base market data...
          </div>
        )}

        {error && (
          <div className="rounded-xl border border-no/20 bg-no/5 p-3 text-sm text-no">
            {error}
          </div>
        )}

        {txHash && (
          <a
            href={explorerTxUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl border border-success/20 bg-success/5 p-3 text-sm font-medium text-success hover:underline"
          >
            View transaction
          </a>
        )}

        {/* CTA Button */}
        <button
          type="button"
          onClick={account ? submitTrade : connectWallet}
          disabled={connecting || pending || loadingMarket || (account ? !canSubmit : false)}
          className="btn btn-primary w-full py-3 disabled:cursor-not-allowed disabled:opacity-60"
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
            className="btn btn-outline w-full py-3 disabled:cursor-not-allowed disabled:opacity-60"
          >
            Claim {formatTokenAmount(position?.claimable ?? 0n)} WSTETH
          </button>
        )}
      </div>
    </div>
  );
};

export default TradingPanel;
