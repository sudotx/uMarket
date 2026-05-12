import { getAddress } from 'ethers';

export const BASE_PM_CONTRACT_ADDRESS = '0x000000000071176401AdA1f2CD7748e28E173FCa';
export const BASE_PM_RPC_URL = 'https://mainnet.base.org';
export const BASE_PM_EXPLORER_URL = 'https://basescan.org';
export const BASE_CHAIN_ID = 8453;
export const BASE_CHAIN_ID_HEX = '0x2105';

export interface EvmConfig {
  chainId: number;
  chainName: string;
  rpcUrl: string;
  explorerUrl: string;
  contractAddress: string;
}

type EvmEnv = Partial<Record<string, string | undefined>>;

export function getEvmConfig(env: EvmEnv = import.meta.env): EvmConfig {
  const chainId = Number(env.VITE_EVM_CHAIN_ID ?? BASE_CHAIN_ID);
  const contractAddress = env.VITE_EVM_CONTRACT_ADDRESS ?? BASE_PM_CONTRACT_ADDRESS;

  if (!Number.isInteger(chainId) || chainId <= 0) {
    throw new Error('Invalid EVM chain id');
  }

  try {
    getAddress(contractAddress);
  } catch {
    throw new Error('Invalid EVM contract address');
  }

  return {
    chainId,
    chainName: env.VITE_EVM_CHAIN_NAME ?? 'Base',
    rpcUrl: env.VITE_EVM_RPC_URL ?? BASE_PM_RPC_URL,
    explorerUrl: env.VITE_EVM_EXPLORER_URL ?? BASE_PM_EXPLORER_URL,
    contractAddress,
  };
}

export const evmConfig = getEvmConfig();

export function getExplorerTxUrl(hash: string, config: EvmConfig = evmConfig) {
  return `${config.explorerUrl.replace(/\/$/, '')}/tx/${hash}`;
}
