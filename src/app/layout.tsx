import type { Metadata, Viewport } from 'next';
import './globals.css';
import PWAProvider from '@/components/providers/PWAProvider';
import ToastContainer from '@/components/ui/Toast';
import DataLoader from '@/components/DataLoader';

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  themeColor: '#8B5CF6',
};

export const metadata: Metadata = {
  title: 'ProjectHub - Client Portal',
  description: 'A prototype client-service portal. Fictional demo only when explicitly enabled; live tenant data, billing and messaging are unavailable.',
  manifest: '/manifest.json',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'ProjectHub',
  },
  icons: {
    icon: [
      { url: '/icons/icon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: [
      { url: '/icons/icon-180.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body>
        <PWAProvider>
          <DataLoader />
          {children}
          <ToastContainer />
        </PWAProvider>
      </body>
    </html>
  );
}
