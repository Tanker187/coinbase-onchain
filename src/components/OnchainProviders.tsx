'use client';
import { CDPContext, CDPHooksProvider } from '@coinbase/cdp-hooks';
import { OnchainKitProvider } from '@coinbase/onchainkit';
import { RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ComponentProps, ReactNode } from 'react';
import { base } from 'viem/chains';
import { WagmiProvider } from 'wagmi';
import { NEXT_PUBLIC_CDP_API_KEY, NEXT_PUBLIC_CDP_PROJECT_ID } from '../config';
import { useWagmiConfig } from '../wagmi';

type Props = { children: ReactNode };
type OnchainKitChain = ComponentProps<typeof OnchainKitProvider>['chain'];
type CDPContextValue = ComponentProps<typeof CDPContext.Provider>['value'];

const queryClient = new QueryClient();
const onchainKitBase = base as OnchainKitChain;
const cdpProjectId = NEXT_PUBLIC_CDP_PROJECT_ID.trim();
const cdpConfig = { projectId: cdpProjectId };
const fallbackCdpValue: CDPContextValue = {
  isInitialized: false,
  currentUser: null,
  isSignedIn: false,
  config: cdpConfig,
  oauthState: null,
};

function OnchainProviders({ children }: Props) {
  const wagmiConfig = useWagmiConfig();
  const inner = (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <OnchainKitProvider apiKey={NEXT_PUBLIC_CDP_API_KEY} chain={onchainKitBase}>
          <RainbowKitProvider modalSize="compact">
            {children}
          </RainbowKitProvider>
        </OnchainKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );

  if (cdpProjectId) {
    return <CDPHooksProvider config={cdpConfig}>{inner}</CDPHooksProvider>;
  }

  return <CDPContext.Provider value={fallbackCdpValue}>{inner}</CDPContext.Provider>;
}

export default OnchainProviders;
