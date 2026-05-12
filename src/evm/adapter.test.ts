import { describe, expect, it } from 'vitest';
import { createBasePmAdapter } from './adapter';

const receipt = { hash: '0xreceipt' };

function createTx(hash: string) {
  return {
    hash,
    wait: async () => receipt,
  };
}

describe('createBasePmAdapter', () => {
  it('routes payable buys with msg.value and zero token amount', async () => {
    const calls: unknown[] = [];
    const contract = {
      buyYes: async (...args: unknown[]) => {
        calls.push(args);
        return createTx('0xyes');
      },
    };

    const result = await createBasePmAdapter(contract).buy('yes', 12n, 100n, '0xabc');

    expect(calls).toEqual([[12n, 0n, '0xabc', { value: 100n }]]);
    expect(result.hash).toBe('0xyes');
  });

  it('routes sells to the selected outcome function', async () => {
    const calls: unknown[] = [];
    const contract = {
      sellNo: async (...args: unknown[]) => {
        calls.push(args);
        return createTx('0xno');
      },
    };

    const result = await createBasePmAdapter(contract).sell('no', 12n, 50n, '0xabc');

    expect(calls).toEqual([[12n, 50n, '0xabc']]);
    expect(result.hash).toBe('0xno');
  });

  it('waits for claim transaction receipts', async () => {
    const contract = {
      claim: async () => createTx('0xclaim'),
    };

    const result = await createBasePmAdapter(contract).claim(12n, '0xabc');

    expect(result).toEqual({
      hash: '0xclaim',
      receipt,
    });
  });
});
