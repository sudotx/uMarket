import { describe, expect, it } from 'vitest';
import { formatTokenAmount, parseEthAmount, toPercent } from './format';

describe('amount formatting', () => {
  it('parses ETH input into wei', () => {
    expect(parseEthAmount('0.0001')).toBe(100000000000000n);
  });

  it('rejects empty or non-positive ETH amounts', () => {
    expect(() => parseEthAmount('')).toThrow('Enter an amount greater than 0');
    expect(() => parseEthAmount('0')).toThrow('Enter an amount greater than 0');
  });

  it('formats 18-decimal token amounts compactly', () => {
    expect(formatTokenAmount(1234500000000000000n)).toBe('1.2345');
    expect(formatTokenAmount(1000000000000000000n)).toBe('1');
  });

  it('turns odds into a rounded percentage', () => {
    expect(toPercent(1n, 4n)).toBe(25);
    expect(toPercent(0n, 0n)).toBe(50);
  });
});
