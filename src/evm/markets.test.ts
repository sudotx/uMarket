import { describe, expect, it } from 'vitest';
import {
  normalizeMarket,
  normalizeMarketsPage,
  normalizeUserMarketsPage,
} from './markets';

const resolver = '0x0000000000000000000000000000000000000001';

describe('market normalizers', () => {
  it('normalizes a getMarket tuple', () => {
    expect(
      normalizeMarket(99n, [10n, 30n, resolver, false, false, 40n, 0n, 'Will Base win?']),
    ).toEqual({
      id: 99n,
      yesSupply: 10n,
      noSupply: 30n,
      resolver,
      resolved: false,
      outcome: false,
      pot: 40n,
      payoutPerShare: 0n,
      description: 'Will Base win?',
      yesProbability: 25,
    });
  });

  it('normalizes getMarkets pages into market objects', () => {
    const page = normalizeMarketsPage([
      [1n, 2n],
      [1n, 4n],
      [3n, 4n],
      [resolver, resolver],
      [false, true],
      [false, true],
      [4n, 8n],
      [0n, 2n],
      ['First', 'Second'],
      0n,
    ]);

    expect(page.next).toBe(0n);
    expect(page.markets.map((market) => market.description)).toEqual(['First', 'Second']);
    expect(page.markets[1]?.yesProbability).toBe(50);
  });

  it('normalizes getUserMarkets pages', () => {
    const page = normalizeUserMarketsPage([
      [1n],
      [2n],
      [3n],
      [4n],
      [5n],
      [true],
      [false],
      0n,
    ]);

    expect(page.positions).toEqual([
      {
        yesId: 1n,
        noId: 2n,
        yesBalance: 3n,
        noBalance: 4n,
        claimable: 5n,
        isResolved: true,
        tradingOpen: false,
      },
    ]);
  });
});
