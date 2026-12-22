import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import '@/styles/tokens.css';
import '@/styles/base.css';
import '@/styles/layout.css';
import '@/styles/components.css';
import '@/styles/header.css';
import '@/styles/sections.css';
import '@/styles/content.css';
import '@/styles/pages.css';
import '@/styles/blog.css';
import '@/styles/admin.css';
import { SITE_CONFIG } from '@/lib/site-config';
import { RevealObserver } from '@/components/ui/RevealObserver';

const clashDisplay = localFont({
  src: '../../public/fonts/clash-display-600.woff2',
  weight: '600',
  style: 'normal',
  display: 'swap',
  variable: '--font-clash-display',
});

const geist = localFont({
  src: '../../public/fonts/geist-var.woff2',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
  variable: '--font-geist',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F2F3F2' },
    { media: '(prefers-color-scheme: dark)', color: '#0B1013' },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: 'Neurologia veterinária em Londrina | Dr. Danilo Smanioto',
    template: '%s | Dr. Danilo Smanioto',
  },
  description:
    'Cão que não anda, convulsão ou dor na coluna? Atendimento em neurologia e neurocirurgia de cães e gatos em Londrina. Fale agora pelo WhatsApp.',
  authors: [{ name: SITE_CONFIG.fullName }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
  alternates: {
    canonical: '/',
    types: {
      'application/rss+xml': '/rss.xml',
    },
  },
  openGraph: {
    type: 'website',
    locale: SITE_CONFIG.ogLocale,
    siteName: SITE_CONFIG.brandName,
    title: 'Neurologia veterinária para cães e gatos em Londrina',
    description:
      'Consulta e cirurgia de coluna com o Dr. Danilo Smanioto, mestre em neurologia pela UEL.',
    url: '/',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Dr. Danilo Smanioto, neurologia e neurocirurgia veterinária em Londrina.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Neurologia veterinária para cães e gatos em Londrina',
    description:
      'Consulta e cirurgia de coluna com o Dr. Danilo Smanioto, mestre em neurologia pela UEL.',
    images: ['/og-image.jpg'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/manifest.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${clashDisplay.variable} ${geist.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Ir para o conteúdo
        </a>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
