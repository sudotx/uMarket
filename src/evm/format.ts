import { formatUnits, parseEther, parseUnits } from 'ethers';

export function parseEthAmount(value: string): bigint {
  const trimmed = value.trim();

  if (!trimmed) {
    throw new Error('Enter an amount greater than 0');
  }

  const parsed = parseEther(trimmed);
  if (parsed <= 0n) {
    throw new Error('Enter an amount greater than 0');
  }

  return parsed;
}

export function parseShareAmount(value: string): bigint {
  const trimmed = value.trim();

  if (!trimmed) {
    throw new Error('Enter a share amount greater than 0');
  }

  const parsed = parseUnits(trimmed, 18);
  if (parsed <= 0n) {
    throw new Error('Enter a share amount greater than 0');
  }

  return parsed;
}

export function formatTokenAmount(value: bigint, decimals = 18, maxFractionDigits = 6): string {
  const formatted = formatUnits(value, decimals);
  const [whole, fraction = ''] = formatted.split('.');
  const trimmedFraction = fraction.slice(0, maxFractionDigits).replace(/0+$/, '');

  return trimmedFraction ? `${whole}.${trimmedFraction}` : whole;
}

export function toPercent(numerator: bigint, denominator: bigint): number {
  if (denominator === 0n) {
    return 50;
  }

  return Number((numerator * 10000n) / denominator) / 100;
}

export function shortAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}
