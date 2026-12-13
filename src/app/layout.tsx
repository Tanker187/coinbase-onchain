import type { Metadata } from 'next';
import './global.css';
import '@coinbase/onchainkit/styles.css';
import '@rainbow-me/rainbowkit/styles.css';
<<<<<<dependabot/npm_and_yarn/npm_and_yarn-f49af57f37
import ClientOnchainProviders from '../components/ClientOnchainProviders';
=======
import OnchainProviders from '../components/OnchainProviders';
>>>>>>main

export const viewport = {
  width: 'device-width',
  initialScale: 1.0,
};

export const metadata: Metadata = {
  title: 'Coinbase Onchain',
  description: 'Connect your wallet and interact with Base onchain.',
  openGraph: {
    title: 'Coinbase Onchain',
    description: 'Connect your wallet and interact with Base onchain.',
  },
};

export default function RootLayout({
  children,
}: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex items-center justify-center">
        <ClientOnchainProviders>{children}</ClientOnchainProviders>
      </body>
    </html>
  );
}
