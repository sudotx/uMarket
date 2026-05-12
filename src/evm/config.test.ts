import { describe, expect, it } from 'vitest';
import {
  BASE_PM_CONTRACT_ADDRESS,
  BASE_PM_EXPLORER_URL,
  BASE_PM_RPC_URL,
  getEvmConfig,
} from './config';

describe('getEvmConfig', () => {
  it('uses Base mainnet defaults', () => {
    expect(getEvmConfig({})).toEqual({
      chainId: 8453,
      chainName: 'Base',
      rpcUrl: BASE_PM_RPC_URL,
      explorerUrl: BASE_PM_EXPLORER_URL,
      contractAddress: BASE_PM_CONTRACT_ADDRESS,
    });
  });

  it('accepts Vite env overrides', () => {
    expect(
      getEvmConfig({
        VITE_EVM_CHAIN_ID: '84532',
        VITE_EVM_CHAIN_NAME: 'Base Sepolia',
        VITE_EVM_RPC_URL: 'https://sepolia.base.org',
        VITE_EVM_EXPLORER_URL: 'https://sepolia.basescan.org',
        VITE_EVM_CONTRACT_ADDRESS: '0x0000000000000000000000000000000000000001',
      }),
    ).toEqual({
      chainId: 84532,
      chainName: 'Base Sepolia',
      rpcUrl: 'https://sepolia.base.org',
      explorerUrl: 'https://sepolia.basescan.org',
      contractAddress: '0x0000000000000000000000000000000000000001',
    });
  });

  it('rejects invalid contract addresses', () => {
    expect(() =>
      getEvmConfig({
        VITE_EVM_CONTRACT_ADDRESS: 'not-an-address',
      }),
    ).toThrow('Invalid EVM contract address');
  });
});
