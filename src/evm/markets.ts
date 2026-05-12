import { toPercent } from './format';

export interface EvmMarket {
  id: bigint;
  yesSupply: bigint;
  noSupply: bigint;
  resolver: string;
  resolved: boolean;
  outcome: boolean;
  pot: bigint;
  payoutPerShare: bigint;
  description: string;
  yesProbability: number;
}

export interface MarketsPage {
  markets: EvmMarket[];
  next: bigint;
}

export interface UserMarketPosition {
  yesId: bigint;
  noId: bigint;
  yesBalance: bigint;
  noBalance: bigint;
  claimable: bigint;
  isResolved: boolean;
  tradingOpen: boolean;
}

export interface UserMarketsPage {
  positions: UserMarketPosition[];
  next: bigint;
}

export type MarketTuple = readonly [
  bigint,
  bigint,
  string,
  boolean,
  boolean,
  bigint,
  bigint,
  string,
];

export type MarketsPageTuple = readonly [
  readonly bigint[],
  readonly bigint[],
  readonly bigint[],
  readonly string[],
  readonly boolean[],
  readonly boolean[],
  readonly bigint[],
  readonly bigint[],
  readonly string[],
  bigint,
];

export type UserMarketsPageTuple = readonly [
  readonly bigint[],
  readonly bigint[],
  readonly bigint[],
  readonly bigint[],
  readonly bigint[],
  readonly boolean[],
  readonly boolean[],
  bigint,
];

export function normalizeMarket(id: bigint, tuple: MarketTuple): EvmMarket {
  const [yesSupply, noSupply, resolver, resolved, outcome, pot, payoutPerShare, description] =
    tuple;

  return {
    id,
    yesSupply,
    noSupply,
    resolver,
    resolved,
    outcome,
    pot,
    payoutPerShare,
    description,
    yesProbability: toPercent(yesSupply, yesSupply + noSupply),
  };
}

export function normalizeMarketsPage(tuple: MarketsPageTuple): MarketsPage {
  const [
    marketIds,
    yesSupplies,
    noSupplies,
    resolvers,
    resolved,
    outcome,
    pot,
    payoutPerShare,
    descs,
    next,
  ] = tuple;

  return {
    markets: marketIds.map((id, index) =>
      normalizeMarket(id, [
        yesSupplies[index] ?? 0n,
        noSupplies[index] ?? 0n,
        resolvers[index] ?? '0x0000000000000000000000000000000000000000',
        resolved[index] ?? false,
        outcome[index] ?? false,
        pot[index] ?? 0n,
        payoutPerShare[index] ?? 0n,
        descs[index] ?? '',
      ]),
    ),
    next,
  };
}

export function normalizeUserMarketsPage(tuple: UserMarketsPageTuple): UserMarketsPage {
  const [
    yesIds,
    noIds,
    yesBalances,
    noBalances,
    claimables,
    isResolved,
    tradingOpen,
    next,
  ] = tuple;

  return {
    positions: yesIds.map((yesId, index) => ({
      yesId,
      noId: noIds[index] ?? 0n,
      yesBalance: yesBalances[index] ?? 0n,
      noBalance: noBalances[index] ?? 0n,
      claimable: claimables[index] ?? 0n,
      isResolved: isResolved[index] ?? false,
      tradingOpen: tradingOpen[index] ?? false,
    })),
    next,
  };
}

export function findUserPosition(
  page: UserMarketsPage,
  marketId: bigint,
): UserMarketPosition | undefined {
  return page.positions.find((position) => position.yesId === marketId);
}
