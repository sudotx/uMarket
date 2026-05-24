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
  const [selectedOutcome, setSelectedOutcome] = useState<string>(outcomes[0]?.name || 'YES');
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
      { name: yesLabel, price: yesPrice, color: outcomes[0]?.color ?? '#10B981' },
      { name: noLabel, price: noPrice, color: outcomes[1]?.color ?? '#EF4444' },
    ];
  }, [market, outcomes]);

  const selectedOutcomeData = displayOutcomes.find((o) => o.name === selectedOutcome);
  const selectedSide: TradeSide = displayOutcomes.findIndex((o) => o.name === selectedOutcome) === 1 ? 'no' : 'yes';

  // Simple clean payout estimation
  const { estimatedShares, maxPayout } = useMemo(() => {
    if (!amount || isNaN(parseFloat(amount)) || !selectedOutcomeData) {
      return { estimatedShares: '0.00', maxPayout: '0.00' };
    }
    const valAmt = parseFloat(amount);
    const odds = selectedOutcomeData.price;
    if (odds <= 0 || odds >= 1) return { estimatedShares: '0.00', maxPayout: '0.00' };

    const shares = valAmt / odds;
    return {
      estimatedShares: shares.toFixed(2),
      maxPayout: shares.toFixed(2), // Each share settles at exactly 1.00 USDC
    };
  }, [amount, selectedOutcomeData]);

  const explorerTxUrl = txHash ? getExplorerTxUrl(txHash) : '';
  const isTradingOpen = market ? !market.resolved : true;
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
      setSelectedOutcome(displayOutcomes[0]?.name ?? 'YES');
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
    <div className="rounded-2xl border border-white/[0.08] overflow-hidden bg-[#101016] shadow-xl relative z-10 font-mono text-secondary">
      {/* Visual top indicator */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-emerald-500 to-red-500" />

      {/* Title Header */}
      <div className="p-5 border-b border-white/[0.05] bg-black/25 flex justify-between items-center text-xs">
        <div className="space-y-0.5">
          <span className="font-bold tracking-wider text-[10px] uppercase text-white">Execution Ticket</span>
          {endDate && <div className="text-[9px] text-muted">{endDate}</div>}
        </div>
        {account ? (
          <span className="text-[10px] font-bold text-white bg-white/[0.05] border border-white/[0.08] px-2.5 py-0.5 rounded-lg">
            {shortAddress(account)}
          </span>
        ) : (
          <span className="text-[9px] text-purple-400 font-bold uppercase tracking-wider">Disconnected</span>
        )}
      </div>

      {/* Buy/Sell tab selections */}
      <div className="grid grid-cols-2 gap-1 bg-[#0a0a0e]/80 p-1 mx-5 mt-5 rounded-xl border border-white/[0.04]">
        <button
          onClick={() => setActiveTab('buy')}
          className={`py-2 rounded-lg text-xs font-bold uppercase transition-all tracking-wider ${
            activeTab === 'buy' 
              ? 'bg-white text-black font-extrabold shadow-sm' 
              : 'text-muted hover:text-white'
          }`}
        >
          Buy Position
        </button>
        <button
          onClick={() => setActiveTab('sell')}
          className={`py-2 rounded-lg text-xs font-bold uppercase transition-all tracking-wider ${
            activeTab === 'sell' 
              ? 'bg-white text-black font-extrabold shadow-sm' 
              : 'text-muted hover:text-white'
          }`}
        >
          Sell Position
        </button>
      </div>

      {/* Outcome Selectors */}
      <div className="p-5 space-y-5">
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => setSelectedOutcome(displayOutcomes[0]?.name || 'YES')}
            className={`py-3.5 rounded-xl border text-center transition-all ${
              selectedOutcome === (displayOutcomes[0]?.name || 'YES')
                ? 'bg-emerald-500/10 border-emerald-500 text-white font-extrabold'
                : 'border-white/[0.06] hover:border-white/[0.1] text-muted bg-[#060608]/40'
            }`}
          >
            <span className="block text-[9px] uppercase tracking-wider text-muted mb-1">YES Contract</span>
            <span className="text-base font-mono text-emerald-400 font-black">{Math.round((displayOutcomes[0]?.price || 0.5) * 100)}¢</span>
          </button>

          <button
            onClick={() => setSelectedOutcome(displayOutcomes[1]?.name || 'NO')}
            className={`py-3.5 rounded-xl border text-center transition-all ${
              selectedOutcome === (displayOutcomes[1]?.name || 'NO')
                ? 'bg-red-500/10 border-red-500 text-white font-extrabold'
                : 'border-white/[0.06] hover:border-white/[0.1] text-muted bg-[#060608]/40'
            }`}
          >
            <span className="block text-[9px] uppercase tracking-wider text-muted mb-1">NO Contract</span>
            <span className="text-base font-mono text-red-400 font-black">{Math.round((displayOutcomes[1]?.price || 0.5) * 100)}¢</span>
          </button>
        </div>

        {/* Amount Input */}
        <div className="space-y-1.5">
          <div className="flex justify-between text-[10px] text-muted font-bold tracking-wider">
            <span>TRANSACTION AMOUNT</span>
            <span>BASE ORACLE</span>
          </div>
          <div className="relative">
            <input
              type="number"
              min="0"
              step="any"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-[#060608] text-white border border-white/[0.06] focus:outline-none focus:border-purple-500/40 px-4 py-3.5 rounded-xl text-sm font-bold font-mono placeholder:text-muted/20"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 text-xs font-bold font-mono">
              <button 
                onClick={() => setAmount('10.0')} 
                className="text-purple-400 hover:text-white transition-colors"
              >
                10 USDC
              </button>
              <span className="text-muted/40">|</span>
              <span className="text-muted font-mono">{activeTab === 'buy' ? 'USDC' : 'SHARES'}</span>
            </div>
          </div>
        </div>

        {/* Estimates Panel */}
        <div className="p-4 rounded-xl border border-white/[0.04] bg-[#060608]/60 space-y-2.5 text-xs font-mono">
          <div className="flex justify-between">
            <span className="text-muted">Est. share contracts:</span>
            <strong className="text-white font-bold">{estimatedShares} {selectedOutcome}</strong>
          </div>
          <div className="flex justify-between border-t border-white/[0.04] pt-2">
            <span className="text-muted">Maximum settlement payout:</span>
            <strong className="text-emerald-400 font-bold">{maxPayout} USDC</strong>
          </div>
        </div>

        {/* Loading Specification Indicator */}
        {loadingMarket && (
          <div className="p-3 bg-white/[0.03] border border-white/[0.05] rounded-xl text-[10px] text-muted flex items-center gap-2">
            <span className="w-3.5 h-3.5 border-2 rounded-full border-t-purple-500 border-white/10 animate-spin" />
            Synchronizing chain state...
          </div>
        )}

        {error && (
          <div className="p-3.5 border border-red-500/20 bg-red-500/5 rounded-xl text-[10px] text-red-400 font-bold flex items-start gap-2">
            <span className="shrink-0">⚠️</span>
            <span>{error}</span>
          </div>
        )}

        {txHash && (
          <a
            href={explorerTxUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-3.5 border border-emerald-500/30 bg-emerald-500/15 rounded-xl text-[10px] text-emerald-400 font-bold hover:bg-emerald-500/20 transition-all duration-300"
          >
            <span>⚡ TRANSACTION BROADCAST SUCCESSFUL</span>
            <span className="underline">EXPLORER ↗</span>
          </a>
        )}

        {/* Execution CTA Button */}
        <button
          type="button"
          onClick={account ? submitTrade : connectWallet}
          disabled={connecting || pending || loadingMarket || (account ? !canSubmit : false)}
          className={`w-full py-4 rounded-xl font-bold uppercase text-xs tracking-wider transition-all disabled:opacity-40 disabled:cursor-not-allowed ${
            selectedOutcome === 'NO' 
              ? 'bg-red-500 hover:bg-red-600 text-white shadow-md shadow-red-500/10' 
              : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-500/10'
          }`}
        >
          {connecting && 'Synchronizing Wallet Provider...'}
          {pending && 'Broadcasting Contract Action...'}
          {!connecting && !pending && !account && 'Connect Injected Wallet'}
          {!connecting && !pending && account && activeTab === 'buy' && `TRANSACT ${selectedSide.toUpperCase()} POSITION`}
          {!connecting && !pending && account && activeTab === 'sell' && `DISPENSE ${selectedSide.toUpperCase()} POSITION`}
        </button>

        {hasClaim && (
          <button
            type="button"
            onClick={claim}
            disabled={pending}
            className="w-full py-3.5 rounded-xl border border-white/[0.08] hover:bg-white/[0.04] transition-all font-bold text-xs uppercase"
          >
            Settle Claim ({formatTokenAmount(position?.claimable || 0n)} USDC)
          </button>
        )}

      </div>
    </div>
  );
};

export default TradingPanel;
