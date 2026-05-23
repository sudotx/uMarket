import { useCallback, useEffect, useState } from 'react';
import { createBasePmAdapter, createBasePmContract } from './adapter';
import { type EvmMarket, type MarketsPage } from './markets';
import { getReadOnlyProvider } from './wallet';

function getAdapter() {
  return createBasePmAdapter(createBasePmContract(getReadOnlyProvider()));
}

export interface UseMarketsResult {
  markets: EvmMarket[];
  loading: boolean;
  error: string;
  loadMore: () => void;
  hasMore: boolean;
  total: bigint;
}

export function useMarkets(pageSize = 20n): UseMarketsResult {
  const [markets, setMarkets] = useState<EvmMarket[]>([]);
  const [next, setNext] = useState<bigint>(0n);
  const [total, setTotal] = useState<bigint>(0n);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [hasMore, setHasMore] = useState(false);
  const [initialized, setInitialized] = useState(false);

  const fetchPage = useCallback(
    async (start: bigint) => {
      setLoading(true);
      setError('');
      try {
        const adapter = getAdapter();
        const [count, page]: [bigint, MarketsPage] = await Promise.all([
          adapter.marketCount(),
          adapter.getMarkets(start, pageSize),
        ]);
        setTotal(count);
        setMarkets((prev) => (start === 0n ? page.markets : [...prev, ...page.markets]));
        setNext(page.next);
        setHasMore(page.markets.length === Number(pageSize) && page.next > start);
        setInitialized(true);
      } catch (e) {
        setError(e instanceof Error ? e.message : 'Failed to load markets');
        setInitialized(true);
      } finally {
        setLoading(false);
      }
    },
    [pageSize],
  );

  useEffect(() => {
    void fetchPage(0n);
  }, [fetchPage]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      void fetchPage(next);
    }
  }, [loading, hasMore, fetchPage, next]);

  return { markets, loading: loading && !initialized, error, loadMore, hasMore, total };
}

export interface UseMarketResult {
  market: EvmMarket | null;
  loading: boolean;
  error: string;
  refetch: () => void;
}

export function useMarket(marketId: string | undefined): UseMarketResult {
  const [market, setMarket] = useState<EvmMarket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchMarket = useCallback(async () => {
    if (!marketId || !/^\d+$/.test(marketId)) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError('');
    try {
      const adapter = getAdapter();
      const m = await adapter.getMarket(BigInt(marketId));
      setMarket(m);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load market');
    } finally {
      setLoading(false);
    }
  }, [marketId]);

  useEffect(() => {
    void fetchMarket();
  }, [fetchMarket]);

  return { market, loading, error, refetch: fetchMarket };
}
