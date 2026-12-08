import './globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import LenisProvider from './components/LenisProvider';

export const metadata: Metadata = {
  title: 'Zyrodev - Engineering Digital Realities',
  description: 'Zyrodev portfolio showcasing innovative web, mobile, and AI projects',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="lenis">
      <body className="bg-bone text-ink overflow-x-hidden">
        <LenisProvider>
          <main className="relative">{children}</main>
        </LenisProvider>
      </body>
    </html>
  );
}
