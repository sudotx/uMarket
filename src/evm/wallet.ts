import { BrowserProvider, JsonRpcProvider } from 'ethers';
import { BASE_CHAIN_ID, BASE_CHAIN_ID_HEX, evmConfig } from './config';

export interface InjectedEthereumProvider {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
}

declare global {
  interface Window {
    ethereum?: InjectedEthereumProvider;
  }
}

export function getReadOnlyProvider() {
  return new JsonRpcProvider(evmConfig.rpcUrl, evmConfig.chainId);
}

export function getInjectedEthereum(): InjectedEthereumProvider {
  if (!window.ethereum) {
    throw new Error('No injected wallet found');
  }

  return window.ethereum;
}

export async function connectInjectedWallet() {
  const ethereum = getInjectedEthereum();
  const accounts = (await ethereum.request({ method: 'eth_requestAccounts' })) as string[];
  const account = accounts[0];

  if (!account) {
    throw new Error('No wallet account selected');
  }

  return {
    account,
    provider: new BrowserProvider(ethereum),
  };
}

export async function ensureBaseChain() {
  const ethereum = getInjectedEthereum();
  const currentChainId = (await ethereum.request({ method: 'eth_chainId' })) as string;

  if (Number.parseInt(currentChainId, 16) === BASE_CHAIN_ID) {
    return;
  }

  try {
    await ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: BASE_CHAIN_ID_HEX }],
    });
  } catch (error) {
    const code = getErrorCode(error);

    if (code !== 4902) {
      throw error;
    }

    await ethereum.request({
      method: 'wallet_addEthereumChain',
      params: [
        {
          chainId: BASE_CHAIN_ID_HEX,
          chainName: evmConfig.chainName,
          nativeCurrency: {
            name: 'Ether',
            symbol: 'ETH',
            decimals: 18,
          },
          rpcUrls: [evmConfig.rpcUrl],
          blockExplorerUrls: [evmConfig.explorerUrl],
        },
      ],
    });
  }
}

export function getErrorCode(error: unknown): number | string | undefined {
  if (typeof error === 'object' && error && 'code' in error) {
    return (error as { code?: number | string }).code;
  }

  return undefined;
}

export function toWalletErrorMessage(error: unknown): string {
  const code = getErrorCode(error);

  if (code === 4001 || code === 'ACTION_REJECTED') {
    return 'Wallet request rejected.';
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return 'Transaction failed. Please try again.';
}
