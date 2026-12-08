import './globals.css';
import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import LenisProvider from './components/LenisProvider';

export const metadata: Metadata = {
  metadataBase: new URL('https://zyrodev.com'),
  title: 'Zyrodev - Engineering Digital Realities',
  description:
    'Zyrodev is a software engineering & AI studio building mobile apps, scalable web platforms, and production AI systems.',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'website',
    url: 'https://zyrodev.com',
    siteName: 'Zyrodev',
    title: 'Zyrodev - Engineering Digital Realities',
    description:
      'Zyrodev is a software engineering & AI studio building mobile apps, scalable web platforms, and production AI systems.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Zyrodev - Develop, Automate, Captivate',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zyrodev - Engineering Digital Realities',
    description:
      'Zyrodev is a software engineering & AI studio building mobile apps, scalable web platforms, and production AI systems.',
    images: ['/og-image.png'],
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Zyrodev',
  url: 'https://zyrodev.com',
  logo: 'https://zyrodev.com/logo-square.png',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="lenis">
      <body className="bg-bone text-ink overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <LenisProvider>
          <main className="relative">{children}</main>
        </LenisProvider>
      </body>
    </html>
  );
}
