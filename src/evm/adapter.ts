import { Contract, type ContractRunner, type TransactionReceipt } from 'ethers';
import { BASE_PM_ABI } from './abi';
import { evmConfig } from './config';
import {
  type EvmMarket,
  type MarketsPage,
  type MarketsPageTuple,
  type MarketTuple,
  type UserMarketsPage,
  type UserMarketsPageTuple,
  normalizeMarket,
  normalizeMarketsPage,
  normalizeUserMarketsPage,
} from './markets';

export type TradeSide = 'yes' | 'no';
export type TradeAction = 'buy' | 'sell';

export interface TransactionResult {
  hash: string;
  receipt: TransactionReceipt | unknown;
}

interface BasePmContract {
  marketCount?: () => Promise<bigint>;
  getNoId?: (marketId: bigint) => Promise<bigint>;
  getMarket?: (marketId: bigint) => Promise<MarketTuple>;
  getMarkets?: (start: bigint, count: bigint) => Promise<MarketsPageTuple>;
  getUserMarkets?: (
    user: string,
    start: bigint,
    count: bigint,
  ) => Promise<UserMarketsPageTuple>;
  tradingOpen?: (marketId: bigint) => Promise<boolean>;
  impliedYesOdds?: (marketId: bigint) => Promise<readonly [bigint, bigint]>;
  balanceOf?: (owner: string, id: bigint) => Promise<bigint>;
  buyYes?: (
    marketId: bigint,
    amount: bigint,
    to: string,
    overrides: { value: bigint },
  ) => Promise<ContractTransaction>;
  buyNo?: (
    marketId: bigint,
    amount: bigint,
    to: string,
    overrides: { value: bigint },
  ) => Promise<ContractTransaction>;
  sellYes?: (marketId: bigint, amount: bigint, to: string) => Promise<ContractTransaction>;
  sellNo?: (marketId: bigint, amount: bigint, to: string) => Promise<ContractTransaction>;
  claim?: (marketId: bigint, to: string) => Promise<ContractTransaction>;
}

export interface BasePmAdapter {
  marketCount: () => Promise<bigint>;
  getNoId: (marketId: bigint) => Promise<bigint>;
  getMarket: (marketId: bigint) => Promise<EvmMarket>;
  getMarkets: (start?: bigint, count?: bigint) => Promise<MarketsPage>;
  getUserMarkets: (user: string, start?: bigint, count?: bigint) => Promise<UserMarketsPage>;
  tradingOpen: (marketId: bigint) => Promise<boolean>;
  impliedYesOdds: (marketId: bigint) => Promise<readonly [bigint, bigint]>;
  balanceOf: (owner: string, id: bigint) => Promise<bigint>;
  buy: (side: TradeSide, marketId: bigint, ethValue: bigint, to: string) => Promise<TransactionResult>;
  sell: (side: TradeSide, marketId: bigint, shares: bigint, to: string) => Promise<TransactionResult>;
  claim: (marketId: bigint, to: string) => Promise<TransactionResult>;
}

interface ContractTransaction {
  hash: string;
  wait: () => Promise<TransactionReceipt | unknown>;
}

async function waitFor(tx: ContractTransaction): Promise<TransactionResult> {
  return {
    hash: tx.hash,
    receipt: await tx.wait(),
  };
}

function requireMethod<T extends keyof BasePmContract>(
  contract: BasePmContract,
  name: T,
): NonNullable<BasePmContract[T]> {
  const method = contract[name];

  if (!method) {
    throw new Error(`Contract method ${String(name)} is not available`);
  }

  return method;
}

export function createBasePmContract(runner: ContractRunner): BasePmContract {
  return new Contract(evmConfig.contractAddress, BASE_PM_ABI, runner) as unknown as BasePmContract;
}

export function createBasePmAdapter(contract: BasePmContract): BasePmAdapter {
  return {
    marketCount: () => requireMethod(contract, 'marketCount')(),
    getNoId: (marketId) => requireMethod(contract, 'getNoId')(marketId),
    getMarket: async (marketId) => normalizeMarket(marketId, await requireMethod(contract, 'getMarket')(marketId)),
    getMarkets: async (start = 0n, count = 20n) =>
      normalizeMarketsPage(await requireMethod(contract, 'getMarkets')(start, count)),
    getUserMarkets: async (user, start = 0n, count = 20n) =>
      normalizeUserMarketsPage(await requireMethod(contract, 'getUserMarkets')(user, start, count)),
    tradingOpen: (marketId) => requireMethod(contract, 'tradingOpen')(marketId),
    impliedYesOdds: (marketId) => requireMethod(contract, 'impliedYesOdds')(marketId),
    balanceOf: (owner, id) => requireMethod(contract, 'balanceOf')(owner, id),
    buy: async (side, marketId, ethValue, to) => {
      const method = side === 'yes' ? requireMethod(contract, 'buyYes') : requireMethod(contract, 'buyNo');
      return waitFor(await method(marketId, 0n, to, { value: ethValue }));
    },
    sell: async (side, marketId, shares, to) => {
      const method = side === 'yes' ? requireMethod(contract, 'sellYes') : requireMethod(contract, 'sellNo');
      return waitFor(await method(marketId, shares, to));
    },
    claim: async (marketId, to) => waitFor(await requireMethod(contract, 'claim')(marketId, to)),
  };
}
